import React from "react";
import { FaPlus, FaMinus, FaEdit, FaCopy, FaExchangeAlt, FaDownload, FaUpload } from "react-icons/fa";
import "../styles/components/ContextMenu.css";

const ContextMenu = ({ onActionSelect }) => {
    return (
        <div className="context-menu">
            <div className="menu-item-kebab" onClick={() => onActionSelect("add")}><FaPlus /> 등록</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("delete")}><FaMinus /> 삭제</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("rename")}><FaEdit /> 이름 변경</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("copy")}><FaCopy /> 복사</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("move")}><FaExchangeAlt /> 이동</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("import")}><FaDownload /> 가져오기</div>
            <div className="menu-item-kebab" onClick={() => onActionSelect("export")}><FaUpload /> 내보내기</div>
        </div>
    );
};

export default ContextMenu;
