const { getPool } = require('../db');

async function getFlags(orgId) {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM feature_flags WHERE org_id = ? ORDER BY created_at DESC', [orgId]);
    return rows;
}

async function createFlag(orgId, featureKey, isEnabled) {
    const pool = getPool();
    try {
        const [result] = await pool.query(
            'INSERT INTO feature_flags (org_id, feature_key, is_enabled) VALUES (?, ?, ?)',
            [orgId, featureKey, isEnabled ? 1 : 0]
        );
        return { id: result.insertId, feature_key: featureKey, is_enabled: isEnabled || false };
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('Feature flag already exists for this organization');
        }
        throw err;
    }
}

async function updateFlag(orgId, flagId, featureKey, isEnabled) {
    const pool = getPool();
    let query = 'UPDATE feature_flags SET ';
    let params = [];
    if (featureKey !== undefined) {
        query += 'feature_key = ?, ';
        params.push(featureKey);
    }
    if (isEnabled !== undefined) {
        query += 'is_enabled = ?, ';
        params.push(isEnabled ? 1 : 0);
    }
    if (params.length === 0) return;
    
    query = query.slice(0, -2) + ' WHERE id = ? AND org_id = ?';
    params.push(flagId, orgId);

    try {
        const [result] = await pool.query(query, params);
        if (result.affectedRows === 0) {
            throw new Error('Flag not found or unauthorized');
        }
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('Feature flag key already exists');
        }
        throw err;
    }
}

async function deleteFlag(orgId, flagId) {
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM feature_flags WHERE id = ? AND org_id = ?', [flagId, orgId]);
    if (result.affectedRows === 0) {
        throw new Error('Flag not found or unauthorized');
    }
}

async function checkFlag(orgId, featureKey) {
    const pool = getPool();
    const [rows] = await pool.query('SELECT is_enabled FROM feature_flags WHERE org_id = ? AND feature_key = ?', [orgId, featureKey]);
    if (rows.length === 0) {
        return { feature_key: featureKey, is_enabled: false, exists: false };
    }
    return { feature_key: featureKey, is_enabled: !!rows[0].is_enabled, exists: true };
}

module.exports = { getFlags, createFlag, updateFlag, deleteFlag, checkFlag };
