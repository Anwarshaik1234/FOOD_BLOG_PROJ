import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

function Gordon() {

    const dishes = [
        {
            name: "Beef Wellington",
            description:
                "A classic British dish consisting of tender beef fillet wrapped in mushroom duxelles and puff pastry, then baked until golden."
        },
        {
            name: "Seared Scallops",
            description:
                "Perfectly seared scallops with a golden crust and tender texture, often served with fresh herbs and flavorful sauces."
        },
        {
            name: "Italian Cuisine",
            description:
                "Italian dishes such as pasta and risotto, prepared with fresh ingredients and simple cooking techniques."
        }
    ];

    return (
        <div className="indianPage">

            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>GORDON RAMSAY</h1>
                <p>
                    Discover the culinary journey and signature dishes of
                    renowned British chef Gordon Ramsay.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705230614735.jpg`}
                                alt="Gordon Ramsay"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Gordon Ramsay</h3>

                            <p className="recipeDescription">
                                Gordon Ramsay is a world-renowned British chef,
                                restaurateur, and television personality.
                                Known for his culinary expertise and energetic
                                personality, he has made a significant impact
                                on the international culinary world. He is
                                recognized for his high standards, innovative
                                cooking techniques, and passion for quality
                                ingredients.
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
                        Gordon Ramsay is known for preparing a variety of
                        dishes that combine traditional cooking methods with
                        refined techniques and high-quality ingredients.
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

export default Gordon;