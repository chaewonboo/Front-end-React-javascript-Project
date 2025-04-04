import React, { useState } from "react";
import "../../styles/schema/AllSchemaSearchPage.css";
import { searchAllSchema } from "../../api/schemaApi";

const AllSchemaSearchPage = () => {
    const [results, setResults] = useState(null);

    const handleSearch = async () => {
        try {
            const response = await searchAllSchema();
            setResults(response);
        } catch (error) {
            console.error("모든 스키마 검색 실패:", error);
        }
    };

    return (
        <div className="schema-search-container">
            <h2>모든 스키마 검색</h2>
            <button onClick={handleSearch}>검색</button>

            <div className="search-results">
                {results ? (
                    <pre>{JSON.stringify(results, null, 2)}</pre>
                ) : (
                    <p>검색 결과가 없습니다.</p>
                )}
            </div>
        </div>
    );
};

export default AllSchemaSearchPage;
