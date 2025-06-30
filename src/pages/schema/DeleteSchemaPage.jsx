import React, { useState, useEffect } from "react";
import "../../styles/schema/DeleteSchemaPage.css";
import { deleteSchema } from "../../api/schemaApi";
import { IoIosCloseCircleOutline } from "react-icons/io";

const DeleteSchemaPage = ({ open, onClose }) => {
    const [objectClassName, setObjectClassName] = useState("");
    const [responseMessage, setResponseMessage] = useState("");

    useEffect(() => {
        if (open) {
            setObjectClassName("");
            setResponseMessage("");
        }
    }, [open]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await deleteSchema({ objectClassName });
            setResponseMessage(response);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    if (!open) return null;

    return (
        <div className="schema-delete-modal">
            <div className="schema-delete-content">
                <button className="modal-close-btn" onClick={onClose}>
                    <IoIosCloseCircleOutline />
                </button>
                <h2>| 스키마 삭제</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>ObjectClass</label>
                        <input
                            type="text"
                            value={objectClassName}
                            onChange={(e) => setObjectClassName(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">삭제</button>
                </form>
                {responseMessage && <p className="response-message">{responseMessage}</p>}
            </div>
        </div>
    );
};

export default DeleteSchemaPage;
