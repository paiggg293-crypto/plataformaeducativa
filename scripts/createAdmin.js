import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import { sequelize } from '../config/db.js';
import { Usuario } from '../models/Usuario.js';

dotenv.config();

const createAdmin = async () => {
  try {
    // Conecta a la BD
    await sequelize.authenticate();

    // Datos del admin a crear
    const adminData = {
      nombre: 'Administrador',
      apellido: 'Sistema',
      email: 'admin@plataforma.com',
      password: await bcrypt.hash('123456', 10), // Encripta la contraseña
      rol: 'ADMIN',
    };

    // Verifica si ya existe
    const existingAdmin = await Usuario.findOne({
      where: { email: adminData.email },
    });

    if (existingAdmin) {
      console.log('El administrador ya existe');
      process.exit(0);
    }

    // Crea el admin
    const admin = await Usuario.create(adminData);
    console.log('Administrador creado:', admin.email);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
