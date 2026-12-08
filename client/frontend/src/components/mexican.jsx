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
        name: "Tacos",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705228560588.jpg`,
        description:
            "Tacos are a delicious and iconic Mexican street food. They consist of fillings such as seasoned meat, beans, cheese, and fresh vegetables wrapped in soft corn or flour tortillas. Popular varieties include carne asada, al pastor, and fish tacos. They are usually served with salsa, guacamole, onions, cilantro, and lime.",
        ingredients: [
            "500g ground beef",
            "1 small chopped onion",
            "2 cloves minced garlic",
            "2 tablespoons taco seasoning",
            "1/2 cup water",
            "8 small corn or flour tortillas",
            "1 cup shredded lettuce",
            "1 cup diced tomatoes",
            "1 cup shredded cheddar cheese",
            "1/2 cup sour cream",
            "Salsa and guacamole",
            "Salt and pepper to taste",
        ],
        steps: [
            "Heat a pan and cook the chopped onion and garlic until soft.",
            "Add ground beef and cook until it is completely browned.",
            "Drain excess fat and add taco seasoning and water.",
            "Simmer until the beef mixture thickens.",
            "Warm the tortillas in a pan or microwave.",
            "Place the cooked beef mixture in the centre of each tortilla.",
            "Add lettuce, tomatoes, cheese, sour cream, and salsa.",
            "Fold the tortillas and serve immediately.",
        ],
        video: "https://www.youtube.com/embed/pvSL_VsLb4w",
    },
    {
        name: "Enchiladas",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Enchiladas.jpg",
        description:
            "Enchiladas are a traditional Mexican dish made with corn tortillas filled with chicken, cheese, beans, or vegetables. The tortillas are rolled, covered with a rich chilli sauce, and often topped with cheese and cream. They are a popular comfort food enjoyed across Mexico.",
        ingredients: [
            "8 corn tortillas",
            "2 cups cooked shredded chicken",
            "1 cup shredded cheese",
            "2 cups red enchilada sauce",
            "1 small chopped onion",
            "2 cloves garlic",
            "1/2 teaspoon cumin powder",
            "1/2 teaspoon chilli powder",
            "1/2 cup sour cream",
            "Fresh coriander leaves",
            "Salt to taste",
        ],
        steps: [
            "Heat oil in a pan and cook the chopped onion and garlic.",
            "Add shredded chicken, cumin, chilli powder, and salt.",
            "Cook the chicken mixture for a few minutes.",
            "Warm the tortillas so they become soft and easy to roll.",
            "Spread a little enchilada sauce over each tortilla.",
            "Add the chicken filling and some cheese to each tortilla.",
            "Roll the tortillas and arrange them in a baking dish.",
            "Pour the remaining enchilada sauce over the rolled tortillas.",
            "Sprinkle cheese on top and bake at 180°C until the cheese melts.",
            "Garnish with coriander and sour cream before serving.",
        ],
        video: "https://www.youtube.com/embed/dCpRIfiq3Ds",
    },
    {
        name: "Quesadillas",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Quesadilla.jpg",
        description:
            "Quesadillas are a popular Mexican dish made with tortillas filled with melted cheese and other ingredients. They are folded in half and toasted until crispy on the outside and soft inside. They can be prepared with vegetables, mushrooms, beans, or chicken and are commonly served with salsa and guacamole.",
        ingredients: [
            "4 flour or corn tortillas",
            "1 cup shredded cheese",
            "1/2 cup chopped bell peppers",
            "1/2 cup chopped onions",
            "1/2 cup cooked chicken (optional)",
            "1/4 cup sliced mushrooms",
            "1 tablespoon butter or oil",
            "1/2 teaspoon chilli powder",
            "1/2 teaspoon black pepper",
            "Salt to taste",
            "Salsa or guacamole for serving",
        ],
        steps: [
            "Heat a pan with a little oil or butter.",
            "Add onions, bell peppers, and mushrooms.",
            "Cook the vegetables until they become soft.",
            "Add cooked chicken if desired and season with chilli powder, pepper, and salt.",
            "Place a tortilla on a heated pan.",
            "Spread shredded cheese over one half of the tortilla.",
            "Add the prepared vegetable or chicken filling.",
            "Fold the tortilla in half and press gently.",
            "Cook both sides until golden brown and the cheese melts.",
            "Cut into wedges and serve hot with salsa or guacamole.",
        ],
        video: "https://www.youtube.com/embed/J_5byyXFzS4",
    },
];

function Mexican() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>MEXICAN CUISINE</h1>
                <p>
                    Explore the vibrant flavours, traditional recipes,
                    and delicious dishes of Mexico.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Mexican", recipe.name)} key={recipe.name}>
                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Mexican", recipe.name)}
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

export default Mexican;
