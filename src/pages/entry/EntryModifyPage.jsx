import React, { useState } from "react";
import "../../styles/entry/EntryModifyPage.css";
import { modifyEntry } from "../../api/entryApi";

const EntryModifyPage = () => {
    const [oldDN, setOldDN] = useState("");
    const [newRDN, setNewRDN] = useState("");
    const [deleteOldRDN, setDeleteOldRDN] = useState(true);
    const [newSuperiorDN, setNewSuperiorDN] = useState("");
    const [message, setMessage] = useState("");

    const handleModify = async () => {
        try {
            const requestData = {
                oldDN,
                newRDN,
                deleteOldRDN,
                newSuperiorDN
            };

            const response = await modifyEntry(requestData);
            setMessage(`수정 완료: ${response}`);
        } catch (error) {
            setMessage(`수정 실패: ${error.message}`);
        }
    };

    return (
        <div className="entry-modify-container">
            <h2>엔트리 수정</h2>
            <div className="form-group">
                <label>기존 DN (Old DN)</label>
                <input type="text" value={oldDN} onChange={(e) => setOldDN(e.target.value)} />
            </div>
            <div className="form-group">
                <label>새로운 RDN (New RDN)</label>
                <input type="text" value={newRDN} onChange={(e) => setNewRDN(e.target.value)} />
            </div>
            <div className="form-group">
                <label>기존 RDN 삭제 (Delete Old RDN)</label>
                <input type="checkbox" checked={deleteOldRDN} onChange={(e) => setDeleteOldRDN(e.target.checked)} />
            </div>
            <div className="form-group">
                <label>새로운 Superior DN (New Superior DN)</label>
                <input type="text" value={newSuperiorDN} onChange={(e) => setNewSuperiorDN(e.target.value)} />
            </div>
            <button onClick={handleModify}>수정</button>
            {message && <p className="result-message">{message}</p>}
        </div>
    );
};

export default EntryModifyPage;
