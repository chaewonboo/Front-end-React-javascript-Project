import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const fetchSyncConfigs = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/ldap/sync/list`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("싱크 리스트 가져오기 실패:", error);
        throw error;
    }
};

export const registerSyncInfo = async (syncData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/sync/register`, syncData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        });
        return response.data;
    } catch (error) {
        console.error("Sync 등록 실패:", error);
        throw new Error(error.response?.data || "Sync 등록 실패");
    }
};

export const registerSyncMap = async (data) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/sync/map_register`, data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        });
        return response.data;
    } catch (error) {
        console.error("Sync 매핑 등록 실패:", error);
        throw new Error(error.response?.data || "Sync 매핑 등록 실패");
    }
};

export const runSyncJob = async (requestData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/sync/run`, requestData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Sync 실행 실패:", error);
        throw new Error(error.response?.data || "Sync 실행 실패");
    }
};

export const updateSyncConfig = async (data) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/sync/update-config`, data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        });
        return response.data;
    } catch (error) {
        console.error("Sync Config 수정 실패:", error);
        throw new Error(error.response?.data || "Sync Config 수정 실패");
    }
};

export const initializeSyncConfig = async (dnValue) => {
    try {
        const response = await axios.post(
            `${BASE_URL}/ldap/sync/initialize`,
            { dn: dnValue },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json"
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("Sync 초기화 실패:", error);
        throw new Error(error.response?.data || "Sync 초기화 실패");
    }
};


export const fetchSyncLog = async (systemName) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/sync/log`, { systemName }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        });
        return response.data;
    } catch (error) {
        console.error("로그 조회 실패:", error);
        throw new Error(error.response?.data || "로그 조회 실패");
    }
};

export const deleteSyncConfig = async ({ systemName, includeSubtree }) => {
    const distinguishedName = `systemName=${systemName},ou=syncConfigs,o=dsmentoring`;

    const response = await axios.post(`${BASE_URL}/ldap/sync/delete`, {
        distinguishedName: distinguishedName,
        includeSubtree: includeSubtree ?? true
    }, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json"
        }
    });

    return response.data;
};
