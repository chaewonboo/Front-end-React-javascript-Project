// src/pages/sync/SyncLogPage.jsx
import React, { useEffect, useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import "../../styles/sync/SyncLogPage.css";
import { fetchSyncLog } from "../../api/syncApi";

const SyncLogPage = ({ systemName, onClose }) => {
    const [logContent, setLogContent] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const loadLog = async () => {
            try {
                const data = await fetchSyncLog(systemName);
                setLogContent(data);
            } catch (err) {
                setError("로그 로드 실패: " + err.message);
            }
        };
        loadLog();
    }, [systemName]);

    return (
        <div className="sync-log-modal">
            <button className="modal-close-btn" onClick={onClose}>
                <IoIosCloseCircleOutline />
            </button>
            <h3>Sync Log  {systemName}</h3>
            {error ? (
                <p className="error-text">{error}</p>
            ) : (
                <pre className="log-content">{logContent}</pre>
            )}
        </div>
    );
};

export default SyncLogPage;
