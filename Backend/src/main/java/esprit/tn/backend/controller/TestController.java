package esprit.tn.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class TestController {

    @GetMapping("/test")
    public String test() {
        return "L'application SafeChild fonctionne correctement !";
    }

    @GetMapping("/")
    public String home() {
        return "Bienvenue sur l'API SafeChild Backend";
    }
}





