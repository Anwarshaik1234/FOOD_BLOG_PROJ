import React, { useEffect, useState } from "react";
import { getSavedRecipeIds, setSavedRecipeIds } from "./savedRecipes";

function RecipeActions({ recipeId, recipe }) {
    const [isSaved, setIsSaved] = useState(false);
    const [storageError, setStorageError] = useState("");

    useEffect(() => {
        try {
            setIsSaved(getSavedRecipeIds().includes(recipeId));
        } catch (error) {
            console.error("Unable to load saved recipes from browser storage.", error);
            setStorageError("Saving is unavailable in this browser.");
        }
    }, [recipeId]);

    function toggleSaved() {
        try {
            const savedIds = getSavedRecipeIds();
            const nextSavedIds = isSaved
                ? savedIds.filter((id) => id !== recipeId)
                : [...new Set([...savedIds, recipeId])];

            setSavedRecipeIds(nextSavedIds);
            setIsSaved(!isSaved);
            setStorageError("");
        } catch (error) {
            console.error("Unable to update saved recipes in browser storage.", error);
            setStorageError("Couldn't update saved recipes. Please check browser storage settings.");
        }
    }

    return (
        <div className="recipeToolbar">
            <dl className="recipeFacts">
                <div>
                    <dt>Prep</dt>
                    <dd>{recipe.prepMinutes} min</dd>
                </div>
                <div>
                    <dt>Cook</dt>
                    <dd>{recipe.cookMinutes} min</dd>
                </div>
                <div>
                    <dt>Serves</dt>
                    <dd>{recipe.servings}</dd>
                </div>
                <div>
                    <dt>Level</dt>
                    <dd>{recipe.difficulty}</dd>
                </div>
            </dl>
            <div className="recipeSaveControl">
                <button
                    type="button"
                    className="recipeSaveButton"
                    aria-pressed={isSaved}
                    onClick={toggleSaved}
                >
                    {isSaved ? "Saved" : "Save recipe"}
                </button>
                {storageError && (
                    <span className="recipeStorageError" role="status">
                        {storageError}
                    </span>
                )}
            </div>
        </div>
    );
}

export default RecipeActions;
