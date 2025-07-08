import React from "react";
import "../../styles/log/LogContentModal.css";
import { IoIosCloseCircleOutline } from "react-icons/io";

const LogContentModal = ({ filename, content, onClose }) => {
    return (
        <div className="log-content-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={onClose}>
                <IoIosCloseCircleOutline />
            </button>
            <h3>| {filename}</h3>
            <pre className="log-content-box">{content}</pre>
        </div>
    );
};

export default LogContentModal;
