import { createSlice } from '@reduxjs/toolkit'
import type { Player } from '../models/player';

export enum GameStatus {
  NOT_STARTED,
  RUNNING_ROUND,
  WAITING_ROUND_END,
  SHOWING_FEEDBACK,
  SHOWING_LEADERBOARD,
  ENDED
}

const initialState = {
  status: GameStatus.NOT_STARTED,
  leaderboard: [] as Player[],
  currentRound: 0,
  totalRounds: 0,
  connectedPlayers: 0
}

const GameSlice = createSlice({
  name: 'Game',
  initialState,
  reducers: {
    runNextRound: state => {
      state.status = GameStatus.RUNNING_ROUND;
    },
    setWaitingRoundEnd: state => {
      state.status = GameStatus.WAITING_ROUND_END;
    },
    showFeedback: state => {
      console.log("tryingggg")
      state.status = GameStatus.SHOWING_FEEDBACK;
    },
    showLeaderboard: state => {
      console.log("show leader board from the game slice")
      state.status = GameStatus.SHOWING_LEADERBOARD;
    },
    endGame: state => {
      state.status = GameStatus.ENDED;
    },
    setLeaderboard: (state, action) => {
      state.leaderboard = action.payload;
    }
  }
})

export const { runNextRound, setWaitingRoundEnd, showFeedback, showLeaderboard, endGame, setLeaderboard } = GameSlice.actions
export default GameSlice; 
