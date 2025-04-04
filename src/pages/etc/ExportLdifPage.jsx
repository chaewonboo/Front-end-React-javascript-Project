import React, { useState } from "react";
import "../../styles/etc/ExportLdifPage.css";
import { exportLdif } from "../../api/etcApi";

const ExportLdifPage = () => {
    const [baseDN, setBaseDN] = useState("o=dsmentoring");
    const [outputFilePath, setOutputFilePath] = useState("/opt/wbchae/exported_ldap.ldif");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleExport = async () => {
        setLoading(true);
        setMessage("");

        try {
            const response = await exportLdif({ baseDN, outputFilePath });
            setMessage(`✅ 내보내기 완료: ${response}`);
        } catch (error) {
            setMessage(`❌ 오류 발생: ${error.message}`);
        }

        setLoading(false);
    };

    return (
        <div className="export-ldif-container">
            <h2>LDAP 내보내기 (Export LDIF)</h2>

            <label>Base DN:</label>
            <input
                type="text"
                value={baseDN}
                onChange={(e) => setBaseDN(e.target.value)}
            />

            <label>저장 경로:</label>
            <input
                type="text"
                value={outputFilePath}
                onChange={(e) => setOutputFilePath(e.target.value)}
            />

            <button onClick={handleExport} disabled={loading}>
                {loading ? "내보내는 중..." : "Export 실행"}
            </button>

            {message && <p className="export-message">{message}</p>}
        </div>
    );
};

export default ExportLdifPage;
