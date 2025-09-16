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
import '@/styles/globals_admin.css';

export default function HeaderAdmin() {
  
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();
  const menuItem = [
    {
      label: "Tổng quan", icon: "pi pi-home", command: () => router.push("/server")
    },
    {
      label: "Sản phẩm", icon: "pi pi-info-circle",
      items: [
        { label: "Danh mục sản phẩm", command: () => router.push("/server/products/categoryproduct") },
        { label: "Sản phẩm", command: () => router.push("/server/products/product") },
        { label: "Kiểm kho sản phẩm", command: () => router.push("/server/products/inventory") }
      ]
    },
    {
      label: "Dịch vụ", icon: "pi pi-info-circle",
      items: [
        { label: "Danh mục dịch vụ", command: () => router.push("/server/service") },
        { label: "Dịch vụ", command: () => router.push("/server/service") }
      ]
    },
    {
      label: "Vị trí", icon: "pi pi-home",
      items: [
        { label: "Giường", command: () => router.push("/server/location/bed") },
        { label: "Phòng", command: () => router.push("/server/location/room") },
      ]
    },
    {
      label: "Giao dịch", icon: "pi pi-home",
      items: [
        { label: "Hóa đơn", command: () => router.push("/server/transaction/bill") },
        { label: "Trả hàng", command: () => router.push("/server/transaction/return") },
        { label: "Nhập hàng", command: () => router.push("/server/transaction/importgoods") },
        { label: "Xuất hủy", command: () => router.push("/server/transaction/export") },
      ]
    },
    {
      label: "Đối tác", icon: "pi pi-book",
      items: [
        { label: "Khách hàng", command: () => router.push("/server/partner/customer") },
        { label: "Nhà cung cấp", command: () => router.push("/server/partner/suppliers") },
      ]
    },
    {
      label: "Nhân viên", icon: "pi pi-envelope", command: () => router.push("/server/staffs/staff"),
      
    },
   
    
    {
      label: "Thu ngân", icon: "pi pi-money-bill", className: "thuNganMenu", command: () => router.push("/cashier")
    }
  ];
  return (
    <header className="headerAdmin">
      <div>
      <Menubar model={menuItem}
      />
      
      </div>     
    </header>
  )
}
