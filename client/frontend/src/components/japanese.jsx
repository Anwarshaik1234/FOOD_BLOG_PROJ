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
        name: "Sushi Rolls",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705229361391.avif`,
        description:
            "Sushi is a beloved Japanese dish known for its fresh and delicate flavors. It consists of vinegared rice, seafood, and vegetables rolled in a sheet of seaweed called nori. Sushi is commonly served with soy sauce, pickled ginger, and wasabi.",
        ingredients: [
            "2 cups sushi rice",
            "3 tablespoons rice vinegar",
            "1 tablespoon sugar",
            "1 teaspoon salt",
            "4 sheets of nori",
            "Fresh fish or cooked seafood",
            "1 cucumber, thinly sliced",
            "1 avocado, sliced",
            "Soy sauce, wasabi, and pickled ginger"
        ],
        steps: [
            "Cook the sushi rice according to the package instructions.",
            "Mix rice vinegar, sugar, and salt, then gently combine with the cooked rice.",
            "Place a nori sheet on a bamboo sushi rolling mat.",
            "Spread a thin layer of sushi rice over the nori, leaving a small border at the top.",
            "Add fish, cucumber, and avocado in a line across the rice.",
            "Roll the sushi tightly using the bamboo mat.",
            "Slice into bite-sized pieces using a sharp knife.",
            "Serve with soy sauce, wasabi, and pickled ginger."
        ],
        video: "https://www.youtube.com/embed/joweUxpHaqc"
    },
    {
        name: "Japanese Ramen",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bowl_of_miso_ramen.jpg",
        video: "https://www.youtube.com/embed/JgMOKUaYQLQ",
        description:
            "Ramen is a popular Japanese noodle soup made with wheat noodles served in a flavorful broth. It is commonly topped with sliced pork, boiled eggs, spring onions, seaweed, and vegetables. Different regions of Japan have their own unique ramen styles and flavors.",
        ingredients: [
            "200 grams ramen noodles",
            "4 cups chicken or vegetable broth",
            "2 tablespoons soy sauce",
            "1 tablespoon miso paste",
            "2 garlic cloves, minced",
            "1 teaspoon grated ginger",
            "2 boiled eggs",
            "Sliced mushrooms",
            "Spring onions",
            "Nori seaweed"
        ],
        steps: [
            "Heat a little oil in a pot and sauté garlic and ginger.",
            "Add the chicken or vegetable broth and bring it to a boil.",
            "Mix in soy sauce and miso paste to prepare the flavorful broth.",
            "Cook the ramen noodles separately according to the package instructions.",
            "Add sliced mushrooms to the broth and simmer until tender.",
            "Place the cooked noodles into serving bowls.",
            "Pour the hot broth over the noodles.",
            "Top with boiled eggs, spring onions, and nori before serving."
        ],
        
    },
    {
        name: "Tempura",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tempura.jpg",
        description:
            "Tempura is a traditional Japanese dish consisting of seafood and vegetables coated in a light batter and deep-fried until crispy. It is known for its delicate, crunchy texture and is often served with a dipping sauce called tentsuyu.",
        ingredients: [
            "1 cup all-purpose flour",
            "1 cup ice-cold water",
            "1 egg",
            "Assorted vegetables such as sweet potato and carrots",
            "Shrimp or other seafood (optional)",
            "Vegetable oil for frying",
            "Soy sauce",
            "Dashi stock",
            "Grated ginger"
        ],
        steps: [
            "Wash and cut the vegetables into thin, manageable pieces.",
            "Prepare the seafood by cleaning and drying it properly.",
            "Whisk the egg with ice-cold water in a mixing bowl.",
            "Add flour and gently mix to form a slightly lumpy batter.",
            "Heat vegetable oil in a deep pan.",
            "Dip the vegetables and seafood into the batter.",
            "Carefully fry them until lightly golden and crispy.",
            "Remove and drain excess oil on a wire rack or paper towel.",
            "Serve hot with a dipping sauce made from soy sauce, dashi, and ginger."
        ],
       video: "https://www.youtube.com/embed/s1XtDCPIvtE"
    }
];

function Japanese() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>JAPANESE</h1>
                <p>
                    Discover the delicate flavors and traditional cooking
                    techniques of Japanese cuisine, featuring sushi, ramen,
                    tempura, and more.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Japanese", recipe.name)} key={recipe.name}>
                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Japanese", recipe.name)}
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

export default Japanese;