import React, { useEffect, useState } from 'react';
import { getAttendance, getEmployees } from '../api';

function AttendanceLog() {
    const [logs, setLogs] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [filterEmp, setFilterEmp] = useState('');
    const [filterDate, setFilterDate] = useState('');
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, [filterEmp, filterDate]);

    useEffect(() => {
        getEmployees().then(res => setEmployees(res.data)).catch(console.error);
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getAttendance(filterEmp, filterDate);
            setLogs(response.data);
        } catch (error) {
            console.error("Error fetching logs", error);
            setError("Failed to load attendance records. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getEmpName = (id) => {
        const emp = employees.find(e => e.employee_id === id);
        return emp ? emp.full_name : id;
    };

    return (
        <div className="card">
            <div className="flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                <h2>Attendance Records</h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <label style={{ marginBottom: 0 }}>Date:</label>
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            style={{ width: 'auto' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <label style={{ marginBottom: 0 }}>Employee:</label>
                        <select value={filterEmp} onChange={(e) => setFilterEmp(e.target.value)} style={{ width: 'auto' }}>
                            <option value="">All Employees</option>
                            {employees.map(emp => (
                                <option key={emp.employee_id} value={emp.employee_id}>{emp.full_name}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {error && <div className="error-msg">{error}</div>}

            {loading ? <p>Loading...</p> : (
                logs.length === 0 ? <p>No records found.</p> :
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Employee</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log, idx) => (
                                <tr key={log._id || idx}>
                                    <td>{log.date}</td>
                                    <td>{getEmpName(log.employee_id)} <span style={{ color: '#6b7280', fontSize: '0.8em' }}>({log.employee_id})</span></td>
                                    <td>
                                        <span className={`badge ${log.status === 'Present' ? 'badge-present' : 'badge-absent'}`}>
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
            )}
        </div>
    );
}

export default AttendanceLog;
