const UserModel = require('../models/userModel');

exports.getUsers = (req, res) => {
    try {
        const users = UserModel.getAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

exports.createUser = (req, res) => {
    try {
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ message: "All fields required" });
        }
        const newUser = UserModel.add({ name, email, phone });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: "Error creating user" });
    }
};

exports.updateUser = (req, res) => {
    try {
        const updatedUser = UserModel.update(req.params.id, req.body);
        if (!updatedUser) return res.status(404).json({ message: "User not found" });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: "Error updating user" });
    }
};

exports.deleteUser = (req, res) => {
    try {
        const isDeleted = UserModel.remove(req.params.id);
        if (!isDeleted) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user" });
    }
};