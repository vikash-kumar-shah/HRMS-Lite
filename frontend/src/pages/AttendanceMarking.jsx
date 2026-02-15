import React, { useState, useEffect } from 'react';
import { getEmployees, markAttendance } from '../api';
import { useNavigate } from 'react-router-dom';

function AttendanceMarking() {
    const [employees, setEmployees] = useState([]);
    const [formData, setFormData] = useState({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
    });
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadEmps = async () => {
            try {
                const res = await getEmployees();
                setEmployees(res.data);
                if (res.data.length > 0) {
                    setFormData(prev => ({ ...prev, employee_id: res.data[0].employee_id }));
                }
            } catch (e) { console.error("Failed to load employees"); }
        };
        loadEmps();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setError(null);
        try {
            await markAttendance(formData);
            setMessage('Attendance marked successfully!');
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to mark attendance');
        }
    };

    return (
        <div className="card wide-card">
            <h2>Mark Attendance</h2>
            {message && <div style={{ color: '#1a7f37', marginBottom: '1rem', padding: '0.75rem', background: '#dafbe1', borderRadius: '6px', border: '1px solid rgba(26,127,55,0.4)', fontSize: '14px' }}>{message}</div>}
            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee</label>
                    <select name="employee_id" value={formData.employee_id} onChange={handleChange} required>
                        {employees.map(emp => (
                            <option key={emp.employee_id} value={emp.employee_id}>{emp.full_name} ({emp.employee_id})</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Half Day">Half Day</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary">Submit</button>
            </form>
        </div>
    );
}

export default AttendanceMarking;
