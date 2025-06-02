import React, { useState, useEffect } from "react";
import "../../styles/entry/EntryAddPage.css";
import { addEntry } from "../../api/entryApi";
import { searchAllSchema, searchSchema } from "../../api/schemaApi";

const EntryAddPage = ({ open, onClose }) => {
    const [dn, setDn] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [schemaList, setSchemaList] = useState([]);
    const [filteredSchema, setFilteredSchema] = useState([]);
    const [selectedObjectClasses, setSelectedObjectClasses] = useState(["top"]);
    const [mustAttributes, setMustAttributes] = useState([]);
    const [mayAttributes, setMayAttributes] = useState([]);
    const [attributeValues, setAttributeValues] = useState({});
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchSchemaList = async () => {
            try {
                const res = await searchAllSchema();
                setSchemaList(res.schemaNames);
                setFilteredSchema(res.schemaNames);
            } catch (err) {
                console.error("스키마 전체 조회 실패", err);
            }
        };
        fetchSchemaList();
    }, []);

    useEffect(() => {
        if (searchInput.trim() === "") {
            setFilteredSchema(schemaList);
        } else {
            setFilteredSchema(
                schemaList.filter((name) =>
                    name.toLowerCase().includes(searchInput.toLowerCase())
                )
            );
        }
    }, [searchInput, schemaList]);

    useEffect(() => {
        const loadAttributes = async () => {
            let mustSet = new Set();
            let maySet = new Set();

            for (const objClass of selectedObjectClasses) {
                try {
                    const res = await searchSchema({ objectClass: objClass });
                    res.mustAttributes.forEach(attr => mustSet.add(attr));
                    res.mayAttributes.forEach(attr => maySet.add(attr));
                } catch (err) {
                    console.error(`ObjectClass ${objClass} 스키마 조회 실패`, err);
                }
            }
            setMustAttributes([...mustSet]);
            setMayAttributes([...maySet]);
        };
        if (selectedObjectClasses.length > 0) {
            loadAttributes();
        } else {
            setMustAttributes([]);
            setMayAttributes([]);
        }
    }, [selectedObjectClasses]);

    const handleSelectObjectClass = (className) => {
        if (className === "top") return; // objectClass Top 제외 (필수 적용)
        if (!selectedObjectClasses.includes(className)) {
            setSelectedObjectClasses([...selectedObjectClasses, className]);
        }
    };

    const handleRemoveObjectClass = (className) => {
        setSelectedObjectClasses(selectedObjectClasses.filter(c => c !== className));
    };

    const handleInputChange = (attrName, value) => {
        setAttributeValues(prev => ({ ...prev, [attrName]: value }));
    };

    const handleAddEntry = async () => {
        try {
            const objectClasses = ["top", ...selectedObjectClasses.filter(cls => cls !== "top")];

            const fullAttributes = {
                objectClass: objectClasses,
                ...Object.fromEntries(
                    Object.entries(attributeValues).map(([k, v]) => [k, [v]])
                )
            };

            const requestData = {
                distinguishedName: dn,
                objectClassInput: objectClasses,
                attributeValue: fullAttributes
            };

            await addEntry(requestData);
            setMessage("엔트리 추가 성공");
            setDn("");
            setSelectedObjectClasses(["top"]);  // 초기화 top
            setAttributeValues({});
        } catch (err) {
            setMessage("엔트리 추가 실패");
        }
    };

    if (!open) return null;

    return (
        <div className="entry-add-modal">
            <div className="entry-add-content">
                <h2>엔트리 추가</h2>

                <div className="form-group">
                    <label>Distinguished Name (DN)</label>
                    <input type="text" value={dn} onChange={(e) => setDn(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>ObjectClass</label>
                    <input
                        type="text"
                        placeholder="ObjectClass 검색"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <div className="search-result">
                        {filteredSchema
                            .filter(schema => schema !== "top")
                            .map((schema) => (
                                <div key={schema} onClick={() => handleSelectObjectClass(schema)} className="schema-item">
                                    {schema}
                                </div>
                            ))}
                    </div>
                </div>

                <div className="selected-classes">
                    <h4>선택한 objectClass</h4>
                    <div className="selected-class-list">
                        {selectedObjectClasses.map((cls) => (
                            <span key={cls} className="selected-class-pill">
                                {cls}
                                <button onClick={() => handleRemoveObjectClass(cls)}>×</button>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="attribute-section">
                    <h4>필수 속성 (MUST)</h4>
                    {mustAttributes.map((attr) => (
                        <div key={attr} className="attribute-row">
                            <label>{attr}</label>
                            <input type="text" value={attributeValues[attr] || ""} onChange={(e) => handleInputChange(attr, e.target.value)} />
                        </div>
                    ))}

                    <h4>선택 속성 (MAY)</h4>
                    <div className="may-attribute-box">
                        {mayAttributes.map((attr) => (
                            <div key={attr} className="attribute-row">
                                <label>{attr}</label>
                                <input type="text" value={attributeValues[attr] || ""} onChange={(e) => handleInputChange(attr, e.target.value)} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="button-row">
                    <button className="submit-btn" onClick={handleAddEntry}>엔트리 추가</button>
                    <button className="cancel-btn" onClick={onClose}>닫기</button>
                </div>

                {message && <p className="result-message">{message}</p>}
            </div>
        </div>
    );
};

export default EntryAddPage;
