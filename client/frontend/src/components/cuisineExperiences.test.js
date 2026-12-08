import { buildFestivalSpread, pickRandomRecipe } from "./cuisineExperiences";

const recipes = [
    { id: "indian-1", cuisine: "Indian" },
    { id: "indian-2", cuisine: "Indian" },
    { id: "italian-1", cuisine: "Italian" },
    { id: "japanese-1", cuisine: "Japanese" },
];

describe("pickRandomRecipe", () => {
    it("returns no recipe when there are no matches", () => {
        expect(pickRandomRecipe([])).toBeNull();
    });

    it("returns a recipe from the matching set", () => {
        expect(recipes).toContain(pickRandomRecipe(recipes));
    });
});

describe("buildFestivalSpread", () => {
    it("starts with recipes from different cuisines when available", () => {
        const spread = buildFestivalSpread(recipes);

        expect(spread).toHaveLength(3);
        expect(new Set(spread.map((recipe) => recipe.cuisine)).size).toBe(3);
    });

    it("returns all matches when fewer than three recipes qualify", () => {
        const matches = recipes.slice(0, 2);

        expect(buildFestivalSpread(matches)).toHaveLength(2);
    });

    it("returns an empty spread when there are no matches", () => {
        expect(buildFestivalSpread([])).toEqual([]);
    });
});
