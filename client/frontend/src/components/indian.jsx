import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/detailings.css";
import "./styles/cuisines.css";
import RecipeActions from "./RecipeActions";
import { getRecipeMetadata, recipeIdFor } from "./recipeMetadata";

export const recipes = [
    {
        name: "Chicken Biryani",
        image: `${process.env.REACT_APP_API_URL}/details/file_1705228288285.jpg`,
        description:
            "Chicken Biryani is a popular Indian rice dish prepared with aromatic basmati rice, tender chicken, fresh herbs, and traditional spices. It is especially popular for its rich flavor and fragrant layers.",
        ingredients: [
            "2 cups basmati rice",
            "500g chicken pieces",
            "2 sliced onions",
            "2 chopped tomatoes",
            "1/2 cup plain yogurt",
            "2 tablespoons ginger-garlic paste",
            "Biryani masala and whole spices",
            "Fresh mint and coriander leaves",
            "Saffron milk and ghee",
            "Salt to taste",
        ],
        steps: [
            "Wash and soak the basmati rice for 30 minutes.",
            "Marinate chicken with yogurt, ginger-garlic paste, salt, and biryani masala.",
            "Fry sliced onions in ghee until golden brown.",
            "Add tomatoes and marinated chicken. Cook until the chicken is partially done.",
            "Cook rice separately until it is about 70% done.",
            "Layer the rice over the chicken. Add mint, coriander, fried onions, and saffron milk.",
            "Cover and cook on low heat for 20–25 minutes.",
            "Serve hot with raita or salad.",
        ],
        video: "https://www.youtube.com/embed/95BCU1n268w",
    },
    {
        name: "Butter Chicken",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/ButterChicken.jpg",
        description:
            "Butter Chicken, also known as Murgh Makhani, is a popular North Indian dish. It consists of tender chicken cooked in a creamy tomato-based gravy with butter and aromatic spices. It is commonly served with naan or rice.",
        ingredients: [
            "500g boneless chicken",
            "1 cup tomato puree",
            "1/2 cup fresh cream",
            "2 tablespoons butter",
            "1/2 cup plain yogurt",
            "1 tablespoon ginger-garlic paste",
            "1 teaspoon red chilli powder",
            "1 teaspoon garam masala",
            "1 teaspoon kasuri methi",
            "Salt to taste",
        ],
        steps: [
            "Mix chicken with yogurt, ginger-garlic paste, chilli powder, and salt.",
            "Allow the chicken to marinate for at least 30 minutes.",
            "Cook the marinated chicken in a pan until fully cooked.",
            "Heat butter in another pan and add tomato puree.",
            "Add garam masala, chilli powder, and salt. Cook until the gravy thickens.",
            "Add cream and kasuri methi to the gravy.",
            "Add the cooked chicken and simmer for 5–10 minutes.",
            "Serve hot with naan, roti, or steamed rice.",
        ],
        video: "https://www.youtube.com/embed/E9bSLVgw0qI",
    },
    {
        name: "Masala Dosa",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Dosa_or_Dosai.JPG",
        description:
            "Masala Dosa is a famous South Indian breakfast dish made with a crispy fermented rice and lentil crepe filled with spiced mashed potatoes. It is traditionally served with coconut chutney and hot sambar.",
        ingredients: [
            "2 cups dosa batter",
            "3 boiled potatoes",
            "1 sliced onion",
            "2 green chillies",
            "1/2 teaspoon mustard seeds",
            "1/2 teaspoon turmeric powder",
            "A few curry leaves",
            "2 tablespoons oil",
            "Fresh coriander leaves",
            "Salt to taste",
        ],
        steps: [
            "Boil and mash the potatoes.",
            "Heat oil in a pan and add mustard seeds and curry leaves.",
            "Add sliced onions and green chillies. Cook until the onions soften.",
            "Add turmeric powder, salt, and mashed potatoes.",
            "Mix well and cook for a few minutes. Add coriander leaves.",
            "Heat a dosa pan and spread a ladle of batter into a thin circle.",
            "Drizzle a little oil and cook until the dosa becomes golden and crispy.",
            "Place the potato masala in the centre and fold the dosa.",
            "Serve hot with coconut chutney and sambar.",
        ],
        video: "https://www.youtube.com/embed/J75VQSxOtdo",
    },
];

function Indian() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>INDIAN CUISINE</h1>
                <p>
                    Discover the rich flavours, traditional recipes, and
                    delicious dishes of India.
                </p>
                <BackLink to="/cuisines">Back to cuisines</BackLink>
            </header>

            <main className="container indianContainer">
                {recipes.map((recipe, index) => (
                    <section className="recipeSection" id={recipeIdFor("Indian", recipe.name)} key={recipe.name}>
                        <div className="recipeHeading">
                            <span>0{index + 1}</span>
                            <h2>{recipe.name}</h2>
                        </div>
                        <RecipeActions
                            recipeId={recipeIdFor("Indian", recipe.name)}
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

export default Indian;
