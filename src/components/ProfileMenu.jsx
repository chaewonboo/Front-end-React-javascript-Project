import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileMenu = ({ onClose }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("jwtToken"); // ✅ 저장된 JWT 토큰 삭제
        navigate("/"); // ✅ 로그인 페이지로 이동
    };

    return (
        <div className="profile-menu">
            <button onClick={() => navigate("/mypage")}>마이 페이지</button>
            <button onClick={handleLogout}>로그 아웃</button>
        </div>
    );
};

export default ProfileMenu;
