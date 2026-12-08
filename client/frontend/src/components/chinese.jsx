import React from "react";
import Navbar from "./navbar";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/cuisines.css";
import "./styles/detailings.css";
import RecipeActions from "./RecipeActions";
import { getRecipeMetadata, recipeIdFor } from "./recipeMetadata";

export const recipes = [
    {
        name: "Kung Pao Chicken",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705228392089.jpg`,
        description:
            "Kung Pao Chicken, also known as Gong Bao Ji Ding, is a famous Sichuan-style dish. It combines tender chicken pieces, roasted peanuts, vegetables, dried red chillies, and a delicious sweet, spicy, and savoury sauce.",
        ingredients: [
            "500g boneless chicken, cut into small pieces",
            "1/2 cup roasted peanuts",
            "2 tablespoons vegetable oil",
            "2-3 dried red chillies",
            "1/2 red bell pepper, chopped",
            "1/2 green bell pepper, chopped",
            "3-4 garlic cloves, minced",
            "1-inch ginger, minced",
            "2 green onions, chopped",
            "1 tablespoon soy sauce",
            "1 tablespoon cornstarch",
            "1 tablespoon hoisin sauce",
            "1 tablespoon vinegar",
            "Salt and pepper to taste",
        ],
        steps: [
            "Mix chicken with soy sauce, cornstarch, and a little oil. Allow it to marinate for 15-20 minutes.",
            "In a bowl, combine soy sauce, vinegar, hoisin sauce, sugar, and cornstarch to prepare the sauce.",
            "Heat oil in a wok and stir-fry dried red chillies, garlic, and ginger.",
            "Add the marinated chicken and cook until it is almost fully cooked.",
            "Add red and green bell peppers and stir-fry for 2-3 minutes.",
            "Pour the prepared sauce over the chicken and vegetables.",
            "Cook until the sauce thickens and coats the chicken.",
            "Add roasted peanuts and chopped green onions. Mix well.",
            "Serve hot with steamed rice or fried rice.",
        ],
        video: "https://www.youtube.com/embed/YT8oN4U7Vm8",
    },
    {
        name: "Vegetable Fried Rice",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
        description:
            "Vegetable Fried Rice is a popular Asian-style rice dish made with cooked rice, fresh vegetables, garlic, soy sauce, and spring onions. It is quick to prepare, full of flavour, and commonly served with Chinese gravies and starters.",
        ingredients: [
            "2 cups cooked basmati rice",
            "1/2 cup chopped carrots",
            "1/2 cup chopped cabbage",
            "1/2 cup chopped capsicum",
            "1/4 cup chopped beans",
            "2 tablespoons cooking oil",
            "1 tablespoon chopped garlic",
            "1 teaspoon chopped ginger",
            "2 tablespoons soy sauce",
            "1 teaspoon vinegar",
            "1/2 teaspoon black pepper",
            "2 tablespoons chopped spring onions",
            "Salt to taste",
        ],
        steps: [
            "Cook the rice and allow it to cool completely. Preferably use refrigerated rice.",
            "Heat oil in a wok or large pan.",
            "Add chopped garlic and ginger and stir-fry for a few seconds.",
            "Add carrots, beans, cabbage, and capsicum.",
            "Stir-fry the vegetables on high heat until they are slightly cooked but still crunchy.",
            "Add soy sauce, vinegar, black pepper, and salt.",
            "Add the cooked rice and gently mix everything together.",
            "Stir-fry for 2-3 minutes until the rice is evenly coated with the sauces.",
            "Garnish with spring onions and serve hot.",
        ],
        video: "https://www.youtube.com/embed/8V1ongEqCzg",
    },
    {
        name: "Vegetable Manchurian",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d",
        description:
            "Vegetable Manchurian is a popular Indo-Chinese dish made with crispy vegetable balls tossed in a spicy, sweet, and tangy sauce. Prepared with cabbage, carrots, capsicum, and Chinese sauces, it is enjoyed as a starter or with fried rice and noodles.",
        ingredients: [
            "1 cup finely chopped cabbage",
            "1/2 cup grated carrot",
            "1/4 cup chopped capsicum",
            "2 tablespoons chopped spring onions",
            "2 tablespoons all-purpose flour",
            "2 tablespoons cornflour",
            "1 teaspoon ginger-garlic paste",
            "2 tablespoons soy sauce",
            "1 tablespoon red chilli sauce",
            "2 tablespoons tomato ketchup",
            "1 teaspoon vinegar",
            "1/2 teaspoon black pepper",
            "Cooking oil for frying",
            "Salt to taste",
        ],
        steps: [
            "Combine cabbage, carrot, capsicum, spring onions, ginger-garlic paste, salt, and pepper in a bowl.",
            "Add all-purpose flour and cornflour. Mix well to form a mixture that can be shaped into balls.",
            "Make small vegetable balls and keep them aside.",
            "Heat oil in a pan and deep-fry the balls until golden brown and crispy.",
            "In another pan, heat a little oil and add chopped garlic and ginger.",
            "Add soy sauce, chilli sauce, tomato ketchup, and vinegar.",
            "Add a little water and cook until the sauce starts to thicken.",
            "Add the fried vegetable balls and toss until they are coated with the sauce.",
            "Garnish with spring onions and serve hot.",
        ],
        video: "https://www.youtube.com/embed/f6zZgVwWgVE",
    },
];

function Chinese() {
    return (
        <div className="indianPage">
            <Navbar />


            <header className="indianHeader">
                <br /><br />
                <h1>CHINESE CUISINE</h1>
                <p>
                    Explore delicious Chinese flavours, popular dishes,
                    and easy recipes to prepare at home.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Chinese", recipe.name)} key={recipe.name}>
                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Chinese", recipe.name)}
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

export default Chinese;
