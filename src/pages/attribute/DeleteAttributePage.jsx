import React, { useState, useEffect } from "react";
import "../../styles/attribute/DeleteAttributePage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { deleteAttribute } from "../../api/attributeApi";
import { searchEntry } from "../../api/entryApi";

const DeleteAttributePage = ({ selectedDN, onClose, isModal = false }) => {
    const [attributes, setAttributes] = useState([""]);
    const [result, setResult] = useState(null);
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [selectedAttributes, setSelectedAttributes] = useState([]);
    const [entryAttributes, setEntryAttributes] = useState({});


    useEffect(() => {
        const fetchAttributes = async () => {
            if (!selectedDN) return;

            try {
                const [entry] = await searchEntry({
                    searchBase: selectedDN,
                    searchFilter: "(objectClass=*)",
                    attributesInput: [],
                });

                const attrObj = typeof entry?.attributes === "string"
                    ? JSON.parse(entry.attributes)
                    : entry.attributes;

                const keys = attrObj ? Object.keys(attrObj) : [];
                setAvailableAttributes(keys);
                setEntryAttributes(attrObj || {});
            } catch (error) {
                console.error("속성 조회 실패:", error.message);
                setAvailableAttributes([]);
            }
        };

        fetchAttributes();
    }, [selectedDN]);

    const handleSubmit = async () => {
        const filtered = selectedAttributes.filter(
            (attr) => attr.name && attr.value
        );

        if (!selectedDN || filtered.length === 0) {
            alert("삭제할 속성 값이 없습니다.");
            return;
        }

        const requestData = {
            dn: selectedDN,
            attributes: filtered.map((attr) => ({ [attr.name]: attr.value })),
        };

        try {
            await deleteAttribute(requestData);
            alert("속성 삭제 완료!");
            onClose();
        } catch (error) {
            alert("삭제 실패: " + error.message);
        }
    };

    const handleAttributeValueChange = (index, newValue) => {
        const updated = [...selectedAttributes];
        updated[index].value = newValue;
        setSelectedAttributes(updated);
    };

    return (
        <div className={isModal ? "modal-overlay" : "standalone-page"}>
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>
                    | 어트리뷰트 삭제
                </h2>
                <div className="modal-body">
                    <label htmlFor="attribute-select">삭제할 속성</label>
                    <div className="dropdown-wrapper">
                        <select
                            id="attribute-select"
                            className="attribute-select"
                            onChange={(e) => {
                                const selected = e.target.value;
                                if (
                                    !selected ||
                                    selectedAttributes.some(attr => attr.name === selected)
                                ) return;

                                const value = entryAttributes[selected];
                                const defaultValue = Array.isArray(value) ? value.join(", ") : value || "";

                                setSelectedAttributes(prev => [...prev, { name: selected, value: defaultValue }]);
                            }}
                        >
                            <option value="">선택하세요</option>
                            {availableAttributes.map(attr => (
                                <option key={attr} value={attr}>{attr}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="modal-table">
                    <table className="attribute-table">
                        <thead>
                            <tr>
                                <th>속성</th>
                                <th>삭제</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedAttributes.map((attr, index) => (
                                <tr key={attr.name}>
                                    <td>{attr.name}</td>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="삭제할 값 입력"
                                            value={attr.value}
                                            onChange={(e) =>
                                                handleAttributeValueChange(index, e.target.value)
                                            }
                                            className="attribute-input"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="modal-footer">
                    <button className="modal-btn cancel" onClick={onClose}>취소</button>
                    <button className="modal-btn confirm" onClick={handleSubmit}>삭제</button>
                </div>
            </div>
        </div>
    );
};

export default DeleteAttributePage;
