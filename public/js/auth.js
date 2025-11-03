document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const navBrand =
    document.querySelector('.nav-brand') ||
    document.querySelector('a.nav-brand');

  // Si quieres que el botón abra el modal en lugar de ir a login.html,
  // modifica esto para mostrar modal en vez de cambiar location.
  if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
      // si tienes modal de login usa: document.getElementById('loginModal').style.display = 'block';
      // si prefieres página dedicada:
      window.location.href = '/login.html';
    });
  }

  // Marca/nombre vuelve al inicio
  if (navBrand) {
    navBrand.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = '/';
    });
  }
});
