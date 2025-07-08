import React, { useState, useEffect } from "react";
import "../../styles/entry/EntryModifyPage.css";
import { modifyEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const EntryModifyPage = ({ open, onClose, baseDn }) => {
    const [oldDN, setOldDN] = useState("");
    const [newRDN, setNewRDN] = useState("");
    const [deleteOldRDN, setDeleteOldRDN] = useState(true);
    const [newSuperiorDN, setNewSuperiorDN] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (open && baseDn) {
            setOldDN(baseDn);

            const rdn = baseDn.split(',')[0];
            setNewRDN(rdn);
        }
    }, [open, baseDn]);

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

    if (!open) return null;

    return (
        <div className="entry-modify-modal">
            <div className="entry-modify-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 엔트리 RDN 수정</h2>
                <div className="form-group-old">
                    <label>기존 RDN (Old RDN)</label>
                    <input
                        type="text"
                        value={oldDN}
                        onChange={(e) => setOldDN(e.target.value)}
                        readOnly
                    />
                </div>
                <div className="form-group-new">
                    <label>새로운 RDN (New RDN)</label>
                    <input
                        type="text"
                        value={newRDN}
                        onChange={(e) => setNewRDN(e.target.value)}
                    />
                </div>
                <div className="form-group checkbox-group">
                    <input
                        type="checkbox"
                        checked={deleteOldRDN}
                        onChange={(e) => setDeleteOldRDN(e.target.checked)}
                    />
                    <label>기존 RDN 삭제 (Delete Old RDN)</label>
                </div>
                <div className="form-group-super">
                    <label>새로운 Superior DN (New Superior DN)</label>
                    <input
                        type="text"
                        value={newSuperiorDN}
                        onChange={(e) => setNewSuperiorDN(e.target.value)}
                    />
                </div>
                <div className="button-row">
                    <button className="cancel-btn" onClick={onClose}>닫기</button>
                    <button className="submit-btn" onClick={handleModify}>수정</button>
                </div>
                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default EntryModifyPage;
