import React, { useState } from "react";
import "../../styles/schema/AllSchemaSearchPage.css";
import { searchAllSchema } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const AllSchemaSearchPage = ({ open, onClose }) => {
    const [results, setResults] = useState(null);

    const handleSearch = async () => {
        try {
            const response = await searchAllSchema();
            setResults(response);
        } catch (error) {
            console.error("모든 스키마 검색 실패:", error);
        }
    };

    if (!open) return null;

    return (
        <div className="all-schema-search-modal">
            <div className="all-schema-search-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 모든 스키마 검색</h2>
                <button onClick={handleSearch}>검색</button>
                <div className="search-results">
                    {results ? (
                        <pre>{JSON.stringify(results, null, 2)}</pre>
                    ) : (
                        <p>검색 결과가 없습니다.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllSchemaSearchPage;
