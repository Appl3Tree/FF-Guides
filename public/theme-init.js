(function () {
  try {
    var saved = window.localStorage.getItem('ffGuidesHub.theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (_) {
    // Default dark theme stays active if localStorage is unavailable.
  }
})();
