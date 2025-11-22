import { getGameIdFromLocalStorage, setGameIdToLocalStorage } from "./LocalStorageService";
import { sendGetRequest, sendPostRequestWithEmptyBody } from "./RestCommunication";

function callGameAction(action: string) {
  const gameId = getGameIdFromLocalStorage();
  return sendPostRequestWithEmptyBody(`/api/admin/game/${gameId}/${action}`)
    .then(data => {
      console.log(`Game ${action.replace('-', ' ')} successfully:`, data);
      return data;
    })
    .catch(error => {
      console.error(`Error ${action.replace('-', ' ')}:`, error);
      throw error;
    });
}

export function sendStartGameHttpRequest() {
  return callGameAction("start");
}

export function sendPauseGameHttpRequest() {
  return callGameAction("pause");
}

export function sendResumeGameHttpRequest() {
  return callGameAction("resume");
}

export function sendEndGameHttpRequest() {
  return callGameAction("end");
}

export function getGameStatusHttpRequest() {
  const gameId = getGameIdFromLocalStorage();
  return sendGetRequest(`/api/admin/game/${gameId}/status`)
    .then(data => {
      console.log("Fetched game status successfully:", data);
      return data;
    })
    .catch(error => {
      console.error("Error fetching game status:", error);
      throw error;
    });
}

export function createNewGameHttpRequest() {
  return sendPostRequestWithEmptyBody(`/api/admin/game`)
    .then(data => {
      console.log("Created new game successfully:", data);
      setGameIdToLocalStorage(data);
      return data;
    })
    .catch(error => {
      console.error("Error creating new game:", error);
      throw error;
    });
}

export function closeGameHttpRequest() {
  const gameId = getGameIdFromLocalStorage();
  return sendPostRequestWithEmptyBody(`/api/admin/game/${gameId}/close-room`)
    .then(data => {
      console.log("Closed game successfully:", data);
      localStorage.removeItem('gameId');
      return data;
    })
    .catch(error => {
      console.error("Error closing game:", error);
      throw error;
    });
}