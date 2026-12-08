export function pickRandomRecipe(recipes) {
    if (recipes.length === 0) {
        return null;
    }

    return recipes[Math.floor(Math.random() * recipes.length)];
}

export function buildFestivalSpread(recipes) {
    const shuffledRecipes = [...recipes];

    for (let index = shuffledRecipes.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledRecipes[index], shuffledRecipes[randomIndex]] = [
            shuffledRecipes[randomIndex],
            shuffledRecipes[index],
        ];
    }

    const spread = [];
    const selectedCuisines = new Set();

    shuffledRecipes.forEach((recipe) => {
        if (spread.length < 3 && !selectedCuisines.has(recipe.cuisine)) {
            spread.push(recipe);
            selectedCuisines.add(recipe.cuisine);
        }
    });

    for (const recipe of shuffledRecipes) {
        if (spread.length === 3) {
            break;
        }

        if (!spread.includes(recipe)) {
            spread.push(recipe);
        }
    }

    return spread;
}
