// Audit logs will be dynamically generated based on system actions
let auditLogs = [];

const getLogs = (req, res) => {
    try {
        const { actionType } = req.query;
        let logs = [...auditLogs];

        if (actionType && actionType !== 'all') {
            logs = logs.filter(log => log.actionType === actionType);
        }

        res.status(200).json(logs);

    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getLogs
};
