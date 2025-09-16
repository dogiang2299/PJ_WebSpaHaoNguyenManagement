"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "primereact/resources/themes/lara-light-indigo/theme.css";  
import "primereact/resources/primereact.min.css"; 
import "primeicons/primeicons.css";  
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import { AccountOverlayProvider } from "../app/context/AccountOverlayContext";
import OverlaySlot from "../app/components/OverlaySlot";
import store from "./lib/store";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import HeaderCashier from "./components/HeaderCashier";

export default function RootLayout({ children }) {
  const pathName = usePathname();
  const isAdminPage = pathName.startsWith("/server");
  const isAuthPage = pathName === "/auth/login" || pathName === "/auth/register" || pathName  === "/auth/forgetPassword";
  const isCashier = pathName.startsWith("/cashier");

  // Gán className đúng logic
  let layoutClass = "default-layout";
  if (isAdminPage) layoutClass = "admin-layout";
  else if (isCashier) layoutClass = "cashier-layout";
  else if (isAuthPage) layoutClass = "auth-layout";
  
  return (
    <html lang="vi">
    <body className={layoutClass}>
      <Provider store={store}>
        <AccountOverlayProvider>
          <div className="flex flex-col min-h-screen">
            {!isAuthPage && !isAdminPage && !isCashier && <Header />}
            <main>{children}</main>
            {!isAuthPage && !isAdminPage && !isCashier && <Footer />}
          </div>
          <OverlaySlot />
        </AccountOverlayProvider>
      </Provider>
    </body>

  </html>
  );
}
