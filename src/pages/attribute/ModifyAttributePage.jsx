import React, { useState } from "react";
import "../../styles/attribute/ModifyAttributePage.css";
import { modifyAttribute } from "../../api/attributeApi";

const ModifyAttributePage = () => {
    const [dn, setDn] = useState("");
    const [attributes, setAttributes] = useState([{ key: "", value: "" }]);
    const [result, setResult] = useState(null);

    const handleAddField = () => {
        setAttributes([...attributes, { key: "", value: "" }]);
    };

    const handleChange = (index, field, value) => {
        const newAttributes = [...attributes];
        newAttributes[index][field] = value;
        setAttributes(newAttributes);
    };

    const handleSubmit = async () => {
        try {
            const formattedAttributes = attributes.reduce((acc, attr) => {
                acc[attr.key] = attr.value;
                return acc;
            }, {});

            const requestData = { dn, attributes: [formattedAttributes] };
            const response = await modifyAttribute(requestData);
            setResult(response);
        } catch (error) {
            setResult(`오류: ${error.message}`);
        }
    };

    return (
        <div className="modify-attribute-container">
            <h2>어트리뷰트 수정</h2>
            <div className="form-group">
                <label>DN (대상 엔트리)</label>
                <input type="text" value={dn} onChange={(e) => setDn(e.target.value)} />
            </div>
            {attributes.map((attr, index) => (
                <div key={index} className="form-group">
                    <input
                        type="text"
                        placeholder="속성명"
                        value={attr.key}
                        onChange={(e) => handleChange(index, "key", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="새로운 값"
                        value={attr.value}
                        onChange={(e) => handleChange(index, "value", e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddField}>속성 추가</button>
            <button onClick={handleSubmit}>어트리뷰트 수정</button>

            {result && <div className="result-box">{result}</div>}
        </div>
    );
};

export default ModifyAttributePage;
