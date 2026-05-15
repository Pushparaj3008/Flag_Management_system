const { getPool } = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';
const SUPER_ADMIN_USERNAME = process.env.SUPER_ADMIN_USERNAME || 'superadmin';
const SUPER_ADMIN_PASSWORD = process.env.SUPER_ADMIN_PASSWORD || 'password123';

async function superAdminLogin(username, password) {
    if (username === SUPER_ADMIN_USERNAME && password === SUPER_ADMIN_PASSWORD) {
        const token = jwt.sign({ username, role: 'super_admin' }, JWT_SECRET, { expiresIn: '1d' });
        return { token, role: 'super_admin' };
    }
    throw new Error('Invalid super admin credentials');
}

async function createAdmin(org_id, username, password) {
    const pool = getPool();
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        await pool.query(
            'INSERT INTO users (org_id, username, password_hash, role) VALUES (?, ?, ?, ?)',
            [org_id, username, hashedPassword, 'admin']
        );
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('Username already exists');
        }
        throw err;
    }
}

async function loginAdmin(username, password) {
    const pool = getPool();
    const [users] = await pool.query('SELECT * FROM users WHERE username = ? AND role = ?', [username, 'admin']);
    if (users.length === 0) throw new Error('Invalid credentials');
    
    const user = users[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) throw new Error('Invalid credentials');
    
    const token = jwt.sign({ id: user.id, username: user.username, org_id: user.org_id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    return { token, role: user.role, org_id: user.org_id };
}

module.exports = { superAdminLogin, createAdmin, loginAdmin };
