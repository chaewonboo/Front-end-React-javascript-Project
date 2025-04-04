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

    return (
        <div className="server-status-container">
            <h2>서버 정보</h2>
            {loading ? (
                <p>로딩 중...</p>
            ) : error ? (
                <p className="error-message">에러 발생: {error}</p>
            ) : serverStatus ? (
                <div className="server-info">
                    <h3>📌 기본 정보</h3>
                    <p><strong>벤더 이름:</strong> {serverStatus.vendorName}</p>
                    <p><strong>벤더 버전:</strong> {serverStatus.vendorVersion}</p>
                    <p><strong>LDAP 지원 버전:</strong> {serverStatus.supportedLDAPVersions?.join(", ")}</p>
                    <p><strong>네이밍 컨텍스트:</strong> {serverStatus.namingContexts?.join(", ")}</p>

                    <h3>🔐 지원하는 인증 방식</h3>
                    <ul>
                        {serverStatus.supportedAuthPasswordSchemes?.map((scheme, index) => (
                            <li key={index}>{scheme}</li>
                        ))}
                    </ul>

                    <h3>🛠️ 지원하는 컨트롤 OID</h3>
                    <ul>
                        {serverStatus.supportedControlOIDs?.map((oid, index) => (
                            <li key={index}>{oid}</li>
                        ))}
                    </ul>

                    <h3>⚡ 서버 모니터링</h3>
                    <p><strong>현재 시간:</strong> {serverStatus.monitorAttributes?.currenttime}</p>
                    <p><strong>서버 실행 시간:</strong> {serverStatus.monitorAttributes?.uptime}</p>
                    <p><strong>연결된 클라이언트 수:</strong> {serverStatus.monitorAttributes?.currentconnections}</p>
                    <p><strong>최대 연결 가능 수:</strong> {serverStatus.monitorAttributes?.maxconnections}</p>
                    <p><strong>총 연결 수:</strong> {serverStatus.monitorAttributes?.totalconnections}</p>

                    <h3>📊 LDAP Operation 횟수</h3>
                    <ul>
                        {serverStatus.operationCounts && Object.entries(serverStatus.operationCounts).map(([operation, count]) => (
                            <li key={operation}><strong>{operation}:</strong> {count}</li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p>서버 정보를 불러올 수 없습니다.</p>
            )}
        </div>
    );
};

export default ServerStatusPage;
