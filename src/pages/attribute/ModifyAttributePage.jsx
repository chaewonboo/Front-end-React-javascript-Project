import React, { useEffect, useState } from "react";
import "../../styles/attribute/ModifyAttributePage.css";
import { modifyAttribute } from "../../api/attributeApi";
import { searchEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const ModifyAttributePage = ({ selectedDN, onClose, isModal = false }) => {
    const [entryAttributes, setEntryAttributes] = useState({});
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [modifyList, setModifyList] = useState([
        { name: "", oldValue: "", newValue: "" }
    ]);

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

                setEntryAttributes(attrObj || {});
                setAvailableAttributes(Object.keys(attrObj || {}));
            } catch (err) {
                console.error("속성 조회 실패:", err);
                setEntryAttributes({});
                setAvailableAttributes([]);
            }
        };
        fetchAttributes();
    }, [selectedDN]);

    const handleAddAttribute = () => {
        setModifyList(prev => [...prev, { name: "", oldValue: "", newValue: "" }]);
    };

    const handleAttributeChange = (index, selectedAttr) => {
        const currentVal = entryAttributes[selectedAttr];
        const currentValue = Array.isArray(currentVal) ? currentVal.join(", ") : currentVal;
        const updated = [...modifyList];
        updated[index].name = selectedAttr;
        updated[index].oldValue = currentValue;
        setModifyList(updated);
    };

    const handleValueChange = (index, newValue) => {
        const updated = [...modifyList];
        updated[index].newValue = newValue;
        setModifyList(updated);
    };

    const handleSubmit = async () => {
        const filtered = modifyList.filter(attr => attr.name && attr.newValue);
        if (!selectedDN || filtered.length === 0) {
            alert("수정할 속성 정보가 없습니다.");
            return;
        }

        const payload = filtered.reduce((acc, cur) => {
            acc[cur.name] = cur.newValue;
            return acc;
        }, {});

        try {
            await modifyAttribute({
                dn: selectedDN,
                attributes: [payload],
            });
            alert("속성 수정 완료!");
            onClose();
        } catch (err) {
            alert("수정 실패: " + err.message);
        }
    };

    return (
        <div className={isModal ? "modal-overlay" : "standalone-page"}>
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>
                    | 어트리뷰트 수정
                </h2>
                {selectedDN && <p className="selected-dn-label">선택된 DN: {selectedDN}</p>}
                {modifyList.map((attr, index) => (
                    <div key={index} className="attribute-row">
                        <select
                            className="attribute-select"
                            value={attr.name}
                            onChange={(e) => handleAttributeChange(index, e.target.value)}
                        >
                            <option value="">속성 선택</option>
                            {availableAttributes.map(attr => (
                                <option key={attr} value={attr}>{attr}</option>
                            ))}
                        </select>
                        <input
                            type="text"
                            readOnly
                            value={attr.oldValue}
                            className="attribute-input readonly"
                            placeholder="현재 값"
                        />
                        <input
                            type="text"
                            value={attr.newValue}
                            onChange={(e) => handleValueChange(index, e.target.value)}
                            className="attribute-input modify"
                            placeholder="수정값 입력"
                        />
                    </div>
                ))}

                <div className="modal-footer">
                    <button className="modal-btn" onClick={handleAddAttribute}>속성추가</button>
                    <button className="modal-btn cancel" onClick={onClose}>취소</button>
                    <button className="modal-btn confirm" onClick={handleSubmit}>변경</button>
                </div>
            </div>
        </div>
    );
};

export default ModifyAttributePage;
