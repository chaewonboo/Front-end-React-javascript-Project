import React, { useState } from "react";
import "../../styles/schema/AttributeTypeRegisterPage.css";
import { registerAttributeType } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const AttributeTypeRegisterPage = ({ open, onClose }) => {
    const [formData, setFormData] = useState({
        oid: "",
        attributeName: "",
        syntax: "",
        description: "",
    });

    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const result = await registerAttributeType(formData);
            setResponseMessage(result);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    if (!open) return null;

    return (
        <div className="attribute-type-register-modal">
            <div className="attribute-type-register-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 어트리뷰트 타입 등록</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>OID</label>
                        <input type="text" name="oid" value={formData.oid} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Attribute Name</label>
                        <input type="text" name="attributeName" value={formData.attributeName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <input type="text" name="description" value={formData.description} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Syntax</label>
                        <select name="syntax" value={formData.syntax} onChange={handleChange} required>
                            <option value="">선택하세요</option>
                            <option value="directory string">directory string</option>
                            <option value="boolean">boolean</option>
                            <option value="integer">integer</option>
                            <option value="dn">dn</option>
                            <option value="generalized time">generalized time</option>
                            <option value="utc time">utc time</option>
                            <option value="printable string">printable string</option>
                            <option value="ia5 string">ia5 string</option>
                            <option value="numeric string">numeric string</option>
                            <option value="telephone number">telephone number</option>
                            <option value="octet string">octet string</option>
                            <option value="object identifier">object identifier</option>
                            <option value="postal address">postal address</option>
                            <option value="bit string">bit string</option>
                            <option value="jpeg">jpeg</option>
                            <option value="delivery method">delivery method</option>
                            <option value="fax">fax</option>
                        </select>
                    </div>
                    <button type="submit">등록</button>
                </form>
                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default AttributeTypeRegisterPage;
