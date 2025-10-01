import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Alumni.css'; // A new, dedicated CSS file for the alumni section

const AlumniLoginPage = () => {
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/alumni/login', { id, password });
            if (response.status === 200) {
                localStorage.setItem('alumni', JSON.stringify(response.data));
                navigate('/alumni/dashboard');
            }
        } catch (err) {
            setError(err.response?.data || 'Invalid Credentials');
        }
    };

    return (
        <div className="alumni-container">
            <form className="alumni-form" onSubmit={handleLogin}>
                <h2>Alumni Network</h2>
                <input type="text" placeholder="Roll Number" value={id} onChange={(e) => setId(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
                {error && <p className="error-message">{error}</p>}
                <p className="register-link">
                    Not a member yet? <Link to="/alumni-register">Register Here</Link>
                </p>
            </form>
            <Link to="/" className="back-link">&larr; Back to Home</Link>
        </div>
    );
};

export default AlumniLoginPage;
