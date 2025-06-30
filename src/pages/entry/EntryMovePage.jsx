import React, { useState, useEffect } from "react";
import "../../styles/entry/EntryMovePage.css";
import { moveEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const EntryMovePage = ({ open, onClose, baseDn }) => {
    const [originalDN, setOriginalDN] = useState("");
    const [moveDN, setMoveDN] = useState("");
    const [includeChildren, setIncludeChildren] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (open && baseDn) setOriginalDN(baseDn);
    }, [open, baseDn]);

    const handleMove = async () => {
        try {
            const requestData = { originalDN, moveDN, includeChildren };
            const response = await moveEntry(requestData);
            setMessage(`이동 완료: ${response}`);
        } catch (error) {
            setMessage(`이동 실패: ${error.message}`);
        }
    };

    if (!open) return null;

    return (
        <div className="entry-move-modal" onClick={onClose}>
            <div className="entry-move-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 엔트리 이동</h2>
                <div className="form-group-original">
                    <label>From DN (Original DN)</label>
                    <input type="text" value={originalDN} onChange={(e) => setOriginalDN(e.target.value)} />
                </div>
                <div className="form-group-new">
                    <label>To DN (Move DN)</label>
                    <input type="text" value={moveDN} onChange={(e) => setMoveDN(e.target.value)} />
                </div>
                <div className="form-group checkbox-group">
                    <input
                        type="checkbox"
                        checked={includeChildren}
                        onChange={(e) => setIncludeChildren(e.target.checked)}
                    />
                    <label>하위 엔트리 포함 (Include Children)</label>
                </div>
                <div className="button-row">
                    <button className="cancel-btn" onClick={onClose}>닫기</button>
                    <button className="submit-btn" onClick={handleMove}>이동</button>
                </div>
                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default EntryMovePage;
