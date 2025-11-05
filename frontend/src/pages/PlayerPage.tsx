import { useState } from 'react';
import type { Player } from '../models/player';
import GameLobby from '../components/GameLobby';
import PlayerInfo from '../components/PlayerInfo';
import { useWebSocket } from '../hooks/useWebSocket';




function PlayerPage() {
  const [players, setPlayers] = useState<Player>();
  const { isConnected } = useWebSocket();

  return (
    <div>
      {players ? <GameLobby /> : <PlayerInfo onPlayerInfoSubmit={setPlayers} />}
    </div>
  );
}

export default PlayerPage;
