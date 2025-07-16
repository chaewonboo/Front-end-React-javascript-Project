import React, { useState, useEffect } from "react";
import "../../styles/entry/EntryDeletePage.css";
import { deleteEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const EntryDeletePage = ({ open, onClose, baseDn }) => {
    const [distinguishedName, setDistinguishedName] = useState("");
    const [includeSubtree, setIncludeSubtree] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (open && baseDn) {
            setDistinguishedName(baseDn);
        }
    }, [open, baseDn]);

    const handleDelete = async () => {
        try {
            const requestData = {
                distinguishedName,
                includeSubtree,
            };
            const response = await deleteEntry(requestData);
            setMessage(`삭제 완료: ${response}`);
        } catch (error) {
            setMessage(`삭제 실패: ${error.message}`);
        }
    };

    if (!open) return null;

    return (
        <div className="entry-delete-modal">
            <div className="entry-delete-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline size={24} />
                </button>
                <h2>| 엔트리 삭제</h2>
                <div className="form-group">
                    <label>DN (Distinguished Name)</label>
                    <input
                        type="text"
                        value={distinguishedName}
                        onChange={(e) => setDistinguishedName(e.target.value)}
                    />
                </div>
                <div className="form-group checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={includeSubtree}
                            onChange={(e) => setIncludeSubtree(e.target.checked)}
                        />
                        하위 엔트리 포함 삭제
                    </label>
                </div>
                <div className="button-row">
                    <button className="cancel-btn" onClick={onClose}>닫기</button>
                    <button className="submit-btn" onClick={handleDelete}>삭제</button>
                </div>
                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default EntryDeletePage;
