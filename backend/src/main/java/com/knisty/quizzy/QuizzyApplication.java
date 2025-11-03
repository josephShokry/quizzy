package com.knisty.quizzy;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class QuizzyApplication {

	public static void main(String[] args) {
		SpringApplication.run(QuizzyApplication.class, args);
	}

}
