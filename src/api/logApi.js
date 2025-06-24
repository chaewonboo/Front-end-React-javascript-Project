import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const fetchAccessLogs = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/logs/access_log_list`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Access 로그 조회 실패:", error);
        throw new Error(error.response?.data || "Access 로그 조회 실패");
    }
};

export const fetchAuditLogs = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/logs/audit_log_list`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("Audit 로그 조회 실패:", error);
        return { logFiles: [] }; // 에러 발생 시 빈 배열 반환
    }
};

export const fetchErrorLogs = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/logs/error_log_list`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error 로그 조회 실패:", error);
        return { logFiles: [] }; // 에러 발생 시 빈 배열 반환
    }
};

export const fetchReplicationLogs = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/logs/replication_log_list`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 인증 추가
            },
        });
        return response.data;
    } catch (error) {
        console.error("Replication 로그 조회 실패:", error);
        return { logFiles: [] }; // 에러 발생 시 빈 배열 반환
    }
};

export const fetchLogContent = async (type, filename) => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/logs/content`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            params: { type, filename },
        });
        return response.data;
    } catch (error) {
        console.error("로그 파일 내용 조회 실패:", error);
        throw new Error(error.response?.data || "로그 파일 조회 실패");
    }
};