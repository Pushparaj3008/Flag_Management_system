const adminService = require('../services/adminService');

exports.superAdminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await adminService.superAdminLogin(username, password);
        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

exports.adminSignup = async (req, res) => {
    try {
        const { org_id, username, password } = req.body;
        if (!org_id || !username || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        await adminService.createAdmin(org_id, username, password);
        res.status(201).json({ message: 'Admin user created successfully' });
    } catch (err) {
        if (err.message === 'Username already exists') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Database error' });
    }
};

exports.adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await adminService.loginAdmin(username, password);
        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};
