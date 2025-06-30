import React from "react";
import "../../styles/sync/SyncInfoPage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SyncInfoPage = ({ item, onClose }) => {
    const { attributes } = item;

    return (
        <div className="modal-overlay">
            <div className="sync-info-modal">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| Sync 상세 정보</h2>
                <ul>
                    {Object.entries(attributes).map(([key, value], idx) => (
                        <li key={idx}><strong>{key}</strong>: {value}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default SyncInfoPage;
