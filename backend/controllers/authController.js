const users = [
    // General Secretary
    { id: 1, name: 'General Secretary', email: 'gs@codeden.com', password: 'gs@2026', role: 'general_secretary' },
    // Faculty
    { id: 2, name: 'Faculty Coordinator', email: 'faculty@codeden.com', password: 'faculty@2026', role: 'faculty' },
    // Club Leads
    { id: 3, name: 'CSI Lead', email: 'csi@codeden.com', password: 'csi@2026', role: 'club_lead', club: 'CSI' },
    { id: 4, name: 'IEEE Lead', email: 'ieee@codeden.com', password: 'ieee@2026', role: 'club_lead', club: 'IEEE' },
    { id: 5, name: 'CPF Lead', email: 'cpf@codeden.com', password: 'cpf@2026', role: 'club_lead', club: 'CPF' },
    { id: 6, name: 'Automations Lead', email: 'automations@codeden.com', password: 'automations@2026', role: 'club_lead', club: 'Automations' },
    { id: 7, name: 'Placement Lead', email: 'placement@codeden.com', password: 'placement@2026', role: 'club_lead', club: 'Placement' },
    { id: 8, name: 'Media Lead', email: 'media@codeden.com', password: 'media@2026', role: 'club_lead', club: 'Media' },
];

// Map backend roles to frontend expected format
const mapRoleToFrontend = (backendRole) => {
    const roleMap = {
        'general_secretary': 'FACULTY',  // General Secretary has faculty-level access
        'faculty': 'FACULTY',
        'club_lead': 'CLUB_LEAD'
    };
    return roleMap[backendRole] || 'INDIVIDUAL';
};

const login = (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.status(200).json({
            token: 'mock-jwt-token-' + user.id,
            role: mapRoleToFrontend(user.role),
            user: { id: user.id, name: user.name, email: user.email, club: user.club }
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};

const register = (req, res) => {
    const { name, email, password, role } = req.body;

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role: role || 'student'
    };

    users.push(newUser);

    res.status(201).json({
        token: 'mock-jwt-token-' + newUser.id,
        role: newUser.role,
        user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
};

module.exports = { login, register };
