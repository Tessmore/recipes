/// <reference lib="webworker" />
// Runs the embedding model off the main thread, so typing stays smooth while it loads and computes.
import { pipeline } from "@huggingface/transformers";
import config from "./config.json";

export type WorkerRequest = { id: number; text: string };
export type WorkerResponse =
    | { type: "progress"; progress: number }
    | { type: "ready" }
    | { type: "result"; id: number; vector: number[] }
    | { type: "error"; message: string };

type Extractor = (text: string, options: { pooling: "mean"; normalize: boolean }) => Promise<{ data: ArrayLike<number> }>;

const send = (message: WorkerResponse) => self.postMessage(message);

let extractor: Promise<Extractor> | null = null;

function loadModel(): Promise<Extractor> {
    // The pipeline() overloads are too complex for tsc to resolve, hence the loose typing
    const create = pipeline as unknown as (task: string, model: string, options: object) => Promise<Extractor>;

    return create("feature-extraction", config.model, {
        dtype: config.dtype,
        progress_callback: (event: { status: string; file?: string; progress?: number }) => {
            if (event.status === "progress" && event.file?.endsWith(".onnx")) {
                send({ type: "progress", progress: Math.round(event.progress ?? 0) });
            }
        },
    }).then((model) => {
        send({ type: "ready" });
        return model;
    });
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
    const { id, text } = event.data;

    try {
        const model = await (extractor ??= loadModel());

        // An empty text is only used to start loading the model
        if (!text) return;

        const output = await model(config.queryPrefix + text, { pooling: "mean", normalize: true });
        send({ type: "result", id, vector: Array.from(output.data) });
    } catch (error) {
        extractor = null;
        send({ type: "error", message: error instanceof Error ? error.message : String(error) });
    }
};
