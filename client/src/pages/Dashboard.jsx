import React, { useState, useEffect } from 'react';
import { getUsers, addUser, updateUser, deleteUser } from "../services/api.js";

function Dashboard() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [editingId, setEditingId] = useState(null);

    const loadUsers = async () => {
        try {
            const { data } = await getUsers();
            setUsers(data);
        } catch (error) {
            console.error("Error loading users", error);
        }
    };

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const { data } = await getUsers();
                setUsers(data);
            } catch (error) {
                console.error("Error loading users", error);
            }
        };
        loadUsers();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateUser(editingId, form);
            } else {
                await addUser(form);
            }
            setForm({ name: '', email: '', phone: '' });
            setEditingId(null);
            loadUsers();
        } catch (error) {
            console.error("Error saving user", error);
        }
    };

    const handleEdit = (user) => {
        setEditingId(user.id);
        setForm({ name: user.name, email: user.email, phone: user.phone });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this user?")) {
            await deleteUser(id);
            loadUsers();
        }
    };

    return (
        <div style={{ padding: "2rem" }}>
            <h1>User Management</h1>

            <div style={{ marginBottom: "2rem", padding: "1rem", border: "1px solid #ccc" }}>
                <h3>{editingId ? "Edit User" : "Add New User"}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
                    <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                    <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                    <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
                    <button type="submit">{editingId ? "Update" : "Add"}</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', email: '', phone: '' }) }}>Cancel</button>}
                </form>
            </div>

            <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button onClick={() => handleEdit(user)}>Edit</button>
                                <button onClick={() => handleDelete(user.id)} style={{ marginLeft: "10px", color: "red" }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;