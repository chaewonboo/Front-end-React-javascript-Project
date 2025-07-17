import React, { useEffect, useState } from "react";
import "../../styles/sync/SyncSearchPage.css";
import { fetchSyncConfigs, updateSyncConfig, runSyncJob, initializeSyncConfig } from "../../api/syncApi";
import SyncInfoPage from "./SyncInfoPage";
import { FaPlusSquare, FaMinusSquare, FaEdit, FaInfoCircle } from "react-icons/fa";
import { MdOutlineDeleteForever } from "react-icons/md";
import { FaRunning } from "react-icons/fa";
import SyncInfoRegisterPage from "./SyncInfoRegisterPage";
import SyncMapRegisterPage from "./SyncMapRegisterPage";
import SyncConfigUpdatePage from "./SyncConfigUpdatePage";
import SyncExecutePage from "./SyncExecutePage";
import SyncLogPage from "./SyncLogPage";
import SyncAllInfoPage from "./SyncAllInfoPage";
import SyncDeletePage from "./SyncDeletePage";

const parseQuartzCron = (cron) => {
    // Quart Cron 공식 날짜 변경 함수 정의
    if (!cron) {
        return "CRON 없음"
    };
    const parts = cron.trim().split(" ");
    if (parts.length < 6) {
        return "형식 오류"
    };

    const [sec, min, hour, day, month, weekday] = parts;
    const pad = (n) => n.padStart?.(2, "0") ?? n;
    const time = `${pad(hour)}시 ${pad(min)}분 ${pad(sec)}초`;

    let dateDesc = "";

    if (day !== "?" && day !== "*" && weekday === "?") {
        // 특정 일자 (e.g., 1일마다)
        dateDesc = `매월 ${day}일`;
    } else if (day === "*" && weekday === "?") {
        // 매일 조건 추가
        dateDesc = `매일`;
    } else if (day === "?" && weekday !== "?") {
        // 요일 조건 추가
        const weekdays = {
            "1": "일요일", "2": "월요일", "3": "화요일", "4": "수요일",
            "5": "목요일", "6": "금요일", "7": "토요일"
        };
        dateDesc = `매주 ${weekdays[weekday] || weekday}`;
    } else if (day !== "?" && weekday !== "?") {
        dateDesc = `날짜 조건 충돌`;
    } else {
        dateDesc = `스케줄 조건 해석 불가`;
    }

    if (month !== "*") {
        dateDesc = `${month}월 ${dateDesc}`;
    }
    return `${dateDesc} ${time}`;
};

const formatDateTime = (rawDateTime) => {
    if (!rawDateTime) return "";
    const [date, timeWithNano] = rawDateTime.split("T");
    const time = timeWithNano?.split(".")[0]; // 소수점 이하 제거
    return `${date} ${time}`;
};

