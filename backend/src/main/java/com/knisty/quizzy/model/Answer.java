package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.sql.Timestamp;
import java.util.Objects;

@Getter
@Setter
@AllArgsConstructor
public class Answer {
    private Integer answerIndex;
    private Timestamp submissionTime;

    public Answer(Integer answerIndex) {
        this.answerIndex = answerIndex;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Answer answer = (Answer) o;
        return Objects.equals(answerIndex, answer.answerIndex);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(answerIndex);
    }
}
