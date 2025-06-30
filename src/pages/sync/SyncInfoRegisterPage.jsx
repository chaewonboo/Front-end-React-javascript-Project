import React, { useState } from "react";
import { registerSyncInfo } from "../../api/syncApi";
import "../../styles/sync/SyncInfoRegisterPage.css";
import { IoIosCloseCircleOutline } from "react-icons/io";

const SyncInfoRegisterPage = ({ onClose }) => {
    const [formData, setFormData] = useState({
        systemName: "",
        dbType: "",
        dbVersion: "",
        cron: "",
        isActive: true,
        dbHost: "",
        dbPort: "",
        dbName: "",
        dbUser: "",
        dbPassword: "",
        dbDriver: "",
        targetBaseDn: ""
    });

    const dbDriverMap = {
        mariadb: "org.mariadb.jdbc.Driver",
        cubrid: "cubrid.jdbc.driver.CUBRIDDriver",
        oracle: "oracle.jdbc.driver.OracleDriver",
        postgresql: "org.postgresql.Driver",
        tibero: "com.tmax.tibero.jdbc.TbDriver",
        ldap: ""
    };

    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name === "dbType") {
            const selectedDriver = dbDriverMap[value] || "";
            setFormData(prev => ({
                ...prev,
                dbType: value,
                dbDriver: selectedDriver
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === "checkbox" ? checked : value
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await registerSyncInfo(formData);
            setResponseMessage(result);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>

                <h2>| Sync 정보 등록</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group-sync-info">
                        <label>System Name</label>
                        <input name="systemName" value={formData.systemName} onChange={handleChange} required />
                    </div>

                    <div className="form-group-sync-info">
                        <label>DB Type</label>
                        <select name="dbType" value={formData.dbType} onChange={handleChange} required>
                            <option value="">선택</option>
                            <option value="mariadb">MariaDB</option>
                            <option value="cubrid">CUBRID</option>
                            <option value="oracle">Oracle</option>
                            <option value="postgresql">PostgreSQL</option>
                            <option value="tibero">Tibero</option>
                            <option value="ldap">LDAP</option>
                        </select>
                    </div>

                    <div className="form-group-sync-info">
                        <label>DB Version</label>
                        <input name="dbVersion" value={formData.dbVersion} onChange={handleChange} />
                    </div>

                    <div className="form-group-sync-info">
                        <label>Cron 표현식</label>
                        <input name="cron" value={formData.cron} onChange={handleChange} required />
                    </div>

                    <div className="form-group-sync-info checkbox-group">
                        <label>즉시 실행</label>
                        <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
                    </div>

                    {(formData.dbType && formData.dbType !== "") && (
                        <>
                            <div className="form-group-sync-info">
                                <label>DB Host</label>
                                <input name="dbHost" value={formData.dbHost} onChange={handleChange} required />
                            </div>
                            <div className="form-group-sync-info">
                                <label>DB Port</label>
                                <input name="dbPort" value={formData.dbPort} onChange={handleChange} required />
                            </div>
                            {formData.dbType !== "ldap" && (
                                <div className="form-group-sync-info">
                                    <label>DB Name</label>
                                    <input name="dbName" value={formData.dbName} onChange={handleChange} required />
                                </div>
                            )}
                            <div className="form-group-sync-info">
                                <label>DB User</label>
                                <input name="dbUser" value={formData.dbUser} onChange={handleChange} required />
                            </div>
                            <div className="form-group-sync-info">
                                <label>DB Password</label>
                                <input type="password" name="dbPassword" value={formData.dbPassword} onChange={handleChange} required />
                            </div>
                        </>
                    )}

                    {formData.dbType !== "ldap" && (
                        <div className="form-group-sync-info">
                            <label>DB Driver (자동 설정됨)</label>
                            <input name="dbDriver" value={formData.dbDriver} readOnly />
                        </div>
                    )}

                    {formData.dbType === "ldap" && (
                        <div className="form-group-sync-info">
                            <label>Target Base DN</label>
                            <input name="targetBaseDn" value={formData.targetBaseDn} onChange={handleChange} required />
                        </div>
                    )}

                    <button type="submit" className="submit-btn-sync-reg">등록</button>
                </form>

                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default SyncInfoRegisterPage;
