import axios from "axios";

const BASE_URL = "http://192.168.56.103:8080";

export const exportLdif = async (exportData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/export_ldif`, exportData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("LDAP 내보내기 실패:", error);
        throw new Error(error.response?.data || "LDAP 내보내기 실패");
    }
};

export const exportLdifDownload = async (exportData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/export_ldif_download`, exportData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
            responseType: "blob",
        });

        const blob = new Blob([response.data], { type: "text/plain;charset=utf-8" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "exported_ldap.ldif";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("브라우저 다운로드 실패:", error);
        throw new Error("브라우저 다운로드 실패");
    }
};


export const importLdif = async (importData) => {
    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/import_ldif`, importData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("LDAP 가져오기 실패:", error);
        throw new Error(error.response?.data || "LDAP 가져오기 실패");
    }
};

export const importLdifUpload = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await axios.post(`${BASE_URL}/ldap/etc/import_ldif_upload`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("브라우저 가져오기 실패:", error);
        throw new Error(error.response?.data || "브라우저 가져오기 실패");
    }
};