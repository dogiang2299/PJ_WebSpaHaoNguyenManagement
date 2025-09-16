"use client";
import "@/styles/globals.css";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import Link from "next/link";
import { InputText } from "primereact/inputtext";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios"; // Dùng axios để gọi API
import { Toast } from "primereact/toast"; // Import Toast component của PrimeReact

export default function RegistPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // Thêm thông báo lỗi
  const router = useRouter();
  const toast = useRef(null); // Khai báo ref cho Toast

  const handleRegister = async (e) => {
    e.preventDefault(); // Ngừng reload trang khi submit form

    if (password !== confirmPassword) {
      setError("Mật khẩu không khớp. Vui lòng thử lại.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/NguoiDung/register", {
        TenDangNhap: username,
        MatKhau: password,
        Email: email,
      });
      console.log("Phản hồi từ backend:", response.data);
      // Kiểm tra nếu phản hồi thành công
      if (response.data.message === "Đăng ký người dùng thành công!") {
        toast.current.show({
          severity: "success",
          summary: "Đăng ký thành công!",
          detail: "Chúc mừng bạn đã đăng ký thành công.",
          life: 3000,
        });
        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error.response ? error.response.data : error.message);
      toast.current.show({
        severity: "error",
        summary: "Lỗi đăng ký",
        detail: error.response ? error.response.data.message : "Đã có lỗi xảy ra. Vui lòng thử lại.",
        life: 3000,
      });
    }
    
  };

  return (
    <div className="Regist">
      <div className="textRegist">
        <h1>Đăng ký</h1>
        <div className="information">
          <form onSubmit={handleRegister} className="formRegist">
            <div className="regist emaildangky">
              <label>Email đăng ký</label>
              <InputText
                type="text"
                placeholder="Nhập email đăng ký"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="regist tendangky">
              <label>Tên đăng ký</label>
              <InputText
                type="text"
                placeholder="Nhập tên đăng ký"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="regist matkhau">
              <label>Mật khẩu</label>
              <Password
                placeholder="Nhập mật khẩu"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                toggleMask
              />
            </div>
            <div className="regist again_matkhau">
              <label>Nhập lại mật khẩu</label>
              <Password
                placeholder="Nhập lại mật khẩu"
                id="again_password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                toggleMask
              />
            </div>
            {error && <p className="error">{error}</p>} {/* Hiển thị thông báo lỗi nếu có */}
            <div className="regist buttonSumit">
              <Button type="submit">Đăng ký</Button>
              <p>Quý khách đã có tài khoản? Hãy đến với phần</p>
              <Link href="/auth/login" className="backLogin">
                Đăng nhập
              </Link>
            </div>
          </form>
        </div>
      </div>
      <div className="imgRegist">
        <img src="/anhdangnhap.png" alt="Registration Image" />
      </div>

      {/* Thêm Toast component */}
      <Toast ref={toast} />
    </div>
  );
}
