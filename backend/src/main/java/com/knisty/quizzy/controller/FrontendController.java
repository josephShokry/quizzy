package com.knisty.quizzy.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendController {

    @GetMapping(value = {
            "/",
            "/player/**",
            "/admin/**",
            "/game/**"
    })
    public String forward() {
        return "forward:/index.html";
    }
}