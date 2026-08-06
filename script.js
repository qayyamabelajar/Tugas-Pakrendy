document.addEventListener('DOMContentLoaded', function () {

  /* ===================== SIDEBAR (push, tanpa overlay) ===================== */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebar = document.getElementById('sidebar');
  const pageBody = document.getElementById('pageBody');

  function openSidebar() {
    sidebar.classList.add('open');
    pageBody.classList.add('pushed');
    hamburgerBtn.classList.add('open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    pageBody.classList.remove('pushed');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleSidebar() {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  }

  hamburgerBtn.addEventListener('click', function (e) {
    e.preventDefault();
    toggleSidebar();
  });

  pageBody.addEventListener('click', function () {
    if (sidebar.classList.contains('open')) closeSidebar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  document.querySelectorAll('.sidebar a').forEach(function (link) {
    link.addEventListener('click', function () {
      document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
      closeSidebar();
    });
  });

  /* ===================== ROUTING: HOME <-> LOGIN <-> DASHBOARD (satu file, via hash) ===================== */
  const homeView = document.getElementById('homeView');
  const loginView = document.getElementById('loginView');
  const dashboardView = document.getElementById('dashboardView');
  const navLoginBtn = document.getElementById('navLoginBtn');

  function showView() {
    const hash = window.location.hash;
    const isLogin = hash === '#login';
    const isDashboard = hash === '#dashboard';
    const isFullPage = isLogin || isDashboard;

    homeView.hidden = isFullPage;
    loginView.hidden = !isLogin;
    dashboardView.hidden = !isDashboard;

    document.body.classList.toggle('fullpage-mode', isFullPage);

    if (isFullPage) {
      navLoginBtn.style.display = 'none';
      closeSidebar();
    } else {
      navLoginBtn.style.display = 'flex';
    }

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', showView);
  showView(); // set tampilan awal saat halaman pertama kali dibuka

  /* ===================== FORM LOGIN ===================== */
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  const loginForm = document.getElementById('loginForm');

  togglePassword.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePassword.textContent = isHidden ? '🙈' : '👁';
  });

  const dashboardUsername = document.getElementById('dashboardUsername');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();

    const username = document.getElementById('username').value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      alert('Mohon isi username dan password terlebih dahulu.');
      return;
    }

    // Ganti bagian ini dengan proses autentikasi ke server jika sudah ada backend
    dashboardUsername.textContent = username;
    loginForm.reset();
    window.location.hash = '#dashboard';
  });
});