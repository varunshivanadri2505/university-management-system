// ACTION: Replace the content of src/pages/FacultyDashboard.js with this.

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './FacultyDashboard.css'; // Your existing CSS

const FacultyDashboard = () => {
    const [faculty, setFaculty] = useState(null);
    const [activeView, setActiveView] = useState('profile'); // Default to profile
    const navigate = useNavigate();

    useEffect(() => {
        const storedFaculty = localStorage.getItem('faculty');
        if (storedFaculty) {
            setFaculty(JSON.parse(storedFaculty));
        } else {
            navigate('/faculty-login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('faculty');
        navigate('/faculty-login');
    };

    if (!faculty) return <div>Loading...</div>;

    const renderView = () => {
        switch (activeView) {
            case 'profile':
                return <ProfileView faculty={faculty} />;
            case 'timetable':
                // The timetable is a JSON string, so we need to parse it
                const timetableData = faculty.timetable ? JSON.parse(faculty.timetable) : [];
                return <TimeTableView timetable={timetableData} />;
            case 'viewStudents':
                return <ViewStudentsView department={faculty.department} />;
            case 'postAssignment':
                return <PostAssignmentView department={faculty.department} />;
            default:
                return <ProfileView faculty={faculty} />;
        }
    };

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>{faculty.name}</h2>
                    <p>{faculty.id} | {faculty.department}</p>
                </div>
                <nav className="faculty-nav">
                    {/* --- UPDATED NAV --- */}
                    <button onClick={() => setActiveView('profile')} className={activeView === 'profile' ? 'active' : ''}>My Profile</button>
                    <button onClick={() => setActiveView('timetable')} className={activeView === 'timetable' ? 'active' : ''}>My Timetable</button>
                    <button onClick={() => setActiveView('viewStudents')} className={activeView === 'viewStudents' ? 'active' : ''}>View Students</button>
                    <button onClick={() => setActiveView('postAssignment')} className={activeView === 'postAssignment' ? 'active' : ''}>Post Assignment</button>
                </nav>
                <button onClick={handleLogout} className="logout-button">Logout</button>
            </aside>
            <main className="main-content">
                <div className="view-container">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

// --- NEW PROFILE VIEW ---
const ProfileView = ({ faculty }) => (
    <div>
        <h3>Faculty Profile</h3>
        <div className="profile-details">
            <p><strong>ID:</strong> {faculty.id}</p>
            <p><strong>Name:</strong> {faculty.name}</p>
            <p><strong>Department:</strong> {faculty.department}</p>
        </div>
    </div>
);

// --- NEW TIMETABLE VIEW ---
const TimeTableView = ({ timetable }) => (
    <div>
        <h3>My Timetable</h3>
        <table className="user-table">
            <thead>
                <tr>
                    <th>Day</th>
                    <th>Time</th>
                    <th>Subject</th>
                </tr>
            </thead>
            <tbody>
                {timetable && timetable.length > 0 ? (
                    timetable.map((slot, index) => (
                        <tr key={index}>
                            <td>{slot.day}</td>
                            <td>{slot.time}</td>
                            <td>{slot.subject}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="3">No timetable assigned yet.</td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
);


// --- Fully implemented ViewStudentsView and PostAssignmentView ---
const ViewStudentsView = ({ department }) => {
    const [students, setStudents] = useState([]);
    const [attendances, setAttendances] = useState({});

    useEffect(() => {
        axios.get(`http://localhost:8080/api/faculty/students/${department}`)
            .then(res => {
                setStudents(res.data);
                const initialAttendances = {};
                res.data.forEach(s => {
                    initialAttendances[s.rollNo] = s.currentSemesterAttendance;
                });
                setAttendances(initialAttendances);
            })
            .catch(err => console.error(err));
    }, [department]);

    const handleAttendanceChange = (rollNo, value) => {
        setAttendances(prev => ({ ...prev, [rollNo]: value }));
    };

    const handleUpdateAttendance = (rollNo) => {
        const attendance = attendances[rollNo];
        axios.put(`http://localhost:8080/api/faculty/students/${rollNo}/attendance`, { attendance: parseInt(attendance) })
            .then(() => alert(`Attendance for ${rollNo} updated!`))
            .catch(err => alert(`Failed to update attendance for ${rollNo}`));
    };

    return (
        <div className="student-list">
            <h3>Students in {department}</h3>
            <table>
                <thead>
                    <tr>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Attendance (%)</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.rollNo}>
                            <td>{student.rollNo}</td>
                            <td>{student.name}</td>
                            <td>
                                <input
                                    type="number"
                                    className="attendance-input"
                                    value={attendances[student.rollNo] || ''}
                                    onChange={(e) => handleAttendanceChange(student.rollNo, e.target.value)}
                                />
                            </td>
                            <td>
                                <button id="update" onClick={() => handleUpdateAttendance(student.rollNo)}>Update</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const PostAssignmentView = ({ department }) => {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8080/api/faculty/assignments', { title, department })
            .then(() => {
                setMessage(`Assignment "${title}" posted for ${department} department.`);
                setTitle('');
            })
            .catch(() => setMessage('Failed to post assignment.'));
    };

    return (
        <div>
            <h3>Post New Assignment</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Assignment Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <input type="text" value={department} disabled />
                </div>
                <button id="post" type="submit">Post Assignment</button>
            </form>
            {message && <p style={{ marginTop: '15px' }}>{message}</p>}
        </div>
    );
};


export default FacultyDashboard;
