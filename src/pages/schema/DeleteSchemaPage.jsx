import React, { useState } from "react";
import "../../styles/schema/DeleteSchemaPage.css";
import { deleteSchema } from "../../api/schemaApi";

const DeleteSchemaPage = () => {
    const [objectClassName, setObjectClassName] = useState("");
    const [responseMessage, setResponseMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestData = {
            objectClassName
        };

        try {
            const response = await deleteSchema(requestData);
            setResponseMessage(response);
        } catch (error) {
            setResponseMessage(error.message);
        }
    };

    return (
        <div className="schema-delete-container">
            <h2>스키마 삭제</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>오브젝트 클래스 이름</label>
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
    );
};

export default DeleteSchemaPage;
