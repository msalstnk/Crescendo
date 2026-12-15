const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#formMessage");

document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    button.textContent = isPassword ? "숨기기" : "보기";
    button.setAttribute("aria-label", isPassword ? "비밀번호 숨기기" : "비밀번호 표시");
  });
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginMessage.textContent = "";
  loginMessage.classList.remove("success");

  const username = loginForm.username.value.trim();
  const password = loginForm.password.value;

  if (!username || !password) {
    loginMessage.textContent = "아이디와 비밀번호를 모두 입력해 주세요.";
    return;
  }

  const submitButton = loginForm.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "로그인 중...";

  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.login}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // 백엔드 LoginRequest DTO의 필드명과 일치해야 합니다.
      body: JSON.stringify({ username, password }),
      // 세션 로그인을 사용할 경우 브라우저가 세션 쿠키를 주고받도록 합니다.
      credentials: "same-origin"
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 400) {
        throw new Error("아이디 또는 비밀번호를 확인해 주세요.");
      }
      throw new Error("로그인 요청에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    }

    loginMessage.textContent = "로그인되었습니다.";
    loginMessage.classList.add("success");
    window.location.href = "/index.html";
  } catch (error) {
    loginMessage.textContent = error.message || "서버와 통신할 수 없습니다.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "로그인";
  }
});
