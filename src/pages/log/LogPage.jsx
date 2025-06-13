import React, { useState, useEffect } from "react";
import "../../styles/log/LogPage.css";
import {
    fetchAccessLogs,
    fetchAuditLogs,
    fetchErrorLogs,
    fetchReplicationLogs,
} from "../../api/logApi";

const TABS = {
    access: { label: "Access 로그", fetcher: fetchAccessLogs },
    audit: { label: "Audit 로그", fetcher: fetchAuditLogs },
    error: { label: "Error 로그", fetcher: fetchErrorLogs },
    replication: { label: "Replication 로그", fetcher: fetchReplicationLogs },
};

const AccessLogPage = () => {
    const [selectedTab, setSelectedTab] = useState("access");
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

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

    useEffect(() => {
        loadLogs(selectedTab);
    }, [selectedTab]);

    return (
        <div className="log-page-container">
            <h2>LDAP 서버 로그 조회</h2>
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
                        <li key={index}>{log}</li>
                    ))}
                </ul>
            ) : (
                <p>로그 파일이 없습니다.</p>
            )}
        </div>
    );
};

export default AccessLogPage;
