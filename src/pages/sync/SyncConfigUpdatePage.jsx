// src/pages/sync/SyncConfigUpdatePage.jsx
import React, { useState } from "react";
import { updateSyncConfig } from "../../api/syncApi";
import "../../styles/sync/SyncConfigUpdatePage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SyncConfigUpdatePage = ({ onClose }) => {
    const [dn, setDn] = useState("");
    const [attributes, setAttributes] = useState([{ key: "", value: "" }]);
    const [responseMessage, setResponseMessage] = useState("");

    const handleAttributeChange = (index, field, value) => {
        const updated = [...attributes];
        updated[index][field] = value;
        setAttributes(updated);
    };

    const addAttribute = () => {
        setAttributes([...attributes, { key: "", value: "" }]);
    };

    const removeAttribute = (index) => {
        const updated = attributes.filter((_, i) => i !== index);
        setAttributes(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formattedAttributes = attributes.map(attr => ({
            [attr.key]: attr.value
        }));

        try {
            const result = await updateSyncConfig({ dn, attributes: formattedAttributes });
            setResponseMessage(result);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>

                <h2>| Sync 수정</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>DN</label>
                        <input value={dn} onChange={(e) => setDn(e.target.value)} required />
                    </div>
                    {attributes.map((attr, index) => (
                        <div className="form-group attribute-group" key={index}>
                            <input
                                placeholder="Attribute Key"
                                value={attr.key}
                                onChange={(e) => handleAttributeChange(index, "key", e.target.value)}
                                required
                            />
                            <input
                                placeholder="Attribute Value"
                                value={attr.value}
                                onChange={(e) => handleAttributeChange(index, "value", e.target.value)}
                                required
                            />
                            <button type="button" onClick={() => removeAttribute(index)}>삭제</button>
                        </div>
                    ))}
                    <button type="button" onClick={addAttribute}>속성 추가</button>
                    <button type="submit" className="submit-btn-sync">수정 & Re-Schedule</button>
                </form>
                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default SyncConfigUpdatePage;
