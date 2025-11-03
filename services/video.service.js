import { Video } from '../models/associations.js';
export async function crearVideoService({ titulo, urlVideo, dimension_id }) {
  if (!titulo || !urlVideo || !dimension_id)
    throw {
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Faltan campos obligatorios',
    };
  return Video.create({ titulo, urlVideo, dimension_id });
}
