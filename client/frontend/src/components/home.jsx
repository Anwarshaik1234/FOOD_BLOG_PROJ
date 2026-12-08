import React from 'react';
import { Link } from 'react-router-dom';

import Navbar from "./navbar.jsx";
import Footer from './footer.jsx';

import './styles/home.css';
import './styles/detailings.css';

import rbur from '../images/rbur.png';
import food from '../images/eat.webp';
import pancake from '../images/pancake.webp';
import veg from '../images/vegies.jpg';
import chicken from '../images/chikki.jpg';
import sweet from '../images/cremy.jpg';
import burger from '../images/cb.jpg';


function Home() {

    return (
        <div className="homePage">

            {/* Navbar */}
            <Navbar />

            {/* Hero Section */}
            <div className="container-fluid box">

                <div className="row mt-3">

                    <div className="col-lg-6">

                        <h1>A Feast for Every Food Lover</h1>

                        <p style={{ color: "white" }}>
                            Discover the dishes, cultures, and culinary
                            stories that bring people together.
                        </p>

                        <Link to="/cuisines">
                            <button className="enterBtn">
                                Explore
                            </button>
                        </Link>

                    </div>

                    <div className="col-lg-6">

                        <img
                            src={rbur}
                            alt="Delicious Burger"
                            className="img-fluid rotate"
                        />

                    </div>

                </div>

            </div>


            {/* Origin of Food */}
            <div className="container-fluid">

                <div className="row align-items-center">

                    <h1 className="text-center heading">
                        Origin of Food
                    </h1>

                    <div className="col-lg-8">

                        <p>
                            Food has been a central part of human life
                            for centuries. It's not just a source of
                            nourishment but also a cultural and social
                            experience. The art of cooking and the variety
                            of dishes available around the world are a
                            testament to our creativity and culinary
                            traditions.
                        </p>

                        <p>
                            From traditional family recipes passed down
                            through generations to modern fusion cuisine,
                            food is an ever-evolving story. It connects
                            people, transcends borders, and evokes
                            powerful emotions.
                        </p>

                        <p>
                            Join us on a culinary journey to explore the
                            world of flavors, ingredients, and techniques.
                            Whether you're an aspiring chef or a food
                            enthusiast, there's always something new to
                            discover in the world of food.
                        </p>

                        <p>
                            Food is sourced, processed and sold in
                            different ways. Our food has to be grown,
                            reared or caught. The food is then processed
                            in different ways. Finally, the food is sold
                            to the public through different methods such
                            as markets, supermarkets, online retailers,
                            restaurants and cafes.
                        </p>

                    </div>

                    <div className="col-lg-4">

                        <div className="card cardDesign">

                            <img
                                src={food}
                                className="card-img-top"
                                alt="Delicious Food"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    Explore the delicious world of food
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Discover New Tastes */}
            <div className="container-fluid">

                <div className="row">

                    <div className="col-lg-12">

                        <h2 className="text-center heading">
                            Discover New Tastes
                        </h2>

                        <p>
                            Food is more than just sustenance, it's a
                            journey, an adventure, a cultural expression,
                            and a universal language. The greatness of
                            food lies in its ability to connect people,
                            evoke memories, and transport us to distant
                            lands through taste and aroma.
                        </p>

                        <p>
                            From the sizzle of street food stalls in
                            bustling markets to the elegance of fine
                            dining, food offers an array of experiences.
                            It's the heart of celebrations, the centerpiece
                            of family gatherings, and the catalyst for
                            friendships.
                        </p>

                        <p>
                            At Svaadisht, we celebrate the greatness of
                            food by exploring cuisines, sharing recipes,
                            and showcasing talented chefs. Join us on this
                            culinary journey to discover the rich tapestry
                            of flavors, ingredients, and cultures that
                            make food an extraordinary part of our lives.
                        </p>


                        <h2 className="text-center heading">
                            Food is Art
                        </h2>

                        <p>
                            Not all arts are meant to be on a page; some
                            are meant to be on your plates too. The concept
                            of food as art has gained significant traction
                            in recent years. Beyond its traditional role
                            as sustenance, food has become a canvas for
                            creativity, innovation, and self-expression.
                        </p>

                        <p>
                            In the fascinating world of food as art,
                            culinary professionals and enthusiasts push
                            the boundaries of taste, presentation, and
                            imagination. Chefs experiment with ingredients,
                            flavors, and textures to create unique dining
                            experiences.
                        </p>

                    </div>

                </div>

            </div>


            {/* Food Art Section */}
            <div className="container-fluid">

                <div className="row align-items-center">

                    <div className="col-lg-4">

                        <div className="card cardDesign">

                            <img
                                src={pancake}
                                className="card-img-top"
                                alt="Delicious Pancake"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    Beautifully presented food creations
                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="col-lg-8">

                        <h3>Aesthetic Presentation</h3>

                        <p>
                            Food as Art - Not all arts are meant to be
                            on the page, some are meant to be on your
                            plates too. Food has become a canvas for
                            creativity, innovation, and self-expression.
                            Chefs experiment with ingredients, flavors,
                            and textures to create unique dining
                            experiences.
                        </p>

                        <p>
                            <b>Visual Appeal:</b> Presentation techniques
                            and plating styles can elevate a meal from
                            nourishment to an aesthetic masterpiece.
                            Chefs use colors, textures, and arrangement
                            to make dishes visually stunning.
                        </p>

                        <p>
                            <b>Food Pairing and Fusion:</b> Chefs
                            experiment with unusual food pairings and
                            fusion cuisine, creating exciting and
                            unexpected flavor combinations.
                        </p>

                        <p>
                            <b>Food Artistry:</b> Culinary artists are
                            taking food presentation to new heights,
                            crafting intricate and visually stunning
                            dishes.
                        </p>

                        <p>
                            <b>Ancient Grains and Heritage Ingredients:</b>
                            Ancient grains like quinoa and heritage
                            ingredients add diversity and nutritional
                            value to our diets.
                        </p>

                        <p>
                            Food is a universal language that transcends
                            borders, cultures, and languages. It brings
                            people together and serves as a symbol of
                            identity, tradition, and heritage.
                        </p>

                        <p>
                            Familiar and favorite dishes have the power
                            to evoke deep emotions, connecting us to
                            cherished memories and a sense of comfort.
                        </p>

                        <p>
                            Tasty food is often a cornerstone of cultural
                            identity, carrying with it the traditions and
                            heritage of a people. A well-balanced diet
                            that includes a variety of delicious,
                            nutritious foods can improve our overall
                            quality of life.
                        </p>

                    </div>

                </div>

            </div>


            {/* Food is Treasure */}
            <div className="container-fluid">

                <div className="row align-items-center">

                    <div className="col-lg-8">

                        <h2 className="text-center heading">
                            Food is Treasure
                        </h2>

                        <p>
                            <b>Aesthetic Presentation:</b> Vegetables,
                            often referred to as veggies, are an
                            indispensable part of our diet, known for
                            their nutritional value and culinary
                            versatility.
                        </p>

                        <p>
                            These colorful and vibrant plant-based foods
                            provide essential vitamins, minerals, fiber,
                            and antioxidants. From leafy greens like
                            spinach and kale to roasted root vegetables,
                            they offer an array of tastes and textures.
                        </p>

                        <p>
                            <b>Visual Appeal:</b> Presentation techniques
                            and plating styles can elevate a meal from
                            nourishment to an aesthetic masterpiece.
                        </p>

                        <p>
                            <b>Food Pairing and Fusion:</b> Vegetables
                            add depth and character to countless culinary
                            creations, from garden-fresh salads to hearty
                            stews and savory stir-fries.
                        </p>

                        <p>
                            <b>Food Artistry:</b> Culinary artists are
                            taking food presentation to new heights,
                            crafting intricate and visually stunning
                            dishes.
                        </p>

                        <p>
                            <b>Ancient Grains and Heritage Ingredients:</b>
                            Ancient grains and heritage ingredients add
                            diversity and nutritional value to our diets.
                        </p>

                        <p>
                            Food is a universal language that transcends
                            borders, cultures, and languages. It brings
                            people together and showcases the diversity
                            of our world.
                        </p>

                        <p>
                            Embracing vegetables contributes to a balanced
                            diet and celebrates the diversity of nature's
                            offerings. They are a source of endless
                            exploration, culinary inspiration, and
                            wholesome living.
                        </p>

                    </div>


                    <div className="col-lg-4">

                        <div className="card cardDesign">

                            <img
                                src={veg}
                                className="card-img-top"
                                alt="Fresh Vegetables"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    Fresh and healthy vegetables
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Delicious Creations */}
            <div className="container-fluid">

                <div className="row">

                    <h2 className="text-center heading">
                        Delicious Creations
                    </h2>


                    <div className="col-lg-4 col-md-6">

                        <div className="card cardDesign">

                            <img
                                src={chicken}
                                className="card-img-top"
                                alt="Delicious Chikki"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    The spice that makes you smile
                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="col-lg-4 col-md-6">

                        <div className="card cardDesign">

                            <img
                                src={sweet}
                                className="card-img-top"
                                alt="Delicious Creamy Dessert"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    The sweet that attracts your eyes
                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="col-lg-4 col-md-6">

                        <div className="card cardDesign">

                            <img
                                src={burger}
                                className="card-img-top"
                                alt="Delicious Burger"
                            />

                            <div className="card-body">

                                <p className="card-text">
                                    A fountain of tastes
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Footer */}
            <Footer />

        </div>
    );
}

export default Home;
