
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AlumniDashboard.css';

const AlumniDashboard = () => {
    const [alumni, setAlumni] = useState(null);
    const [activeView, setActiveView] = useState('profile');
    const navigate = useNavigate();

    // Function to refresh alumni data from localStorage
    const refreshAlumniData = useCallback(() => {
        const storedAlumni = localStorage.getItem('alumni');
        if (storedAlumni) {
            setAlumni(JSON.parse(storedAlumni));
        } else {
            navigate('/alumni-login');
        }
    }, [navigate]);

    useEffect(() => {
        refreshAlumniData();
    }, [refreshAlumniData]);

    const handleLogout = () => {
        localStorage.removeItem('alumni');
        navigate('/alumni-login');
    };

    if (!alumni) return <div>Loading...</div>;

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>{alumni.name}</h2>
                    <p>{alumni.rollNo}</p>
                </div>
                <nav className="alumni-nav">
                    <button onClick={() => setActiveView('profile')} className={activeView === 'profile' ? 'active' : ''}>My Profile</button>
                    <button onClick={() => setActiveView('members')} className={activeView === 'members' ? 'active' : ''}>Members</button>
                </nav>
                <button onClick={handleLogout} className="logout-button">Logout</button>
            </aside>
            <main className="main-content">
                <div className="view-container">
                    {activeView === 'profile' && <ProfileView initialAlumni={alumni} onUpdateSuccess={refreshAlumniData} />}
                    {activeView === 'members' && <MembersView />}
                </div>
            </main>
        </div>
    );
};

// --- UPDATED ProfileView with Edit Functionality ---
const ProfileView = ({ initialAlumni, onUpdateSuccess }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(initialAlumni);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:8080/api/alumni/profile/${initialAlumni.rollNo}`, formData);
            localStorage.setItem('alumni', JSON.stringify(response.data)); // Update localStorage
            onUpdateSuccess(); // Refresh state in parent component
            setIsEditing(false); // Exit edit mode
            alert("Profile updated successfully!");
        } catch (error) {
            alert("Failed to update profile.");
            console.error(error);
        }
    };

    if (isEditing) {
        return (
            <div>
                <h3>Edit My Profile</h3>
                <form onSubmit={handleUpdate} className="profile-form">
                    <div className="form-group"><label>Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} /></div>
                    <div className="form-group"><label>Email</label><input type="email" name="email" value={formData.email} onChange={handleChange} /></div>
                    <div className="form-group"><label>Phone</label><input type="text" name="phoneNo" value={formData.phoneNo} onChange={handleChange} /></div>
                    <div className="form-group"><label>Current Location</label><input type="text" name="currentLocation" value={formData.currentLocation} onChange={handleChange} /></div>
                    <div className="form-group"><label>Current Profession</label><input type="text" name="currentProfession" value={formData.currentProfession} onChange={handleChange} /></div>
                    <div className="form-actions">
                        <button type="submit" className="save-btn">Save Changes</button>
                        <button type="button" onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div>
            <h3>My Profile</h3>
            <div className="profile-details">
                <p><strong>Name:</strong> {initialAlumni.name}</p>
                <p><strong>Roll No:</strong> {initialAlumni.rollNo}</p>
                <p><strong>Email:</strong> {initialAlumni.email}</p>
                <p><strong>Phone:</strong> {initialAlumni.phoneNo}</p>
                <p><strong>Year of Passing:</strong> {initialAlumni.yearOfPassing}</p>
                <p><strong>Department:</strong> {initialAlumni.department}</p>
                <p><strong>School:</strong> {initialAlumni.school}</p>
                <p><strong>Current Location:</strong> {initialAlumni.currentLocation || 'Not provided'}</p>
                <p><strong>Current Profession:</strong> {initialAlumni.currentProfession || 'Not provided'}</p>
            </div>
            <button onClick={() => setIsEditing(true)} className="update-btn">Update Profile</button>
        </div>
    );
};

const MembersView = () => {
    const [members, setMembers] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:8080/api/alumni/members')
            .then(res => setMembers(res.data))
            .catch(err => console.error("Could not fetch members", err));
    }, []);

    return (
        <div>
            <h3>Alumni Members</h3>
            <table className="user-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Passing Year</th>
                        <th>Location</th>
                        <th>Profession</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map(m => (
                        <tr key={m.rollNo}>
                            <td>{m.name}</td>
                            <td>{m.yearOfPassing}</td>
                            <td>{m.currentLocation}</td>
                            <td>{m.currentProfession}</td>
                            <td>{m.phoneNo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AlumniDashboard;
