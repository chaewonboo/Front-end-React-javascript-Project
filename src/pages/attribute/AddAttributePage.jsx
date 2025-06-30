import React, { useEffect, useState } from "react";
import "../../styles/attribute/AddAttributePage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { searchAttribute, addAttribute } from "../../api/attributeApi";

const AddAttributePage = ({ selectedDN, onClose, isModal = false }) => {
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [selectedAttributes, setSelectedAttributes] = useState([]);
    const [selectedAttribute, setSelectedAttribute] = useState("");

    useEffect(() => {
        const fetchAttributes = async () => {
            if (!selectedDN) return;
            try {
                const res = await searchAttribute({ dn: selectedDN });
                const must = Array.isArray(res.mustAttributes) ? res.mustAttributes : res.mustAttributes?.split(',') || [];
                const may = Array.isArray(res.mayAttributes) ? res.mayAttributes : res.mayAttributes?.split(',') || [];
                const all = Array.from(new Set([...must, ...may]));
                setAvailableAttributes(all);
            } catch (err) {
                console.error("속성 불러오기 실패:", err);
                setAvailableAttributes([]);
            }
        };
        fetchAttributes();
    }, [selectedDN]);

    const handleSelect = (e) => {
        const selected = e.target.value;
        if (!selected || selectedAttributes.some(attr => attr.name === selected)) return;
        setSelectedAttributes(prev => [...prev, { name: selected, value: "" }]);
    };

    const handleValueChange = (index, val) => {
        const updated = [...selectedAttributes];
        updated[index].value = val;
        setSelectedAttributes(updated);
    };

    const handleAddAttributes = async () => {
        if (!selectedDN || selectedAttributes.length === 0) {
            alert("추가할 속성이 없습니다.");
            return;
        }
        const attributes = selectedAttributes
            .filter(attr => attr.name && attr.value)
            .map(attr => ({ [attr.name]: attr.value }));

        try {
            await addAttribute({ dn: selectedDN, attributes });
            alert("속성 추가 성공!");
            onClose(); // 닫기
        } catch (error) {
            alert("속성 추가 실패: " + error.message);
        }
    };

    return (
        <div className={isModal ? "modal-overlay" : "standalone-page"}>
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>
                    | 어트리뷰트 추가
                </h2>
                <div className="modal-body">
                    <label htmlFor="attribute-select">속성 선택</label>
                    <div className="dropdown-wrapper">
                        <select
                            id="attribute-select"
                            className="attribute-select"
                            value={selectedAttribute}
                            onChange={handleSelect}
                        >
                            <option value="">선택하세요</option>
                            {availableAttributes.map((attr) => (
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
                                <th>값</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedAttributes.map((attr, index) => (
                                <tr key={attr.name}>
                                    <td>{attr.name}</td>
                                    <td>
                                        <input
                                            type="text"
                                            value={attr.value}
                                            onChange={(e) => handleValueChange(index, e.target.value)}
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
                    <button className="modal-btn confirm" onClick={handleAddAttributes}>추가</button>
                </div>
            </div>
        </div>
    );
};

export default AddAttributePage;
