import React, { useState, useEffect } from "react";
import "../styles/DashboardPage.css";
import MegaMenu from "../components/MegaMenu"; // MegaMenu 추가

import EntrySearchPage from "./entry/EntrySearchPage";
import EntryAddPage from "./entry/EntryAddPage";
import EntryModifyPage from "./entry/EntryModifyPage";
import EntryDeletePage from "./entry/EntryDeletePage";
import EntryCopyPage from "./entry/EntryCopyPage";
import EntryMovePage from "./entry/EntryMovePage";

import AddAttributePage from "./attribute/AddAttributePage";
import ModifyAttributePage from "./attribute/ModifyAttributePage";
import DeleteAttributePage from "./attribute/DeleteAttributePage";
import SearchAttributePage from "./attribute/SearchAttributePage";

import SchemaSearchPage from "./schema/SchemaSearchPage";
import AllSchemaSearchPage from "./schema/AllSchemaSearchPage";
import RegisterSchemaPage from "./schema/RegisterSchemaPage";
import DeleteSchemaPage from "./schema/DeleteSchemaPage";
import AttributeTypeRegisterPage from "./schema/AttributeTypeRegisterPage";
import AttributeTypeBatchRegisterPage from "./schema/AttributeTypeBatchRegisterPage";
import AttributeTypeDeletePage from "./schema/AttributeTypeDeletePage";

import LogPage from "./log/LogPage";

import ServerStatusPage from "./monitor/ServerStatusPage";
import MonitorInfoPage from "./monitor/MonitorInfoPage";

import SyncSearchPage from "./sync/SyncSearchPage";
import SyncInfoRegisterPage from "./sync/SyncInfoRegisterPage";
import SyncMapRegisterPage from "./sync/SyncMapRegisterPage";
import SyncExecutePage from "./sync/SyncExecutePage";
import SyncConfigUpdatePage from "./sync/SyncConfigUpdatePage";

import ExportLdifPage from "./etc/ExportLdifPage";
import ImportLdifPage from "./etc/ImportLdifPage";

import logoImage from "../assets/images/RGB_ Chakan LDAP Suite-02.svg";
import dsmentoringLogo from "../assets/images/dsmentoring.svg";

import { parseJwt } from "../utils/tokenUtils";

