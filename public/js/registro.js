document.addEventListener('DOMContentLoaded', () => {
  const registroForm = document.getElementById('registroForm');

  registroForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(registroForm);
    const datos = Object.fromEntries(formData);

    try {
      console.log('Enviando datos:', datos); // Debug

      const response = await fetch('/auth/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const data = await response.json();
      console.log('Respuesta:', data); // Debug

      if (response.ok) {
        alert('Registro exitoso. Por favor inicia sesión.');
        window.location.href = '/login.html';
      } else {
        alert(data.message || 'Error en el registro');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al conectar con el servidor');
    }
  });
});
