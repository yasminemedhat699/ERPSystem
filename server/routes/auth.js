import express from 'express';
const router = express.Router();

// Mock data for testing
const users = [
    { id: 1, email: 'admin@erp.com', password: 'admin123', name: 'Admin User', role: 'admin' },
];

// Login endpoint
router.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Return user data (in production, return JWT token)
        res.json({
            token: 'mock-jwt-token',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Logout endpoint
router.post('/logout', (req, res) => {
    res.json({ message: 'Successfully logged out' });
});

// Get current user
router.get('/me', (req, res) => {
    res.json({
        id: 1,
        name: 'John Doe',
        email: 'admin@erp.com',
        role: 'admin'
    });
});

export default router;