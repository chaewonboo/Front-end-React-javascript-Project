import React, { useState } from "react";
import "../../styles/entry/EntrySearchPage.css";
import { searchEntry } from "../../api/entryApi";

const EntrySearchPage = () => {
    const [searchBase, setSearchBase] = useState("o=dsmentoring");
    const [searchFilter, setSearchFilter] = useState("(objectClass=*)");
    const [attributesInput, setAttributesInput] = useState("cn, sn");
    const [results, setResults] = useState([]);

    const handleSearch = async () => {
        try {
            const attributesArray = attributesInput.split(",").map(attr => attr.trim());
            const requestData = { searchBase, searchFilter, attributesInput: attributesArray };

            const response = await searchEntry(requestData);
            console.log("검색 결과:", response);
            setResults(response);
        } catch (error) {
            console.error("검색 실패:", error);
        }
    };

    // 값 변환 함수
    const formatValue = (value) => {
        if (Array.isArray(value)) {
            return value.join(", "); // 배열이면 문자열로 변환
        } else if (typeof value === "object" && value !== null) {
            return JSON.stringify(value); // 객체이면 JSON 문자열로 변환
        }
        return value; // 기본 데이터는 그대로 출력
    };

    return (
        <div className="entry-search-container">
            <h2>엔트리 검색</h2>
            <div className="form-group">
                <label>검색 기준 (Search Base)</label>
                <input type="text" value={searchBase} onChange={(e) => setSearchBase(e.target.value)} />
            </div>
            <div className="form-group">
                <label>검색 필터 (Search Filter)</label>
                <input type="text" value={searchFilter} onChange={(e) => setSearchFilter(e.target.value)} />
            </div>
            <div className="form-group">
                <label>조회 속성 (Attributes)</label>
                <input type="text" value={attributesInput} onChange={(e) => setAttributesInput(e.target.value)} />
            </div>
            <button onClick={handleSearch}>검색</button>

            {/* ✅ 검색 결과 테이블 */}
            <div className="search-results">
                {results.length > 0 ? (
                    <table>
                        <thead>
                            <tr>
                                {Object.keys(results[0]).map((key) => (
                                    <th key={key}>{key}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((entry, index) => (
                                <tr key={index}>
                                    {Object.entries(entry).map(([key, value]) => (
                                        <td key={key}>{formatValue(value)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>검색 결과가 없습니다.</p>
                )}
            </div>
        </div>
    );
};

export default EntrySearchPage;
