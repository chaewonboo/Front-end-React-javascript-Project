import React, { useState } from "react";
import "../../styles/entry/EntryMovePage.css";
import { moveEntry } from "../../api/entryApi";

const EntryMovePage = () => {
    const [originalDN, setOriginalDN] = useState("");
    const [moveDN, setMoveDN] = useState("");
    const [includeChildren, setIncludeChildren] = useState(false);
    const [message, setMessage] = useState("");

    const handleMove = async () => {
        try {
            const requestData = { originalDN, moveDN, includeChildren };
            const response = await moveEntry(requestData);
            setMessage(`이동 완료: ${response}`);
        } catch (error) {
            setMessage(`이동 실패: ${error.message}`);
        }
    };

    return (
        <div className="entry-move-container">
            <h2>엔트리 이동</h2>
            <div className="form-group">
                <label>원본 DN (Original DN)</label>
                <input type="text" value={originalDN} onChange={(e) => setOriginalDN(e.target.value)} />
            </div>
            <div className="form-group">
                <label>새로운 DN (Move DN)</label>
                <input type="text" value={moveDN} onChange={(e) => setMoveDN(e.target.value)} />
            </div>
            <div className="form-group checkbox-group">
                <input type="checkbox" checked={includeChildren} onChange={(e) => setIncludeChildren(e.target.checked)} />
                <label>하위 엔트리 포함 (Include Children)</label>
            </div>
            <button onClick={handleMove}>이동</button>
            {message && <p className="result-message">{message}</p>}
        </div>
    );
};

export default EntryMovePage;
