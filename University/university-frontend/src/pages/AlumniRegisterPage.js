import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Alumni.css';

const AlumniRegisterPage = () => {
    const [formData, setFormData] = useState({});
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/alumni/register', formData);
            setMessage('Registration successful! Please wait for admin approval to log in.');
            setTimeout(() => navigate('/alumni-login'), 3000);
        } catch (err) {
            setMessage(err.response?.data || 'Registration failed.');
        }
    };

    return (
        <div className="alumni-container">
            <form className="alumni-form register-form" onSubmit={handleSubmit}>
                <h2>Alumni Registration</h2>
                <input name="name" placeholder="Name" onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
                <input name="phoneNo" placeholder="Phone Number" onChange={handleChange} required />
                <input name="rollNo" placeholder="Roll Number" onChange={handleChange} required />
                <input name="yearOfPassing" type="number" placeholder="Year of Passing" onChange={handleChange} required />
                <input name="department" placeholder="Department" onChange={handleChange} required />
                <input name="school" placeholder="School" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <input name="currentLocation" placeholder="Current Location (Optional)" onChange={handleChange} />
                <input name="currentProfession" placeholder="Current Profession (Optional)" onChange={handleChange} />
                <button type="submit">Register</button>
                {message && <p className="message">{message}</p>}
            </form>
            <Link to="/alumni-login" className="back-link">&larr; Back to Login</Link>
        </div>
    );
};

export default AlumniRegisterPage;