const SyncSearchPage = () => {
    const [syncList, setSyncList] = useState([]);
    const [error, setError] = useState("");
    const [syncResults, setSyncResults] = useState({})
    const [modalItem, setModalItem] = useState(null);
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [showMapRegisterModal, setShowMapRegisterModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [showExecuteModal, setShowExecuteModal] = useState(false);
    const [logSystemName, setLogSystemName] = useState(null);
    const [showAllInfoModal, setShowAllInfoModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const refreshSyncList = async () => {
        try {
            const data = await fetchSyncConfigs();
            setSyncList(data);
        } catch (err) {
            setError("싱크 정보 불러오기 실패");
        }
    };

    useEffect(() => {
        refreshSyncList();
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

    const handleInitialize = async (dn) => {
        if (!window.confirm("정말 초기화 하시겠습니까?")) return;

        try {
            const result = await initializeSyncConfig(dn);
            alert("초기화 성공: " + result);

            // 데이터 새로고침
            const updatedList = await fetchSyncConfigs();
            setSyncList(updatedList);
        } catch (error) {
            alert("초기화 실패: " + error.message);
        }
    };


    const handleRunNow = async (systemName) => {
        try {
            const result = await runSyncJob({ systemName, runNow: true });
            setSyncResults(prev => ({ ...prev, [systemName]: result || "성공" }));
        } catch (error) {
            setSyncResults(prev => ({ ...prev, [systemName]: error.message || "실패" }));
        }
    };

    const handleToggleActive = async (item) => {
        const originalAttrs = item.attributes;
        const newIsActive = originalAttrs?.isActive === "true" ? "false" : "true";

        // attributes를 [{key: value}] 형식으로 변환
        const newAttributes = Object.entries(originalAttrs).map(([key, value]) => {
            if (key === "isActive") {
                return { [key]: newIsActive };
            }
            return { [key]: value };
        });

        const updatePayload = {
            dn: item.dn,
            attributes: newAttributes
        };

        try {
            await updateSyncConfig(updatePayload);
            // 상태 반영을 위해 다시 fetch
            const data = await fetchSyncConfigs();
            setSyncList(data);
        } catch (error) {
            alert("상태 변경 실패: " + error.message);
        }
    };

    return (
        <div className="sync-search-container">
            <h2>| 배포시스템 관리</h2>
            <div className="button-icon-group">
                <button className="icon-btn" onClick={() => setShowRegisterModal(true)}>
                    <FaPlusSquare /> Sync 등록
                </button>
                <button className="icon-btn" onClick={() => setShowMapRegisterModal(true)}>
                    <FaMinusSquare /> Mapping 등록
                </button>
                <button className="icon-btn" onClick={() => setShowUpdateModal(true)}>
                    <FaEdit /> Sync 수정
                </button>
                <button className="icon-btn" onClick={() => setShowDeleteModal(true)}>
                    <MdOutlineDeleteForever /> Sync 삭제
                </button>
                <button className="icon-btn" onClick={() => setShowExecuteModal(true)}>
                    <FaRunning /> Sync Run
                </button>
                <button className="icon-btn" onClick={() => setShowAllInfoModal(true)}>
                    <FaInfoCircle /> Sync 정보
                </button>
            </div>
            {error && <p className="error">{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>시스템명</th>
                        <th>연동 주기</th>
                        <th>최근연동일시</th>
                        <th>연동결과</th>
                        <th>상태</th>
                        <th>Action</th>
                        <th>즉시실행</th>
                        <th>로그</th>
                        <th>초기화</th>
                        <th>정보</th>
                    </tr>
                </thead>
                <tbody>
                    {syncList.map((item, index) => {
                        const systemName = item.attributes?.systemName;

                        return (
                            <tr key={index}>
                                <td>{systemName || ""}</td>
                                <td>{parseQuartzCron(item.attributes?.cron)}</td>
                                <td>{formatDateTime(item.attributes?.updatedAt)}</td>
                                <td>{syncResults[systemName] || ""}</td>
                                <td>{item.attributes?.isActive === "true" ? "on" : "off"}</td>
                                <td>
                                    <button
                                        className={item.attributes?.isActive === "true" ? "action-btn-on" : "action-btn-off"}
                                        onClick={() => handleToggleActive(item)}
                                    >
                                        {item.attributes?.isActive === "true" ? "OFF" : "ON"}
                                    </button>
                                </td>
                                <td>
                                    <button className="run-btn" onClick={() => handleRunNow(systemName)}>
                                        즉시실행
                                    </button>
                                </td>
                                <td>
                                    <button className="log-btn" onClick={() => setLogSystemName(systemName)}>
                                        로그 기능
                                    </button>
                                </td>
                                <td>
                                    <button className="initialize-btn" onClick={() => handleInitialize(item.dn)}>
                                        초기화
                                    </button>
                                </td>
                                <td>
                                    <button className="info-btn" onClick={() => setModalItem(item)}>정보</button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            {modalItem && <SyncInfoPage item={modalItem} onClose={() => setModalItem(null)} />}

            {/*조건부 모달 렌더링 추가*/}
            {showRegisterModal && (
                <SyncInfoRegisterPage onClose={() => setShowRegisterModal(false)} />
            )}
            {showMapRegisterModal && (
                <SyncMapRegisterPage onClose={() => setShowMapRegisterModal(false)} />
            )}
            {showUpdateModal && (
                <SyncConfigUpdatePage onClose={() => setShowUpdateModal(false)} />
            )}
            {showExecuteModal && (
                <SyncExecutePage onClose={() => setShowExecuteModal(false)} />
            )}
            {logSystemName && (
                <SyncLogPage systemName={logSystemName} onClose={() => setLogSystemName(null)} />
            )}
            {showAllInfoModal && (
                <SyncAllInfoPage
                    syncList={syncList}
                    onClose={() => setShowAllInfoModal(false)}
                    onSelectItem={(item) => {
                        setSelectedItem(item);
                        setShowAllInfoModal(false); // 목록 모달은 닫기
                    }}
                />
            )}

            {selectedItem && (
                <SyncInfoPage
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}

            {showDeleteModal && (
                <SyncDeletePage
                    open={showDeleteModal}
                    onClose={() => setShowDeleteModal(false)}
                    onRefresh={refreshSyncList}
                />
            )}
        </div>
    );
};



export default SyncSearchPage;
