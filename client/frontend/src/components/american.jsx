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
        name: "Burger",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705229080353.jpeg`,
        description:
            "A burger is an American classic and a symbol of comfort food. It consists of a ground meat patty, typically beef, that is seasoned, cooked, and placed inside a sliced bun. Burgers are incredibly versatile, and you can customize them with toppings like lettuce, tomatoes, onions, cheese, and condiments. The combination of juicy meat, fresh toppings, and a soft bun makes it a beloved American dish.",
        ingredients: [
            "1 pound (450g) ground beef (80% lean, 20% fat recommended)",
            "Salt and pepper, to taste",
            "4 hamburger buns",
            "Lettuce leaves",
            "Tomato slices",
            "Onion slices",
            "4 slices of cheese",
            "Pickles",
            "Ketchup, mayonnaise and mustard",
            "Cooking oil for grilling"
        ],
        steps: [
            "Preheat a grill or skillet over medium-high heat.",
            "Divide the ground beef into four equal portions and shape them into patties about 1 inch thick.",
            "Season both sides of each patty with salt and pepper.",
            "Place the patties on the grill or in the hot skillet. Cook for about 3–4 minutes on each side, or until thoroughly cooked.",
            "Add a slice of cheese during the last minute of cooking if desired.",
            "Cut the hamburger buns in half and lightly toast the inside.",
            "Place each cooked patty on the bottom half of a bun.",
            "Add lettuce, tomato, onion, pickles and your preferred sauces.",
            "Cover with the top half of the bun and serve hot."
        ],
        video: "https://www.youtube.com/embed/BIG1h2vG-Qg"
    },
    {
        name: "Mac and Cheese",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Macaroni_and_cheese.jpg",
        description:
            "Mac and Cheese is a popular American comfort food made with macaroni pasta and a rich, creamy cheese sauce. It is commonly prepared using cheddar cheese, butter and milk. The dish can be served creamy on the stovetop or baked with a crispy breadcrumb topping. Its cheesy flavour and simple preparation make it a favourite among people of all ages.",
        ingredients: [
            "2 cups elbow macaroni",
            "2 tablespoons butter",
            "2 tablespoons all-purpose flour",
            "2 cups milk",
            "2 cups shredded cheddar cheese",
            "Salt and black pepper, to taste",
            "1/2 teaspoon paprika (optional)",
            "1/2 cup breadcrumbs (optional)"
        ],
        steps: [
            "Bring a pot of salted water to a boil. Add macaroni and cook according to the package instructions.",
            "Drain the cooked macaroni and keep it aside.",
            "Melt butter in a saucepan over medium heat.",
            "Add flour and stir continuously for about one minute.",
            "Gradually pour in the milk while stirring to avoid lumps.",
            "Cook until the sauce thickens, then add cheddar cheese, salt, pepper and paprika.",
            "Stir until the cheese melts completely and forms a smooth sauce.",
            "Add the cooked macaroni and mix until evenly coated.",
            "Serve immediately or transfer to a baking dish, add breadcrumbs and bake until golden."
        ],
        video: "https://www.youtube.com/embed/-dZCk-su_X4"
    },
    {
        name: "New York Hot Dog",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hot_dog.jpg",
        description:
            "The New York Hot Dog is a famous American street food commonly sold by street vendors. It consists of a sausage placed inside a soft hot dog bun and topped with mustard, sauerkraut and sweet onion sauce. It is simple to prepare and is especially popular at sporting events, street stalls and outdoor gatherings.",
        ingredients: [
            "4 hot dogs",
            "4 hot dog buns",
            "1 onion, thinly sliced",
            "2 tablespoons ketchup",
            "2 tablespoons mustard",
            "1 cup sauerkraut",
            "1 tablespoon cooking oil",
            "Salt and pepper, to taste"
        ],
        steps: [
            "Heat oil in a pan over medium heat.",
            "Add the sliced onion and cook until soft.",
            "Add ketchup, a little water, salt and pepper. Simmer until the onion sauce thickens.",
            "Boil or grill the hot dogs until they are heated through and lightly browned.",
            "Warm the hot dog buns in a pan or steamer.",
            "Place one hot dog inside each bun.",
            "Add the onion sauce, sauerkraut and mustard on top.",
            "Serve warm and enjoy your homemade New York-style hot dogs."
        ],
        video: "https://www.youtube.com/embed/8Djhp-NY80E"
    }
];

function American() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>AMERICAN CUISINE</h1>
                <p>
                    Explore the flavours of America through its popular
                    burgers, cheesy comfort food, and delicious street food.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("American", recipe.name)} key={recipe.name}>

                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("American", recipe.name)}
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

export default American;
