package com.knisty.quizzy.model.DTO;

import com.knisty.quizzy.model.Choice;
import lombok.AllArgsConstructor;

import java.util.List;

@AllArgsConstructor
public class FeedbackDTO {
    public Integer correctAnswerIndex;
    public Integer playerAnswerIndex;
    public List<Choice> choices;
}
