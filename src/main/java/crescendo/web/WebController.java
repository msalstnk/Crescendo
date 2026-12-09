package crescendo.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebController {
    @GetMapping("/view")
    public String view(){
        return "view"; // templates/view.html 을 찾아 반환
    }
}
