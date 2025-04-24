import React, { useState } from "react";
import { runSyncJob } from "../../api/syncApi";
import "../../styles/sync/SyncExecutePage.css";

const SyncExecutePage = () => {
    const [systemName, setSystemName] = useState("");
    const [runNow, setRunNow] = useState(false);
    const [responseMessage, setResponseMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await runSyncJob({ systemName, runNow });
            setResponseMessage(result);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    return (
        <div className="sync-execute-container">
            <h2>Sync 실행</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>System Name</label>
                    <input
                        type="text"
                        value={systemName}
                        onChange={(e) => setSystemName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>즉시 실행 여부</label>
                    <input
                        type="checkbox"
                        checked={runNow}
                        onChange={(e) => setRunNow(e.target.checked)}
                    />
                </div>
                <button type="submit">실행</button>
            </form>
            {responseMessage && <p className="response-message">{responseMessage}</p>}
        </div>
    );
};

export default SyncExecutePage;
