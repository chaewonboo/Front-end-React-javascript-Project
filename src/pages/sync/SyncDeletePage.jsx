import React, { useEffect, useState } from "react";
import "../../styles/sync/SyncDeletePage.css";
import { fetchSyncConfigs, deleteSyncConfig } from "../../api/syncApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SyncDeletePage = ({ open, onClose, onRefresh }) => {
    const [syncList, setSyncList] = useState([]);
    const [selectedSystemName, setSelectedSystemName] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (open) {
            fetchSyncConfigs()
                .then((data) => {
                    const namesAndDns = data.map(item => ({
                        name: item.attributes.systemName,
                        dn: item.dn
                    }));
                    setSyncList(namesAndDns);
                })
                .catch(() => setMessage("Sync 목록 불러오기 실패"));
        }
    }, [open]);

    const handleDelete = async () => {
        if (!selectedSystemName) {
            setMessage("삭제할 시스템을 선택하세요.");
            return;
        }
        try {
            const response = await deleteSyncConfig({
                systemName: selectedSystemName,
                includeSubtree: true
            });
            setMessage(`삭제 완료: ${response}`);
            if (onRefresh) {
                await onRefresh();
            }
            onClose();
        } catch (error) {
            setMessage(`삭제 실패: ${error.message}`);
        }
    };

    if (!open) return null;

    return (
        <div className="sync-delete-modal" onClick={onClose}>
            <div className="sync-delete-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| Sync 삭제</h2>
                <div className="form-group">
                    <label>삭제할 Sync 시스템 선택:</label>
                    <select
                        value={selectedSystemName}
                        onChange={(e) => setSelectedSystemName(e.target.value)}
                    >
                        <option value="">-- 선택하세요 --</option>
                        {syncList.map((item, idx) => (
                            <option key={idx} value={item.name}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="button-row">
                    <button className="del-cancel-btn" onClick={onClose}>취소</button>
                    <button className="del-submit-btn" onClick={handleDelete}>삭제</button>
                </div>
                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default SyncDeletePage;
