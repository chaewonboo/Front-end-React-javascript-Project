import React, { useState, useEffect } from "react";
import "../../styles/entry/EntrySearchPage.css";
import { searchEntry } from "../../api/entryApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const EntrySearchPage = ({ open, onClose, baseDn }) => {
    const [searchBase, setSearchBase] = useState("o=dsmentoring");
    const [searchFilter, setSearchFilter] = useState("(objectClass=*)");
    const [attributesInput, setAttributesInput] = useState("cn, sn");
    const [searchScope, setSearchScope] = useState("BASE");
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (open) {
            setSearchBase(baseDn);
            setSearchFilter("(objectClass=*)");
            setAttributesInput("");
            setSearchScope("BASE");
            setResults([]);
        }
    }, [open]);

    const handleSearch = async () => {
        try {
            const attributesArray = attributesInput.split(",").map(attr => attr.trim());
            const requestData = { searchBase, searchFilter, attributesInput: attributesArray, searchScope };
            const response = await searchEntry(requestData);
            setResults(response);
        } catch (error) {
            console.error("검색 실패:", error);
        }
    };

    const formatValue = (value) => {
        if (Array.isArray(value)) return value.join(", ");
        if (typeof value === "object" && value !== null) return JSON.stringify(value);
        return value;
    };

    if (!open) return null;

    return (
        <div className="entry-search-modal">
            <div className="entry-search-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 엔트리 검색</h2>
                <div className="form-group-s">
                    <label>Base DN</label>
                    <input type="text" value={searchBase} onChange={(e) => setSearchBase(e.target.value)} />
                </div>
                <div className="form-group-s">
                    <label>Filter</label>
                    <input type="text" value={searchFilter} onChange={(e) => setSearchFilter(e.target.value)} />
                </div>
                <div className="form-group-s">
                    <label>Attributes</label>
                    <input type="text" value={attributesInput} onChange={(e) => setAttributesInput(e.target.value)} />
                </div>
                <div className="form-group-s search-scope-group">
                    <label className="search-scope-la">검색범위</label>
                    <div className="radio-options">
                        <div className="radio-item">
                            <input type="radio" name="scope" value="BASE" checked={searchScope === "BASE"} onChange={() => setSearchScope("BASE")} />
                            <label>Base Level</label>
                        </div>
                        <div className="radio-item">
                            <input type="radio" name="scope" value="ONE" checked={searchScope === "ONE"} onChange={() => setSearchScope("ONE")} />
                            <label>One Level</label>
                        </div>
                        <div className="radio-item">
                            <input type="radio" name="scope" value="SUB" checked={searchScope === "SUB"} onChange={() => setSearchScope("SUB")} />
                            <label>Sub Level</label>
                        </div>
                        <button className="search-button" onClick={handleSearch}>검색</button>
                    </div>
                </div>


                <div className="search-results">
                    {results.length > 0 ? (
                        <table>
                            <thead>
                                <tr>
                                    <th>dn</th>
                                    {attributesInput
                                        .split(",")
                                        .map(attr => attr.trim())
                                        .filter(attr => attr)
                                        .map(attr => (
                                            <th key={attr}>{attr}</th>
                                        ))}
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((entry, index) => {
                                    const { dn } = entry;
                                    let attributes = {};
                                    try {
                                        attributes = JSON.parse(entry.attributes || "{}");
                                    } catch {
                                        attributes = {};
                                    }

                                    return (
                                        <tr key={index}>
                                            <td>{dn || "N/A"}</td>
                                            {attributesInput
                                                .split(",")
                                                .map(attr => attr.trim())
                                                .filter(attr => attr)
                                                .map(attr => (
                                                    <td key={attr}>
                                                        {attributes.hasOwnProperty(attr)
                                                            ? (Array.isArray(attributes[attr])
                                                                ? attributes[attr].join(", ")
                                                                : attributes[attr])
                                                            : "N/A"}
                                                    </td>
                                                ))}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    ) : (
                        <p>검색 결과가 없습니다.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EntrySearchPage;
