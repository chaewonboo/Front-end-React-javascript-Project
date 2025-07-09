import React, { useState } from "react";
import "../../styles/sync/SyncInfoPage.css";
import "../../styles/sync/SyncAllInfoPage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";
import SyncInfoPage from "./SyncInfoPage";

const extractSystemName = (dn) => {
    const match = dn.match(/systemName=([^,]+)/);
    return match ? match[1] : "";
};

const SyncAllInfoPage = ({ syncList, onClose, onSelectItem }) => {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="modal-overlay">
            <div className="sync-info-modal">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 전체 Sync 목록</h2>

                <ul className="sync-list">
                    {syncList.map((item, idx) => {
                        const name = extractSystemName(item.dn);
                        return (
                            <li key={idx}>
                                <button
                                    className="sync-select-btn"
                                    onClick={() => onSelectItem(item)} // 상위에서 모달 띄우게
                                >
                                    {name || item.dn}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default SyncAllInfoPage;
