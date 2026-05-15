const { getPool } = require('../db');

async function getAllOrganizations() {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM organizations ORDER BY created_at DESC');
    return rows;
}

async function getPublicOrganizations() {
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, name FROM organizations ORDER BY name');
    return rows;
}

async function createOrganization(name) {
    const pool = getPool();
    try {
        const [result] = await pool.query('INSERT INTO organizations (name) VALUES (?)', [name]);
        return { id: result.insertId, name };
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('Organization already exists');
        }
        throw err;
    }
}

async function updateOrganization(id, name) {
    const pool = getPool();
    try {
        const [result] = await pool.query('UPDATE organizations SET name = ? WHERE id = ?', [name, id]);
        if (result.affectedRows === 0) throw new Error('Organization not found');
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') throw new Error('Organization name already exists');
        throw err;
    }
}

async function deleteOrganization(id) {
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM organizations WHERE id = ?', [id]);
    if (result.affectedRows === 0) throw new Error('Organization not found');
}

module.exports = { getAllOrganizations, getPublicOrganizations, createOrganization, updateOrganization, deleteOrganization };
