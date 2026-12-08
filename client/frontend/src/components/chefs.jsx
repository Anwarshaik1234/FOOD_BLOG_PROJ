import React from "react";
import { Link } from "react-router-dom";
import "./styles/chefs.css";
import "./styles/detailings.css";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";

const chefs = [
    {
        name: "Sanjeev Kapoor",
        image: "file_1705229617670.webp",
        description:
            "Sanjeev Kapoor is an iconic Indian chef who revolutionized Indian cooking with his passion and innovative recipes.",
        link: "/sanjeev",
    },
    {
        name: "Vikas Khanna",
        image: "file_1705229691364.webp",
        description:
            "Vikas Khanna is a Michelin-starred chef, cookbook author, restaurateur, and humanitarian known worldwide.",
        link: "/vikas",
    },
    {
        name: "Jamie Oliver",
        image: "file_1705229784927.webp",
        description:
            "Jamie Oliver is a renowned British chef, cookbook author, and advocate for healthier eating.",
        link: "/jamie",
    },
    {
        name: "Gordon Ramsay",
        image: "file_1705229852932.webp",
        description:
            "Gordon Ramsay is a world-famous chef and television personality known for his culinary expertise.",
        link: "/gordon",
    },
    {
        name: "Pooja Dhingra",
        image: "file_1705229924818.webp",
        description:
            "Pooja Dhingra is a celebrated Indian pastry chef and entrepreneur known for her expertise in desserts.",
        link: "/pooja",
    },
    {
        name: "Ranveer Brar",
        image: "file_1705230015954.avif",
        description:
            "Ranveer Brar is a popular Indian chef, television personality, and author known for his creative cooking.",
        link: "/ranveer",
    },
    {
        name: "Yannick Alléno",
        image: "file_1705230110160.jpg",
        description:
            "Yannick Alléno is a renowned French chef recognized for his innovative techniques and modern French cuisine.",
        link: "/yannick",
    },
    {
        name: "Clare Smyth",
        image: "file_1705230208761.webp",
        description:
            "Clare Smyth is an acclaimed British chef known for her exceptional cooking and fine-dining experience.",
        link: "/clare",
    },
];

function Chefs() {
    return (
        <div className="chefsPage">
            <Navbar />

            <section className="chefsSection">
                <div className="container">
                    <br /><br /><br />

                    <div className="chefsHeading">
                        <h1 className="chefs">OUR CHEFS</h1>
                        <p>
                            Meet talented chefs from around the world and
                            explore their culinary creativity and expertise.
                        </p>
                    </div>

                    <div className="row g-4">
                        {chefs.map((chef) => (
                            <div
                                className="col-12 col-sm-6 col-lg-3"
                                key={chef.name}
                            >
                                <div className="card chefCard h-100">
                                    <img
                                        src={`${process.env.REACT_APP_API_URL}/details/${chef.image}`}
                                        className="card-img-top chefImage"
                                        alt={chef.name}
                                    />

                                    <div className="card-body">
                                        <h5 className="card-title">
                                            {chef.name}
                                        </h5>

                                        <p className="card-text">
                                            {chef.description}
                                        </p>

                                        <Link
                                            to={chef.link}
                                            className="btn chefBtn"
                                        >
                                            View
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Chefs;

