"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../lib/store";
import { Menubar } from "primereact/menubar";
import { Divider } from 'primereact/divider';
import { Password } from 'primereact/password';
import { InputTextarea } from 'primereact/inputtextarea';
import { InputText } from 'primereact/inputtext';
import { useAccountOverlay } from "../context/AccountOverlayContext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Label } from "recharts";
import "primeicons/primeicons.css";
import { useTranslation } from "react-i18next";
import { IconUtils } from "primereact/utils";
import { useState, useEffect } from "react";
import "@/styles/globals_admin.css";
import { Dialog } from "primereact/dialog";
import axios from "axios";
export default function SidebarAdmin() {
  const [showAccountDialog, setShowAccountDialog] = useState(false);
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [showThemeDialog, setShowThemeDialog] = useState(false);
  // Đổi màu chủ đạo
  const changePrimaryColor = (color) => {
    document.documentElement.style.setProperty("--primary-color", color);
    localStorage.setItem("primary-color", color);
  };
  // Load màu khi mở lại trang
  useEffect(() => {
    const saved = localStorage.getItem("primary-color");
    if (saved) {
      document.documentElement.style.setProperty("--primary-color", saved);
    }
  }, []);

  
  const menuItem = [
    {
      label: "Chủ đề",
      icon: "pi pi-palette",
      command: () => setShowThemeDialog(true),
    },
    {
      label: "Hỗ trợ",
      icon: "pi pi-question-circle",
      items: [
        {
          label: (
            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgYkkfwkcERMEqNyBVcQy-lElRnxGwFDDUaA&s"
                width="20px"
                alt="US"
              />
              TeamViewer
            </span>
          ),
          command: () => router.push("/client/product/AnDienThanh"),
        },
        {
          label: (
            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                src="https://st.download.com.vn/data/image/2021/10/11/UltraViewer-200.png"
                width="20px"
                alt="UltraViewer"
              />
              UltraViewer
            </span>
          ),
          command: () => router.push("/client/product/AnDienThanh"),
        },
        {
          label: (
            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU3XX0cy3bV-6wJLAa5EFALvP3BCWSflI9KQ&s"
                width="20px"
                alt="AnyDesk"
              />
              AnyDesk
            </span>
          ),
          command: () => router.push("/client/product/AnDienThanh"),
        },
        {
          label: (
            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                src="https://hanoicomputercdn.com/media/product/51872_k14.jpg"
                width="20px"
                alt="Spa chấm công vân tay"
              />
              Spa chấm công vân tay
            </span>
          ),
          command: () => router.push("/client/product/AnDienThanh"),
        },
        {
          label: (
            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                src="https://e7.pngegg.com/pngimages/383/68/png-clipart-product-manuals-owner-s-manual-symbol-sign-safety-lg-miscellaneous-blue-thumbnail.png"
                width="20px"
                alt="Hướng dẫn sử dụng"
              />
              Hướng dẫn sử dụng
            </span>
          ),
          command: () => router.push("/client/product/AnDienThanh"),
        },
      ],
    },

  
    {
      icon: "pi pi-cog",
      items: [
        {
          icon: "pi pi-home",
          label: "Thông tin cửa hàng",
          command: () => router.push("/server/cog_setting/cog_information"),
        },
        
        {
          icon: "pi pi-shield",
          label: "Phân quyền truy cập",
          command: () => router.push("/server/cog_setting/cog_access"),
        },
        {
          icon: "pi pi-map",
          label: "Quản lý chi nhánh",
          command: () => router.push("/server/cog_setting/cog_branch"),
        },
      ],
    },

    {
      icon: "pi pi-user",
      items: [
        {
          icon: "pi pi-user",
          label: "Tài khoản",
          command: () => setShowAccountDialog(true),
        },
        
        {
          icon: "pi pi-sign-out",
          label: "Đăng xuất",
          command: () => router.push("/auth/login"),
        },
      ],
    },
  ];
  
  const [accountInfo, setAccountInfo] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    note: '',
  });

  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirmNew: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAccountInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (passwords.newPass && passwords.newPass !== passwords.confirmNew) {
      alert('Mật khẩu mới không khớp!');
      return;
    }

    console.log('Dữ liệu tài khoản:', accountInfo);
    console.log('Dữ liệu mật khẩu:', passwords);
    alert('Đã lưu thông tin!');
  };

  return (
    <header className="sibarAdmin">
      <div>
        <Menubar
          model={menuItem}
          breakpoint="960px"
          start={
            <img
              src="/logo.png"
              style={{ width: "50px", height: "50px" }}
            ></img>
          }
          className="admin_menu"
        />
        {/* Dialog chọn chủ đề */}
        <Dialog
          header="Chọn màu chủ đạo"
          visible={showThemeDialog}
          onHide={() => setShowThemeDialog(false)}
        >
          <div className="color-picker">
            <button
              onClick={() => changePrimaryColor("#279656")}
              style={{ backgroundColor: "#279656" }}
            />
            <button
              onClick={() => changePrimaryColor("#0066CC")}
              style={{ backgroundColor: "#0066CC" }}
            />
            <button
              onClick={() => changePrimaryColor("#FFAB07")}
              style={{ backgroundColor: "#FFAB07" }}
            />
            <button
              onClick={() => changePrimaryColor("#A1804D")}
              style={{ backgroundColor: "#A1804D" }}
            />
            <button
              onClick={() => changePrimaryColor("#666666")}
              style={{ backgroundColor: "#666666" }}
            />
            <button
              onClick={() => changePrimaryColor("#111111")}
              style={{ backgroundColor: "#111111" }}
            />
          </div>
        </Dialog>
        <Dialog
          header="Thông tin tài khoản"
          visible={showAccountDialog}
          onHide={() => setShowAccountDialog(false)}
          style={{ width: '60vw' }}
          footer={
            <div className="p-d-flex p-jc-end">
              <Button label="Lưu" icon="pi pi-save" onClick={handleSave} />
            </div>
          }
        >
          <div className="p-5" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="text-xl font-bold mb-4">Tài khoản</div>
            <div className="grid formgrid p-fluid">
                {/* Left Column */}
                <div className="field col-12 md:col-6">
                    <label htmlFor="tenTaiKhoan">Tên tài khoản</label>
                    <InputText id="tenTaiKhoan" />
                </div>
                <div className="field col-12 md:col-6">
                    <label htmlFor="email">Email</label>
                    <InputText id="email" />
                </div>

                <div className="field col-12 md:col-6">
                    <label htmlFor="tenDangNhap">Tên đăng nhập</label>
                    <InputText id="tenDangNhap" />
                </div>
                <div className="field col-12 md:col-6">
                    <label htmlFor="sdt">SĐT</label>
                    <InputText id="sdt" />
                </div>

                <div className="field col-12 md:col-6">
                    <label htmlFor="vaiTro">Vai trò</label>
                    <div className="pt-2">Admin</div>
                </div>
                <div className="field col-12 md:col-6">
                    <label htmlFor="ghiChu">Ghi chú</label>
                    <InputTextarea id="ghiChu" autoResize rows={1} />
                </div>
            </div>

            <Divider />

            <div className="text-xl font-bold mb-4">Đổi mật khẩu</div>
            <div className="grid formgrid p-fluid">
                <div className="field col-12 md:col-6">
                    <label htmlFor="matKhauHienTai">Mật khẩu hiện tại</label>
                    <InputText id="matKhauHienTai" type="password" />
                </div>
                <div className="field col-12 md:col-6"></div>

                <div className="field col-12 md:col-6">
                    <label htmlFor="matKhauMoi">Mật khẩu mới</label>
                    <InputText id="matKhauMoi" type="password" />
                </div>
                <div className="field col-12 md:col-6"></div>

                <div className="field col-12 md:col-6">
                    <label htmlFor="goLaiMatKhau">Gõ lại mật khẩu mới</label>
                    <InputText id="goLaiMatKhau" type="password" />
                </div>
            </div>

            <div className="flex justify-content-end mt-4 gap-2">
                <Button label="Lưu" icon="pi pi-save" className="p-button-success" />
                <Button label="Bỏ qua" icon="pi pi-ban" className="p-button-secondary" />
            </div>
        </div>
        </Dialog>
      </div>
    </header>
  );
}
