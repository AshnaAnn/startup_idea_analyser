window.API_BASE_URL = (() => {
  const { protocol, hostname, port, origin } = window.location;
  const isLocalFile = protocol === 'file:';
  const isLocalHost = ['localhost', '127.0.0.1'].includes(hostname);
  const isDockerFrontend = origin === 'http://localhost:3000' || origin === 'http://127.0.0.1:3000';

  if (isDockerFrontend) {
    return '/api';
  }

  if (isLocalFile || isLocalHost) {
    return 'http://localhost:5000/api';
  }

  if (port === '5000') {
    return `${origin}/api`;
  }

  return '/api';
})();

window.API_BASE_URLS = Array.from(
  new Set([
    window.API_BASE_URL,
    'http://localhost:5000/api',
    'http://127.0.0.1:5000/api',
    '/api'
  ])
);

window.apiFetch = async (path, options = {}) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  let lastError = null;

  for (const baseUrl of window.API_BASE_URLS) {
    try {
      return await fetch(`${baseUrl}${normalizedPath}`, options);
    } catch (error) {
      lastError = error;
    }
  }

  throw new Error(
    'Unable to reach the backend server. Start the backend on port 5000 or run Docker Compose.'
  );
};

window.logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('user');
  window.location.href = './index.html';
};

window.checkAuth = (requiredRole) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token || !role) {
    window.location.href = './login.html';
    return false;
  }

  if (requiredRole && role !== requiredRole) {
    window.location.href = role === 'admin' ? './admin-dashboard.html' : './dashboard.html';
    return false;
  }

  return true;
};

window.initRevealAnimations = () => {
  const sections = document.querySelectorAll('.reveal-section');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  sections.forEach((section) => observer.observe(section));
};
