import React, { useState } from "react";
import "../../styles/attribute/SearchAttributePage.css";
import { searchAttribute } from "../../api/attributeApi";

const SearchAttributePage = () => {
    const [dn, setDn] = useState("");
    const [result, setResult] = useState(null);

    const handleSubmit = async () => {
        try {
            const requestData = { dn };
            const response = await searchAttribute(requestData);
            setResult(response);
        } catch (error) {
            setResult(`오류: ${error.message}`);
        }
    };

    return (
        <div className="search-attribute-container">
            <h2>어트리뷰트 검색</h2>
            <div className="form-group">
                <label>DN (대상 엔트리)</label>
                <input type="text" value={dn} onChange={(e) => setDn(e.target.value)} />
            </div>
            <button onClick={handleSubmit}>검색</button>

            {result && (
                <div className="result-box">
                    <h3>검색 결과</h3>
                    {Object.keys(result).length > 0 ? (
                        <table>
                            <thead>
                                <tr>
                                    <th>속성</th>
                                    <th>값</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(result).map(([key, value], index) => (
                                    <tr key={index}>
                                        <td>{key}</td>
                                        <td>{Array.isArray(value) ? value.join(", ") : value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p>검색 결과가 없습니다.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchAttributePage;
