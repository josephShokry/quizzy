import { v4 as uuidv4 } from 'uuid';

export function getPlayerIdFromLocalStorage(): string {
  const key = "playerId";
  let id = localStorage.getItem(key);
  if (!id) {
    id = uuidv4();
    localStorage.setItem(key, id);
  }
  return id;
}

export function setPlayerIdToLocalStorage(id: string): void {
  const key = "playerId";
  localStorage.setItem(key, id);
}

export function getGameIdFromLocalStorage(): string | null {
  const key = "gameId";
  let id = localStorage.getItem(key);
//   if(!id)
//     throw new Error("Game ID not found in local storage");
  
  return id;
}

export function setGameIdToLocalStorage(id: string): void {
  const key = "gameId";
  localStorage.setItem(key, id);
}
