import React from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import { Link } from "react-router-dom";
import "./styles/detailings.css";
import "./styles/admin.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Admin() {

    return (
        <div className="adminPage">

            <Navbar />
            <br /><br />
            {/* Page Header */}
            <section className="adminHeader">
                <h1>ADMIN PANEL</h1>
                <p>Manage your Svaadisht website easily.</p>
            </section>

            {/* Admin Content */}
            <main className="container adminContainer">

                {/* Introduction */}
                <div className="adminIntro">
                    <h2>Welcome to Svaadisht Admin</h2>

                    <p>
                        Svaadisht is your gateway to the world of culinary delights.
                        We are passionate about food, cooking, and sharing the joy
                        of exploring different flavors and cuisines.
                        Manage website images and customer reviews from this section.
                    </p>
                </div>

                {/* Admin Options */}
                <div className="row g-4">

                    {/* Upload Card */}
                    <div className="col-12 col-md-6">

                        <div className="adminCard h-100">

                            <div className="adminIcon">
                                <i className="bi bi-cloud-arrow-up"></i>
                            </div>

                            <h3>Manage Uploads</h3>

                            <p>
                                Upload images and other required files
                                to dynamically update the website content.
                            </p>

                            <Link to="/upload" className="adminBtn">
                                Upload Files
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                        </div>

                    </div>

                    {/* Reviews Card */}
                    <div className="col-12 col-md-6">

                        <div className="adminCard h-100">

                            <div className="adminIcon">
                                <i className="bi bi-chat-square-text"></i>
                            </div>

                            <h3>Manage Reviews</h3>

                            <p>
                                View customer feedback and reviews to understand
                                visitor experiences and improve the website.
                            </p>

                            <Link to="/views" className="adminBtn">
                                View Reviews
                                <i className="bi bi-arrow-right"></i>
                            </Link>

                        </div>

                    </div>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default Admin;