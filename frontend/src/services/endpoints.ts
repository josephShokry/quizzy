const BASE_URL = `${window.location.hostname}:8080`
const HTTP_BASE_URL = `http://${BASE_URL}`
const WEBSOCKET_BASE_URL = `ws://${BASE_URL}`

export const ENDPOINTS = {
  WEBSOCKET: `${WEBSOCKET_BASE_URL}/ws/websocket`,
  WEBSOCKET_USER: (userId: string) => `${WEBSOCKET_BASE_URL}/ws/websocket?userId=${userId}`,
  QUESTIONS_TOPIC: (roomId: string) => `/topic/game/${roomId}/questions`,
  LEADERBOARD_TOPIC: (roomId: string) => `/topic/game/${roomId}/leaderboard`,
  FEEDBACK_TOPIC: (roomId: string, userId: string) => `/user/${userId}/game/${roomId}/feedback`,
  GAMESTATE_TOPIC: (roomId: string) => `/admin/game/${roomId}/state`,
  ANSWER_DEST: (roomId: string) => `/app/room/${roomId}/answer`,
  REGISTER_PLAYER: (roomId: string) => `${HTTP_BASE_URL}/api/player/room/${roomId}/register`,
  UPLOAD_CSV: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/upload-questions`,
};

export const ADMIN_ENDPOINTS = {
  START: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/start`,
  PAUSE: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/pause`,
  RESUME: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/resume`,
  END: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/end`,
  STATUS: (roomId: string) => `${HTTP_BASE_URL}/api/admin/game/${roomId}/status`,
  CREATE: `${HTTP_BASE_URL}/api/admin/room`,
  CLOSE: (roomId: string) => `${HTTP_BASE_URL}/api/admin/room/${roomId}/close`,
};