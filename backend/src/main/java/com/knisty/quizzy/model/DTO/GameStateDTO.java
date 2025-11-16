package com.knisty.quizzy.model.DTO;

import lombok.Builder;

@Builder
public class GameStateDTO {
    public Integer totalRounds;
    public Integer numberOfPlayers;
    public Integer currentRoundNumber;
}
