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

export function getRoomIdFromLocalStorage(): string | null {
  const key = "roomId";
  let id = localStorage.getItem(key);
//   if(!id)
//     throw new Error("Game ID not found in local storage");
  
  return id;
}

export function setRoomIdToLocalStorage(id: string): void {
  const key = "roomId";
  localStorage.setItem(key, id);
}
