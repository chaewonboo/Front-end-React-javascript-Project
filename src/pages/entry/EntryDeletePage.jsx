import React, { useState } from "react";
import "../../styles/entry/EntryDeletePage.css";
import { deleteEntry } from "../../api/entryApi";

const EntryDeletePage = () => {
    const [distinguishedName, setDistinguishedName] = useState("");
    const [message, setMessage] = useState("");

    const handleDelete = async () => {
        try {
            const requestData = { distinguishedName };
            const response = await deleteEntry(requestData);
            setMessage(`삭제 완료: ${response}`);
        } catch (error) {
            setMessage(`삭제 실패: ${error.message}`);
        }
    };

    return (
        <div className="entry-delete-container">
            <h2>엔트리 삭제</h2>
            <div className="form-group">
                <label>DN (Distinguished Name)</label>
                <input type="text" value={distinguishedName} onChange={(e) => setDistinguishedName(e.target.value)} />
            </div>
            <button onClick={handleDelete}>삭제</button>
            {message && <p className="result-message">{message}</p>}
        </div>
    );
};

export default EntryDeletePage;
