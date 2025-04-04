import React, { useState } from "react";
import "../../styles/schema/SchemaSearchPage.css";
import { searchSchema } from "../../api/schemaApi";

const SchemaSearchPage = () => {
    const [objectClass, setObjectClass] = useState("");
    const [results, setResults] = useState(null);

    const handleSearch = async () => {
        try {
            const response = await searchSchema({ objectClass });
            setResults(response);
        } catch (error) {
            console.error("스키마 검색 실패:", error);
        }
    };

    return (
        <div className="schema-search-container">
            <h2>스키마 검색</h2>
            <div className="form-group">
                <label>Object Class</label>
                <input type="text" value={objectClass} onChange={(e) => setObjectClass(e.target.value)} />
            </div>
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

export default SchemaSearchPage;
