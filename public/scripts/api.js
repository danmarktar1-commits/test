const API_BASE = '/api/dashboard';

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const message = await response
      .json()
      .catch(() => ({ message: response.statusText || 'Request failed' }));
    const error = new Error(message.message || 'Request failed');
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function fetchSummary() {
  return request(`${API_BASE}/summary`);
}

export async function fetchActivity({ page = 1, pageSize = 6 } = {}) {
  return request(`${API_BASE}/activity?page=${page}&pageSize=${pageSize}`);
}

export async function fetchImages({ page = 1, pageSize = 9 } = {}) {
  return request(`${API_BASE}/images?page=${page}&pageSize=${pageSize}`);
}

export async function fetchImageHistory(imageId) {
  return request(`${API_BASE}/images/${imageId}/history`);
}

export async function downloadImage(imageId) {
  const url = `${API_BASE}/images/${imageId}/download`;
  const response = await fetch(url);
  if (!response.ok) {
    const message = await response
      .json()
      .catch(() => ({ message: response.statusText || 'Download failed' }));
    const error = new Error(message.message || 'Unable to download image');
    error.status = response.status;
    throw error;
  }
  const blob = await response.blob();
  const disposition = response.headers.get('Content-Disposition');
  let filename = 'asset.svg';
  if (disposition) {
    const match = disposition.match(/filename="?([^";]+)"?/);
    if (match) {
      filename = match[1];
    }
  }
  return { blob, filename };
}
