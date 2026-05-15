const organizationService = require('../services/organizationService');

exports.getAllOrganizations = async (req, res) => {
    try {
        const orgs = await organizationService.getAllOrganizations();
        res.json(orgs);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};

exports.getPublicOrganizations = async (req, res) => {
    try {
        const orgs = await organizationService.getPublicOrganizations();
        res.json(orgs);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};

exports.createOrganization = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ error: 'Organization name is required' });
        const org = await organizationService.createOrganization(name);
        res.json(org);
    } catch (err) {
        if (err.message === 'Organization already exists') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Database error' });
    }
};

exports.updateOrganization = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        if (!name) return res.status(400).json({ error: 'Organization name is required' });
        
        await organizationService.updateOrganization(id, name);
        res.json({ message: 'Organization updated successfully' });
    } catch (err) {
        console.error("Update Org Error:", err);
        if (err.message === 'Organization name already exists') return res.status(400).json({ error: err.message });
        if (err.message === 'Organization not found') return res.status(404).json({ error: err.message });
        res.status(500).json({ error: err.message || 'Database error' });
    }
};

exports.deleteOrganization = async (req, res) => {
    try {
        const { id } = req.params;
        await organizationService.deleteOrganization(id);
        res.json({ message: 'Organization deleted successfully' });
    } catch (err) {
        console.error("Delete Org Error:", err);
        if (err.message === 'Organization not found') return res.status(404).json({ error: err.message });
        res.status(500).json({ error: err.message || 'Database error' });
    }
};
