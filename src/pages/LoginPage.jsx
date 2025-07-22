import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 페이지 이동을 위한 useNavigate 추가
import InputField from "../components/InputField"; // InputField 가져오기
import Button from "../components/Button"; // Button 불러오기
import { FaUser, FaLock } from "react-icons/fa";
import { login } from "../api/auth"; // 로그인 API 함수 가져오기
import "../styles/LoginPage.css";
import loginLogo from "../assets/images/RGB_ Chakan LDAP Suite-02.svg";

const LoginPage = () => {
    // useState를 이용해 username과 password 상태를 추가
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); // 로그인 후 페이지 이동을 위해 사용

    // 로그인 버튼 클릭 이벤트
    const handleLogin = async () => {

        const token = await login(username, password);

        if (token) {
            console.log("로그인 성공! JWT:", token);
            localStorage.setItem("token", token); // JWT를 localStorage에 저장
            navigate("/dashboard"); // 로그인 성공 시 /home 페이지로 이동
        } else {
            alert("로그인 실패! 아이디 또는 비밀번호를 확인하세요.");
        }
    };

    // enter 시 로그인 기능 추가
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                handleLogin();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [username, password]);

    return (
        // MainPage Login box 생성
        <div className="login-container">
            <div className="login-box">
                <div className="login-header">
                    <img src={loginLogo} alt="Chakan LDAP Logo" className="login-logo" />
                </div>
                <h2 className="login-title">로그인</h2>

                <InputField
                    type="text"
                    placeholder="Username"
                    icon={<FaUser />}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)} // 상태 업데이트
                />

                <InputField
                    type="password"
                    placeholder="Password"
                    icon={<FaLock />}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} // 상태 업데이트
                />

                <Button text="로그인" onClick={handleLogin} />
            </div>
        </div>
    );
};

export default LoginPage;
