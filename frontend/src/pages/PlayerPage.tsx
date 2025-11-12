import { useState } from 'react';
import type { Player } from '../models/player';
import GameLobby from '../components/GameLobby';
import PlayerInfo from '../components/PlayerInfo';
import { useWebSocket } from '../hooks/useWebSocket';




function PlayerPage() {
  const [player, setPlayer] = useState<Player>();
  const { sendAnswer } = useWebSocket();

  return (
    <div>
      {player ? <GameLobby sendAnswer={sendAnswer} /> : <PlayerInfo onPlayerInfoSubmit={setPlayer} />}
    </div>
  );
}

export default PlayerPage;
