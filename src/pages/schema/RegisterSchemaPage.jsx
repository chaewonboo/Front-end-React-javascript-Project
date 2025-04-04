import React, { useState } from "react";
import "../../styles/schema/RegisterSchemaPage.css";
import { registerSchema } from "../../api/schemaApi";

const RegisterSchemaPage = () => {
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

    return (
        <div className="schema-register-container">
            <h2>스키마 등록</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>OID</label>
                    <input type="text" name="oid" value={schemaData.oid} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>오브젝트 클래스 이름</label>
                    <input type="text" name="objectClassName" value={schemaData.objectClassName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>설명</label>
                    <input type="text" name="description" value={schemaData.description} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>오브젝트 클래스 타입</label>
                    <select name="objectClassType" value={schemaData.objectClassType} onChange={handleChange}>
                        <option value="STRUCTURAL">STRUCTURAL</option>
                        <option value="AUXILIARY">AUXILIARY</option>
                        <option value="ABSTRACT">ABSTRACT</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>필수 속성 (쉼표로 구분)</label>
                    <input type="text" name="mustAttributes" value={schemaData.mustAttributes} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>선택 속성 (쉼표로 구분)</label>
                    <input type="text" name="mayAttributes" value={schemaData.mayAttributes} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>상위 클래스 (쉼표로 구분)</label>
                    <input type="text" name="superiorClasses" value={schemaData.superiorClasses} onChange={handleChange} />
                </div>
                <button type="submit">등록</button>
            </form>
            {responseMessage && <p className="response-message">{responseMessage}</p>}
        </div>
    );
};

export default RegisterSchemaPage;
