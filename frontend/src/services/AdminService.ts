import { sendPostRequest } from "./ServerCommunication";

export function sendStartGameHttpRequest() {
  sendPostRequest('/api/admin/start-game', 'POST', null).then(data => {
    console.log('Game started successfully:', data);
  }).catch(error => {
    console.error('Error starting game:', error);
  });
} 

export function sendPauseGameHttpRequest() {
  sendPostRequest('/api/admin/pause-game', 'POST', null).then(data => {
    console.log('Game paused successfully:', data);
  }).catch(error => {
    console.error('Error pausing game:', error);
  });
} 

export function sendResumeGameHttpRequest() {
  sendPostRequest('/api/admin/resume-game', 'POST', null).then(data => {
    console.log('Game resumed successfully:', data);
  }).catch(error => {
    console.error('Error resuming game:', error);
  });
} 

export function sendEndGameHttpRequest() {
  sendPostRequest('/api/admin/end-game', 'POST', null).then(data => {
    console.log('Game ended successfully:', data);
  }).catch(error => {
    console.error('Error ending game:', error);
  });
}
