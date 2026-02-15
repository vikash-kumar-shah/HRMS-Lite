import React, { useEffect, useState } from 'react';
import { getEmployees, deleteEmployee } from '../api';
import { Link } from 'react-router-dom';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            setLoading(true);
            const response = await getEmployees();
            setEmployees(response.data);
        } catch (err) {
            setError('Failed to load employees.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, employee_id) => {
        if (!window.confirm(`Are you sure you want to delete employee ${employee_id}?`)) return;
        try {
            await deleteEmployee(employee_id);
            setEmployees(employees.filter(emp => emp.employee_id !== employee_id));
        } catch (err) {
            alert('Failed to delete employee');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="error-msg">{error}</div>;

    return (
        <div className="card">
            <div className="flex-between">
                <h2>Employee List</h2>
                <Link to="/add-employee" className="btn-primary" style={{ textDecoration: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px' }}>+ Add New</Link>
            </div>

            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp._id || emp.employee_id}>
                                <td>{emp.employee_id}</td>
                                <td>{emp.full_name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <button onClick={() => handleDelete(emp._id, emp.employee_id)} className="btn-danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default EmployeeList;
