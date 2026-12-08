import { recipes as americanRecipes } from "./american.jsx";
import { recipes as chineseRecipes } from "./chinese.jsx";
import { recipes as frenchRecipes } from "./french.jsx";
import { recipes as indianRecipes } from "./indian.jsx";
import { recipes as italianRecipes } from "./italian.jsx";
import { recipes as japaneseRecipes } from "./japanese.jsx";
import { recipes as mexicanRecipes } from "./mexican.jsx";
import { recipes as spanishRecipes } from "./spanish.jsx";
import { getRecipeMetadata, recipeIdFor } from "./recipeMetadata";

const cuisineGroups = [
    { name: "Indian", path: "/indian", recipes: indianRecipes },
    { name: "Chinese", path: "/chinese", recipes: chineseRecipes },
    { name: "Mexican", path: "/mexican", recipes: mexicanRecipes },
    { name: "Italian", path: "/italian", recipes: italianRecipes },
    { name: "American", path: "/american", recipes: americanRecipes },
    { name: "French", path: "/french", recipes: frenchRecipes },
    { name: "Spanish", path: "/spanish", recipes: spanishRecipes },
    { name: "Japanese", path: "/japanese", recipes: japaneseRecipes },
];

export const recipeCatalog = cuisineGroups.flatMap((cuisine) =>
    cuisine.recipes.map((recipe) => ({
        ...recipe,
        ...getRecipeMetadata(recipe.name),
        cuisine: cuisine.name,
        path: cuisine.path,
        id: recipeIdFor(cuisine.name, recipe.name),
    }))
);
