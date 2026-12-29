if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// "Install app" button (shown only when the browser says the app can be installed)
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (document.getElementById('install-app')) return;
  const b = document.createElement('button');
  b.id = 'install-app';
  b.textContent = 'Install app';
  b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:50;padding:10px 16px;border:0;border-radius:999px;background:#1d4ed8;color:#fff;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer';
  b.onclick = async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null;
    b.remove();
  };
  document.body.appendChild(b);
});
window.addEventListener('appinstalled', () => {
  const b = document.getElementById('install-app');
  if (b) b.remove();
});
