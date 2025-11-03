import bcrypt from 'bcrypt';
import { Usuario } from '../index.js/models/Usuario.js';
import { Dimension } from '../index.js/models/Dimension.js';

const run = async () => {
  try {
    // Crear admin
    const hash = await bcrypt.hash('123456', 10);
    await Usuario.create({
      nombre: 'Administrador',
      email: 'admin@plataforma.com',
      password: hash,
      rol: 'ADMIN',
    });
    console.log('✅ Admin creado');

    // Crear dimensiones
    const dimensiones = [
      'Cognitiva',
      'Comunicativa',
      'Socioafectiva - ética y valores',
      'Espiritual',
    ];

    for (const nombre of dimensiones) {
      await Dimension.create({ nombre });
    }
    console.log('✅ Dimensiones creadas');
  } catch (error) {
    console.error('❌ Error en seeds:', error);
    process.exit(1);
  }
};

run();
