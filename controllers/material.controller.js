import { Material } from '../models/Material.js';

export const crearMaterial = async (req, res) => {
  try {
    console.log('Body recibido:', req.body);
    console.log('Archivo recibido:', req.file);

    if (!req.file) {
      return res.status(400).json({ message: 'Archivo PDF requerido' });
    }

    const material = await Material.create({
      titulo: req.body.titulo,
      descripcion: req.body.descripcion,
      archivo: `/uploads/materiales/${req.file.filename}`,
      dimensionId: req.body.dimensionId || null,
    });

    console.log('Material creado:', material.toJSON());

    res.status(201).json({
      message: 'Material creado exitosamente',
      data: material,
    });
  } catch (error) {
    console.error('Error al crear material:', error);
    res.status(500).json({
      message: 'Error al crear material',
      error: error.message,
    });
  }
};
