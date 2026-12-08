import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/cuisines.css";
import "./styles/detailings.css";
import RecipeActions from "./RecipeActions";
import { getRecipeMetadata, recipeIdFor } from "./recipeMetadata";

export const recipes = [
    {
        name: "Crème Brûlée",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705229159833.webp`,
        description:
            "Crème brûlée is a classic French dessert featuring a rich and creamy custard base topped with a contrasting layer of hard caramel. The dessert is traditionally served in a small ramekin. Its smooth vanilla custard and crunchy caramelized sugar topping create a delicious combination of textures and flavours.",
        ingredients: [
            "2 cups heavy cream",
            "5 large egg yolks",
            "1/2 cup granulated sugar",
            "1 teaspoon vanilla extract",
            "2 tablespoons sugar for caramelizing",
            "A pinch of salt"
        ],
        steps: [
            "Preheat the oven to 150°C (300°F). Place six ramekins in a deep baking pan.",
            "In a saucepan, heat the heavy cream until hot but not boiling. Remove from heat and add vanilla extract.",
            "In a separate bowl, whisk together the egg yolks, sugar and a pinch of salt.",
            "Gradually add the hot cream to the egg yolk mixture while stirring continuously.",
            "Strain the custard mixture to make it smooth.",
            "Pour the custard evenly into the ramekins.",
            "Pour boiling water into the baking pan until it reaches halfway up the sides of the ramekins.",
            "Bake for 40–45 minutes until the custard is set but slightly jiggly in the centre.",
            "Remove the ramekins from the water bath and allow them to cool.",
            "Refrigerate for at least 2 hours or overnight.",
            "Before serving, sprinkle a thin layer of sugar over each custard.",
            "Use a kitchen torch to caramelize the sugar until golden and crunchy.",
            "Allow the caramel to harden and serve chilled."
        ],
        video: "https://www.youtube.com/embed/3vib5idIADs"
    },
    {
        name: "French Onion Soup",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/French_onion_soup.jpg",
        description:
            "French Onion Soup is a traditional French dish made with slowly caramelized onions cooked in a rich broth. It is commonly served with toasted bread and melted cheese on top. The slow cooking of onions gives the soup a naturally sweet and deep flavour, making it a popular French comfort food.",
        ingredients: [
            "4 large onions, thinly sliced",
            "2 tablespoons butter",
            "1 tablespoon olive oil",
            "4 cups beef or vegetable broth",
            "2 cloves garlic, minced",
            "1 teaspoon fresh thyme",
            "1 tablespoon all-purpose flour",
            "Salt and black pepper, to taste",
            "4 slices French bread",
            "1 cup grated Gruyère or mozzarella cheese"
        ],
        steps: [
            "Heat butter and olive oil in a large pot over medium heat.",
            "Add the sliced onions and cook slowly for 25–30 minutes until golden brown and caramelized.",
            "Add minced garlic and cook for another minute.",
            "Sprinkle flour over the onions and stir well.",
            "Gradually pour in the broth while stirring.",
            "Add thyme, salt and black pepper.",
            "Simmer the soup for 20–25 minutes to develop its flavour.",
            "Preheat the oven grill or broiler.",
            "Ladle the soup into oven-safe bowls.",
            "Place toasted French bread on top of each bowl.",
            "Sprinkle grated cheese over the bread.",
            "Broil until the cheese melts and becomes golden.",
            "Serve hot."
        ],
        video: "https://www.youtube.com/embed/1qRir364aNk"
    },
    {
        name: "Croissant",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Croissant-Petr_Kratochvil.jpg",
        description:
            "A croissant is a famous French pastry known for its crescent shape, crispy golden exterior and soft, buttery layers. It is prepared using a laminated dough made with flour, yeast, butter, milk and sugar. The dough is folded multiple times to create thin layers that become light and flaky when baked. Croissants are commonly enjoyed for breakfast with coffee or tea.",
        ingredients: [
            "3 cups all-purpose flour",
            "2 tablespoons sugar",
            "1 teaspoon salt",
            "2 teaspoons dry yeast",
            "1 cup warm milk",
            "200g cold unsalted butter",
            "1 egg for egg wash",
            "2 tablespoons water"
        ],
        steps: [
            "Combine flour, sugar, salt and dry yeast in a mixing bowl.",
            "Gradually add warm milk and mix until a dough forms.",
            "Knead the dough until smooth, cover and refrigerate for about 1 hour.",
            "Place cold butter between sheets of baking paper and flatten it into a rectangular slab.",
            "Roll the chilled dough into a rectangle and place the butter in the centre.",
            "Fold the dough over the butter and seal the edges.",
            "Roll the dough gently into a rectangle and fold it into thirds.",
            "Refrigerate for 30 minutes and repeat the folding process two more times.",
            "Roll the dough into a large rectangle and cut it into triangles.",
            "Roll each triangle from the wider end towards the pointed end to form a croissant shape.",
            "Place the croissants on a baking tray and allow them to rise until puffy.",
            "Beat the egg with water and brush the croissants lightly.",
            "Bake in a preheated oven at 200°C for 15–20 minutes until golden brown.",
            "Allow them to cool slightly and serve."
        ],
        video: "https://www.youtube.com/embed/vpwY3nmLLaA"
    }
];

function French() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>FRENCH CUISINE</h1>
                <p>
                    Discover the elegance of French cuisine through its
                    traditional desserts, delicious soups and buttery pastries.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("French", recipe.name)} key={recipe.name}>

                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("French", recipe.name)}
                            recipe={getRecipeMetadata(recipe.name)}
                        />

                        <div className="row align-items-center g-4">
                            <div className="col-lg-5">
                                <img
                                    src={recipe.image}
                                    alt={recipe.name}
                                    className="recipeImage"
                                />
                            </div>

                            <div className="col-lg-7">
                                <h3>About the Dish</h3>
                                <p className="recipeDescription">
                                    {recipe.description}
                                </p>
                            </div>
                        </div>

                        <div className="row g-4 recipeDetails">
                            <div className="col-lg-5">
                                <div className="recipeInfo">
                                    <h3>Ingredients</h3>
                                    <ul>
                                        {recipe.ingredients.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="col-lg-7">
                                <div className="recipeInfo">
                                    <h3>Preparation Method</h3>
                                    <ol>
                                        {recipe.steps.map((step, i) => (
                                            <li key={i}>{step}</li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </div>

                        {recipe.video && (
                            <div className="recipeVideo">
                                <h3>Watch the {recipe.name} Recipe</h3>

                                <div className="videoWrapper">
                                    <iframe
                                        src={recipe.video}
                                        title={`${recipe.name} Recipe`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        )}

                    </section>
                ))}
            </main>

            <Footer />
        </div>
    );
}

export default French;
