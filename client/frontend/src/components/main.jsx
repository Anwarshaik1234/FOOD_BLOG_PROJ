import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar";
import "./styles/detailings.css";
import "./styles/mainpage.css";
import Footer from "./footer.jsx";

function Main() {

    const slides = [
        {
            title: "Discover the Origins of Food",
            description: "Explore the stories, traditions, and history behind the food we enjoy.",
            button: "Explore Food",
            link: "/home",
            image: "bg-img-1"
        },
        {
            title: "Explore World Cuisines",
            description: "Discover delicious dishes and unique flavors from around the world.",
            button: "Explore Cuisines",
            link: "/cuisines",
            image: "bg-img-2"
        },
        {
            title: "Meet Famous Chefs",
            description: "Get inspired by renowned chefs and their signature culinary creations.",
            button: "Explore Chefs",
            link: "/chefs",
            image: "bg-img-3"
        }
    ];

    return (
        <div className="mainPage">

            <Navbar />

            <div
                id="mainCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="4000"
            >

                {/* Carousel Indicators */}
                <div className="carousel-indicators">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.title}
                            type="button"
                            data-bs-target="#mainCarousel"
                            data-bs-slide-to={index}
                            className={index === 0 ? "active" : ""}
                            aria-current={index === 0 ? "true" : undefined}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Carousel Slides */}
                <div className="carousel-inner">

                    {slides.map((slide, index) => (
                        <div
                            className={`carousel-item carousel-image ${slide.image} ${
                                index === 0 ? "active" : ""
                            }`}
                            key={slide.title}
                        >

                            <div className="carousel-overlay">

                                <div className="carousel-content">

                                    <span className="carousel-subtitle">
                                        SVAADISHT FOOD FESTIVAL
                                    </span>

                                    <h1>{slide.title}</h1>

                                    <p>{slide.description}</p>

                                    <Link
                                        to={slide.link}
                                        className="carousel-btn"
                                    >
                                        {slide.button}
                                        <span className="carousel-arrow">→</span>
                                    </Link>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

                {/* Previous Button */}
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#mainCarousel"
                    data-bs-slide="prev"
                    aria-label="Previous slide"
                >
                    <span
                        className="carousel-control-prev-icon"
                        aria-hidden="true"
                    />
                </button>

                {/* Next Button */}
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#mainCarousel"
                    data-bs-slide="next"
                    aria-label="Next slide"
                >
                    <span
                        className="carousel-control-next-icon"
                        aria-hidden="true"
                    />
                </button>

            </div>

            <Footer/>
        </div>
    );
}

export default Main;