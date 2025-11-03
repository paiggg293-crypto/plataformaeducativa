import { Material } from '../models/associations.js';

export async function crearMaterialService({
  titulo,
  urlArchivo,
  usuario_id,
  dimension_id,
}) {
  if (!titulo || !urlArchivo || !usuario_id || !dimension_id)
    throw {
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Faltan campos obligatorios',
    };

  // Evitar duplicados por (titulo, dimension_id)
  const dup = await Material.findOne({ where: { titulo, dimension_id } });
  if (dup)
    throw {
      status: 409,
      code: 'CONFLICT',
      message: 'Ya existe un material con ese título en esta dimensión',
    };

  return Material.create({ titulo, urlArchivo, usuario_id, dimension_id });
}
