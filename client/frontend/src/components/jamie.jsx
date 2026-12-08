import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

const dishes = [
    {
        name: "Italian Cuisine",
        description:
            "Jamie Oliver has a deep appreciation for Italian food, particularly pasta, risotto, and wood-fired pizza. He emphasizes using fresh, high-quality ingredients to create delicious meals."
    },
    {
        name: "Fresh Seafood",
        description:
            "Jamie Oliver enjoys fresh seafood such as fish and shellfish, prepared with simple seasonings, herbs, and fresh ingredients to enhance their natural flavors."
    },
    {
        name: "Seasonal Vegetables",
        description:
            "Jamie Oliver encourages incorporating vegetables into everyday meals. He creates colorful and nutritious dishes using fresh, seasonal vegetables and healthy cooking techniques."
    }
];

function Jamie() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>JAMIE OLIVER</h1>
                <p>
                    Explore the culinary journey, cooking philosophy, and
                    signature food interests of renowned British chef Jamie Oliver.
                </p>
                <BackLink to="/chefs">Back to chefs</BackLink>
            </header>

            <main className="container indianContainer">

                {/* Chef Introduction */}
                <section className="recipeSection">
                    <div className="recipeHeading">
                        <span>01</span>
                        <h2>About the Chef</h2>
                    </div>

                    <div className="row align-items-center g-4">
                        <div className="col-lg-5">
                            <img
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230509012.avif`}
                                alt="Jamie Oliver"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Jamie Oliver</h3>
                            <p className="recipeDescription">
                                Jamie Oliver is a renowned British chef,
                                restaurateur, cookbook author, and television
                                personality. He is known for making cooking
                                accessible to everyone and promoting healthier
                                eating habits. His cooking philosophy focuses
                                on fresh ingredients, simple recipes, and
                                nutritious meals.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Signature Dishes */}
                <section className="recipeSection">
                    <div className="recipeHeading">
                        <span>02</span>
                        <h2>Signature Food Interests</h2>
                    </div>

                    <p className="recipeDescription">
                        Jamie Oliver is passionate about fresh, seasonal
                        ingredients and creating dishes that are both
                        delicious and nutritious. He appreciates simple
                        cooking methods that bring out the natural flavors
                        of ingredients.
                    </p>

                    <div className="row g-4 recipeDetails">
                        {dishes.map((dish, index) => (
                            <div
                                className="col-lg-4 col-md-6"
                                key={dish.name}
                            >
                                <div className="recipeInfo h-100">
                                    <h3>
                                        0{index + 1}. {dish.name}
                                    </h3>

                                    <p className="recipeDescription">
                                        {dish.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}

export default Jamie;
