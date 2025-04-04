import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
    const token = localStorage.getItem("token"); // JWT 가져오기
    
    // Token이 있으면 보호된 페이지(Outlet)을 렌더링
    // Token 없으면 로그인 페이지(/)로 이동
    return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
