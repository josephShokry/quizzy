import { v4 as uuidv4 } from 'uuid';

const API_BASE = "http://localhost:8080"; //`http://${import.meta.env.BASE_URL}`;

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

export function getPlayerId(): string {
  const key = "playerId";
  let id = localStorage.getItem(key);
  if (!id) {
    id = uuidv4();//crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}
