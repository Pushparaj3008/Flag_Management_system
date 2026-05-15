const flagService = require('../services/flagService');

exports.getFlags = async (req, res) => {
    try {
        const flags = await flagService.getFlags(req.user.org_id);
        res.json(flags);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};

exports.createFlag = async (req, res) => {
    try {
        const { feature_key, is_enabled } = req.body;
        if (!feature_key) return res.status(400).json({ error: 'Feature key is required' });
        
        const flag = await flagService.createFlag(req.user.org_id, feature_key, is_enabled);
        res.json(flag);
    } catch (err) {
        if (err.message === 'Feature flag already exists for this organization') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Database error' });
    }
};

exports.updateFlag = async (req, res) => {
    try {
        const { is_enabled, feature_key } = req.body;
        const { id } = req.params;
        await flagService.updateFlag(req.user.org_id, id, feature_key, is_enabled);
        res.json({ message: 'Flag updated successfully' });
    } catch (err) {
        console.error("Update Flag Error:", err);
        if (err.message === 'Flag not found or unauthorized' || err.message === 'Feature flag key already exists') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: err.message || 'Database error' });
    }
};

exports.deleteFlag = async (req, res) => {
    try {
        const { id } = req.params;
        await flagService.deleteFlag(req.user.org_id, id);
        res.json({ message: 'Flag deleted successfully' });
    } catch (err) {
        console.error("Delete Flag Error:", err);
        if (err.message === 'Flag not found or unauthorized') {
            return res.status(404).json({ error: err.message });
        }
        res.status(500).json({ error: err.message || 'Database error' });
    }
};

exports.checkFlag = async (req, res) => {
    try {
        const { feature_key } = req.body;
        if (!feature_key) {
            return res.status(400).json({ error: 'feature_key is required' });
        }
        const result = await flagService.checkFlag(req.user.org_id, feature_key);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};
