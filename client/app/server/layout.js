"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "primereact/resources/themes/lara-light-indigo/theme.css";  
import "primereact/resources/primereact.min.css"; 
import "primeicons/primeicons.css";  
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import HeaderAdmin from "../components/HeaderAdmin.js"; 
import SidebarAdmin from "../components/SidebarAdmin.js"; 
import "@/styles/globals_admin.css";  // Import CSS riêng cho Admin

export default function AdminLayout({ children }) {
    return (
      <div className="admin-layout">
        <SidebarAdmin></SidebarAdmin>
        <HeaderAdmin /> 
        <main>{children}</main>
      </div>
    );
  }
  