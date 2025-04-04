import React, { useState } from "react";
import "../../styles/entry/EntryAddPage.css";
import { addEntry } from "../../api/entryApi";

const EntryAddPage = () => {
    const [distinguishedName, setDistinguishedName] = useState("");
    const [objectClassInput, setObjectClassInput] = useState("top, person");
    const [attributeKey, setAttributeKey] = useState("");
    const [attributeValue, setAttributeValue] = useState("");
    const [attributes, setAttributes] = useState({});
    const [message, setMessage] = useState("");

    // 속성 추가 핸들러
    const handleAddAttribute = () => {
        if (attributeKey && attributeValue) {
            setAttributes((prev) => ({
                ...prev,
                [attributeKey]: prev[attributeKey] ? [...prev[attributeKey], attributeValue] : [attributeValue]
            }));
            setAttributeKey("");
            setAttributeValue("");
        }
    };

    // LDAP 엔트리 추가 요청
    const handleAddEntry = async () => {
        try {
            const objectClasses = objectClassInput.split(",").map(cls => cls.trim());
            const requestData = {
                distinguishedName,
                objectClassInput: objectClasses,
                attributeValue: attributes
            };

            const response = await addEntry(requestData);
            setMessage(`✅ 엔트리 추가 성공: ${response}`);
            setDistinguishedName("");
            setObjectClassInput("top, person");
            setAttributes({});
        } catch (error) {
            setMessage(`❌ 오류 발생: ${error.message}`);
        }
    };

    return (
        <div className="entry-add-container">
            <h2>엔트리 추가</h2>
            <div className="form-group">
                <label>Distinguished Name (DN)</label>
                <input type="text" value={distinguishedName} onChange={(e) => setDistinguishedName(e.target.value)} />
            </div>
            <div className="form-group">
                <label>Object Class</label>
                <input type="text" value={objectClassInput} onChange={(e) => setObjectClassInput(e.target.value)} />
            </div>
            <div className="form-group">
                <label>속성 추가</label>
                <div className="attribute-input">
                    <input type="text" placeholder="속성 키 (예: sn)" value={attributeKey} onChange={(e) => setAttributeKey(e.target.value)} />
                    <input type="text" placeholder="속성 값 (예: 홍길동)" value={attributeValue} onChange={(e) => setAttributeValue(e.target.value)} />
                    <button type="button" onClick={handleAddAttribute}>추가</button>
                </div>
            </div>
            <div className="attributes-list">
                <h4>추가된 속성</h4>
                <ul>
                    {Object.entries(attributes).map(([key, values]) => (
                        <li key={key}><strong>{key}:</strong> {values.join(", ")}</li>
                    ))}
                </ul>
            </div>
            <button className="add-btn" onClick={handleAddEntry}>엔트리 추가</button>
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default EntryAddPage;
