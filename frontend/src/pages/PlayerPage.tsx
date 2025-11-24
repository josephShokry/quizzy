import { useState } from 'react';
import type { Player } from '../models/player';
import GameLobby from '../components/GameLobby';
import PlayerInfo from '../components/PlayerInfo';
import { useWebSocket } from '../hooks/useWebSocket';
import { setRoomIdToLocalStorage } from '../services/LocalStorageService';

function PlayerPage() {
  const [player, setPlayer] = useState<Player>();
  const { sendAnswer } = useWebSocket();

  const handlePlayerInfoSubmit = (roomId: string, playerInfo: Player) => {
    setPlayer(playerInfo);
    setRoomIdToLocalStorage(roomId);
  }

  return (
    <div>
      {player ? <GameLobby sendAnswer={sendAnswer} /> : <PlayerInfo onPlayerInfoSubmit={handlePlayerInfoSubmit} />}
    </div>
  );
}

export default PlayerPage;
