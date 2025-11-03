document.addEventListener('DOMContentLoaded', () => {
  // Verificar si es admin
  const userRole = localStorage.getItem('userRole');
  const adminControls = document.getElementById('adminControls');

  if (userRole === 'ADMIN') {
    adminControls.style.display = 'block';
  }

  // Funciones para el modal
  window.showUploadModal = () => {
    document.getElementById('uploadModal').style.display = 'block';
  };

  window.hideUploadModal = () => {
    document.getElementById('uploadModal').style.display = 'none';
  };

  // Manejar subida de archivo
  const uploadForm = document.getElementById('uploadForm');
  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(uploadForm);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('/materiales', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert('Material subido exitosamente');
        hideUploadModal();
        uploadForm.reset();
        // Recargar lista de materiales
        loadMateriales();
      } else {
        alert(data.message || 'Error al subir el material');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al conectar con el servidor');
    }
  });

  // Cargar materiales existentes
  const loadMateriales = async () => {
    try {
      const response = await fetch('/materiales');
      const data = await response.json();
      // Aquí irá el código para mostrar los materiales
    } catch (error) {
      console.error('Error:', error);
    }
  };

  loadMateriales();
});
