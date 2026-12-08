import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./navbar";
import Footer from "./footer.jsx";
import logo from "../images/1.png";
import video from "../images/video.mp4";
import axios from "axios";
import "./styles/about.css";

// Toast Message
const Toast = ({ message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 4000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="aboutToast">
            <span>{message}</span>
            <button onClick={onClose} aria-label="Close notification">
                &times;
            </button>
        </div>
    );
};

// Review Form
const ReviewForm = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        comments: ""
    });

    const [loading, setLoading] = useState(false);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);
    const [toast, setToast] = useState(null);
    const [submissionStatus, setSubmissionStatus] = useState(null);

    const closeToast = useCallback(() => {
        setToast(null);
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
        setReviewSubmitted(false);
        setSubmissionStatus(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = form.name.trim();
        const email = form.email.trim();
        const comments = form.comments.trim();

        if (!name || !email || !comments) {
            setToast("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setToast("Please enter a valid email address.");
            return;
        }

        const apiUrl = process.env.REACT_APP_REVIEW_API_URL
            || (process.env.NODE_ENV === "development"
                ? "http://localhost:5000"
                : process.env.REACT_APP_API_URL);

        if (!apiUrl) {
            const message = "The review service is not configured. Please try again later.";
            setSubmissionStatus({ type: "error", message });
            setToast(message);
            return;
        }

        setLoading(true);
        setSubmissionStatus({ type: "pending", message: "Submitting your review..." });

        try {
            const res = await axios.post(
                `${apiUrl.replace(/\/+$/, "")}/addsubmit`,
                { name, email, comments },
                { timeout: 30000 }
            );
            const message = res.data.emailSent === true
                ? "Thanks for your review!"
                : res.data.msg || "Your review was submitted.";

            setReviewSubmitted(res.data.success === true || res.status === 201);
            setToast(message);
            setSubmissionStatus({
                type: res.data.emailSent === false ? "error" : "success",
                message,
            });
            setForm({ name: "", email: "", comments: "" });
        } catch (err) {
            const message = err.code === "ECONNABORTED"
                ? "The request timed out. Please check the review status before submitting again."
                : err.response?.data?.msg || "Could not submit your review. Please try again.";

            setToast(message);
            setSubmissionStatus({ type: "error", message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form className="reviewForm" onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label htmlFor="reviewName">Your Name</label>
                    <input
                        id="reviewName"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={50}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="reviewEmail">Email Address</label>
                    <input
                        id="reviewEmail"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        maxLength={254}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="reviewComments">Your Review</label>
                    <textarea
                        id="reviewComments"
                        name="comments"
                        rows="5"
                        placeholder="Share your experience with us..."
                        value={form.comments}
                        onChange={handleChange}
                        required
                        minLength={3}
                        maxLength={1000}
                    />
                </div>

                <button
                    type="submit"
                    className="reviewSubmitBtn"
                    disabled={loading || reviewSubmitted}
                >
                    {reviewSubmitted ? "Thanks for your review" : loading ? "Submitting..." : "Submit Review"}
                </button>

                {submissionStatus && (
                    <p
                        className={`reviewSubmissionStatus ${submissionStatus.type}`}
                        role={submissionStatus.type === "error" ? "alert" : "status"}
                        aria-live="polite"
                    >
                        {submissionStatus.message}
                    </p>
                )}
            </form>

            {toast && (
                <Toast
                    message={toast}
                    onClose={closeToast}
                />
            )}
        </>
    );
};

// About Page
function About() {

    return (
        <div className="aboutPage">

            <Navbar />

            {/* Page Heading */}
            <section className="aboutHeader">
              <br /><br />
                <h1>ABOUT SVAADISHT</h1>
                <p>
                    Bringing the joy of food and flavors closer to you.
                </p>
            </section>

            <main className="container aboutContainer">

                {/* Our Story */}
                <section className="aboutStory">

                    <div className="row align-items-center g-4">

                        <div className="col-md-6">
                            <div className="aboutStoryContent">
                                <span className="aboutLabel">OUR STORY</span>

                                <h2>
                                    A World of Flavors, One Destination
                                </h2>

                                <p>
                                    Svaadisht is your gateway to the world of
                                    culinary delights. We are passionate about
                                    food and bringing people closer to different
                                    cuisines, recipes, and cooking traditions.
                                </p>

                                <p>
                                    From traditional favorites to international
                                    delicacies, our goal is to make exploring
                                    food simple, enjoyable, and inspiring.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 text-center">
                            <div className="aboutLogoBox">
                                <img
                                    src={logo}
                                    alt="Svaadisht Logo"
                                    className="aboutLogo"
                                />
                            </div>
                        </div>

                    </div>

                </section>

                {/* Review and Video */}
                <section className="aboutFeatures">

                    <div className="row g-4">

                        {/* Review Form */}
                        <div className="col-lg-6">

                            <div className="aboutCard h-100">

                                <span className="aboutLabel">
                                    YOUR FEEDBACK
                                </span>

                                <h2>Leave a Review</h2>

                                <p className="aboutCardText">
                                    We would love to hear from you. Share your
                                    thoughts and help us improve your experience.
                                </p>

                                <ReviewForm />

                            </div>

                        </div>

                        {/* Video Section */}
                        <div className="col-lg-6">

                            <div className="aboutCard h-100">

                                <span className="aboutLabel">
                                    GET TO KNOW US
                                </span>

                                <h2>Watch Our Story</h2>

                                <p className="aboutCardText">
                                    Take a look at our world of food, flavors,
                                    and culinary inspiration.
                                </p>

                                <div className="aboutVideoBox">
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        controls
                                        playsInline
                                    >
                                        <source
                                            src={video}
                                            type="video/mp4"
                                        />
                                        Your browser does not support video playback.
                                    </video>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default About;