const copyBtn = document.getElementById('copyBtn');
    const toast = document.getElementById('toast');
    const SERVER_CODE = '0tasunxw';

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(SERVER_CODE).catch(() => {});
      showToast(`Код "${SERVER_CODE}" скопійовано!`);
    });

    function openSection(section) {
      showToast(`Відкрито розділ: ${section}`);
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 2200);
    }
