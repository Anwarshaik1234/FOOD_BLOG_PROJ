import React, { useEffect, useState } from "react";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import "./styles/detailings.css";
import "./styles/views.css";
import axios from "axios";

function Views() {

    const [review, setReview] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Reviews
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}/getrev`)
            .then((res) => {
                setReview(res.data.revdata || []);
            })
            .catch((err) => {
                console.log(err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    // Delete Review
    const del = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmDelete) return;

        axios.delete(`${process.env.REACT_APP_API_URL}/deleterev/${id}`)
            .then(() => {
                setReview((prev) =>
                    prev.filter((item) => item._id !== id)
                );

                alert("Review deleted successfully!");
            })
            .catch((err) => {
                console.log(err);
                alert("Unable to delete review. Please try again.");
            });
    };

    return (
        <div className="viewsPage">

            <Navbar />

            {/* Page Header */}
            <section className="viewsHeader">
                <br /><br />
                <h1>REVIEWS AND VIEWS</h1>
                <p>What our visitors say about Svaadisht</p>
            </section>

            {/* Reviews Table */}
            <main className="container viewsContainer">

                <div className="viewsCard">

                    <div className="viewsCardHeading">
                        <div>
                            <h2>Customer Reviews</h2>
                            <p>Read feedback shared by our visitors.</p>
                        </div>

                        <span className="reviewCount">
                            {review.length} Reviews
                        </span>
                    </div>

                    <div className="table-responsive">

                        <table className="table reviewsTable">

                            <thead>
                                <tr>
                                    <th>S.No</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Comments</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="tableMessage">
                                            Loading reviews...
                                        </td>
                                    </tr>
                                ) : review.length > 0 ? (

                                    review.map((rev, index) => (
                                        <tr key={rev._id}>

                                            <td>{index + 1}</td>

                                            <td className="reviewName">
                                                {rev.name}
                                            </td>

                                            <td>{rev.email}</td>

                                            <td className="reviewComment">
                                                {rev.comments}
                                            </td>

                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => del(rev._id)}
                                                    className="deleteBtn"
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>
                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="5" className="tableMessage">
                                            No reviews available yet.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default Views;