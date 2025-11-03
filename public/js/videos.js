document.addEventListener('DOMContentLoaded', () => {
  const videoGrid = document.getElementById('videoGrid');
  const addVideoBtn = document.getElementById('addVideoBtn');
  const addVideoModal = document.getElementById('addVideoModal');
  const addVideoForm = document.getElementById('addVideoForm');
  const searchInput = document.getElementById('searchVideo');

  // Verificar si el usuario está autenticado
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');

  // Mostrar/ocultar botones de admin
  if (userRole === 'ADMIN') {
    document.getElementById('adminActions').style.display = 'block';
  }

  // Cargar videos
  const loadVideos = async () => {
    try {
      const response = await fetch('/videos', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (response.ok) {
        renderVideos(data.data);
      } else {
        console.error('Error:', data.message);
      }
    } catch (error) {
      console.error('Error al cargar videos:', error);
    }
  };

  // Renderizar videos
  const renderVideos = (videos) => {
    videoGrid.innerHTML = videos
      .map(
        (video) => `
            <div class="video-card">
                <img src="${video.thumbnail}" alt="${video.titulo}" class="video-thumbnail">
                <div class="video-info">
                    <h3 class="video-title">${video.titulo}</h3>
                    <p>${video.descripcion}</p>
                    <button onclick="playVideo('${video.url}')" class="btn-primary">
                        Ver Video
                    </button>
                </div>
            </div>
        `
      )
      .join('');
  };

  // Manejador para agregar video
  addVideoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(addVideoForm);

    try {
      const response = await fetch('/videos', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (response.ok) {
        addVideoModal.style.display = 'none';
        addVideoForm.reset();
        loadVideos();
      } else {
        const data = await response.json();
        alert(data.message || 'Error al agregar video');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  });

  // Búsqueda en tiempo real
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const videoCards = videoGrid.getElementsByClassName('video-card');

    Array.from(videoCards).forEach((card) => {
      const title = card
        .querySelector('.video-title')
        .textContent.toLowerCase();
      card.style.display = title.includes(searchTerm) ? 'block' : 'none';
    });
  });

  // Cargar videos al inicio
  loadVideos();
});
