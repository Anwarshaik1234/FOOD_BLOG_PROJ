import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

const dishes = [
    {
        name: "Butter Chicken",
        description:
            "Butter Chicken is a classic Indian dish featuring tender chicken cooked in a rich, creamy tomato-based gravy. It is loved for its balanced spices and delicious flavor."
    },
    {
        name: "Aloo Paratha",
        description:
            "Aloo Paratha is a traditional Indian stuffed bread filled with spiced mashed potatoes. It is a comforting dish commonly served with curd, butter, or pickle."
    },
    {
        name: "Tandoori Chicken",
        description:
            "Tandoori Chicken is a popular Indian dish marinated with yogurt and spices, then traditionally cooked in a clay oven to achieve its smoky flavor."
    }
];

function Sanjeev() {
    return (
        <div className="indianPage">
            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>SANJEEV KAPOOR</h1>
                <p>
                    Discover the journey, culinary achievements, and signature
                    dishes of one of India's most celebrated chefs.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230291346.avif`}
                                alt="Sanjeev Kapoor"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Sanjeev Kapoor</h3>
                            <p className="recipeDescription">
                                Sanjeev Kapoor is a renowned Indian chef and
                                culinary expert. He is one of the most famous
                                and influential chefs in India, known for his
                                culinary skills, innovative cooking techniques,
                                and contribution to popularizing Indian cuisine
                                both nationally and internationally.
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
                        Sanjeev Kapoor is associated with a wide variety of
                        Indian dishes that celebrate traditional ingredients,
                        authentic flavors, and creative cooking techniques.
                        Here are three popular dishes that reflect Indian
                        culinary traditions.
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

export default Sanjeev;
