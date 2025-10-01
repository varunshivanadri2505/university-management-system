
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './StudentDashboard.css';

// --- Main Dashboard Component ---
const StudentDashboard = () => {
    const [student, setStudent] = useState(null);
    const [activeView, setActiveView] = useState('profile');
    const navigate = useNavigate();

    useEffect(() => {
        const storedStudent = localStorage.getItem('student');
        if (storedStudent) {
            setStudent(JSON.parse(storedStudent));
        } else {
            navigate('/student-login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('student');
        navigate('/student-login');
    };

    if (!student) return <div>Loading...</div>;

    const renderView = () => {
        switch (activeView) {
            case 'profile': return <ProfileView student={student} />;
            case 'attendance': return <AttendanceView student={student} />;
            case 'result': return <ResultView student={student} />;
            case 'assignments': return <AssignmentsView student={student} />;
            case 'course': return <CourseView student={student} />;
            case 'fee': return <FeeView />;
            case 'abc': return <AbcIdView />;
            case 'complaints': return <ComplaintView student={student} />;
            default: return <ProfileView student={student} />;
        }
    };

    const navItems = [
        { id: 'profile', label: 'Profile' },
        { id: 'attendance', label: 'Attendance' },
        { id: 'result', label: 'Result' },
        { id: 'assignments', label: 'Assignments' },
        { id: 'course', label: 'Course' },
        { id: 'fee', label: 'Fee Details' },
        { id: 'abc', label: 'ABC ID' },
        { id: 'complaints', label: 'Complaints' },
    ];

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>{student.name}</h2>
                    <p>{student.rollNo}</p>
                </div>
                <nav className="nav-grid">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-button ${activeView === item.id ? 'active' : ''}`}
                            onClick={() => setActiveView(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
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

// --- View Components ---

const ProfileView = ({ student }) => (
    <>
        <h3>My Profile</h3>
        <div className="profile-details">
            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Roll No:</strong> {student.rollNo}</p>
            <p><strong>Email ID:</strong> {student.email}</p>
            <p><strong>Phone No:</strong> {student.phoneNo}</p>
            <p><strong>Gender:</strong> {student.gender}</p>
            <p><strong>School:</strong> {student.school}</p>
            <p><strong>Department:</strong> {student.department}</p>
        </div>
    </>
);

const AttendanceView = ({ student }) => {
    const getAttendanceMessage = () => {
        const attendance = student.currentSemesterAttendance;
        if (attendance < 65) {
            return <p style={{ color: 'red', fontWeight: 'bold' }}>Below 65%: Student will be detained and must pay a condonation fee.</p>;
        } else if (attendance >= 65 && attendance <= 75) {
            return <p style={{ color: 'orange', fontWeight: 'bold' }}>65% – 75%: Borderline case; must attend all classes regularly.</p>;
        } else {
            return <p style={{ color: 'green', fontWeight: 'bold' }}>Above 75%: Good attendance, keep it up!</p>;
        }
    };

    return (
        <>
            <h3>Attendance</h3>
            <p><strong>Current Semester Attendance:</strong> {student.currentSemesterAttendance}%</p>
            {getAttendanceMessage()}
        </>
    );
};

const ResultView = ({ student }) => (
    <>
        <h3>Result</h3>
        <p><strong>Current CGPA:</strong> {student.currentCgpa}</p>
    </>
);

const AssignmentsView = ({ student }) => {
    const [assignments, setAssignments] = useState([]);
    useEffect(() => {
        axios.get(`http://localhost:8080/api/student/assignments/${student.department}`)
            .then(res => setAssignments(res.data))
            .catch(error => console.error("Failed to fetch assignments", error));
    }, [student.department]);

    return (
        <>
            <h3>Assignments</h3>
            <ul className="exam-list">
                {assignments.length > 0 ? assignments.map(item => (
                    <li key={item.id}>{item.title}</li>
                )) : <p>No assignments posted for your department yet.</p>}
            </ul>
        </>
    );
};

const CourseView = ({ student }) => {
    const [courses, setCourses] = useState(null);
    const [loading, setLoading] = useState(true);
    const [openSemester, setOpenSemester] = useState(null);

    useEffect(() => {
        if (student && student.department) {
            axios.get(`http://localhost:8080/api/courses/${student.department}`)
                .then(res => {
                    setCourses(res.data);
                    if (res.data && Object.keys(res.data).length > 0) {
                        setOpenSemester(Object.keys(res.data)[0]);
                    }
                })
                .catch(err => console.error("Failed to fetch courses", err))
                .finally(() => setLoading(false));
        }
    }, [student]);

    const toggleSemester = (semester) => {
        setOpenSemester(openSemester === semester ? null : semester);
    };

    if (loading) return <p>Loading course details...</p>;
    if (!courses || Object.keys(courses).length === 0) return <p>Course details for the {student.department} department are not available yet.</p>;

    return (
        <>
            <h3>Course Curriculum - {student.department}</h3>
            <div className="course-accordion">
                {Object.entries(courses).map(([semester, subjects]) => (
                    <div key={semester} className="semester-item">
                        <button className="semester-header" onClick={() => toggleSemester(semester)}>
                            {semester}
                            <span className={`arrow ${openSemester === semester ? 'up' : 'down'}`}></span>
                        </button>
                        {openSemester === semester && (
                            <ul className="subject-list">
                                {subjects.map((subject, index) => (
                                    <li key={index}>{subject}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
};


const FeeView = () => (
    <>
        <h3>Fee Details</h3>
        <p><strong>Semester Fee:</strong> ₹2,00,000/-</p>
        <a href="https://app.jodo.in/mruh/login" target="_blank" rel="noopener noreferrer" className="pay-button">
            Pay Now
        </a>
    </>
);

const AbcIdView = () => (
    <>
        <h3>ABC ID</h3>
        <p>Click the link below to visit the official Academic Bank of Credits (ABC) website.</p>
        <a href="https://www.abc.gov.in/" target="_blank" rel="noopener noreferrer" className="pay-button">
            Visit abc.gov.in
        </a>
    </>
);

const ComplaintView = ({ student }) => {
    const [description, setDescription] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await axios.post('http://localhost:8080/api/student/complaints', {
                description: description,
                studentRollNo: student.rollNo
            });
            setMessage('Complaint raised successfully!');
            setDescription('');
        } catch (error) {
            setMessage('Failed to raise complaint. Please try again.');
            console.error("Complaint submission failed", error);
        }
    };

    return (
        <>
            <h3>Complaints</h3>
            <form className="complaint-form" onSubmit={handleSubmit}>
                <textarea
                    placeholder="Describe your complaint"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
                <button type="submit">Raise</button>
            </form>
            {message && <p>{message}</p>}
        </>
    );
};

export default StudentDashboard;