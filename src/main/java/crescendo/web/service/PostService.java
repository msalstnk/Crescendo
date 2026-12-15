package crescendo.web.service;

import crescendo.web.dto.PostSignup;
import crescendo.web.repository.PostRepository;
import org.springframework.stereotype.Service;



@Service
public class PostService {

    private final PostRespository postrepository;

    public PostService(PostRepository postrepository){this.postrepository = postrepository;}

    public int makenewaccount(PostSignup newAccount){return postrepository.Signup(newAccount);}

}
