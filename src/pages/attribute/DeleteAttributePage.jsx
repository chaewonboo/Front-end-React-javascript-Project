import React, { useState } from "react";
import "../../styles/attribute/DeleteAttributePage.css";
import { deleteAttribute } from "../../api/attributeApi";

const DeleteAttributePage = () => {
    const [dn, setDn] = useState("");
    const [attributes, setAttributes] = useState([""]);
    const [result, setResult] = useState(null);

    const handleAddField = () => {
        setAttributes([...attributes, ""]);
    };

    const handleChange = (index, value) => {
        const newAttributes = [...attributes];
        newAttributes[index] = value;
        setAttributes(newAttributes);
    };

    const handleSubmit = async () => {
        try {
            const requestData = { dn, attributes };
            const response = await deleteAttribute(requestData);
            setResult(response);
        } catch (error) {
            setResult(`오류: ${error.message}`);
        }
    };

    return (
        <div className="delete-attribute-container">
            <h2>어트리뷰트 삭제</h2>
            <div className="form-group">
                <label>DN (대상 엔트리)</label>
                <input type="text" value={dn} onChange={(e) => setDn(e.target.value)} />
            </div>
            {attributes.map((attr, index) => (
                <div key={index} className="form-group">
                    <input
                        type="text"
                        placeholder="삭제할 속성명"
                        value={attr}
                        onChange={(e) => handleChange(index, e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddField}>속성 추가</button>
            <button onClick={handleSubmit}>어트리뷰트 삭제</button>

            {result && <div className="result-box">{result}</div>}
        </div>
    );
};

export default DeleteAttributePage;
