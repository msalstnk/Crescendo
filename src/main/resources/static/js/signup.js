const signupForm = document.querySelector("#signupForm");
const signupMessage = document.querySelector("#formMessage");

document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    button.textContent = isPassword ? "숨기기" : "보기";
    button.setAttribute("aria-label", isPassword ? "비밀번호 숨기기" : "비밀번호 표시");
  });
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  signupMessage.textContent = "";
  signupMessage.classList.remove("success");

  const username = signupForm.username.value.trim();
  const email = signupForm.email.value.trim();
  const password = signupForm.password.value;
  const passwordConfirm = signupForm.passwordConfirm.value;

  if (username.length < 4) {
    signupMessage.textContent = "아이디는 4자 이상 입력해 주세요.";
    return;
  }
  if (!email || !signupForm.email.checkValidity()) {
    signupMessage.textContent = "올바른 이메일 주소를 입력해 주세요.";
    return;
  }
  if (password.length < 8) {
    signupMessage.textContent = "비밀번호는 8자 이상 입력해 주세요.";
    return;
  }
  if (password !== passwordConfirm) {
    signupMessage.textContent = "비밀번호가 서로 일치하지 않습니다.";
    return;
  }

  const submitButton = signupForm.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "가입 처리 중...";

  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.signup}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // 백엔드 SignupRequest DTO의 필드명과 일치해야 합니다.
      body: JSON.stringify({ username, email, password }),
      credentials: "same-origin"
    });

    if (!response.ok) {
      if (response.status === 409) {
        throw new Error("이미 사용 중인 아이디 또는 이메일입니다.");
      }
      if (response.status === 400) {
        throw new Error("입력한 정보를 확인해 주세요.");
      }
      throw new Error("회원가입에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    }

    signupMessage.textContent = "회원가입이 완료되었습니다. 로그인해 주세요.";
    signupMessage.classList.add("success");
    signupForm.reset();
    window.setTimeout(() => {
      window.location.href = "/login.html";
    }, 900);
  } catch (error) {
    signupMessage.textContent = error.message || "서버와 통신할 수 없습니다.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "계정 만들기";
  }
});
