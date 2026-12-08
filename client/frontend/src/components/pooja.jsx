import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import BackLink from "./BackLink";
import "./styles/chefs.css";
import "./styles/detailings.css";

function Pooja() {

    const dishes = [
        {
            name: "Macarons",
            description:
                "Pooja Dhingra is renowned for her macarons, featuring a delicate outer shell, soft texture, and a wide variety of delicious flavors."
        },
        {
            name: "Cupcakes",
            description:
                "Cupcakes are another specialty of her patisserie, available in different flavors, creative designs, and attractive decorations."
        },
        {
            name: "Classic Desserts",
            description:
                "She is known for creating classic desserts such as tarts, éclairs, and other baked treats, often adding her own creative touch."
        }
    ];

    return (
        <div className="indianPage">

            <Navbar />

            <header className="indianHeader">
                <br /><br />
                <h1>POOJA DHINGRA</h1>
                <p>
                    Explore the world of baking and desserts through the
                    creations of celebrated Indian pastry chef Pooja Dhingra.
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
                                src={`${process.env.REACT_APP_API_URL}/details/file_1705229924818.webp`}
                                alt="Pooja Dhingra"
                                className="recipeImage"
                            />
                        </div>

                        <div className="col-lg-7">
                            <h3>Pooja Dhingra</h3>

                            <p className="recipeDescription">
                                Pooja Dhingra is a celebrated Indian pastry
                                chef and entrepreneur known for her
                                contribution to baking and desserts. She is
                                the founder of Le15 Patisserie, a popular
                                patisserie brand in India. Through her
                                creativity and expertise, she has helped
                                introduce modern French-inspired desserts
                                to Indian audiences.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Signature Dishes */}
                <section className="recipeSection">

                    <div className="recipeHeading">
                        <span>02</span>
                        <h2>Signature Desserts</h2>
                    </div>

                    <p className="recipeDescription">
                        Pooja Dhingra specializes in baking and creating
                        delightful desserts, combining classic techniques
                        with creative flavors and presentation.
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

export default Pooja;