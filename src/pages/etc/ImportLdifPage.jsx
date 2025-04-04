import React, { useState } from "react";
import "../../styles/etc/ImportLdifPage.css";
import { importLdif } from "../../api/etcApi";

const ImportLdifPage = () => {
    const [inputFilePath, setInputFilePath] = useState("/opt/wbchae/import_ldap.ldif");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleImport = async () => {
        setLoading(true);
        setMessage("");

        try {
            const response = await importLdif({ inputFilePath });
            setMessage(`✅ 가져오기 완료: ${response}`);
        } catch (error) {
            setMessage(`❌ 오류 발생: ${error.message}`);
        }

        setLoading(false);
    };

    return (
        <div className="import-ldif-container">
            <h2>LDAP 가져오기 (Import LDIF)</h2>

            <label>파일 경로:</label>
            <input
                type="text"
                value={inputFilePath}
                onChange={(e) => setInputFilePath(e.target.value)}
            />

            <button onClick={handleImport} disabled={loading}>
                {loading ? "가져오는 중..." : "Import 실행"}
            </button>

            {message && <p className="import-message">{message}</p>}
        </div>
    );
};

export default ImportLdifPage;
