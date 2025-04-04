import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const searchSchema = async (requestData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/schema/search_schema`, requestData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("스키마 검색 실패:", error);
        throw new Error(error.response?.data || "스키마 검색 실패");
    }
};

export const searchAllSchema = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/schema/search_all_schema`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("모든 스키마 검색 실패:", error);
        throw new Error(error.response?.data || "모든 스키마 검색 실패");
    }
};

export const registerSchema = async (schemaData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/schema/register_schema`, schemaData, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json",
            },
        });
        return response.data;
    } catch (error) {
        console.error("스키마 등록 실패:", error);
        throw new Error(error.response?.data || "스키마 등록 실패");
    }
};

export const deleteSchema = async (schemaData) => {
    try {
        const response = await axios.delete(`${BASE_URL}/ldap/schema/delete_schema`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json",
            },
            data: schemaData // DELETE 요청에서도 Body 데이터를 전송해야 함
        });
        return response.data;
    } catch (error) {
        console.error("스키마 삭제 실패:", error);
        throw new Error(error.response?.data || "스키마 삭제 실패");
    }
};