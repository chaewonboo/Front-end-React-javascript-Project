import React, { useEffect, useState } from "react";
import "../../styles/sync/SyncSearchPage.css";
import { fetchSyncConfigs } from "../../api/syncApi";

const SyncSearchPage = () => {
    const [syncList, setSyncList] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchSyncConfigs();
                setSyncList(data);
            } catch (err) {
                setError("싱크 정보 불러오기 실패");
            }
        };
        loadData();
    }, []);

    return (
        <div className="sync-search-container">
            <h2>등록된 Sync 정보 목록</h2>
            {error && <p className="error">{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>System Name</th>
                        <th>Cron</th>
                        <th>최근연동일시</th>
                        <th>연동결과</th>
                        <th>사용 여부</th>
                        <th>Action</th>
                        <th>즉시실행</th>
                        <th>로그</th>
                        <th>초기화</th>
                        <th>정보</th>
                        <th>DB Type</th>
                        <th>DB Driver</th>
                        <th>Host</th>
                        <th>Port</th>
                        <th>DB Name</th>
                    </tr>
                </thead>
                <tbody>
                    {syncList.map((item, index) => (
                        <tr key={index}>
                            <td>{item.attributes?.systemName || ""}</td>
                            <td>{item.attributes?.cron || ""}</td>
                            <td>{"시간들어가야함"}</td>
                            <td>{"api 성공 여부 들어가야함"}</td>
                            <td>{item.attributes?.isActive === "true" ? "활성화" : "비활성화"}</td>
                            <td>{"on/off 들어가야함"}</td>
                            <td>{"즉시실행 버튼 기능 추가"}</td>
                            <td>{"로그 기능"}</td>
                            <td>{"초기화 기능"}</td>
                            <td>{"정보 버튼 추가"}</td>
                            <td>{item.attributes?.dbType || ""}</td>
                            <td>{item.attributes?.dbDriver || ""}</td>
                            <td>{item.attributes?.dbHost || ""}</td>
                            <td>{item.attributes?.dbPort || ""}</td>
                            <td>{item.attributes?.dbName || ""}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SyncSearchPage;
