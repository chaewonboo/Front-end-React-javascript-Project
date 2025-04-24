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
                        <th>DB Type</th>
                        <th>DB Driver</th>
                        <th>Host</th>
                        <th>Port</th>
                        <th>DB Name</th>
                        <th>Cron</th>
                        <th>사용 여부</th>
                    </tr>
                </thead>
                <tbody>
                    {syncList.map((item, index) => (
                        <tr key={index}>
                            <td>{item.attributes?.systemName || ""}</td>
                            <td>{item.attributes?.dbType || ""}</td>
                            <td>{item.attributes?.dbDriver || ""}</td>
                            <td>{item.attributes?.dbHost || ""}</td>
                            <td>{item.attributes?.dbPort || ""}</td>
                            <td>{item.attributes?.dbName || ""}</td>
                            <td>{item.attributes?.cron || ""}</td>
                            <td>{item.attributes?.isActive === "true" ? "활성화" : "비활성화"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SyncSearchPage;
