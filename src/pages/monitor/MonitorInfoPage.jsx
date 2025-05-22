import React, { useEffect, useState } from "react";
import "../../styles/monitor/MonitorInfoPage.css";
import { searchEntry } from "../../api/entryApi";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { FaPlusSquare, FaMinusSquare } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { searchAttribute } from "../../api/attributeApi";
import { addAttribute } from "../../api/attributeApi";

// entries list를 받아 Tree 구조로 변환 함수
const convertFlatListToTree = (entries) => {
    const root = {};
    entries.forEach(entry => {
        const dnParts = entry.dn.split(',').reverse();
        let current = root;
        dnParts.forEach(part => {
            if (!current[part]) {
                current[part] = { _children: {}, _dn: entry.dn };
            }
            current = current[part]._children;
        });
    });
    return root;
};

// TreeNode 재귀 Rendering Component
const TreeNode = ({ node, nodeKey, depth = 0, onNodeClick, searchText, selectedDN }) => {
    const [expanded, setExpanded] = useState(false);
    const hasChildren = Object.keys(node._children).length > 0;

    const toggleExpand = () => setExpanded(!expanded);

    return (
        <li>
            <div className="tree-item" style={{ paddingLeft: `${depth * 10}px` }}>
                {hasChildren ? (
                    <button className="toggle-btn" onClick={toggleExpand}>
                        {expanded ? <CiCircleMinus size={17} /> : <CiCirclePlus size={17} />}
                    </button>
                ) : (
                    <span style={{ width: "17px", height: "10px", display: "inline-block" }} />
                )}
                <span className="folder-icon">📁</span>
                <span
                    className="node-label"
                    onClick={() => onNodeClick(node._dn)}
                    style={{
                        cursor: "pointer",
                        backgroundColor:
                            selectedDN === node._dn
                                ? "#cce5ff" // 파란색 배경 (선택됨)
                                : searchText && node._dn.toLowerCase().includes(searchText.toLowerCase())
                                    ? "#fff3b0" // 검색어 포함 시 노란색
                                    : "transparent",
                    }}
                >
                    {nodeKey}
                </span>
            </div>

            {hasChildren && expanded && (
                <ul>
                    {Object.entries(node._children).map(([childKey, childNode]) => (
                        <TreeNode
                            key={childKey}
                            node={childNode}
                            nodeKey={childKey}
                            depth={depth + 1}
                            onNodeClick={onNodeClick}
                            searchText={searchText}
                            selectedDN={selectedDN}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
};

const MonitorInfoPage = () => {
    const [treeData, setTreeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedDN, setSelectedDN] = useState(null);
    const [entryAttributes, setEntryAttributes] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [selectedAttributes, setSelectedAttributes] = useState([]);
    const [selectedAttribute, setSelectedAttribute] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const requestData = {
                    searchBase: "o=dsmentoring",
                    searchFilter: "(objectClass=*)",
                    attributesInput: ["dn"],
                };
                const entries = await searchEntry(requestData);
                const filteredEntries = searchText
                    ? entries.filter(entry =>
                        entry.dn.toLowerCase().includes(searchText.toLowerCase())
                    )
                    : entries;
                const tree = convertFlatListToTree(filteredEntries);
                setTreeData(tree);
            } catch (error) {
                console.error("LDAP 트리 로딩 실패:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [searchText]);

    const handleNodeClick = async (dn) => {
        setSelectedDN(dn);
        try {
            const requestData = {
                searchBase: dn,
                searchFilter: "(objectClass=*)",
                attributesInput: [],
            };
            const [entry] = await searchEntry(requestData);
            const attributesData =
                typeof entry?.attributes === "string"
                    ? JSON.parse(entry.attributes)
                    : entry.attributes;
            setEntryAttributes(attributesData || {});
        } catch (err) {
            console.error("Entry 상세 조회 실패:", err);
            setEntryAttributes(null);
        }
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedAttribute("");
        setSelectedAttributes([]);
    };

    useEffect(() => {
        const fetchAttributes = async () => {
            if (!selectedDN) return;

            const requestData = {
                dn: selectedDN
            };

            try {
                const response = await searchAttribute(requestData);

                // 문자열일 경우 split 처리
                const must = Array.isArray(response.mustAttributes)
                    ? response.mustAttributes
                    : response.mustAttributes?.split(',') || [];

                const may = Array.isArray(response.mayAttributes)
                    ? response.mayAttributes
                    : response.mayAttributes?.split(',') || [];

                const allAttributes = Array.from(new Set([...must, ...may]));
                setAvailableAttributes(allAttributes);
            } catch (error) {
                console.error("속성 목록 조회 실패:", error.message);
                setAvailableAttributes([]);
            }
        };

        fetchAttributes();
    }, [selectedDN]);

    const handleAttributeSelect = (e) => {
        // 속성 선택 핸들러 함수
        const selected = e.target.value;

        // 중복 속성 금지 조건
        if (!selected || selectedAttributes.some(attr => attr.name === selected)) return;

        setSelectedAttributes(prev => [...prev, { name: selected, value: "" }]);
    };

    const handleAttributeValueChange = (index, newValue) => {
        // 값 입력 핸들러 함수
        setSelectedAttributes(prev => {
            const updated = [...prev];
            updated[index].value = newValue;
            return updated;
        });
    };

    const handleAddAttributes = async () => {
        if (!selectedDN || selectedAttributes.length === 0) {
            alert("추가할 속성이 없습니다.");
            return;
        }

        // attributes 배열로 변환
        const attributesArray = selectedAttributes
            .filter(attr => attr.name && attr.value)
            .map(attr => ({ [attr.name]: attr.value }));

        const requestData = {
            dn: selectedDN,
            attributes: attributesArray,
        };

        try {
            await addAttribute(requestData);
            alert("속성 추가 성공!");

            // 엔트리 다시 조회
            handleNodeClick(selectedDN);

            // 모달 초기화
            setIsModalOpen(false);
            setSelectedAttribute("");
            setSelectedAttributes([]);
        } catch (error) {
            alert("속성 추가 실패: " + error.message);
        }
    };
    return (
        <div className="monitor-info-container">
            <div className="tree-detail-layout">
                <div className="tree-panel">
                    <div className="tree-search">
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="tree-search-input"
                        />
                    </div>
                    {loading ? (
                        <p>로딩 중...</p>
                    ) : (
                        <ul className="ldap-tree">
                            {treeData &&
                                Object.entries(treeData).map(([key, node]) => (
                                    <TreeNode
                                        key={key}
                                        node={node}
                                        nodeKey={key}
                                        onNodeClick={handleNodeClick}
                                        searchText={searchText}
                                        selectedDN={selectedDN}
                                    />
                                ))}
                        </ul>
                    )}
                </div>

                <div className="detail-panel">
                    <div className="detail-header">
                        <div className="detail-icons">
                            <FaPlusSquare onClick={openModal} style={{ cursor: "pointer" }} />
                            <FaMinusSquare onClick={openModal} style={{ cursor: "pointer" }} />
                        </div>
                        <div className="detail-title">
                            {selectedDN ? <h3>{selectedDN}</h3> : <p>좌측 트리에서 RDN 선택</p>}
                        </div>
                    </div>

                    {selectedDN ? (
                        <>
                            {entryAttributes ? (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>속성명</th>
                                            <th>값</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.entries(entryAttributes).map(([key, value]) => (
                                            <tr key={key}>
                                                <td>{key}</td>
                                                <td>{Array.isArray(value) ? value.join(", ") : value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p>속성 없음</p>
                            )}
                        </>
                    ) : (
                        <p>좌측 트리에서 RDN을 클릭하면 속성이 표시됩니다.</p>
                    )}
                </div>
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-content">

                            <button className="modal-close-btn" onClick={closeModal}>
                                <IoIosCloseCircleOutline />
                            </button>


                            <div className="modal-body">
                                <label htmlFor="attribute-select">속성 선택</label>
                                <div className="dropdown-wrapper">
                                    <select
                                        id="attribute-select"
                                        className="attribute-select"
                                        value={selectedAttribute}
                                        onChange={handleAttributeSelect}>
                                        <option value="">선택하세요</option>
                                        {availableAttributes.map((attr) => (
                                            <option key={attr} value={attr}>
                                                {attr}
                                            </option>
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
                                                        onChange={(e) => handleAttributeValueChange(index, e.target.value)}
                                                        className="attribute-input"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="modal-footer">
                                <button className="modal-btn cancel" onClick={closeModal}>취소</button>
                                <button className="modal-btn confirm" onClick={handleAddAttributes}>추가</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MonitorInfoPage;
