import React, { useEffect, useState } from "react";
import "../../styles/monitor/MonitorInfoPage.css";
import { searchEntry } from "../../api/entryApi";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";

// 트리 변환 함수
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

// TreeNode 컴포넌트
const TreeNode = ({ node, nodeKey, depth = 0, onNodeClick }) => {
    const [expanded, setExpanded] = useState(false);
    const hasChildren = Object.keys(node._children).length > 0;

    const toggleExpand = () => setExpanded(!expanded);

    return (
        <li>
            <div className="tree-item">
                {hasChildren && (
                    <button className="toggle-btn" onClick={toggleExpand}>
                        {expanded ? <CiCircleMinus size={17} /> : <CiCirclePlus size={17} />}
                    </button>
                )}
                <span className="folder-icon">📁</span>
                <span
                    className="node-label"
                    onClick={() => onNodeClick(node._dn)}
                    style={{ cursor: "pointer" }}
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

    useEffect(() => {
        const fetchData = async () => {
            try {
                const requestData = {
                    searchBase: "o=dsmentoring",
                    searchFilter: "(objectClass=*)",
                    attributesInput: ["dn"]
                };
                const entries = await searchEntry(requestData);
                const tree = convertFlatListToTree(entries);
                setTreeData(tree);
            } catch (error) {
                console.error("LDAP 트리 로딩 실패:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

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
    
    return (
        <div className="monitor-info-container">
            <h2>LDAP 트리 구조</h2>
            <div className="tree-detail-layout">
                <div className="tree-panel">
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
                                    />
                                ))}
                        </ul>
                    )}
                </div>

                <div className="detail-panel">
                    {selectedDN ? (
                        <>
                            <h3>선택된 DN: {selectedDN}</h3>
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
                        <p>좌측 트리에서 DN을 클릭하면 속성이 표시됩니다.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MonitorInfoPage;
