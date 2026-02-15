import React, { useState } from 'react';
import { createEmployee } from '../api';
import { useNavigate } from 'react-router-dom';

function EmployeeForm() {
    const [formData, setFormData] = useState({
        employee_id: '',
        full_name: '',
        email: '',
        department: 'Engineering'
    });
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Checkimg 5-digit Employee ID
        if (!/^\d{5}$/.test(formData.employee_id)) {
            setError("Employee ID must be exactly 5 numeric digits (e.g., 12345).");
            return;
        }

        // Checking Email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError("Please enter a valid email address (e.g., user@company.com).");
            return;
        }

        setError(null);
        try {
            await createEmployee(formData);
            alert("Employee Added Successfully!");
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'Failed to create employee. ID or Email might already exist.');
        }
    };

    return (
        <div className="card wide-card">
            <h2>Add New Employee</h2>
            {error && <div className="error-msg">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee ID</label>
                    <input
                        type="text"
                        name="employee_id"
                        value={formData.employee_id}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 12345"
                        maxLength="5"
                    />
                    <small style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Must be 5 numeric digits</small>
                </div>
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required
                        placeholder="Employee Name"
                    />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="test@example.com"
                    />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <select name="department" value={formData.department} onChange={handleChange}>
                        <option value="Engineering">Engineering</option>
                        <option value="HR">HR</option>
                        <option value="Sales">Sales</option>
                        <option value="Marketing">Marketing</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary">Add Employee</button>
            </form>
        </div>
    );
}

export default EmployeeForm;
