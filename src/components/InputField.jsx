// 공통 입력 Field Component
import React from "react";
import "../styles/components/InputField.css";

// LoginPage에서 Input Field 입력할 Label 정의
// value와 onChange를 props(properties, react에서 component간에 데이터 전달 방식)로 추가
const InputField = ({ type, placeholder, icon, value, onChange }) => {
    return (
        <div className="input-container">
            <span className="input-icon">{icon}</span>
            <input type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </div>
    );
};

export default InputField;
