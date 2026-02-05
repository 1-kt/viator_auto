const statusEl = document.getElementById('status');
const runBtn = document.getElementById('runBtn');

function setStatus(msg) {
  statusEl.textContent = msg;
}

runBtn.addEventListener('click', async () => {
  runBtn.disabled = true;
  setStatus('?????...');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url || !tab.url.includes('viator.com')) {
    setStatus('???? viator.com ???');
    runBtn.disabled = false;
    return;
  }

  chrome.tabs.sendMessage(
    tab.id,
    { type: 'VIATOR_EXTRACT_EXPORT' },
    (response) => {
      if (chrome.runtime.lastError) {
        setStatus('???????????????');
      } else if (response && response.ok) {
        setStatus('?????????????');
      } else {
        setStatus('????????????');
      }
      runBtn.disabled = false;
    }
  );
});
