// 백엔드 API 주소를 한곳에서 관리합니다.
// 같은 Spring Boot 서버에서 프론트엔드를 제공한다면 빈 문자열을 유지하세요.
const API_BASE_URL = "";

// 백엔드에서 사용할 엔드포인트 경로입니다.
// 실제 Controller의 @PostMapping 경로와 일치시켜야 합니다.
const API_ENDPOINTS = {
  login: "/users/login",
  signup: "/users/signup"
};
