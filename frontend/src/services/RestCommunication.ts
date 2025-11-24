export function sendGetRequest(url: string) {
  return fetch(`${url}`, { method: 'GET' }).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to get at ${url}`);
    }
    return response.json();
  });
}

export function sendPostRequest(url: string, body: any) {
  return fetch(`${url}`, {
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

export function sendDeleteRequestWithEmptyBody(url: string) {
  return fetch(`${url}`, {
    method: 'DELETE'
  }).then(response => {
    if (!(response.status === 204)) {
      throw new Error(`Failed to delete at ${url}`);
    }
    return response.json();
  });
}
