package crescendo.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;


@Controller
public class WebController {
    @GetMapping("/view")
    public String view(){
        return "view"; // templates/view.html 을 찾아 반환
    };

}

@RestController // http 요청을 처리하는 controller라는걸 spring에게 알려줌
                // 메서드 반환값을 html페이지가 아닌 json등의 데이터로 전달
@RequestMapping("/users") // 이 컨트롤러에 속한 api들의 공통 경로
public class UserController{

    private final PostService postservice; //서비스 객체
    public UserController(PostService postservice){
        this.postservice = postservice; // 생성자 주입
    }
    @PostMapping("/signup")
    public ResponseEntity<Integer> signup( // http 응답구성
            @RequestBody PostSginup newAccount
                                           // @request body -> http 요청 본문에 담긴 json데이터를 자바(post signup) 객체로 변환
    ){
        int userid = postservice.signup(newAccount); // 회원가입 로직 
        return ResponseEntity.status(HttpStatus.CREATED).body(userId); // http응답 반환
    }
}