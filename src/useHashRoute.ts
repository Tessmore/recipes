import { useEffect, useState } from "react";

const currentSlug = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));

/**
 * Hash based routing (`#/recipe-slug`), so deep links keep working on GitHub Pages
 * which has no server side fallback to index.html.
 */
export function useHashRoute(): string {
    const [slug, setSlug] = useState(currentSlug);

    useEffect(() => {
        const onHashChange = () => {
            setSlug(currentSlug());
            window.scrollTo(0, 0);
        };

        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    return slug;
}
