import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const FacultyLogin = () => {
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post('http://localhost:8080/api/auth/faculty', { id, password });
            if (response.status === 200) {
                localStorage.setItem('faculty', JSON.stringify(response.data));
                navigate('/faculty/dashboard');
            }
        } catch (err) {
            setError('Invalid Faculty ID or Password.');
            console.error("Login failed:", err);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Faculty Login</h2>
                <input
                    type="text"
                    placeholder="Faculty ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Submit</button>
                {error && <p style={{ color: 'yellow', marginTop: '15px' }}>{error}</p>}
            </form>
            <Link to="/" style={{ color: 'black', marginTop: '20px', textDecoration: 'none' }}>
                &larr; Back to Home
            </Link>
        </div>
    );
};

export default FacultyLogin;
