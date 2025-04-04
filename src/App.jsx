import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute"; // JWT 보호를 위한 라우트 추가

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        {/* JWT 가 없을 시 접근 못하게, 보호된 페이지 적용 */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} /> {/* 로그인 후 이동할 페이지 */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
