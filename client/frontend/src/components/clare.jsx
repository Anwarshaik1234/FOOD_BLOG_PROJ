import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

function Clare() {

    const dishes = [
        {
            name: "British and French Fusion",
            description:
                "Clare Smyth combines British and French culinary traditions to create refined dishes with distinctive flavors, elegant presentation, and modern cooking techniques."
        },
        {
            name: "Seasonal and Locally Sourced Ingredients",
            description:
                "She prioritizes fresh, seasonal, and locally sourced ingredients to highlight natural flavors and create high-quality dining experiences."
        }
    ];

    return (
        <div className="indianPage">

            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>CLARE SMYTH</h1>
                <p>
                    Discover the culinary journey and refined cooking style
                    of renowned British chef Clare Smyth.
                </p>
                <BackLink to="/chefs">Back to chefs</BackLink>
            </header>

            <main className="container indianContainer">

                {/* About the Chef */}
                <section className="recipeSection">

                    <div className="recipeHeading">
                        <span>01</span>
                        <h2>About the Chef</h2>
                    </div>

                    <div className="row align-items-center g-4">

                        <div className="col-lg-5">
                            <img
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705227245190.jpg`}
                                alt="Clare Smyth"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Clare Smyth</h3>

                            <p className="recipeDescription">
                                Clare Smyth is an accomplished British chef
                                known for her culinary expertise and dedication
                                to fine dining. She is recognized for her
                                innovative approach to modern cuisine, attention
                                to detail, and commitment to using high-quality
                                ingredients. Her cooking combines British
                                culinary traditions with refined techniques
                                and elegant presentation.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Signature Cooking Styles */}
                <section className="recipeSection">

                    <div className="recipeHeading">
                        <span>02</span>
                        <h2>Signature Cooking Styles</h2>
                    </div>

                    <p className="recipeDescription">
                        Clare Smyth's culinary style focuses on combining
                        British and French influences with seasonal
                        ingredients and creative fine-dining techniques.
                    </p>

                    <div className="row g-4 recipeDetails">

                        {dishes.map((dish, index) => (
                            <div className="col-lg-4 col-md-6" key={dish.name}>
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

export default Clare;