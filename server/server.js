import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Routes
import dashboardRoutes from './routes/dashboard.js';
import accountingRoutes from './routes/accounting.js';
import salesRoutes from './routes/sales.js';
import inventoryRoutes from './routes/inventory.js';
import crmRoutes from './routes/crm.js';
import hrRoutes from './routes/hr.js';
import projectRoutes from './routes/projects.js';
import bankingRoutes from './routes/banking.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const __filename = fileURLToPath(
    import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/crm', crmRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/banking', bankingRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 CORS enabled for ${process.env.FRONTEND_URL}`);
});