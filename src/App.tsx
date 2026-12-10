import { useEffect } from "react";
import { KitchenGuide } from "./components/KitchenGuide";
import { RecipeDetail } from "./components/RecipeDetail";
import { RecipeList } from "./components/RecipeList";
import { recipes } from "./recipes";
import { useHashRoute } from "./useHashRoute";

function App() {
    const slug = useHashRoute();
    const recipe = recipes.find((item) => item.slug === slug);

    useEffect(() => {
        document.title = recipe ? `${recipe.title} · Recepten` : "Recepten";
    }, [recipe]);

    return (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
            {recipe ? (
                <RecipeDetail recipe={recipe} />
            ) : (
                <>
                    <h1 className="mb-6 text-3xl font-bold">Recepten</h1>
                    {slug && <p className="mb-6 text-stone-500">Recept “{slug}” bestaat niet (meer).</p>}
                    <KitchenGuide recipes={recipes} />
                    <RecipeList recipes={recipes} />
                </>
            )}
        </div>
    );
}

export default App;
