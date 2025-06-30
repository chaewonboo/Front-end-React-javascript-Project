import React, { useState } from "react";
import "../../styles/schema/RegisterSchemaPage.css";
import { registerSchema } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const RegisterSchemaPage = ({ open, onClose }) => {
    const [schemaData, setSchemaData] = useState({
        oid: "",
        objectClassName: "",
        description: "",
        objectClassType: "STRUCTURAL",
        mustAttributes: "",
        mayAttributes: "",
        superiorClasses: "",
    });

    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSchemaData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestData = {
            ...schemaData,
            mustAttributes: schemaData.mustAttributes.split(",").map(attr => attr.trim()),
            mayAttributes: schemaData.mayAttributes.split(",").map(attr => attr.trim()),
            superiorClasses: schemaData.superiorClasses.split(",").map(attr => attr.trim()),
        };

        try {
            const response = await registerSchema(requestData);
            setResponseMessage(response);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div className="schema-register-modal">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <div className="schema-register-content">
                    <h2>| 스키마 등록</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>OID</label>
                            <input type="text" name="oid" value={schemaData.oid} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>ObjectClass</label>
                            <input type="text" name="objectClassName" value={schemaData.objectClassName} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <input type="text" name="description" value={schemaData.description} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Type</label>
                            <select name="objectClassType" value={schemaData.objectClassType} onChange={handleChange}>
                                <option value="STRUCTURAL">STRUCTURAL</option>
                                <option value="AUXILIARY">AUXILIARY</option>
                                <option value="ABSTRACT">ABSTRACT</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Must Attributes</label>
                            <input type="text" name="mustAttributes" value={schemaData.mustAttributes} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>May Attributes</label>
                            <input type="text" name="mayAttributes" value={schemaData.mayAttributes} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Superior ObjectClass</label>
                            <input type="text" name="superiorClasses" value={schemaData.superiorClasses} onChange={handleChange} />
                        </div>
                        <button type="submit">등록</button>
                    </form>
                    {responseMessage && <p className="response-message">{responseMessage}</p>}
                </div>
            </div>
        </div>
    );
};

export default RegisterSchemaPage;
