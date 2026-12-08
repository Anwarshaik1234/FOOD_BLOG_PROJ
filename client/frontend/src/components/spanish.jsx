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
        name: "Paella",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705229266205.jpg`,
        description:
            "Paella is a renowned Spanish dish originating from Valencia. It is a flavorful and colorful rice dish traditionally cooked in a wide, shallow pan. The dish is known for its distinct saffron-infused rice and ingredients such as seafood, chicken and vegetables. Paella is a symbol of Spanish cuisine and is often prepared during festivals and family gatherings.",
        ingredients: [
            "2 cups Valencia or Arborio rice",
            "200g chicken pieces",
            "200g prawns",
            "100g mussels (optional)",
            "1 onion, finely chopped",
            "2 cloves garlic, minced",
            "1 red bell pepper, chopped",
            "1 tomato, chopped",
            "4 cups chicken or seafood stock",
            "A pinch of saffron threads",
            "1 teaspoon paprika",
            "3 tablespoons olive oil",
            "Salt and pepper, to taste",
            "Lemon wedges for garnish",
            "Fresh parsley"
        ],
        steps: [
            "Heat olive oil in a wide paella pan over medium heat.",
            "Add chopped onion, garlic and bell pepper. Cook until softened.",
            "Add the chicken pieces and cook until lightly browned.",
            "Stir in chopped tomato and paprika.",
            "Add the rice and mix until it is coated with the oil and vegetables.",
            "Add saffron threads to warm stock and pour the stock into the pan.",
            "Arrange the prawns and mussels over the rice.",
            "Season with salt and pepper and simmer without stirring until the rice is cooked and the liquid is absorbed.",
            "Increase the heat briefly towards the end to create a crispy rice layer called socarrat.",
            "Garnish with fresh parsley and lemon wedges.",
            "Serve hot directly from the paella pan."
        ],
        video: "https://www.youtube.com/embed/8LS7MnQjjjg"
    },
    {
        name: "Spanish Tortilla",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tortilla_de_patatas.jpg",
        description:
            "Spanish Tortilla, also known as Tortilla Española, is a traditional Spanish dish made with potatoes, eggs and onions. It is a thick, round omelette that is cooked slowly until the potatoes become soft and the eggs are set. This simple and delicious dish is commonly served as a tapa, snack or main meal in Spain.",
        ingredients: [
            "4 medium potatoes",
            "5 large eggs",
            "1 medium onion, finely sliced",
            "1/2 cup olive oil",
            "Salt, to taste",
            "Black pepper, to taste",
            "Fresh parsley for garnish (optional)"
        ],
        steps: [
            "Peel the potatoes and cut them into thin slices.",
            "Heat olive oil in a frying pan over medium heat.",
            "Add the sliced potatoes and onions.",
            "Cook slowly for about 15–20 minutes until the potatoes are tender. Avoid browning them too much.",
            "Remove the potatoes and onions from the pan and drain excess oil.",
            "Beat the eggs in a large bowl with salt and pepper.",
            "Add the cooked potatoes and onions to the beaten eggs and mix gently.",
            "Heat a little olive oil in a non-stick frying pan.",
            "Pour the egg and potato mixture into the pan and cook over medium-low heat.",
            "When the bottom is set, carefully flip the tortilla using a plate.",
            "Cook the other side until the eggs are fully set.",
            "Allow it to cool slightly, slice and serve."
        ],
        video: "https://www.youtube.com/embed/JceGMNG7rpU"
    },
    {
        name: "Churros",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Churros.jpeg",
        description:
            "Churros are a popular Spanish fried pastry known for their crispy exterior and soft interior. They are made from a simple dough prepared with flour, water, butter and salt. The dough is piped into long strips, deep-fried until golden brown and coated with cinnamon sugar. Churros are traditionally enjoyed with a thick chocolate dipping sauce.",
        ingredients: [
            "1 cup water",
            "2 tablespoons butter",
            "1 tablespoon sugar",
            "1 cup all-purpose flour",
            "1/4 teaspoon salt",
            "1 large egg (optional)",
            "Oil for deep frying",
            "1/2 cup granulated sugar for coating",
            "1 teaspoon ground cinnamon",
            "1 cup chocolate chips",
            "1/2 cup heavy cream"
        ],
        steps: [
            "Combine water, butter, sugar and salt in a saucepan.",
            "Heat the mixture until the butter melts and it begins to boil.",
            "Reduce the heat and add the flour all at once.",
            "Stir continuously until the dough forms a smooth ball and pulls away from the sides of the pan.",
            "Allow the dough to cool slightly. Mix in the egg if using.",
            "Transfer the dough into a piping bag fitted with a star-shaped nozzle.",
            "Heat oil in a deep pan over medium heat.",
            "Pipe strips of dough carefully into the hot oil and cut them using scissors.",
            "Fry until the churros become golden brown and crispy.",
            "Remove and drain excess oil using paper towels.",
            "Mix cinnamon and sugar in a bowl and coat the warm churros.",
            "For the chocolate sauce, heat cream and pour it over chocolate chips.",
            "Stir until smooth and creamy.",
            "Serve the churros warm with chocolate dipping sauce."
        ],
        video: "https://www.youtube.com/embed/THsNkkN75f8"
    }
];

function Spanish() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>SPANISH CUISINE</h1>
                <p>
                    Experience the vibrant flavours of Spain through its
                    traditional rice dishes, delicious tapas and sweet pastries.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Spanish", recipe.name)} key={recipe.name}>

                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Spanish", recipe.name)}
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

export default Spanish;
