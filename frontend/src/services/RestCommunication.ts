const API_BASE = `http://${import.meta.env.VITE_BACKEND_URL}`;

export function sendGetRequest(url: string) {
  return fetch(`${API_BASE}${url}`, { method: 'GET' }).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to get at ${url}`);
    }
    return response.json();
  });
}

export function sendPostRequest(url: string, body: any) {
  return fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  }).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to post at ${url}`);
    }
    return response.json();
  });
}

export function sendPostRequestWithEmptyBody(url: string) {
  return sendPostRequest(url, null);
}
