import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

function Yannick() {

    const dishes = [
        {
            name: "Haute Cuisine",
            description:
                "Yannick Alléno's cooking reflects the elegance and refinement of French haute cuisine, combining creativity, precision, and advanced culinary techniques."
        },
        {
            name: "Seasonal Ingredients",
            description:
                "He emphasizes fresh, seasonal, and locally sourced ingredients to create dishes with rich flavors and high-quality presentation."
        }
    ];

    return (
        <div className="indianPage">

            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>YANNICK ALLÉNO</h1>
                <p>
                    Discover the culinary journey and innovative cooking
                    style of renowned French chef Yannick Alléno.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230792704.jpeg`}
                                alt="Yannick Alléno"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Yannick Alléno</h3>

                            <p className="recipeDescription">
                                Yannick Alléno is a world-renowned French chef
                                known for his innovative approach to modern
                                French cuisine. He is recognized for pushing
                                the boundaries of culinary art through
                                creativity, precision, and advanced cooking
                                techniques. His work combines traditional
                                French culinary heritage with contemporary
                                flavors and presentation.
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
                        Yannick Alléno's culinary repertoire features an
                        extensive range of French cuisine, with a particular
                        focus on refined cooking techniques and high-quality
                        ingredients.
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

export default Yannick;