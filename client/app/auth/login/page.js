"use client";
import "@/styles/globals.css";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import Link from "next/link";
import { InputText } from "primereact/inputtext";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation"; // Dùng useRouter để điều hướng
import axios from "axios"; // Dùng axios để gọi API
import { Toast } from "primereact/toast"; // Import Toast component của PrimeReact

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // Thêm thông báo lỗi
  const router = useRouter();
  const toast = useRef(null); // Khai báo ref cho Toast

  const handleLogin = async (e) => {
    e.preventDefault(); // Ngừng reload trang khi submit form

    try {
      const response = await axios.post("http://localhost:3000/api/NguoiDung/login", {
        TenDangNhap: username,
        Email: email, // Truyền email
        MatKhau: password, // Truyền mật khẩu
      });

      if (response.data.message === "Đăng nhập thành công!") {
        // Hiển thị thông báo thành công
        toast.current.show({
          severity: "success", // Màu sắc cho thông báo thành công
          summary: "Đăng nhập thành công!", // Tiêu đề
          detail: "Chúc mừng bạn đã đăng nhập thành công.", // Chi tiết thông báo
          life: 3000, // Thời gian hiển thị thông báo (3 giây)
        });

        // Chuyển hướng đến trang chủ admin
        setTimeout(() => {
          router.push("/server/");
        }, 2000); // Đợi 2 giây rồi chuyển trang
      } else {
        setError("Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
      }
    } catch (error) {
      console.error("Lỗi đăng nhập:", error.response ? error.response.data : error.message);
      setError(error.response ? error.response.data.message : "Đã có lỗi xảy ra. Vui lòng thử lại sau.");
    }
  };

  return (
    <div className="Login">
      <div className="textLogin">
        <h1>Đăng nhập</h1>
        <div className="information">
          <form onSubmit={handleLogin} className="formLogin">
            <div className="login email">
              <label>Email đăng nhập</label>
              <InputText
                type="text"
                placeholder="Nhập email đăng nhập"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="login tendangnhap">
              <label>Tên đăng nhập</label>
              <InputText
                type="text"
                placeholder="Nhập tên đăng nhập"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="login matkhau">
              <label>Mật khẩu</label>
              <Password
                placeholder="Nhập mật khẩu"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                toggleMask
              />
            </div>
            <Link href="/auth/forgetPassword" className="forgetPassword">
              Quên mật khẩu?
            </Link>
            {error && <p className="error">{error}</p>} {/* Hiển thị thông báo lỗi nếu có */}
            <div className="login buttonSumit">
              <Button type="submit" style={{textAlign:"center",display:"flex",alignItems:"center", justifyContent:"center"}}>Đăng nhập</Button>
              <p>Quý khách chưa có tài khoản? Vui lòng</p>
              <Link href="/auth/register" className="backRegist">
                Đăng ký
              </Link>
            </div>
          </form>
        </div>
      </div>
      <div className="imgLogin">
        <img src="/anhdangnhap.png" alt="Login Image" />
      </div>

      {/* Thêm Toast component */}
      <Toast ref={toast} />
    </div>
  );
}
