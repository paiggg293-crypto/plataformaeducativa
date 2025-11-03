import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Usuario } from '../models/associations.js';

export async function loginService(email, password) {
  const user = await Usuario.findOne({ where: { email } });
  if (!user)
    throw {
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Credenciales inválidas',
    };
  const ok = await bcrypt.compare(password, user.password);
  if (!ok)
    throw {
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Credenciales inválidas',
    };

  const token = jwt.sign(
    { id: user.id, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  return {
    token,
    usuario: { id: user.id, nombre: user.nombre, rol: user.rol },
    expiraEn: 3600,
  };
}
