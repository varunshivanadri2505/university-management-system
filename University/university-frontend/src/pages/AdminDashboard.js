
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css'; // Using the new, improved CSS
import { CheckCircle, XCircle, PlusCircle, Calendar, X } from 'lucide-react';

// --- Main Dashboard Component ---
const AdminDashboard = () => {
    const [admin, setAdmin] = useState(null);
    const [activeView, setActiveView] = useState('complaints'); // Default to complaints
    const navigate = useNavigate();

    useEffect(() => {
        const storedAdmin = localStorage.getItem('admin');
        if (storedAdmin) setAdmin(JSON.parse(storedAdmin));
        else navigate('/admin-login');
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('admin');
        navigate('/admin-login');
    };

    if (!admin) return <div>Loading...</div>;

    return (
        <div className="admin-dashboard-container">
            <aside className="admin-sidebar">
                <div className="sidebar-header"><h2>Admin Portal</h2></div>
                <nav className="admin-nav">
                    <button onClick={() => setActiveView('complaints')} className={activeView === 'complaints' ? 'active' : ''}>Complaints</button>
                    <button onClick={() => setActiveView('alumni')} className={activeView === 'alumni' ? 'active' : ''}>Manage Alumni</button>
                    <button onClick={() => setActiveView('students')} className={activeView === 'students' ? 'active' : ''}>Manage Students</button>
                    <button onClick={() => setActiveView('faculty')} className={activeView === 'faculty' ? 'active' : ''}>Manage Faculty</button>
                </nav>
                <button onClick={handleLogout} className="logout-button">Logout</button>
            </aside>
            <main className="admin-main-content">
                <div className="admin-view-container">
                    {activeView === 'complaints' && <ManageComplaintsView />}
                    {activeView === 'alumni' && <ManageAlumniView />}
                    {activeView === 'students' && <ManageStudentsView />}
                    {activeView === 'faculty' && <ManageFacultyView />}
                </div>
            </main>
        </div>
    );
};

// --- View Components ---

const ManageComplaintsView = () => {
    const [complaints, setComplaints] = useState([]);
    const fetchComplaints = () => {
        axios.get('http://localhost:8080/api/complaints')
            .then(res => setComplaints(res.data.sort((a, b) => b.id - a.id)))
            .catch(err => console.error("Failed to fetch complaints", err));
    };
    useEffect(fetchComplaints, []);

    const handleSolve = (id) => {
        axios.post(`http://localhost:8080/api/complaints/${id}/solve`)
            .then(() => {
                alert('Complaint marked as solved.');
                fetchComplaints();
            })
            .catch(err => alert('Failed to update complaint status.'));
    };

    return (
        <div>
            <div className="view-header"><h3>Complaint Inbox</h3></div>
            <table className="data-table">
                <thead><tr><th>ID</th><th>Roll No</th><th>Category</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                    {complaints.map(c => (
                        <tr key={c.id}>
                            <td>{c.id}</td><td>{c.studentRollNo}</td><td>{c.category || 'General'}</td><td>{c.description}</td>
                            <td><span className={`status-${c.status?.toLowerCase()}`}>{c.status}</span></td>
                            <td className="actions-cell">
                                {c.status !== 'Solved' && (
                                    <button onClick={() => handleSolve(c.id)} className="approve-btn"><CheckCircle size={16} /> Mark as Solved</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const ManageAlumniView = () => {
    const [alumni, setAlumni] = useState([]);
    const fetchAlumni = () => {
        axios.get('http://localhost:8080/api/admin/alumni')
            .then(res => setAlumni(res.data))
            .catch(err => console.error("Failed to fetch alumni", err));
    };
    useEffect(fetchAlumni, []);

    const handleApproval = (rollNo, action) => {
        axios.post(`http://localhost:8080/api/admin/alumni/${rollNo}/${action}`)
            .then(() => {
                alert(`Alumni has been ${action}d.`);
                fetchAlumni();
            })
            .catch(err => alert(`Failed to ${action} alumni.`));
    };

    return (
        <div>
            <div className="view-header"><h3>Manage Alumni Registrations</h3></div>
            <table className="data-table">
                <thead><tr><th>Roll No</th><th>Name</th><th>Email</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                    {alumni.map(a => (
                        <tr key={a.rollNo}>
                            <td>{a.rollNo}</td><td>{a.name}</td><td>{a.email}</td>
                            <td><span className={`status-${a.approvalStatus?.toLowerCase()}`}>{a.approvalStatus}</span></td>
                            <td className="actions-cell">
                                {a.approvalStatus === 'Pending' && (
                                    <>
                                        <button onClick={() => handleApproval(a.rollNo, 'approve')} className="approve-btn"><CheckCircle size={16} /> Approve</button>
                                        <button onClick={() => handleApproval(a.rollNo, 'disapprove')} className="disapprove-btn"><XCircle size={16} /> Disapprove</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const ManageStudentsView = () => {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const fetchStudents = () => {
        axios.get('http://localhost:8080/api/admin/students').then(res => setStudents(res.data));
    };

    useEffect(fetchStudents, []);

    const handleDelete = (rollNo) => {
        if (window.confirm(`Are you sure you want to delete student ${rollNo}?`)) {
            axios.delete(`http://localhost:8080/api/admin/students/${rollNo}`).then(fetchStudents);
        }
    };
    
    const handleUpdateStudent = (updatedStudent) => {
        axios.put(`http://localhost:8080/api/admin/students/${updatedStudent.rollNo}`, updatedStudent).then(() => {
            setEditingStudent(null);
            fetchStudents();
        });
    };
    
    return (
        <div>
            <div className="view-header">
                <h3>Manage Students</h3>
                <button onClick={() => setShowCreateModal(true)} className="create-btn">
                    <PlusCircle size={16} /> Create Student
                </button>
            </div>
            <table className="data-table">
                <thead><tr><th>Roll No</th><th>Name</th><th>Department</th><th>Actions</th></tr></thead>
                <tbody>
                    {students.map(s => (
                        <tr key={s.rollNo}>
                            <td>{s.rollNo}</td><td>{s.name}</td><td>{s.department}</td>
                            <td className="actions-cell">
                                <button className="edit-btn" onClick={() => setEditingStudent(s)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(s.rollNo)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {showCreateModal && <CreateStudentModal onSave={fetchStudents} onCancel={() => setShowCreateModal(false)} />}
            {editingStudent && <EditStudentModal student={editingStudent} onSave={handleUpdateStudent} onCancel={() => setEditingStudent(null)} />}
        </div>
    );
};

const ManageFacultyView = () => {
    const [faculty, setFaculty] = useState([]);
    const [editingFaculty, setEditingFaculty] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showTimetableModal, setShowTimetableModal] = useState(false);

    const fetchFaculty = () => {
        axios.get('http://localhost:8080/api/admin/faculty').then(res => setFaculty(res.data));
    };

    useEffect(fetchFaculty, []);

    const handleDelete = (id) => {
        if (window.confirm(`Are you sure you want to delete faculty member ${id}?`)) {
            axios.delete(`http://localhost:8080/api/admin/faculty/${id}`).then(fetchFaculty);
        }
    };

    const handleUpdateFaculty = (updatedFaculty) => {
        axios.put(`http://localhost:8080/api/admin/faculty/${updatedFaculty.id}`, updatedFaculty).then(() => {
            setEditingFaculty(null);
            fetchFaculty();
        });
    };

    return (
        <div>
            <div className="view-header">
                <h3>Manage Faculty</h3>
                <div className="header-actions">
                    <button onClick={() => setShowTimetableModal(true)} className="timetable-btn">
                        <Calendar size={16} /> Assign Timetable
                    </button>
                    <button onClick={() => setShowCreateModal(true)} className="create-btn">
                        <PlusCircle size={16} /> Create Faculty
                    </button>
                </div>
            </div>
            <table className="data-table">
                <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Actions</th></tr></thead>
                <tbody>
                    {faculty.map(f => (
                        <tr key={f.id}>
                            <td>{f.id}</td><td>{f.name}</td><td>{f.department}</td>
                            <td className="actions-cell">
                                <button className="edit-btn" onClick={() => setEditingFaculty(f)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(f.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {showCreateModal && <CreateFacultyModal onSave={fetchFaculty} onCancel={() => setShowCreateModal(false)} />}
            {editingFaculty && <EditFacultyModal faculty={editingFaculty} onSave={handleUpdateFaculty} onCancel={() => setEditingFaculty(null)} />}
            {showTimetableModal && <AssignTimetableModal onSave={fetchFaculty} onCancel={() => setShowTimetableModal(false)} />}
        </div>
    );
};

// --- Modals ---
const Modal = ({ children, onCancel }) => (
    <div className="modal-backdrop">
        <div className="modal-content">
            <button onClick={onCancel} className="modal-close-btn"><X size={20} /></button>
            {children}
        </div>
    </div>
);

const CreateStudentModal = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({});
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8080/api/admin/students', formData)
            .then(() => {
                alert('Student created successfully!');
                onSave();
                onCancel();
            })
            .catch(err => alert(`Error creating student: ${err.response?.data || err.message}`));
    };

    return (
        <Modal onCancel={onCancel}>
            <h4>Create New Student</h4>
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group"><label>Roll No</label><input type="text" name="rollNo" onChange={handleChange} required /></div>
                <div className="form-group"><label>Name</label><input type="text" name="name" onChange={handleChange} required /></div>
                <div className="form-group"><label>Email</label><input type="email" name="email" onChange={handleChange} required /></div>
                <div className="form-group"><label>Department</label><input type="text" name="department" onChange={handleChange} required /></div>
                <div className="form-group"><label>Password</label><input type="password" name="password" onChange={handleChange} required /></div>
                <div className="modal-actions">
                    <button type="submit" className="submit-btn">Create Student</button>
                    <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
};

const CreateFacultyModal = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({});
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8080/api/admin/faculty', formData)
            .then(() => {
                alert('Faculty created successfully!');
                onSave();
                onCancel();
            })
            .catch(err => alert(`Error creating faculty: ${err.response?.data || err.message}`));
    };

    return (
        <Modal onCancel={onCancel}>
            <h4>Create New Faculty</h4>
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group"><label>Faculty ID</label><input type="text" name="id" onChange={handleChange} required /></div>
                <div className="form-group"><label>Name</label><input type="text" name="name" onChange={handleChange} required /></div>
                <div className="form-group"><label>Email</label><input type="email" name="email" onChange={handleChange} required /></div>
                <div className="form-group"><label>Department</label><input type="text" name="department" onChange={handleChange} required /></div>
                <div className="form-group"><label>Password</label><input type="password" name="password" onChange={handleChange} required /></div>
                <div className="modal-actions">
                    <button type="submit" className="submit-btn">Create Faculty</button>
                    <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
};

const EditStudentModal = ({ student, onSave, onCancel }) => {
    const [formData, setFormData] = useState({ ...student, password: '' });
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); };

    return (
        <Modal onCancel={onCancel}>
            <h4>Edit Student: {student.name}</h4>
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group"><label>Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
                <div className="form-group"><label>Email</label><input type="email" name="email" value={formData.email || ''} onChange={handleChange} required /></div>
                <div className="form-group"><label>Phone No</label><input type="text" name="phoneNo" value={formData.phoneNo} onChange={handleChange} /></div>
                <div className="form-group"><label>Gender</label><input type="text" name="gender" value={formData.gender} onChange={handleChange} /></div>
                <div className="form-group"><label>School</label><input type="text" name="school" value={formData.school} onChange={handleChange} /></div>
                <div className="form-group"><label>Department</label><input type="text" name="department" value={formData.department} onChange={handleChange} required /></div>
                <div className="form-group"><label>CGPA</label><input type="number" step="0.1" name="currentCgpa" value={formData.currentCgpa} onChange={handleChange} /></div>
                <div className="form-group"><label>Attendance (%)</label><input type="number" name="currentSemesterAttendance" value={formData.currentSemesterAttendance} onChange={handleChange} /></div>
                <div className="form-group full-width"><label>New Password (optional)</label><input type="password" name="password" placeholder="Leave blank to keep current" value={formData.password} onChange={handleChange} /></div>
                <div className="modal-actions">
                    <button type="submit" className="submit-btn">Save Changes</button>
                    <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
};

const EditFacultyModal = ({ faculty, onSave, onCancel }) => {
    const [formData, setFormData] = useState({ ...faculty, password: '' });
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); };

    return (
        <Modal onCancel={onCancel}>
            <h4>Edit Faculty: {faculty.name}</h4>
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group"><label>Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
                <div className="form-group"><label>Email</label><input type="email" name="email" value={formData.email || ''} onChange={handleChange} required /></div>
                <div className="form-group"><label>Department</label><input type="text" name="department" value={formData.department} onChange={handleChange} required /></div>
                <div className="form-group full-width"><label>New Password (optional)</label><input type="password" name="password" placeholder="Leave blank to keep current" value={formData.password} onChange={handleChange} /></div>
                <div className="modal-actions">
                    <button type="submit" className="submit-btn">Save Changes</button>
                    <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
};

const AssignTimetableModal = ({ onSave, onCancel }) => {
    const [facultyList, setFacultyList] = useState([]);
    const [selectedFaculty, setSelectedFaculty] = useState('');
    const [timetable, setTimetable] = useState([{ day: 'Monday', time: '09:00-10:00', subject: '' }]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/admin/faculty').then(res => setFacultyList(res.data));
    }, []);

    const handleAddSlot = () => setTimetable([...timetable, { day: 'Monday', time: '', subject: '' }]);
    const handleSlotChange = (index, field, value) => {
        const updated = [...timetable];
        updated[index][field] = value;
        setTimetable(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedFaculty) {
            alert('Please select a faculty member.');
            return;
        }
        axios.post(`http://localhost:8080/api/admin/faculty/${selectedFaculty}/timetable`, JSON.stringify(timetable), {
            headers: { 'Content-Type': 'application/json' }
        }).then(() => {
            alert('Timetable assigned successfully!');
            onSave();
            onCancel();
        }).catch(err => alert('Failed to assign timetable.'));
    };

    return (
        <Modal onCancel={onCancel}>
            <h4>Assign Timetable</h4>
            <form onSubmit={handleSubmit}>
                <div className="form-group full-width">
                    <label>Select Faculty</label>
                    <select onChange={e => setSelectedFaculty(e.target.value)} required>
                        <option value="">-- Select Faculty --</option>
                        {facultyList.map(f => <option key={f.id} value={f.id}>{f.name} ({f.id})</option>)}
                    </select>
                </div>
                <div className="timetable-slots">
                    {timetable.map((slot, index) => (
                        <div key={index} className="slot-row">
                            <input value={slot.day} onChange={e => handleSlotChange(index, 'day', e.target.value)} placeholder="Day" />
                            <input value={slot.time} onChange={e => handleSlotChange(index, 'time', e.target.value)} placeholder="Time (e.g., 10-11)" />
                            <input value={slot.subject} onChange={e => handleSlotChange(index, 'subject', e.target.value)} placeholder="Subject" />
                        </div>
                    ))}
                </div>
                <button type="button" onClick={handleAddSlot} className="add-slot-btn">Add Time Slot</button>
                <div className="modal-actions">
                    <button type="submit" className="submit-btn">Save Timetable</button>
                    <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
};

export default AdminDashboard;

