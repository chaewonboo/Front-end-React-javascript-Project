import React, { useState } from "react";
import { registerSyncMap } from "../../api/syncApi";
import "../../styles/sync/SyncMapRegisterPage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SyncMapRegisterPage = ({ onClose }) => {
    const [formData, setFormData] = useState({
        systemName: "",
        mapType: "userMap",
        mappingAttributes: [{ key: "", value: "" }]
    });

    const [responseMessage, setResponseMessage] = useState("");

    const handleAttributeChange = (index, field, value) => {
        const newAttributes = [...formData.mappingAttributes];
        newAttributes[index][field] = value;
        setFormData({ ...formData, mappingAttributes: newAttributes });
    };

    const addAttributeField = () => {
        setFormData({
            ...formData,
            mappingAttributes: [...formData.mappingAttributes, { key: "", value: "" }]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const mappingAttributes = {};
        formData.mappingAttributes.forEach(attr => {
            if (attr.key) mappingAttributes[attr.key] = attr.value;
        });

        try {
            const result = await registerSyncMap({
                systemName: formData.systemName,
                mapType: formData.mapType,
                mappingAttributes
            });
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

                <h2>| Sync 매핑 등록</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group-map-sync">
                        <label>System Name</label>
                        <input name="systemName" value={formData.systemName} onChange={(e) => setFormData({ ...formData, systemName: e.target.value })} required />
                    </div>
                    <div className="form-group-map-sync">
                        <label>Map Type</label>
                        <select name="mapType" value={formData.mapType} onChange={(e) => setFormData({ ...formData, mapType: e.target.value })} required>
                            <option value="userMap">userMap</option>
                            <option value="orgMap">orgMap</option>
                        </select>
                    </div>

                    <div className="form-group-map-sync">
                        <label>매핑 속성 (key → value)</label>
                        {formData.mappingAttributes.map((attr, index) => (
                            <div key={index} className="mapping-row">
                                <input placeholder="LDAP 속성" value={attr.key} onChange={(e) => handleAttributeChange(index, "key", e.target.value)} />
                                <span> → </span>
                                <input placeholder="DB 컬럼" value={attr.value} onChange={(e) => handleAttributeChange(index, "value", e.target.value)} />
                            </div>
                        ))}
                        <button type="button" onClick={addAttributeField}>+ 속성 추가</button>
                    </div>

                    <button type="submit" className="submit-btn">등록</button>
                </form>
                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default SyncMapRegisterPage;
