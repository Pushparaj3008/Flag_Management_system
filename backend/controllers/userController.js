const userService = require('../services/userService');

exports.userSignup = async (req, res) => {
    try {
        const { org_id, username, password } = req.body;
        if (!org_id || !username || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        await userService.createUser(org_id, username, password);
        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        if (err.message === 'Username already exists') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Database error' });
    }
};

exports.userLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await userService.loginUser(username, password);
        res.json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};
