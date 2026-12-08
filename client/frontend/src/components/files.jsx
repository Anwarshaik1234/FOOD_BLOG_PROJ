import React, { useState } from "react";
import Navbar from "./navbar.jsx";
import "./styles/detailings.css";
import "./styles/upload.css";
import axios from "axios";
import "bootstrap-icons/font/bootstrap-icons.css";

function UploadItems() {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0] || null);
        setMessage("");
    };

    const uploadFiles = async (e) => {
        e.preventDefault();

        if (!file) {
            setMessage("Please select a file before uploading.");
            setMessageType("error");
            return;
        }

        const formdata = new FormData();
        formdata.append("file", file);

        setLoading(true);
        setMessage("");

        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/uploaddata`,
                formdata
            );

            setMessage(res.data.msg || "File uploaded successfully!");
            setMessageType("success");
            setFile(null);

            // Clear the file input after successful upload
            e.target.reset();

        } catch (err) {
            console.log(err);

            setMessage(
                err.response?.data?.msg || "File upload failed. Please try again."
            );
            setMessageType("error");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="uploadPage">

            <Navbar />
            <br /><br />
            {/* Page Header */}
            <section className="uploadHeader">
                <h1>UPLOAD FILES</h1>
                <p>Upload and manage your food images easily.</p>
            </section>

            {/* Upload Section */}
            <main className="container uploadContainer">

                <div className="uploadCard">

                    <div className="uploadIcon">
                        <i className="bi bi-cloud-arrow-up"></i>
                    </div>

                    <h2>Upload Your File</h2>

                    <p className="uploadDescription">
                        Select an image from your device and upload it
                        to Svaadisht.
                    </p>

                    <form onSubmit={uploadFiles}>

                        <div className="fileInputBox">

                            <label htmlFor="fileUpload">
                                <i className="bi bi-image"></i>
                                <span>Choose a file</span>
                            </label>

                            <input
                                id="fileUpload"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                            />

                            <p className="selectedFile">
                                {file
                                    ? `Selected: ${file.name}`
                                    : "No file selected"}
                            </p>

                        </div>

                        <button
                            type="submit"
                            className="uploadBtn"
                            disabled={loading}
                        >
                            {loading ? "Uploading..." : "Upload File"}
                        </button>

                    </form>

                    {message && (
                        <div className={`uploadMessage ${messageType}`}>
                            {message}
                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}

export default UploadItems;