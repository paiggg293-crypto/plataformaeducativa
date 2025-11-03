import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import materialRoutes from './routes/material.routes.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const app = express();

// Middleware básico
app.use(express.json());
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Rutas
app.use('/auth', authRoutes);
app.use('/materiales', materialRoutes);

const PORT = process.env.PORT || 4000;

const start = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a BD establecida');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en puerto ${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar:', error);
    }
};

start();
