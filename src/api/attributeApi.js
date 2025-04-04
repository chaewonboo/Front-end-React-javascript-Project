import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const addAttribute = async (attributeData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/attribute/add_attributes`, attributeData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "어트리뷰트 추가 실패");
    }
};

export const modifyAttribute = async (attributeData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/attribute/replace_attributes`, attributeData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "어트리뷰트 수정 실패");
    }
};

export const deleteAttribute = async (attributeData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/attribute/delete_attributes`, attributeData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "어트리뷰트 삭제 실패");
    }
};

export const searchAttribute = async (attributeData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/attribute/search_entry_attributes`, attributeData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "어트리뷰트 검색 실패");
    }
};