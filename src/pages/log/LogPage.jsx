import React, { useState, useEffect } from "react";
import "../../styles/log/LogPage.css";
import LogContentModal from "./LogContentModal";
import { IoIosCloseCircleOutline } from "react-icons/io";

import {
    fetchAccessLogs,
    fetchAuditLogs,
    fetchErrorLogs,
    fetchReplicationLogs,
    fetchLogContent,
} from "../../api/logApi";

const TABS = {
    access: { label: "Access 로그", fetcher: fetchAccessLogs },
    audit: { label: "Audit 로그", fetcher: fetchAuditLogs },
    error: { label: "Error 로그", fetcher: fetchErrorLogs },
    replication: { label: "Replication 로그", fetcher: fetchReplicationLogs },
};

const AccessLogPage = ({ open, onClose }) => {
    const [selectedTab, setSelectedTab] = useState("access");
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedLogFile, setSelectedLogFile] = useState("");
    const [logContent, setLogContent] = useState("");

    useEffect(() => {
        if (open) {
            loadLogs(selectedTab);
        }
    }, [open, selectedTab]);

    const loadLogs = async (tab) => {
        setLoading(true);
        setError(null);
        try {
            const data = await TABS[tab].fetcher();
            setLogs(data?.logFiles || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const openLogContent = async (filename) => {
        try {
            const result = await fetchLogContent(selectedTab, filename);
            setSelectedLogFile(filename);
            setLogContent(result.content);
            setModalVisible(true);
        } catch (err) {
            setError("로그 내용을 불러오지 못했습니다.");
        }
    };

    if (!open) return null;

    return (
        <>
            <div className="log-modal">
                <div className="log-modal-content" onClick={(e) => e.stopPropagation()}>
                    <button className="modal-close-btn" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                    <h2>| LDAP 서버 로그 조회</h2>
                    <div className="tab-buttons">
                        {Object.entries(TABS).map(([key, { label }]) => (
                            <button
                                key={key}
                                className={key === selectedTab ? "active" : ""}
                                onClick={() => setSelectedTab(key)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <p>로딩 중...</p>
                    ) : error ? (
                        <p className="error-message">에러 발생: {error}</p>
                    ) : logs.length > 0 ? (
                        <ul className="log-list">
                            {logs.map((log, index) => (
                                <li key={index} onClick={() => openLogContent(log)}>
                                    {log}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>로그 파일이 없습니다.</p>
                    )}
                </div>
            </div>

            {modalVisible && (
                <div className="log-content-overlay">
                    <LogContentModal
                        filename={selectedLogFile}
                        content={logContent}
                        onClose={() => setModalVisible(false)}
                    />
                </div>
            )}
        </>
    );
};

export default AccessLogPage;
