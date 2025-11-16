import { sendGetRequest, sendPostRequestWithEmptyBody } from "./RestCommunication";

export function sendStartGameHttpRequest() {
  sendPostRequestWithEmptyBody('/api/admin/start-game').then(data => {
    console.log('Game started successfully:', data);
  }).catch(error => {
    console.error('Error starting game:', error);
  });
} 

export function sendPauseGameHttpRequest() {
  sendPostRequestWithEmptyBody('/api/admin/pause-game').then(data => {
    console.log('Game paused successfully:', data);
  }).catch(error => {
    console.error('Error pausing game:', error);
  });
} 

export function sendResumeGameHttpRequest() {
  sendPostRequestWithEmptyBody('/api/admin/resume-game').then(data => {
    console.log('Game resumed successfully:', data);
  }).catch(error => {
    console.error('Error resuming game:', error);
  });
} 

export function sendEndGameHttpRequest() {
  sendPostRequestWithEmptyBody('/api/admin/end-game').then(data => {
    console.log('Game ended successfully:', data);
  }).catch(error => {
    console.error('Error ending game:', error);
  });
}

export function getGameStatusHttpRequest() {
  return sendGetRequest('/api/admin/game-status')
    .then(data => {
      console.log('Fetched game status successfully:', data);
      return data;
    })
    .catch(error => {
      console.error('Error fetching game status:', error);
      throw error;
    });
}
