let users = [
    { id: "1", name: "Rohit", email: "rohit@example.com", phone: "1234567890" },
    { id: "2", name: "Jane Doe", email: "jane@test.com", phone: "9876543210" }
];

module.exports = {
    getAll: () => users,
    add: (user) => {
        const newUser = { id: Date.now().toString(), ...user };
        users.push(newUser);
        return newUser;
    },
    update: (id, updatedData) => {
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedData };
            return users[index];
        }
        return null;
    },
    remove: (id) => {
        const initialLength = users.length;
        users = users.filter(u => u.id !== id);
        return users.length !== initialLength;
    }
};