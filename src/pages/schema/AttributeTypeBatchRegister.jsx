import React, { useState } from "react";
import "../../styles/schema/AttributeTypeBatchRegisterPage.css";
import { registerAttributesTypeBatch } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const AttributeTypeBatchRegisterPage = ({ onClose }) => {
    const [batchInput, setBatchInput] = useState("");
    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        setBatchInput(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const parsed = JSON.parse(batchInput);
            const response = await registerAttributesTypeBatch(parsed);
            setResponseMessage(response);
        } catch (error) {
            setResponseMessage("등록 실패: JSON 형식 확인 필요");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="attribute-batch-modal">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <div className="attribute-batch-content">
                    <h2>| 어트리뷰트 타입 멀티 등록</h2>
                    <form onSubmit={handleSubmit}>
                        <textarea
                            rows="15"
                            placeholder='예: [{"oid": "1.2.3", "attributeName": "testAttr", "syntax": "directory string", "description": "설명"}]'
                            value={batchInput}
                            onChange={handleChange}
                        />
                        <button type="submit">Attributes Multi 등록</button>
                    </form>
                    {responseMessage && <p className="response-message">{responseMessage}</p>}
                </div>
            </div>
        </div>
    );
};

export default AttributeTypeBatchRegisterPage;
