import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const searchEntry = async (searchData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/entry/search_entry`, searchData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });

        if (Array.isArray(response.data)) {
            return response.data.map(entry => {
                let formattedEntry = {};
                Object.keys(entry).forEach((key) => {
                    let value = entry[key];

                    // 배열이면 , 로 연결
                    if (Array.isArray(value)) {
                        formattedEntry[key] = value.join(", ");
                    }
                    // 객체면 JSON 문자열로 변환
                    else if (typeof value === "object" && value !== null) {
                        formattedEntry[key] = JSON.stringify(value);
                    }
                    // 기본 타입이면 그대로
                    else {
                        formattedEntry[key] = value;
                    }
                });
                return formattedEntry;
            });
        } else {
            console.error("잘못된 응답 형식:", response.data);
            return [];
        }
    } catch (error) {
        console.error("Entry 검색 실패:", error);
        return [];
    }
};

export const addEntry = async (entryData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/entry/add_entry`, entryData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`, // ✅ JWT 추가
            },
            withCredentials: true, // ✅ 쿠키 인증 필요시 추가
        });

        return response.data;
    } catch (error) {
        console.error("엔트리 추가 실패:", error.response?.data || error.message);
        throw new Error(error.response?.data || "엔트리 추가 실패");
    }
};

export const modifyEntry = async (modifyData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/entry/modify_dn_entry`, modifyData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "엔트리 수정 실패");
    }
};

export const deleteEntry = async (deleteData) => {
    try {
        const response = await axios.delete(`${BASE_URL}/ldap/entry/delete_entry`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            data: deleteData // DELETE 요청 시 body에 데이터 포함
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "엔트리 삭제 실패");
    }
};

export const copyEntry = async (copyData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/entry/copy_entry`, copyData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "엔트리 복사 실패");
    }
};

export const moveEntry = async (moveData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/entry/move_entry`, moveData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data || "엔트리 이동 실패");
    }
};