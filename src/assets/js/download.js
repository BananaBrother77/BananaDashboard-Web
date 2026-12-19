const downloadEls = {
  downloadBtns: document.querySelectorAll('.download-button'),
  downloadCount: document.getElementById('downloadCount'),
  releaseVersion: document.getElementById('releaseVersion'),
  starCount: document.getElementById('starCount'),
};

const API = 'https://api.github.com/repos/BananaBrother77/BananaDashboard';

// Grabs JSON from the GitHub API, returning null on any failure

async function fetchJson(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error(`Failed to fetch ${url}: ${res.status}`);
      return null;
    }

    const data = await res.json();
    if (!data) {
      console.error(`No data received from ${url}`);
      return null;
    }

    return data;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return null;
  }
}

// One request shared by the version, the badges and every download click

const releasesPromise = fetchJson(`${API}/releases?per_page=100`);

function latestStable(releases) {
  return releases?.find((release) => !release.prerelease);
}

// Download the correct file when clicking on one of the download buttons

downloadEls.downloadBtns.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const release = latestStable(await releasesPromise);
    if (!release) return;

    const asset = release.assets?.find((asset) =>
      asset.name.endsWith(`.${btn.dataset.download}`),
    );
    if (!asset) {
      console.error(`No download found for ${btn.dataset.download}`);
      return;
    }

    window.location.href = asset.browser_download_url;
  });
});

async function setReleaseVersion() {
  const release = latestStable(await releasesPromise);
  if (!release) return;

  downloadEls.releaseVersion.textContent = release.tag_name;
}

async function setGithubStars() {
  const data = await fetchJson(API);
  if (!data) return;

  downloadEls.starCount.textContent = data.stargazers_count;
}

async function setDownloads() {
  const releases = await releasesPromise;
  if (!releases) return;

  const isPackage = (name) =>
    /\.(exe|deb|AppImage|pacman|tar\.gz)$/i.test(name);
  const total = releases
    .flatMap((release) => release.assets ?? [])
    .filter((asset) => isPackage(asset.name))
    .reduce((sum, asset) => sum + asset.download_count, 0);

  downloadEls.downloadCount.textContent = total;
}

setReleaseVersion();
setGithubStars();
setDownloads();
