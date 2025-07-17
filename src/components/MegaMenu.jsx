import React, { useState } from "react";
import "../styles/components/MegaMenu.css";

const MegaMenu = ({
    setCurrentPage,
    setShowAddAttrModal,
    setShowDeleteAttrModal,
    setShowModifyAttrModal,
    setShowSearchAttrModal,
    setShowAddEntryModal,
    setShowCopyEntryModal,
    setShowDeleteEntryModal,
    setShowModifyEntryModal,
    setShowMoveEntryModal,
    setShowSearchEntryModal,
    setShowSearchSchemaModal,
    setShowAllSchemaSearchModal,
    setShowRegisterSchemaModal,
    setShowDeleteSchemaModal,
    setShowRegisterAttributeTypeModal,
    setShowAttributeTypeDeleteModal,
    setShowAttributeTypeBatchRegisterModal,
    setShowExportLdifModal,
    setShowImportLdifModal,
    setShowSyncInfoRegisterModal,
    setShowSyncMapRegisterModal,
    setShowSyncConfigUpdateModal,
    setShowSyncDeleteModal,
    setShowSyncExecuteModal,
    setShowLogPageModal
}) => { // setCurrentPage 받기
    const [activeMenu, setActiveMenu] = useState(null);

    const menuItems = [
        {
            id: "monitor", title: "모니터", subItems: [
                { name: "서버 정보", page: "serverStatus" },
                { name: "모니터 정보", page: "monitorInfo" }]
        },
        {
            id: "attribute", title: "어트리뷰트", subItems: [
                { name: "어트리뷰트 추가", page: "addAttribute" },
                { name: "어트리뷰트 삭제", page: "deleteAttribute" },
                { name: "어트리뷰트 수정", page: "modifyAttribute" },
                { name: "어트리뷰트 정보", page: "searchAttribute" }]
        },
        {
            id: "entry", title: "엔트리", subItems: [
                { name: "엔트리 추가", page: "entryAdd" },
                { name: "엔트리 삭제", page: "entryDelete" },
                { name: "엔트리 복사", page: "entryCopy" },
                { name: "엔트리 RDN 수정", page: "entryModify" },
                { name: "엔트리 이동", page: "entryMove" },
                { name: "엔트리 검색", page: "entrySearch" }
            ]
        },
        {
            id: "log", title: "로그", subItems: [
                { name: "LDAP 서버 로그 조회", page: "Log" }]
        },
        {
            id: "schema", title: "스키마", subItems: [
                { name: "스키마 검색", page: "schemaSearch" },
                { name: "모든 스키마 검색", page: "allSchemaSearch" },
                { name: "스키마 등록", page: "schemaRegister" },
                { name: "스키마 삭제", page: "schemaDelete" },
                { name: "어트리뷰트 타입 등록", page: "registerAttributeType" },
                { name: "어트리뷰트 타입 멀티 등록", page: "attributeTypeBatchRegister" },
                { name: "어트리뷰트 타입 삭제", page: "attributeTypeDelete" }]
        },
        {
            id: "sync", title: "Sync", subItems: [
                { name: "배포시스템 관리", page: "syncSearch" },
                { name: "Sync 등록", page: "syncInfoRegister" },
                { name: "Mapping 등록", page: "syncMapRegister" },
                { name: "Sync 수정", page: "syncConfigUpdate" },
                { name: "Sync 삭제", page: "syncDelete" },
                { name: "Sync Run", page: "syncExecute" }
            ]
        },
        {
            id: "etc", title: "기타", subItems: [
                { name: "Export(내보내기)", page: "exportLdif" },
                { name: "Import(가져오기)", page: "importLdif" }
            ]
        },
    ];

    const handleMenuHover = (id) => {
        setActiveMenu(id);
    };

    return (
        <div className="mega-menu">
            {menuItems.map((menu) => (
                <div
                    key={menu.id}
                    className="menu-item"
                    onMouseEnter={() => handleMenuHover(menu.id)}
                    onMouseLeave={() => handleMenuHover(null)}
                >
                    <span>{menu.title}</span>
                    {activeMenu === menu.id && (
                        <div className="submenu">
                            {menu.subItems.map((sub, index) => (
                                <div
                                    key={index}
                                    className="submenu-item"
                                    onClick={() => {
                                        if (sub.page === "addAttribute") {
                                            setShowAddAttrModal(true); // Attribute Add 모달 열기
                                        } else if (sub.page === "deleteAttribute") {
                                            setShowDeleteAttrModal(true); // Attribute Delete 모달 열기
                                        } else if (sub.page === "modifyAttribute") {
                                            setShowModifyAttrModal(true); // Attribute Modify 모달 열기
                                        } else if (sub.page === "searchAttribute") {
                                            setShowSearchAttrModal(true); // Attribute Search 모달 열기
                                        } else if (sub.page === "entryAdd") {
                                            setShowAddEntryModal(true);
                                        } else if (sub.page === "entryCopy") {
                                            setShowCopyEntryModal(true);
                                        } else if (sub.page === "entryDelete") {
                                            setShowDeleteEntryModal(true);
                                        } else if (sub.page === "entryModify") {
                                            setShowModifyEntryModal(true);
                                        } else if (sub.page === "entryMove") {
                                            setShowMoveEntryModal(true);
                                        } else if (sub.page === "entrySearch") {
                                            setShowSearchEntryModal(true);
                                        } else if (sub.page === "Log") {
                                            setShowLogPageModal(true);
                                        } else if (sub.page === "schemaSearch") {
                                            setShowSearchSchemaModal(true);
                                        } else if (sub.page === "allSchemaSearch") {
                                            setShowAllSchemaSearchModal(true);
                                        } else if (sub.page === "schemaRegister") {
                                            setShowRegisterSchemaModal(true);
                                        } else if (sub.page === "schemaDelete") {
                                            setShowDeleteSchemaModal(true);
                                        } else if (sub.page === "registerAttributeType") {
                                            setShowRegisterAttributeTypeModal(true);
                                        } else if (sub.page === "attributeTypeDelete") {
                                            setShowAttributeTypeDeleteModal(true);
                                        } else if (sub.page === "attributeTypeBatchRegister") {
                                            setShowAttributeTypeBatchRegisterModal(true);
                                        } else if (sub.page === "exportLdif") {
                                            setShowExportLdifModal(true);
                                        } else if (sub.page === "importLdif") {
                                            setShowImportLdifModal(true);
                                        } else if (sub.page === "syncInfoRegister") {
                                            setShowSyncInfoRegisterModal(true);
                                        } else if (sub.page === "syncMapRegister") {
                                            setShowSyncMapRegisterModal(true);
                                        } else if (sub.page === "syncConfigUpdate") {
                                            setShowSyncConfigUpdateModal(true);
                                        } else if (sub.page === "syncDelete") {
                                            setShowSyncDeleteModal(true);
                                        } else if (sub.page === "syncExecute") {
                                            setShowSyncExecuteModal(true);
                                        } else {
                                            setCurrentPage(sub.page); // 그 외에는 페이지 전환
                                        }
                                    }}
                                >
                                    {typeof sub === "string" ? sub : sub.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default MegaMenu;
