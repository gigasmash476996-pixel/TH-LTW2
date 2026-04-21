import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import About from './pages/About';
function App() {
    return (
        <BrowserRouter>
            <div>
                <Link to = "/" className = "menu-item">Trang chủ</Link>
                <Link to = "/about-us" className = "menu-item">Giới thiệu</Link>
            </div>
            <Routes>
                <Route path = "/about-us" element = {<About/>} />
                <Route path = "/" element = {
                    <div className="login-container">
                        <div className="login-box">
                            <div className="login-header">
                                <h1>Đăng Nhập</h1>
                                <p>Quản lý chi tiêu thông minh và hiệu quả</p>
                            </div>

                            <form className="transaction-form">
                                <div className="input-group">
                                    <input type="text" placeholder="Số điện thoại" />
                                </div>
                                <div className="input-group">
                                    <input type="password" placeholder="Mật khẩu" />
                                </div>
                                <button className="btn-login-phone">Đăng nhập ngay</button>
                            </form> 
                            <div className="divider">
                                <span>HOẶC</span>
                            </div>
                            <button className="btn-google">
                                <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" alt="google" />
                                Tiếp tục với Google
                            </button>
                            <p className="register-link">
                                Chưa có tài khoản? <span>Đăng ký ngay</span>
                            </p>
                        </div>
                    </div>
                } />
            </Routes>
        </BrowserRouter>
    );
};

export default  App;