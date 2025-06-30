import React, { useState, useEffect } from "react";
import "../../styles/monitor/ServerStatusPage.css";
import { fetchServerStatus } from "../../api/monitorApi";

const ServerStatusPage = () => {
    const [serverStatus, setServerStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadServerStatus = async () => {
            setLoading(true);
            try {
                const data = await fetchServerStatus();
                setServerStatus(data);
            } catch (err) {
                setError(err.message);
            }
            setLoading(false);
        };

        loadServerStatus();
    }, []);

    const renderStatusDot = (status) => (
        <span className={`status-dot ${status === "ENABLE" ? "enable" : "disable"}`}>
            {status === "ENABLE" ? "● ENABLE" : "○ DISABLE"}
        </span>
    );

    return (
        <div className="server-status-container">
            <h2>| LDAP Server Status</h2>
            {loading ? (
                <p>로딩 중...</p>
            ) : error ? (
                <p className="error-message">에러 발생: {error}</p>
            ) : serverStatus ? (
                <div className="server-info">

                    <h3>| 서버 정보</h3>
                    <table className="info-table">
                        <tbody>
                            <tr><th>LDAP 상태</th><td>{renderStatusDot(serverStatus.ldapStatus)}</td></tr>
                            <tr><th>Host IP / LDAP Port</th><td>{serverStatus.hostIp} / {serverStatus.ldapPort}</td></tr>
                            <tr><th>LDAP 버전</th><td>{serverStatus.ldapVersion}</td></tr>
                            <tr><th>LDAP 기동일시</th><td>{serverStatus.startupTime}</td></tr>
                            <tr><th>LDAP 기동 경과시간</th><td>{serverStatus.uptimeFormatted}</td></tr>
                            <tr><th>OS 정보</th><td>{serverStatus.osInfo}</td></tr>
                            <tr><th>Hostname</th><td>{serverStatus.hostname}</td></tr>
                            <tr><th>LDAP 설치 경로</th><td>{serverStatus.installPath}</td></tr>
                            <tr><th>LDAP DB 경로</th>
                                <td>
                                    userDSM : {serverStatus.dbPaths?.userDSM}<br />
                                    userRoot : {serverStatus.dbPaths?.userRoot}
                                </td>
                            </tr>
                            <tr><th>Java 버전</th><td>{serverStatus.javaVersion}</td></tr>
                            <tr><th>Java 설치 경로</th><td>{serverStatus.javaHome}</td></tr>
                        </tbody>
                    </table>

                    <h3>| 모니터 정보</h3>
                    <table className="info-table">
                        <tbody>
                            <tr><th>Suffix</th><td>{serverStatus.suffix}</td></tr>
                            <tr><th>총 엔트리 수</th><td>{serverStatus.entryCount}</td></tr>
                            <tr><th>현재 / 최대 / 총 연결 수</th>
                                <td>{serverStatus.currentConnections} / {serverStatus.maxConnections} / {serverStatus.totalConnections}</td>
                            </tr>
                            <tr><th>현재 / 최대 / 거부 작업 대기 요청 수</th>
                                <td>{serverStatus.pendingRequests} / {serverStatus.maxPendingRequests} / {serverStatus.rejectedRequests}</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3>| Operation Processing Time</h3>
                    <table className="operation-table">
                        <thead>
                            <tr>
                                <th>Operation 유형</th>
                                <th>총 처리 건수</th>
                                <th>평균 응답 시간 (ms)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(serverStatus.operationCounts).map(([op, count]) => (
                                <tr key={op}>
                                    <td>{op}</td>
                                    <td>{count}</td>
                                    <td>{serverStatus.operationResponseTimes[op]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <h3>| Replication 정보</h3>
                    <table className="info-table">
                        <tbody>
                            <tr><th>리플리케이션 여부</th><td>{renderStatusDot(serverStatus.replicationStatus)}</td></tr>
                        </tbody>
                    </table>
                </div>
            ) : (
                <p>서버 정보를 불러올 수 없습니다.</p>
            )}
        </div>
    );
};

export default ServerStatusPage;
