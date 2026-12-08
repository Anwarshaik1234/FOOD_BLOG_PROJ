import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

function Ranveer() {

    const dishes = [
        {
            name: "Regional Indian Cuisine",
            description:
                "Ranveer Brar showcases the diverse regional cuisines of India, including traditional dishes and cooking styles from North, South, East, and West India."
        },
        {
            name: "Fusion Cooking",
            description:
                "He creates innovative fusion dishes by combining traditional Indian flavors, spices, and ingredients with modern international cooking techniques."
        },
        {
            name: "Culinary Innovation",
            description:
                "He explores new ingredients, cooking methods, and creative presentations to bring fresh ideas to traditional Indian cuisine."
        }
    ];

    return (
        <div className="indianPage">

            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>RANVEER BRAR</h1>
                <p>
                    Explore the culinary journey and creative cooking style
                    of renowned Indian chef Ranveer Brar.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230710170.jpg`}
                                alt="Ranveer Brar"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Ranveer Brar</h3>

                            <p className="recipeDescription">
                                Ranveer Brar is a renowned Indian chef,
                                restaurateur, author, and television
                                personality known for his culinary expertise
                                and contributions to Indian cuisine. He is
                                recognized for exploring India's rich food
                                traditions and presenting regional recipes
                                with creativity and modern cooking techniques.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Signature Dishes */}
                <section className="recipeSection">

                    <div className="recipeHeading">
                        <span>02</span>
                        <h2>Signature Cooking Styles</h2>
                    </div>

                    <p className="recipeDescription">
                        Ranveer Brar's culinary expertise extends across
                        different Indian cuisines, with a special focus on
                        regional traditions, fusion cooking, and innovation.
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

export default Ranveer;