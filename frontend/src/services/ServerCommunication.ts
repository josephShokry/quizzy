const API_BASE = "http://localhost:8080";

export function sendGetRequest(url: string, method: string) {
  return fetch(`${API_BASE}${url}`, { method }).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to ${method.toLowerCase()} at ${url}`);
    }
    return response.json();
  });
}

export function sendPostRequest(url: string, method: string, body: any) {
  return fetch(`${API_BASE}${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  }).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to ${method.toLowerCase()} at ${url}`);
    }
    return response.json();
  });
}