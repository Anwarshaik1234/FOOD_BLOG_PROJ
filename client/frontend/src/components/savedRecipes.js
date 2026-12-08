const SAVED_RECIPES_KEY = "svaadisht:saved-recipes";

export function getSavedRecipeIds() {
    const storedIds = window.localStorage.getItem(SAVED_RECIPES_KEY);
    return storedIds ? storedIds.split(",").filter(Boolean) : [];
}

export function setSavedRecipeIds(recipeIds) {
    window.localStorage.setItem(SAVED_RECIPES_KEY, recipeIds.join(","));
}
