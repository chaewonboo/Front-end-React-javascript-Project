import React, { useState } from "react";
import "../../styles/etc/ExportLdifPage.css";
import { exportLdif } from "../../api/etcApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const ExportLdifPage = ({ open, onClose }) => {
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

    if (!open) return null;

    return (
        <div className="export-ldif-modal">
            <div className="export-ldif-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| LDAP 내보내기 (Export LDIF)</h2>

                <div className="form-group-export">
                    <label>Base DN:</label>
                    <input
                        type="text"
                        value={baseDN}
                        onChange={(e) => setBaseDN(e.target.value)}
                    />
                </div>

                <div className="form-group-export">
                    <label>저장 경로:</label>
                    <input
                        type="text"
                        value={outputFilePath}
                        onChange={(e) => setOutputFilePath(e.target.value)}
                    />
                </div>

                <button onClick={handleExport} disabled={loading}>
                    {loading ? "내보내는 중..." : "Export 실행"}
                </button>

                {message && <p className="export-message">{message}</p>}
            </div>
        </div>
    );
};

export default ExportLdifPage;
