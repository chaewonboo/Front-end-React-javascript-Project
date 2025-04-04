import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const fetchServerStatus = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/status/server_status`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("서버 정보 조회 실패:", error);
        return null;
    }
};
