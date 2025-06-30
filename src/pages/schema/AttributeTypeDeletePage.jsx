import React, { useState } from "react";
import "../../styles/schema/AttributeTypeDeletePage.css";
import { deleteAttributeType } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const AttributeTypeDeletePage = ({ open, onClose }) => {
    const [formData, setFormData] = useState({
        oid: "",
        attributeName: "",
        syntax: "",
        description: "",
    });

    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await deleteAttributeType(formData);
            setResponseMessage(response);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    if (!open) return null;

    return (
        <div className="attribute-delete-modal">
            <div className="attribute-delete-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 어트리뷰트 타입 삭제</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>OID</label>
                        <input type="text" name="oid" value={formData.oid} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Attribute 이름</label>
                        <input type="text" name="attributeName" value={formData.attributeName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Syntax</label>
                        <input type="text" name="syntax" value={formData.syntax} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>설명 (선택)</label>
                        <input type="text" name="description" value={formData.description} onChange={handleChange} />
                    </div>
                    <button type="submit">삭제</button>
                </form>
                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default AttributeTypeDeletePage;
