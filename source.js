const sourceAddress = document.getElementById('source-address');
const copyStatus = document.getElementById('copy-status');
document.getElementById('copy-source').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(sourceAddress.value);
    copyStatus.textContent = 'Copied. Paste this link into AltStore’s Sources screen.';
  } catch {
    sourceAddress.focus();
    sourceAddress.select();
    copyStatus.textContent = 'The link is selected. Use your device’s Copy command.';
  }
});

// Read the current release from the same feed AltStore uses.
async function updateRelease() {
  try {
    const response = await fetch('source.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Feed unavailable');
    const feed = await response.json();
    const app = feed.apps.find(item => item.bundleIdentifier === 'com.motomirror.prototype.experimental');
    const release = app?.versions?.[0];
    if (!release || typeof release.version !== 'string') throw new Error('Release unavailable');
    const download = new URL(release.downloadURL, location.href);
    if (download.origin !== 'https://ne0n-apex.github.io' || !download.pathname.startsWith('/revx/') || !download.pathname.endsWith('.ipa')) throw new Error('Unexpected download address');
    const version = release.buildVersion ? `${release.version} (${release.buildVersion})` : release.version;
    document.getElementById('version').textContent = version;
    if (release.minOSVersion) document.getElementById('requires').textContent = `iOS ${release.minOSVersion.replace(/\.0$/, '')}+`;
    if (Number.isFinite(release.size) && release.size > 0) document.getElementById('size').textContent = `${(release.size / 1_000_000).toLocaleString(undefined, { maximumFractionDigits: 1 })} MB`;
    document.getElementById('download').href = download.href;
    if (typeof release.localizedDescription === 'string') document.getElementById('release-notes').textContent = release.localizedDescription;
    const date = new Date(typeof release.date === 'string' ? `${release.date.slice(0, 10)}T12:00:00` : NaN);
    if (!Number.isNaN(date.getTime())) document.getElementById('release-date').textContent = `Version ${release.version} · ${new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(date)}`;
  } catch {
    document.getElementById('feed-status').textContent = 'Live release details are temporarily unavailable. The last published release is shown above.';
  }
}
updateRelease();
