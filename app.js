const button = document.getElementById('copy');
button?.addEventListener('click', async () => {
  const value = document.getElementById('source-url').textContent;
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = 'Source link copied. Paste it into AltStore’s Sources screen.';
  } catch {
    status.textContent = 'Touch and hold the source link to copy it.';
  }
});
