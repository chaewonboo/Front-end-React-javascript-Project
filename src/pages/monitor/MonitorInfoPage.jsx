import React, { useEffect, useState } from "react";
import "../../styles/monitor/MonitorInfoPage.css";
import ContextMenu from "../../components/ContextMenu";
import { searchEntry } from "../../api/entryApi";
import EntryAddPage from "../entry/EntryAddPage";
import EntryDeletePage from "../entry/EntryDeletePage";
import EntryCopyPage from "../entry/EntryCopyPage";
import EntryMovePage from "../entry/EntryMovePage";
import ImportLdifPage from "../etc/ImportLdifPage";
import ExportLdifPage from "../etc/ExportLdifPage";
import EntryModifyPage from "../entry/EntryModifyPage";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { FaPlusSquare, FaMinusSquare, FaEdit, FaInfoCircle } from "react-icons/fa";
import { CiMenuKebab } from "react-icons/ci";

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
    const [expanded, setExpanded] = useState(depth === 0);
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

const MonitorInfoPage = ({ setShowAddModal, setShowDeleteModal, setShowModifyModal, setShowSearchModal, selectedDN, setSelectedDN, showDeleteEntryModal }) => {
    const [treeData, setTreeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [entryAttributes, setEntryAttributes] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [showContextMenu, setShowContextMenu] = useState(false);

    const [showAddEntryModal, setShowAddEntryModal] = useState(false);
    const [addEntryBaseDn, setAddEntryBaseDn] = useState("");
    const [showCopyEntryModal, setShowCopyEntryModal] = useState(false);
    const [copyEntryBaseDn, setCopyEntryBaseDn] = useState("");
    const [showMoveEntryModal, setShowMoveEntryModal] = useState(false);
    const [moveEntryBaseDn, setMoveEntryBaseDn] = useState("");
    const [showImportLdifModal, setShowImportLdifModal] = useState(false);
    const [showExportLdifModal, setShowExportLdifModal] = useState(false);
    const [showModifyRdnModal, setShowModifyRdnModal] = useState(false);
    const [modifyRdnBaseDn, setModifyRdnBaseDn] = useState("");
    const [deleteEntryBaseDn, setDeleteEntryBaseDn] = useState("");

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

                if (entries.length > 0) {
                    const rootDn = entries[0].dn;
                    setSelectedDN(rootDn);
                    handleNodeClick(rootDn);
                }
            } catch (error) {
                console.error("LDAP 트리 로딩 실패:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [searchText]);

    const handleNodeClick = async (dn) => {
        setSelectedDN(dn); // DashboardPage에 선택한 DN 상태로 전달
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
            <h2>| LDAP Monitor Info</h2>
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
                        <div className="tree-search-icon" style={{ position: "relative", display: "inline-block" }}
                            onMouseEnter={() => setShowContextMenu(true)}
                            onMouseLeave={() => setShowContextMenu(false)}>
                            <CiMenuKebab />
                            {showContextMenu && (
                                <ContextMenu
                                    onActionSelect={(action) => {
                                        setShowContextMenu(false);
                                        if (action === "add") {
                                            setAddEntryBaseDn(selectedDN);
                                            setShowAddEntryModal(true);
                                        }
                                        else if (action === "delete") {
                                            setDeleteEntryBaseDn(selectedDN);
                                            setShowDeleteModal(true);
                                        }
                                        else if (action === "modify") {
                                            setShowModifyModal(true);
                                        }
                                        else if (action === "modifyRDN") {
                                            setModifyRdnBaseDn(selectedDN);
                                            setShowModifyRdnModal(true);
                                        }
                                        else if (action === "copy") {
                                            setCopyEntryBaseDn(selectedDN);
                                            setShowCopyEntryModal(true);
                                        }
                                        else if (action === "move") {
                                            setMoveEntryBaseDn(selectedDN);
                                            setShowMoveEntryModal(true);
                                        }
                                        else if (action === "import") {
                                            setShowImportLdifModal(true);
                                        }
                                        else if (action === "export") {
                                            setShowExportLdifModal(true);
                                        }
                                    }}
                                />
                            )}
                        </div>
                        {showAddEntryModal && (
                            <EntryAddPage open={showAddEntryModal} onClose={() => setShowAddEntryModal(false)} baseDn={addEntryBaseDn} />
                        )}
                        {showDeleteEntryModal && (
                            <EntryDeletePage
                                open={showDeleteEntryModal}
                                onClose={() => setShowDeleteModal(false)}
                                baseDn={deleteEntryBaseDn}
                            />
                        )}
                        {showCopyEntryModal && (
                            <EntryCopyPage
                                open={showCopyEntryModal}
                                onClose={() => setShowCopyEntryModal(false)}
                                baseDn={copyEntryBaseDn}
                            />
                        )}
                        {showMoveEntryModal && (
                            <EntryMovePage
                                open={showMoveEntryModal}
                                onClose={() => setShowMoveEntryModal(false)}
                                baseDn={moveEntryBaseDn}
                            />
                        )}
                        {showImportLdifModal && (
                            <ImportLdifPage open={showImportLdifModal} onClose={() => setShowImportLdifModal(false)} />
                        )}
                        {showExportLdifModal && (
                            <ExportLdifPage open={showExportLdifModal} onClose={() => setShowExportLdifModal(false)} />
                        )}
                        {showModifyRdnModal && (
                            <EntryModifyPage
                                open={showModifyRdnModal}
                                onClose={() => setShowModifyRdnModal(false)}
                                baseDn={modifyRdnBaseDn}
                            />
                        )}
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
                            <FaPlusSquare onClick={() => setShowAddModal(true)} style={{ cursor: "pointer" }} />
                            <FaMinusSquare onClick={() => setShowDeleteModal(true)} style={{ cursor: "pointer" }} />
                            <FaEdit onClick={() => setShowModifyModal(true)} style={{ cursor: "pointer" }} />
                            <FaInfoCircle onClick={() => setShowSearchModal(true)} style={{ cursor: "pointer" }} />
                        </div>
                        <div className="detail-title">
                            {selectedDN ? <h3>{selectedDN}</h3> : <p>좌측 트리에서 RDN 선택</p>}
                        </div>
                    </div>
                    <div className="detail-content-header">
                        <div className="col-attr">속성명</div>
                        <div className="col-value">값</div>
                    </div>
                    <div className="detail-content-scroll">
                        {selectedDN ? (
                            <>
                                {entryAttributes ? (
                                    <table>
                                        <tbody className="scrollable-tbody">
                                            {Object.entries(entryAttributes).flatMap(([key, value]) => {
                                                if (Array.isArray(value)) {
                                                    return value.map((v, idx) => (
                                                        <tr key={`${key}-${idx}`}>
                                                            <td>{key}</td>
                                                            <td>{v}</td>
                                                        </tr>
                                                    ));
                                                } else {
                                                    return (
                                                        <tr key={key}>
                                                            <td>{key}</td>
                                                            <td>{value}</td>
                                                        </tr>
                                                    );
                                                }
                                            })}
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
                </div>
            </div>
        </div>
    );
};

export default MonitorInfoPage;
