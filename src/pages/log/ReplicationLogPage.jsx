import React, { useState, useEffect } from "react";
import "../../styles/log/ReplicationLogPage.css";
import { fetchReplicationLogs } from "../../api/logApi";

const ReplicationLogPage = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadLogs = async () => {
            setLoading(true);
            try {
                const data = await fetchReplicationLogs();
                setLogs(data?.logFiles || []); // ✅ API에서 logFiles 배열을 가져옴
            } catch (err) {
                setError(err.message);
            }
            setLoading(false);
        };

        loadLogs();
    }, []);

    return (
        <div className="replication-log-container">
            <h2>Replication 로그</h2>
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

export default ReplicationLogPage;
