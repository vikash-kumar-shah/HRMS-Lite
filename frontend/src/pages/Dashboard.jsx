import React, { useState, useEffect } from 'react';
import { getDashboardStats, getEmployeeStats } from '../api';

function Dashboard() {
    const [stats, setStats] = useState({ total_employees: 0, present_today: 0 });
    const [empStats, setEmpStats] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsRes = await getDashboardStats();
                setStats(statsRes.data);

                const empRes = await getEmployeeStats();
                setEmpStats(empRes.data);
            } catch (err) {
                console.error("Failed to load dashboard data", err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="container">
            <h2>Dashboard</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3>Total Employees</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{stats.total_employees}</p>
                </div>
                <div className="card">
                    <h3>Present Today</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success-color)' }}>{stats.present_today}</p>
                </div>
            </div>

            <div className="card">
                <h3>Employee Attendance Summary</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Total Days Present</th>
                        </tr>
                    </thead>
                    <tbody>
                        {empStats.map(emp => (
                            <tr key={emp.employee_id}>
                                <td>{emp.employee_id}</td>
                                <td>{emp.full_name}</td>
                                <td>
                                    <span className="badge badge-present">{emp.total_present} Days</span>
                                </td>
                            </tr>
                        ))}
                        {empStats.length === 0 && (
                            <tr><td colSpan="3">No records found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Dashboard;
