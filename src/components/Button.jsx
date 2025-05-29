// 공통 버튼 Component
import React from "react";
import "../styles/components/Button.css";

const Button = ({ text, onClick }) => {
    return (
        <button className="custom-button" onClick={onClick}>
            {text}
        </button>
    );
};

export default Button;
