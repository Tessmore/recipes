import { useEffect, useRef, useState } from "react";
import type { WorkerRequest, WorkerResponse } from "./worker";

export type SemanticStatus = "off" | "loading" | "ready" | "error";

/** Similarity (0..1, higher is a better match) per recipe slug. */
export type Scores = Map<string, number>;

interface Embeddings {
    recipes: Record<string, { vector: number[] }>;
}

const DEBOUNCE_MS = 200;
const MIN_QUERY_LENGTH = 3;

// Both vectors are normalized, so the dot product is the cosine similarity
const dot = (a: number[], b: number[]) => a.reduce((sum, value, index) => sum + value * b[index], 0);

/**
 * Semantic search: the query is embedded in the browser by a model in a web worker and compared
 * with the recipe vectors that were generated at build time. Nothing is downloaded until `enabled`.
 */
export function useSemanticSearch(query: string, enabled: boolean) {
    const [status, setStatus] = useState<SemanticStatus>("off");
    const [progress, setProgress] = useState(0);
    const [scores, setScores] = useState<{ query: string; scores: Scores } | null>(null);

    const worker = useRef<Worker | null>(null);
    const embeddings = useRef<Embeddings | null>(null);
    const pending = useRef<{ id: number; query: string }>({ id: 0, query: "" });

    useEffect(() => {
        if (!enabled) {
            setStatus("off");
            return;
        }

        let cancelled = false;
        setStatus("loading");
        setProgress(0);

        const instance = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
        worker.current = instance;

        instance.onmessage = (event: MessageEvent<WorkerResponse>) => {
            const message = event.data;

            if (message.type === "progress") setProgress(message.progress);
            if (message.type === "ready") setStatus("ready");
            if (message.type === "error") {
                console.error("Semantic search failed:", message.message);
                setStatus("error");
            }
            if (message.type === "result" && message.id === pending.current.id && embeddings.current) {
                const result: Scores = new Map();
                for (const [slug, { vector }] of Object.entries(embeddings.current.recipes)) {
                    result.set(slug, dot(vector, message.vector));
                }
                setScores({ query: pending.current.query, scores: result });
            }
        };
        instance.onerror = () => setStatus("error");

        import("../generated/embeddings.json")
            .then((module) => {
                if (cancelled) return;
                embeddings.current = module.default as Embeddings;
                // Start loading the model right away instead of at the first search
                instance.postMessage({ id: 0, text: "" } satisfies WorkerRequest);
            })
            .catch(() => setStatus("error"));

        return () => {
            cancelled = true;
            instance.terminate();
            worker.current = null;
        };
    }, [enabled]);

    const trimmed = query.trim();
    const searchable = enabled && status === "ready" && trimmed.length >= MIN_QUERY_LENGTH;

    useEffect(() => {
        if (!searchable) return;

        const timeout = setTimeout(() => {
            pending.current = { id: pending.current.id + 1, query: trimmed };
            worker.current?.postMessage({ id: pending.current.id, text: trimmed } satisfies WorkerRequest);
        }, DEBOUNCE_MS);

        return () => clearTimeout(timeout);
    }, [searchable, trimmed]);

    return {
        status,
        progress,
        // Only hand out scores that belong to what is currently in the search box
        scores: searchable && scores?.query === trimmed ? scores.scores : null,
    };
}
