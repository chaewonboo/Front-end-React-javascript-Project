// login API 설정
const API_URL = "http://192.168.56.103:8080"; // 백엔드 서버 주소

// 백앤드 API 에 username과 password 를 전달
export const login = async (username, password) => {
    try {
        const response = await fetch(`${API_URL}/ldap/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ bindDn: username, password: password }),
        });

        if (!response.ok) {
            throw new Error("로그인 실패! 잘못된 자격 증명입니다.");
        }

        const token = await response.text(); // JWT 토큰 받기
        return token;
    } catch (error) {
        console.error("로그인 오류:", error.message);
        return null;
    }
};
