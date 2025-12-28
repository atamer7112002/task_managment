import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState({ title: '', description: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            if (err.response?.status === 401 || err.response?.status === 403) {
                logout();
            } else {
                setError('Failed to load tasks');
            }
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', newTask);
            setTasks([res.data, ...tasks]);
            setNewTask({ title: '', description: '' });
        } catch (err) {
            setError('Failed to add task');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            setError('Failed to delete task');
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/tasks/${id}`, { status: newStatus });
            setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
        } catch (err) {
            setError('Failed to update status');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="container">
            <div className="header">
                <h1>My Tasks</h1>
                <button onClick={logout} style={{ width: 'auto', backgroundColor: '#6c757d' }}>Logout</button>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <form className="task-form" onSubmit={handleAddTask}>
                <input
                    type="text"
                    placeholder="Task Title (required)"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Description (optional)"
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
                <button type="submit">Add Task</button>
            </form>

            <ul className="task-list">
                {tasks.map(task => (
                    <li key={task.id} className="task-item">
                        <div className="task-content">
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>
                            <small>Created: {new Date(task.created_at).toLocaleDateString()}</small>
                        </div>
                        <div className="task-actions">
                            <span className={`status-badge status-${task.status}`}>{task.status.replace('_', ' ')}</span>
                            <select
                                value={task.status}
                                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                            <button className="btn-delete" onClick={() => handleDelete(task.id)}>Delete</button>
                        </div>
                    </li>
                ))}
                {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#666' }}>No tasks found. Add one above!</p>}
            </ul>
        </div>
    );
};

export default Tasks;