const DashboardPage = () => {
    // const [currentPage, setCurrentPage] = useState(null);
    const [currentPage, setCurrentPage] = useState("monitorInfo");
    // Attribute Menu 연결
    const [showAddAttrModal, setShowAddAttrModal] = useState(false);
    const [showDeleteAttrModal, setShowDeleteAttrModal] = useState(false);
    const [showModifyAttrModal, setShowModifyAttrModal] = useState(false);
    const [showSearchModal, setShowSearchModal] = useState(false);

    // Entry Menu 연결
    const [showAddEntryModal, setShowAddEntryModal] = useState(false);
    const [showCopyEntryModal, setShowCopyEntryModal] = useState(false);
    const [showDeleteEntryModal, setShowDeleteEntryModal] = useState(false);
    const [showModifyEntryModal, setShowModifyEntryModal] = useState(false);
    const [showMoveEntryModal, setShowMoveEntryModal] = useState(false);
    const [showSearchEntryModal, setShowSearchEntryModal] = useState(false);

    // Schema Menu 연결
    const [showSearchSchemaModal, setShowSearchSchemaModal] = useState(false);
    const [showAllSchemaSearchModal, setShowAllSchemaSearchModal] = useState(false);
    const [showRegisterSchemaModal, setShowRegisterSchemaModal] = useState(false);
    const [showDeleteSchemaModal, setShowDeleteSchemaModal] = useState(false);
    const [showRegisterAttributeTypeModal, setShowRegisterAttributeTypeModal] = useState(false);
    const [showAttributeTypeDeleteModal, setShowAttributeTypeDeleteModal] = useState(false);
    const [showAttributeTypeBatchRegisterModal, setShowAttributeTypeBatchRegisterModal] = useState(false);

    // Export, Import 연결
    const [showExportLdifModal, setShowExportLdifModal] = useState(false);
    const [showImportLdifModal, setShowImportLdifModal] = useState(false);

    // Sync 연결
    const [showSyncInfoRegisterModal, setShowSyncInfoRegisterModal] = useState(false);
    const [showSyncMapRegisterModal, setShowSyncMapRegisterModal] = useState(false);
    const [showSyncConfigUpdateModal, setShowSyncConfigUpdateModal] = useState(false);
    const [showSyncExecuteModal, setShowSyncExecuteModal] = useState(false);

    const [selectedDN, setSelectedDN] = useState(null);

    // token 유효시간 등록
    const [remainingTime, setRemainingTime] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const decoded = parseJwt(token);
            if (decoded && decoded.exp) {
                const now = Math.floor(Date.now() / 1000);
                const timeLeft = decoded.exp - now;
                setRemainingTime(timeLeft > 0 ? timeLeft : 0);

                const interval = setInterval(() => {
                    setRemainingTime(prev => {
                        if (prev <= 1) {
                            clearInterval(interval);
                            // 만료 시 처리 예: 로그아웃 또는 알림
                            alert("세션이 만료되었습니다. 다시 로그인해주세요.");
                            localStorage.removeItem("token");
                            window.location.href = "/";
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);

                return () => clearInterval(interval);
            }
        }
    }, []);

    return (
        <div className="dashboard-container">
            {/* GNB (상단 네비게이션 바) */}
            <div className="gnb">
                <div className="gnb-left">
                    <div className="logo-box">
                        <img src={logoImage} alt="Chakan LDAP Suite Logo" className="logo-img" />
                    </div>
                    <MegaMenu
                        setCurrentPage={setCurrentPage}
                        setShowAddAttrModal={setShowAddAttrModal}
                        setShowDeleteAttrModal={setShowDeleteAttrModal}
                        setShowModifyAttrModal={setShowModifyAttrModal}
                        setShowSearchAttrModal={setShowSearchModal}
                        setShowAddEntryModal={setShowAddEntryModal}
                        setShowCopyEntryModal={setShowCopyEntryModal}
                        setShowDeleteEntryModal={setShowDeleteEntryModal}
                        setShowModifyEntryModal={setShowModifyEntryModal}
                        setShowMoveEntryModal={setShowMoveEntryModal}
                        setShowSearchEntryModal={setShowSearchEntryModal}
                        setShowSearchSchemaModal={setShowSearchSchemaModal}
                        setShowAllSchemaSearchModal={setShowAllSchemaSearchModal}
                        setShowRegisterSchemaModal={setShowRegisterSchemaModal}
                        setShowDeleteSchemaModal={setShowDeleteSchemaModal}
                        setShowRegisterAttributeTypeModal={setShowRegisterAttributeTypeModal}
                        setShowAttributeTypeDeleteModal={setShowAttributeTypeDeleteModal}
                        setShowAttributeTypeBatchRegisterModal={setShowAttributeTypeBatchRegisterModal}
                        setShowExportLdifModal={setShowExportLdifModal}
                        setShowImportLdifModal={setShowImportLdifModal}
                        setShowSyncInfoRegisterModal={setShowSyncInfoRegisterModal}
                        setShowSyncMapRegisterModal={setShowSyncMapRegisterModal}
                        setShowSyncConfigUpdateModal={setShowSyncConfigUpdateModal}
                        setShowSyncExecuteModal={setShowSyncExecuteModal}
                    /> {/* 메뉴 클릭 시 페이지 변경 */}
                </div>

                {/* 우측 상단 프로필 */}
                <div className="gnb-right">
                    <div className="token-remaining-time">
                        {remainingTime !== null && (
                            <span className="token-time">세션 만료: {Math.floor(remainingTime / 60)}:{String(remainingTime % 60).padStart(2, "0")}</span>
                        )}
                    </div>
                    <button
                        className="logout-button"
                        onClick={() => {
                            localStorage.removeItem("token");
                            window.location.href = "/";
                        }}
                    >
                        로그아웃
                    </button>
                </div>
            </div>

            {/* 메인 컨텐츠 영역 */}
            <div className="main-content">
                {currentPage === "entrySearch" && <EntrySearchPage />}
                {currentPage === "entryAdd" && <EntryAddPage />}
                {currentPage === "entryModify" && <EntryModifyPage />}
                {currentPage === "entryDelete" && <EntryDeletePage />}
                {currentPage === "entryCopy" && <EntryCopyPage />}
                {currentPage === "entryMove" && <EntryMovePage />}
                {currentPage === "addAttribute" && <AddAttributePage />}
                {currentPage === "modifyAttribute" && <ModifyAttributePage />}
                {currentPage === "deleteAttribute" && <DeleteAttributePage />}
                {currentPage === "searchAttribute" && <SearchAttributePage />}
                {currentPage === "schemaSearch" && <SchemaSearchPage />}
                {currentPage === "allSchemaSearch" && <AllSchemaSearchPage />}
                {currentPage === "schemaRegister" && <RegisterSchemaPage />}
                {currentPage === "schemaDelete" && <DeleteSchemaPage />}
                {currentPage === "registerAttributeType" && <AttributeTypeRegisterPage />}
                {currentPage === "attributeTypeBatchRegister" && <AttributeTypeBatchRegisterPage />}
                {currentPage === "attributeTypeDelete" && <AttributeTypeDeletePage />}
                {currentPage === "Log" && <LogPage />}
                {currentPage === "serverStatus" && <ServerStatusPage />}
                {/*{currentPage === "monitorInfo" && <MonitorInfoPage />}*/}
                {currentPage === "monitorInfo" && (
                    <MonitorInfoPage
                        setShowAddModal={setShowAddAttrModal}
                        setShowDeleteModal={setShowDeleteAttrModal}
                        setShowModifyModal={setShowModifyAttrModal}
                        setShowSearchModal={setShowSearchModal}
                        selectedDN={selectedDN}
                        setSelectedDN={setSelectedDN}
                    />
                )}
                {currentPage === "exportLdif" && <ExportLdifPage />}
                {currentPage === "importLdif" && <ImportLdifPage />}
                {currentPage === "syncSearch" && <SyncSearchPage />}
                {currentPage === "syncInfoRegister" && <SyncInfoRegisterPage />}
                {currentPage === "syncMapRegister" && <SyncMapRegisterPage />}
                {currentPage === "syncExecute" && <SyncExecutePage />}
                {currentPage === "syncConfigUpdate" && <SyncConfigUpdatePage />}
            </div>

            {/*Attribute Menu 관련 설정*/}
            {showAddAttrModal && selectedDN && (
                <AddAttributePage
                    isModal={true}
                    selectedDN={selectedDN}
                    onClose={() => setShowAddAttrModal(false)}
                />
            )}
            {showDeleteAttrModal && selectedDN && (
                <DeleteAttributePage
                    isModal={true}
                    selectedDN={selectedDN}
                    onClose={() => setShowDeleteAttrModal(false)}
                />
            )}
            {showModifyAttrModal && selectedDN && (
                <ModifyAttributePage
                    isModal={true}
                    selectedDN={selectedDN}
                    onClose={() => setShowModifyAttrModal(false)}
                />
            )}
            {showSearchModal && (
                <SearchAttributePage
                    selectedDN={selectedDN}
                    onClose={() => setShowSearchModal(false)}
                    isModal={true}
                />
            )}

            {/*Entry Menu 관련 설정*/}
            {showAddEntryModal && (
                <EntryAddPage
                    open={showAddEntryModal}
                    selectedDN={selectedDN}  // 그냥 넘겨준다 (null일 수도 있고 값이 있을 수도 있음)
                    onClose={() => setShowAddEntryModal(false)}
                />
            )}
            {showCopyEntryModal && (
                <EntryCopyPage
                    open={showCopyEntryModal}
                    onClose={() => setShowCopyEntryModal(false)}
                    baseDn={selectedDN}
                />
            )}
            {showDeleteEntryModal && (
                <EntryDeletePage open={showDeleteEntryModal} onClose={() => setShowDeleteEntryModal(false)} />
            )}
            <EntryModifyPage
                open={showModifyEntryModal}
                onClose={() => setShowModifyEntryModal(false)}
                baseDn={selectedDN} // 선택된 DN이 있을 경우 전달
            />
            {showMoveEntryModal && (
                <EntryMovePage
                    open={showMoveEntryModal}
                    onClose={() => setShowMoveEntryModal(false)}
                    baseDn={selectedDN}
                />
            )}
            <EntrySearchPage
                open={showSearchEntryModal}
                onClose={() => setShowSearchEntryModal(false)}
                baseDn={selectedDN}
            />

            {/*Schema Menu 관련 설정*/}
            {showSearchSchemaModal && (
                <SchemaSearchPage open={showSearchSchemaModal} onClose={() => setShowSearchSchemaModal(false)} />
            )}
            {showAllSchemaSearchModal && (
                <AllSchemaSearchPage
                    open={showAllSchemaSearchModal}
                    onClose={() => setShowAllSchemaSearchModal(false)}
                />
            )}
            {showRegisterSchemaModal && (
                <RegisterSchemaPage
                    open={showRegisterSchemaModal}
                    onClose={() => setShowRegisterSchemaModal(false)}
                />
            )}
            {showDeleteSchemaModal && (
                <DeleteSchemaPage
                    open={showDeleteSchemaModal}
                    onClose={() => setShowDeleteSchemaModal(false)}
                />
            )}
            <AttributeTypeRegisterPage
                open={showRegisterAttributeTypeModal}
                onClose={() => setShowRegisterAttributeTypeModal(false)}
            />
            {showAttributeTypeDeleteModal && (
                <AttributeTypeDeletePage
                    open={showAttributeTypeDeleteModal}
                    onClose={() => setShowAttributeTypeDeleteModal(false)}
                />
            )}
            {showAttributeTypeBatchRegisterModal && (
                <AttributeTypeBatchRegisterPage onClose={() => setShowAttributeTypeBatchRegisterModal(false)} />
            )}

            {/*etc Menu 관련 설정*/}
            {showExportLdifModal && (
                <ExportLdifPage
                    open={showExportLdifModal}
                    onClose={() => setShowExportLdifModal(false)}
                />
            )}
            {showImportLdifModal && (
                <ImportLdifPage
                    open={showImportLdifModal}
                    onClose={() => setShowImportLdifModal(false)} />
            )}

            {/*sync Menu 관련 설정*/}
            {showSyncInfoRegisterModal && (
                <SyncInfoRegisterPage onClose={() => setShowSyncInfoRegisterModal(false)} />
            )}
            {showSyncMapRegisterModal && (
                <SyncMapRegisterPage onClose={() => setShowSyncMapRegisterModal(false)} />
            )}
            {showSyncConfigUpdateModal && (
                <SyncConfigUpdatePage onClose={() => setShowSyncConfigUpdateModal(false)} />
            )}
            {showSyncExecuteModal && (
                <SyncExecutePage onClose={() => setShowSyncExecuteModal(false)} />
            )}

            {/* FNB (하단 푸터) */}
            <div className="fnb">
                <div className="company-logo">
                    <img src={dsmentoringLogo} alt="DSMENTORING Logo" className="footer-logo" />
                </div>
                <div className="company-info">
                    <span>Copytightⓒ2025 DSMENTORING Co.,Ltd. All rights reserved</span>
                    <span>13840 경기도 과천시 과천대로7나길 25 10층 | Tel. 02-26261-1530 | tech@dsmentoring.com</span>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
