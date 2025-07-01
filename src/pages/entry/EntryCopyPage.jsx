import React, { useState, useEffect } from "react";
import "../../styles/entry/EntryCopyPage.css";
import { copyEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const EntryCopyPage = ({ open, onClose, baseDn }) => {
    const [originalDN, setOriginalDN] = useState("");
    const [newDN, setNewDN] = useState("");
    const [includeChildren, setIncludeChildren] = useState(false);
    const [message, setMessage] = useState("");
    const [deleteOldRDN, setDeleteOldRDN] = useState(false);

    useEffect(() => {
        if (open && baseDn) {
            setOriginalDN(baseDn);
            setNewDN(baseDn);
        }
    }, [open, baseDn]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        if (open) {
            document.addEventListener("keydown", handleKeyDown);
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, onClose]);

    const handleCopy = async () => {
        try {
            const requestData = { originalDN, newDN, includeChildren, deleteOldRDN };
            const response = await copyEntry(requestData);
            setMessage(`복사 완료: ${response}`);
        } catch (error) {
            setMessage(`복사 실패: ${error.message}`);
        }
    };

    if (!open) return null;

    return (
        <div className="entry-copy-modal">

            <div className="entry-copy-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 엔트리 복사</h2>
                <div className="form-group">
                    <label>원본 DN (Original DN)</label>
                    <input
                        type="text"
                        value={originalDN}
                        readOnly
                    />
                </div>
                <div className="form-group">
                    <label>새로운 DN (New DN)</label>
                    <input
                        type="text"
                        value={newDN}
                        onChange={(e) => setNewDN(e.target.value)}
                    />
                </div>
                <div className="form-group checkbox-group">
                    <input
                        type="checkbox"
                        checked={includeChildren}
                        onChange={(e) => setIncludeChildren(e.target.checked)}
                    />
                    <label>하위 엔트리 포함 (Include Children)</label>
                </div>
                <div className="form-group checkbox-group">
                    <input
                        type="checkbox"
                        checked={deleteOldRDN}
                        onChange={(e) => setDeleteOldRDN(e.target.checked)}
                    />
                    <label>기존 RDN 삭제 (Delete Old RDN)</label>
                </div>
                <div className="button-row">
                    <button className="cancel-btn" onClick={onClose}>닫기</button>
                    <button className="submit-btn" onClick={handleCopy}>복사</button>
                </div>
                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default EntryCopyPage;
