import React, { useState } from "react";
import "../../styles/etc/ExportLdifPage.css";
import { exportLdif, exportLdifDownload } from "../../api/etcApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const ExportLdifPage = ({ open, onClose }) => {
    const [baseDN, setBaseDN] = useState("o=dsmentoring");
    const [outputFilePath, setOutputFilePath] = useState("/opt/wbchae/exported_ldap.ldif");
    const [filter, setFilter] = useState("");
    const [attributesInput, setAttributesInput] = useState("");
    const [scope, setScope] = useState("BASE");
    const [loading, setLoading] = useState(false);
    const [useBase64, setUseBase64] = useState(true);
    const [message, setMessage] = useState("");

    const handleExport = async () => {
        setLoading(true);
        setMessage("");

        const attributes = attributesInput
            .split(",")
            .map((attr) => attr.trim())
            .filter((attr) => attr !== "");

        try {
            const response = await exportLdif({
                baseDN,
                outputFilePath,
                filter: filter.trim(),
                attributes: attributes.length > 0 ? attributes : null,
                scope,
                decodeBase64: !useBase64
            });
            setMessage(`내보내기 완료: ${response}`);
        } catch (error) {
            setMessage(`오류 발생: ${error.message}`);
        }

        setLoading(false);
    };

    const handleBrowserExport = async () => {
        setLoading(true);
        setMessage("");

        const attributes = attributesInput
            .split(",")
            .map((attr) => attr.trim())
            .filter((attr) => attr !== "");

        try {
            await exportLdifDownload({
                baseDN,
                filter: filter.trim(),
                attributes: attributes.length > 0 ? attributes : null,
                scope,
                decodeBase64: !useBase64,
                download: true
            });
            setMessage("브라우저로 다운로드 완료");
        } catch (error) {
            setMessage(`오류 발생: ${error.message}`);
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
                    <input type="text" value={baseDN} onChange={(e) => setBaseDN(e.target.value)} />
                </div>

                <div className="form-group-export">
                    <label>필터 (Filter):</label>
                    <input
                        type="text"
                        placeholder="예: (objectClass=inetOrgPerson)"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>

                <div className="form-group-export">
                    <label>속성 (Attributes):</label>
                    <input
                        type="text"
                        placeholder="예: cn, sn, mail"
                        value={attributesInput}
                        onChange={(e) => setAttributesInput(e.target.value)}
                    />
                </div>

                <div className="form-group-export horizontal-scope-group">
                    <label>검색 범위 (Scope):</label>
                    <div className="radio-group-export">
                        <label><input type="radio" value="BASE" checked={scope === "BASE"} onChange={(e) => setScope(e.target.value)} /> BASE</label>
                        <label><input type="radio" value="ONE" checked={scope === "ONE"} onChange={(e) => setScope(e.target.value)} /> ONE</label>
                        <label><input type="radio" value="SUB" checked={scope === "SUB"} onChange={(e) => setScope(e.target.value)} /> SUB</label>
                    </div>
                </div>

                <div className="form-group-export horizontal-transform-group">
                    <label className="transform-label">변환:</label>
                    <label className="checkbox-inline">
                        <input
                            type="checkbox"
                            checked={useBase64}
                            onChange={() => setUseBase64(!useBase64)}
                        />
                        <span>표준 변환 (한글, 특수문자 등을 <strong>Base64</strong>로 변환)</span>
                    </label>
                </div>

                <div className="form-group-export">
                    <label>저장 경로:</label>
                    <input
                        type="text"
                        value={outputFilePath}
                        onChange={(e) => setOutputFilePath(e.target.value)}
                    />
                </div>

                <div className="button-group">
                    <button onClick={handleBrowserExport} disabled={loading}>
                        {loading ? "다운로드 중..." : "Browser Export 실행"}
                    </button>
                    <button onClick={handleExport} disabled={loading}>
                        {loading ? "내보내는 중..." : "Server Export 실행"}
                    </button>
                </div>

                {message && <p className="export-message">{message}</p>}
            </div>
        </div>
    );
};

export default ExportLdifPage;
