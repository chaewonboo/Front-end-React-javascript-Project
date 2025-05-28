import React, { useEffect, useState } from "react";
import "../../styles/attribute/SearchAttributePage.css";
import { searchAttribute } from "../../api/attributeApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SearchAttributePage = ({ selectedDN, onClose, isModal = false }) => {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const fetchAttributes = async () => {
            if (!selectedDN) return;
            try {
                const response = await searchAttribute({ dn: selectedDN });
                setResult(response);
            } catch (error) {
                setResult({ error: error.message });
            }
        };
        fetchAttributes();
    }, [selectedDN]);

    return (
        <div className={isModal ? "modal-overlay" : "standalone-page"}>
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h3 className="modal-title">속성 정보</h3>
                {result ? (
                    result.error ? (
                        <div className="result-box">오류: {result.error}</div>
                    ) : (
                        <div className="result-box">
                            <p className="top-info"><strong>DN:</strong> {selectedDN}</p>
                            <p><strong>ObjectClasses:</strong> {result.objectClasses?.join(", ")}</p>
                            <p><strong>Must Attributes:</strong> {result.mustAttributes?.join(", ")}</p>
                            <p className="bottom-info"><strong>May Attributes:</strong> {result.mayAttributes?.join(", ")}</p>
                        </div>
                    )
                ) : (
                    <p className="loading-text">정보를 불러오는 중입니다...</p>
                )}
            </div>
        </div>
    );
};

export default SearchAttributePage;
