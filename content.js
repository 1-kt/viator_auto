function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function log(msg) {
  let box = document.getElementById('viator-auto-log');
  if (!box) {
    box = document.createElement('div');
    box.id = 'viator-auto-log';
    box.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:999999;background:#111;color:#fff;padding:8px 10px;border-radius:6px;font-size:12px;max-width:260px;box-shadow:0 2px 8px rgba(0,0,0,0.25)';
    document.body.appendChild(box);
  }
  box.textContent = msg;
}

async function extractAllPages() {
  log('????...');
  let pageIndex = 1;

  while (true) {
    if (pageIndex > 1) {
      log(`???????? ${pageIndex} ??...`);
      await sleep(10000);
    }

    const extractBtn = document.querySelector('#vtp-extract-btn');
    if (extractBtn) extractBtn.click();
    await sleep(600);

    const next = document.querySelector('a[aria-label="Next"]');
    if (!next) break;

    next.click();
    pageIndex += 1;
    await sleep(1200);
  }
}

async function exportData() {
  log('???...');
  const exportBtn = document.querySelector('#vtp-export-btn');
  if (exportBtn) exportBtn.click();
}

async function runExtractExport() {
  if (!location.hostname.includes('viator.com')) return;
  await extractAllPages();
  await exportData();
  log('??');
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === 'VIATOR_EXTRACT_EXPORT') {
    runExtractExport()
      .then(() => sendResponse({ ok: true }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }
  return false;
});
