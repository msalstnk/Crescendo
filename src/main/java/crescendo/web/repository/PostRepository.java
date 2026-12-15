package crescendo.web.repository;

import crescendo.web.dto.PostSignup;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;

import java.sql.PreparedStatement;

@Repository
public class PostRepository {

    private final JdbcTemplate jdbcTemplate;

    public PostRepository(JdbcTemplate jdbcTemplate){ this.jdbcTemplate = jdbcTemplate; };

    public boolean thereisbyemail(PostSignup newAccount) {
        String sql = """
                SELECT COUNT(*)
                FROM users
                WHERE email = ?
                """;
        // 같은 이메일을 가지고 있는 유저수 조회
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, newAccount.getEmail()); // 있으면 true
        // Inter.class -> 결과를 integer 로 반환
        return count > 0;

    }
    public int Signup(PostSignup newAccount){

        if(!thereisbyemail(newAccount)){

            String sql = """
                    INSERT INTO account (username, email, password)
                    VALUES(? , ?, ?)
                    """;
            KeyHolder kyeholder =new GeneratedKeyHolder();
            jdbcTemplate.update(connection-> {
                PreapredStatement ps = connection.prepareStatement(
                    sql,
                    PreparedStatement.RETURN_GENERATED_KEYS // sql 실행후 자동생성된 키 받음
                );
                ps.setString(1, newAccount.getUsername());
                ps.setString(2, newAccount.getEmail());
                ps.setString(3, newAccount.getPassword()); // 비밀번호 암호화해서 넣기
                return ps;
            }, kyeholder);
            return keyholder.getKey().intValue();

        }
        return 0; // 중복일때 어떤 값?
    }

}
