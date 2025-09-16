"use client";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../lib/store";
import { Menubar } from "primereact/menubar";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { IconUtils } from "primereact/utils";
import { useState, useEffect } from "react";
import '@/styles/globals.css';

export default function Header() {
  const [visible, setVisible] = useState(true);
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const menuItem = [
    {
      label: "Trang chủ", icon: "pi pi-home", command: () => router.push("/")
    },
    {
        label: "Giới thiệu", icon: "pi pi-info-circle",
        items: [
          { label: "Về chúng tôi", command: () => router.push("/client/introduce/aboutUs") },
          { label: "Tầm nhìn", command: () => router.push("/client/introduce/vissionAndMission") },
          { label: "Báo chí", command: () => router.push("/client/introduce/pressSay") }
        ]
    },
    {
        label: "Dịch vụ", icon: "pi pi-box",
        items: [
            {
              label: "Hồng Quang Thần Cứu",
              items: [
                  { label: "Hồng Quang Thần Cứu Thông", command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuThong") },
                  { label: "Hồng Quang Thần Cứu Lý",    command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuLy") },
                  { label: "Hồng Quang Thần Cứu Cố",    command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuCo") },
                  { label: "Hồng Quang Thần Cứu Thanh", command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuThanh") },
                  { label: "Hồng Quang Thần Cứu Ích",   command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuIch") },
                  { label: "Hồng Quang Thần Cứu Mông",  command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuMong") },
                  { label: "Hồng Quang Thần Cứu Ngực",  command: () => router.push("/client/product/HongQuangThanCuu/HongQuangThanCuuNguc") }
            ]
            },
            { label: "An Diện Thanh",       command: () => router.push("/client/product/AnDienThanh") },
            { label: "Túc Dưỡng Tâm Thang", command: () => router.push("/client/product/TucDuongTamThang") },
            { label: "Hoa Xông Như Dược",   command: () => router.push("/client/product/HoaXongNhuDuoc") },
            
        ]
    },
    {
      label: "Tin tức",    icon: "pi pi-book", 
      items: [
        { label: "Hỏi đáp",     command: () => router.push("/client/newfeed/HoiDap") },
        { label: "Tư vấn khác", command: () => router.push("/client/newfeed/TuVanKhac") },
        {
            label: "Tư vấn sức khỏe",
            items: [
                { label: "Thực đơn khỏe mạnhh", command: () => router.push("/client/newfeed/TuVanSucKhoe/ThucDonKhoeManh") },
                { label: "Các bài tập",         command: () => router.push("/client/newfeed/TuVanSucKhoe/CacBaiTap") },
                { label: "Chăm sóc cơ thể",     command: () => router.push("/client/newfeed/TuVanSucKhoe/ChamSocCoThe") },
            ]
        }
    ]
    },
    {
      label: "Khuyến mãi", icon: "pi pi-tags", command: () => router.push("/client/promotion")
    },
    {
      label: "Đào tạo - Tuyển dụng", icon: "pi pi-users", 
      items: [
        { label: "Đào tạo",    command: () => router.push("/client/train_recruiment/train") },
        { label: "Tuyển dụng", command: () => router.push("/client/train_recruiment/recruiment") },
      ]
    },
    {
      label: "Liên hệ", icon: "pi pi-envelope", command: () => router.push("/client/contact")
    },
  ];

  return (
    <header className="shadow-md bg-white">
      <div
      className={`fixed top-0 left-0 w-full transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <Menubar model={menuItem}
        start = {<img src="/logo.png" alt="Logo" style={{width: "50px", marginTop:"5px"}} ></img>}
        end={
        <Link href="/auth/login">
            <Button icon="pi pi-user" className="color_button"/>
        </Link>
        }  
      />
    </div>
      
    </header>
  )
}
