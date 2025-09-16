import { useSelector, useDispatch } from "react-redux";
import React, { useState, useEffect, useRef } from "react";
import { logout } from "../lib/store";
import { Menubar } from "primereact/menubar";
import { Button } from "primereact/button";
import { useSearchParams } from "next/navigation";
import { useRouter } from 'next/navigation';
import axios from "axios";
import { Avatar } from "primereact/avatar";
import "@/styles/cashier.css";

export default function HeaderCashier() {
  const searchParams = useSearchParams();
  const isReturn = searchParams.get("mode") === "return";
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
const [hasNewBooking, setHasNewBooking] = useState(true);
  const handleLogout = () => {
    dispatch(logout());
    router.push("/server/transaction/bill");
  };
// Sau khi fetch lịch hẹn:
useEffect(() => {
  axios.get("http://localhost:3000/api/lichhen").then((res) => {
    if (res.data.length > 0) {
      setHasNewBooking(true);
    } else {
      setHasNewBooking(false);
    }
  });
}, []);
const items = [
  {
  label: (
    <div className="notification-wrapper">
      <i className="pi pi-calendar" style={{ fontSize: "1.2rem" }}></i>
      <span style={{ marginLeft: 8 }}>Lịch dịch vụ</span>

      {hasNewBooking && (
        <div className="pulse-wrapper">
          <span className="pulse-badge"></span>
          <span className="pulse-ring"></span>
        </div>
      )}
    </div>
  ),
  command: () => {
    router.push("/cashier/");
    // KHÔNG reset hasNewBooking tại đây nếu bạn muốn giữ hiệu ứng
  },
}
,
  {
    label: isReturn ? "Trả hàng" : "Hóa đơn",
    icon: isReturn ? "pi pi-undo" : "pi pi-shopping-cart",
    command: () => {
      if (isReturn) {
        router.push("/cashier/banhang?mode=return");
      } else {
        router.push("/cashier/banhang");
      }
    },
  },
];
  const start = (
    <div className="flex items-center gap-2">
      <img src="/logo.png" width={"50px"} style={{marginTop:"4px"}}></img>
    </div>
  );

  const end = (
    <Button
      icon="pi pi-menu"
      className="management"
      label="Quản lý"
      onClick={handleLogout}
    />
  );

  return (
    <div className="HeaderCashier">
      <Menubar model={items} start={start} end={end} />
    </div>
  );
}
