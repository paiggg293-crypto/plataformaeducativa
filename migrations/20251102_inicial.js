import { sequelize } from '../index.js/models/db.js';
import { Usuario } from '../index.js/models/Usuario.js';
import { Dimension } from '../index.js/models/Dimension.js';
import { Video } from '../index.js/models/Video.js';
import { Material } from '../index.js/models/Material.js';

const run = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('✅ Tablas creadas correctamente');
  } catch (error) {
    console.error('❌ Error creando tablas:', error);
    process.exit(1);
  }
};

run();
