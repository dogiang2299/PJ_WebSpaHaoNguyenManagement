"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "primereact/resources/themes/lara-light-indigo/theme.css";  
import "primereact/resources/primereact.min.css"; 
import "primeicons/primeicons.css";  
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import HeaderCashier from "../components/HeaderCashier.js"; 
import SidebarAdmin from "../components/SidebarAdmin.js"; 
import "@/styles/cashier.css";  // Import CSS riêng cho Admin

export default function AdminLayout({ children }) {
    return (
      <div className="cashier-layout">
        <HeaderCashier />
        <main>{children}</main>
      </div>
    );
  }
  