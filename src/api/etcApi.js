import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const exportLdif = async (exportData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/export_ldif`, exportData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("LDAP 내보내기 실패:", error);
        throw new Error(error.response?.data || "LDAP 내보내기 실패");
    }
};

export const importLdif = async (importData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/import_ldif`, importData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("LDAP 가져오기 실패:", error);
        throw new Error(error.response?.data || "LDAP 가져오기 실패");
    }
};