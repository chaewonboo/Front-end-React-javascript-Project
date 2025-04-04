import React, { useState } from "react";
import "../../styles/entry/EntryCopyPage.css";
import { copyEntry } from "../../api/entryApi";

const EntryCopyPage = () => {
    const [originalDN, setOriginalDN] = useState("");
    const [newDN, setNewDN] = useState("");
    const [includeChildren, setIncludeChildren] = useState(false);
    const [message, setMessage] = useState("");

    const handleCopy = async () => {
        try {
            const requestData = { originalDN, newDN, includeChildren };
            const response = await copyEntry(requestData);
            setMessage(`복사 완료: ${response}`);
        } catch (error) {
            setMessage(`복사 실패: ${error.message}`);
        }
    };

    return (
        <div className="entry-copy-container">
            <h2>엔트리 복사</h2>
            <div className="form-group">
                <label>원본 DN (Original DN)</label>
                <input type="text" value={originalDN} onChange={(e) => setOriginalDN(e.target.value)} />
            </div>
            <div className="form-group">
                <label>새로운 DN (New DN)</label>
                <input type="text" value={newDN} onChange={(e) => setNewDN(e.target.value)} />
            </div>
            <div className="form-group checkbox-group">
                <input type="checkbox" checked={includeChildren} onChange={(e) => setIncludeChildren(e.target.checked)} />
                <label>하위 엔트리 포함 (Include Children)</label>
            </div>
            <button onClick={handleCopy}>복사</button>
            {message && <p className="result-message">{message}</p>}
        </div>
    );
};

export default EntryCopyPage;
