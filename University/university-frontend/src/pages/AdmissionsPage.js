import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AdmissionsPage.css'; // We will create this CSS file next

const AdmissionsPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        mobileNumber: '',
        course: ''
    });
    const [showThankYou, setShowThankYou] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/admissions/register', formData);
            setShowThankYou(true); // Show the thank you popup
            setFormData({ fullName: '', email: '', mobileNumber: '', course: '' }); // Reset form
        } catch (error) {
            alert('There was an error submitting your application. Please try again.');
            console.error(error);
        }
    };

    return (
        <div className="admissions-body">
            <header>
                <div className="navbar">
                    <div className="logo">
                        <Link to="/">
                            <img src="/logo.png" alt="MRU Logo" />
                        </Link>
                    </div>
                    <div className="nav-links">
                        <ul>
                            <li><Link to="/">Back to Home</Link></li>
                        </ul>
                    </div>
                </div>
            </header>

            <main className="admissions-main-content">
                <div className="admissions-left-panel">
                    {/* You can add content here if you want, like in your original HTML */}
                </div>

                <div className="admission-form-container">
                    <h2>Enter Details</h2>
                    <form id="admissionsForm" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="fullName">Enter Name *</label>
                            <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your Full Name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Enter Email Address *</label>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="mobileNumber">Enter Mobile Number *</label>
                            <input type="tel" id="mobileNumber" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="Enter Mobile Number" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="course">Select Course *</label>
                            <select id="course" name="course" value={formData.course} onChange={handleChange} required>
                                <option value="">Select Course *</option>
                                <option value="B.Tech">B.Tech</option>
                                <option value="M.Tech">M.Tech</option>
                                <option value="MBA">MBA</option>
                            </select>
                        </div>
                        <button type="submit">Register</button>
                    </form>
                </div>
            </main>

            {showThankYou && (
                <div className="modal">
                    <div className="modal-content">
                        <span className="close-button" onClick={() => setShowThankYou(false)}>&times;</span>
                        <h2>Thank You!</h2>
                        <p>Your admission application has been received. We will contact you shortly.</p>
                        <button onClick={() => setShowThankYou(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};
export default AdmissionsPage;