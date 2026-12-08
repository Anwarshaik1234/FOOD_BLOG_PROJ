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
        name: "Spaghetti and Meatballs",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705228905717.webp`,
        description:
            "Spaghetti and Meatballs is a classic Italian-American dish made with tender meatballs, spaghetti pasta, and rich tomato sauce. It is a comforting and flavourful meal enjoyed around the world. Fresh herbs and Parmesan cheese add extra flavour to this popular dish.",
        ingredients: [
            "500g ground beef",
            "250g ground pork",
            "1/2 cup breadcrumbs",
            "1/4 cup grated Parmesan cheese",
            "1/4 cup chopped parsley",
            "1/4 cup milk",
            "1 finely chopped onion",
            "2 cloves minced garlic",
            "1 large egg",
            "12 ounces spaghetti",
            "Salt and black pepper",
            "2 cups crushed tomatoes",
            "1/4 cup tomato paste",
            "Fresh basil and olive oil",
        ],
        steps: [
            "Combine ground beef, pork, breadcrumbs, Parmesan, parsley, milk, onion, garlic, egg, salt, and pepper in a bowl.",
            "Mix well and shape the mixture into medium-sized meatballs.",
            "Heat olive oil in a pan and cook the meatballs until browned and cooked through.",
            "In the same pan, sauté garlic until fragrant.",
            "Add crushed tomatoes and tomato paste.",
            "Season with salt, pepper, and fresh basil.",
            "Add the cooked meatballs to the sauce and simmer for 15–20 minutes.",
            "Meanwhile, boil spaghetti in salted water until al dente.",
            "Drain the pasta and serve with meatballs and tomato sauce.",
            "Garnish with Parmesan cheese and fresh basil.",
        ],
        video: "https://www.youtube.com/embed/YNJYPv2t6-c",
    },
    {
        name: "Margherita Pizza",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pizza_Margherita.jpg",
        description:
            "Margherita Pizza is one of Italy's most famous dishes, originating in Naples. It is prepared with a soft pizza base, fresh tomato sauce, mozzarella cheese, and basil leaves. Its simple ingredients create a delicious combination of flavours and represent the colours of the Italian flag.",
        ingredients: [
            "2 cups all-purpose flour or pizza flour",
            "1 teaspoon dry yeast",
            "3/4 cup warm water",
            "1 tablespoon olive oil",
            "1/2 teaspoon salt",
            "1 cup tomato pizza sauce",
            "200g mozzarella cheese",
            "Fresh basil leaves",
            "1 teaspoon oregano",
            "Olive oil for topping",
        ],
        steps: [
            "Mix warm water and yeast in a bowl and allow it to rest for a few minutes.",
            "Add flour, salt, and olive oil.",
            "Knead until a smooth dough forms.",
            "Cover the dough and allow it to rise for about 1–2 hours.",
            "Preheat the oven to 220°C.",
            "Roll the dough into a round pizza base.",
            "Spread tomato sauce evenly over the base.",
            "Add sliced mozzarella cheese and fresh basil leaves.",
            "Drizzle a little olive oil over the pizza.",
            "Bake for 10–15 minutes until the crust is golden and the cheese melts.",
            "Slice and serve hot.",
        ],
        video: "https://www.youtube.com/embed/dl4PbwDrSF8",
    },
    {
        name: "Lasagna",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lasagna.jpg",
        description:
            "Lasagna is a traditional Italian baked pasta dish made with layers of pasta sheets, rich meat sauce, creamy béchamel sauce, and cheese. It is baked until the top becomes golden and the layers blend together. Lasagna is a popular Italian comfort food enjoyed around the world.",
        ingredients: [
            "9–12 lasagna pasta sheets",
            "500g ground beef",
            "1 chopped onion",
            "2 cloves minced garlic",
            "2 cups tomato sauce",
            "2 tablespoons tomato paste",
            "1 cup grated mozzarella cheese",
            "1/2 cup Parmesan cheese",
            "2 tablespoons butter",
            "2 tablespoons flour",
            "2 cups milk",
            "1/2 teaspoon black pepper",
            "1 teaspoon oregano",
            "Salt to taste",
        ],
        steps: [
            "Heat oil in a pan and sauté chopped onion and garlic.",
            "Add ground beef and cook until browned.",
            "Add tomato sauce, tomato paste, oregano, salt, and pepper.",
            "Simmer the meat sauce for 15–20 minutes.",
            "For the béchamel sauce, melt butter in another pan.",
            "Add flour and stir continuously.",
            "Gradually add milk and stir until the sauce becomes smooth and thick.",
            "Cook the lasagna sheets according to the package instructions.",
            "Spread a layer of meat sauce in a baking dish.",
            "Add pasta sheets, meat sauce, béchamel sauce, and mozzarella cheese.",
            "Repeat the layers and finish with Parmesan cheese.",
            "Bake at 180°C for approximately 30–40 minutes until golden.",
            "Allow it to rest for a few minutes before serving.",
        ],
        video: "https://www.youtube.com/embed/I_k5p8PEeQs",
    },
];

function Italian() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>ITALIAN CUISINE</h1>
                <p>
                    Discover the taste of Italy through its traditional
                    pasta, pizza, and delicious recipes.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Italian", recipe.name)} key={recipe.name}>
                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Italian", recipe.name)}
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

export default Italian;
