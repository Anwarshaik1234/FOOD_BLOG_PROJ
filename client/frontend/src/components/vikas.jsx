import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

const dishes = [
    {
        name: "Biryani",
        description:
            "Biryani is a classic Indian dish made with fragrant basmati rice, aromatic spices, and vegetables or meat. Vikas Khanna appreciates its complexity, traditional preparation, and rich flavors."
    },
    {
        name: "Fusion Cuisine",
        description:
            "Vikas Khanna is known for combining traditional Indian flavors with international culinary techniques. His fusion creations bring together ingredients and cooking styles from different cultures."
    },
    {
        name: "Indian Sweets",
        description:
            "Indian sweets such as Gulab Jamun and Jalebi are celebrated for their rich taste and traditional preparation. These desserts represent the diversity and sweetness of Indian cuisine."
    }
];

function Vikas() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>VIKAS KHANNA</h1>
                <p>
                    Explore the culinary journey, achievements, and signature
                    dishes of renowned Indian chef Vikas Khanna.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230396757.jpg`}
                                alt="Vikas Khanna"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Vikas Khanna</h3>
                            <p className="recipeDescription">
                                Vikas Khanna is a celebrated Indian chef,
                                restaurateur, cookbook author, and humanitarian.
                                He has made significant contributions to the
                                culinary world through his innovative cooking
                                style and commitment to social causes. He is
                                recognized internationally for promoting
                                Indian cuisine.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Signature Dishes */}
                <section className="recipeSection">
                    <div className="recipeHeading">
                        <span>02</span>
                        <h2>Signature Dishes</h2>
                    </div>

                    <p className="recipeDescription">
                        Vikas Khanna has a passion for Indian cuisine and a
                        deep respect for its cultural significance. He enjoys
                        experimenting with traditional Indian dishes and
                        combining authentic flavors with contemporary
                        culinary techniques.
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

export default Vikas;
