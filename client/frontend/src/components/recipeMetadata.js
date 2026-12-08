const recipeMetadata = {
    "Chicken Biryani": { prepMinutes: 45, cookMinutes: 60, servings: 4, difficulty: "Hard", dietary: [] },
    "Butter Chicken": { prepMinutes: 40, cookMinutes: 45, servings: 4, difficulty: "Medium", dietary: [] },
    "Masala Dosa": { prepMinutes: 30, cookMinutes: 30, servings: 4, difficulty: "Medium", dietary: ["Vegetarian", "Vegan"] },
    "Kung Pao Chicken": { prepMinutes: 20, cookMinutes: 20, servings: 4, difficulty: "Medium", dietary: [] },
    "Vegetable Fried Rice": { prepMinutes: 15, cookMinutes: 15, servings: 4, difficulty: "Easy", dietary: ["Vegetarian", "Vegan"] },
    "Vegetable Manchurian": { prepMinutes: 25, cookMinutes: 30, servings: 4, difficulty: "Medium", dietary: ["Vegetarian", "Vegan"] },
    "Tacos": { prepMinutes: 20, cookMinutes: 20, servings: 4, difficulty: "Easy", dietary: [] },
    "Enchiladas": { prepMinutes: 25, cookMinutes: 35, servings: 4, difficulty: "Medium", dietary: [] },
    "Quesadillas": { prepMinutes: 15, cookMinutes: 15, servings: 2, difficulty: "Easy", dietary: ["Vegetarian"] },
    "Spaghetti and Meatballs": { prepMinutes: 30, cookMinutes: 45, servings: 4, difficulty: "Medium", dietary: [] },
    "Margherita Pizza": { prepMinutes: 90, cookMinutes: 15, servings: 4, difficulty: "Hard", dietary: ["Vegetarian"] },
    "Lasagna": { prepMinutes: 40, cookMinutes: 60, servings: 6, difficulty: "Hard", dietary: [] },
    "Burger": { prepMinutes: 15, cookMinutes: 15, servings: 4, difficulty: "Easy", dietary: [] },
    "Mac and Cheese": { prepMinutes: 10, cookMinutes: 25, servings: 4, difficulty: "Easy", dietary: ["Vegetarian"] },
    "New York Hot Dog": { prepMinutes: 10, cookMinutes: 15, servings: 4, difficulty: "Easy", dietary: [] },
    "Crème Brûlée": { prepMinutes: 20, cookMinutes: 45, servings: 6, difficulty: "Medium", dietary: ["Vegetarian"] },
    "French Onion Soup": { prepMinutes: 15, cookMinutes: 60, servings: 4, difficulty: "Medium", dietary: [] },
    "Croissant": { prepMinutes: 180, cookMinutes: 20, servings: 6, difficulty: "Hard", dietary: ["Vegetarian"] },
    "Paella": { prepMinutes: 25, cookMinutes: 40, servings: 4, difficulty: "Medium", dietary: [] },
    "Spanish Tortilla": { prepMinutes: 20, cookMinutes: 30, servings: 4, difficulty: "Medium", dietary: ["Vegetarian"] },
    "Churros": { prepMinutes: 20, cookMinutes: 20, servings: 4, difficulty: "Medium", dietary: ["Vegetarian"] },
    "Sushi Rolls": { prepMinutes: 30, cookMinutes: 20, servings: 4, difficulty: "Hard", dietary: [] },
    "Japanese Ramen": { prepMinutes: 20, cookMinutes: 30, servings: 2, difficulty: "Medium", dietary: [] },
    "Tempura": { prepMinutes: 25, cookMinutes: 20, servings: 4, difficulty: "Medium", dietary: [] },
};

export function getRecipeMetadata(name) {
    const metadata = recipeMetadata[name];

    if (!metadata) {
        throw new Error(`Missing recipe metadata for "${name}".`);
    }

    return metadata;
}

export function recipeIdFor(cuisine, name) {
    const slug = (value) => value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    return `${slug(cuisine)}-${slug(name)}`;
}
