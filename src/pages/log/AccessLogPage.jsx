import React, { useState, useEffect } from "react";
import "../../styles/log/AccessLogPage.css";
import { fetchAccessLogs } from "../../api/logApi";

const AccessLogPage = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadLogs = async () => {
            setLoading(true);
            try {
                const data = await fetchAccessLogs();
                setLogs(data?.logFiles || []); // ✅ 문자열 배열을 직접 저장
            } catch (err) {
                setError(err.message);
            }
            setLoading(false);
        };

        loadLogs();
    }, []);

    return (
        <div className="access-log-container">
            <h2>Access 로그</h2>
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
