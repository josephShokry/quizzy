import { useState } from 'react';
import type { Player } from '../models/player';
import GameLobby from '../components/GameLobby';
import PlayerInfo from '../components/PlayerInfo';
import { useWebSocket } from '../hooks/useWebSocket';
import { setGameIdToLocalStorage } from '../services/LocalStorageService';




function PlayerPage() {
  const [player, setPlayer] = useState<Player>();
  const { sendAnswer } = useWebSocket();

  const handlePlayerInfoSubmit = (playerInfo: Player, roomId: string) => {
    setPlayer(playerInfo);
    setGameIdToLocalStorage(roomId);
  }

  return (
    <div>
      {player ? <GameLobby sendAnswer={sendAnswer} /> : <PlayerInfo onPlayerInfoSubmit={handlePlayerInfoSubmit} />}
    </div>
  );
}

export default PlayerPage;
