"use client";
     

import { saveAs } from "file-saver";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import Link from "next/link";
import { ChevronDownIcon } from "primereact/icons/chevrondown";
import { ChevronRightIcon } from "primereact/icons/chevronright";
import { Menu } from "primereact/menu";
import { DataTable } from "primereact/datatable";
import { TabMenu } from "primereact/tabmenu";
import { Calendar } from "primereact/calendar";
import { Image } from "primereact/image";
import { Dropdown } from "primereact/dropdown";
import { Column } from "primereact/column";
import { useMountEffect } from "primereact/hooks";
import { Dialog } from "primereact/dialog";
import { Messages } from "primereact/messages";
import { RadioButton } from "primereact/radiobutton";
import { Toast } from "primereact/toast";
import axios from "axios";
import { Card } from "primereact/card";
import { Chip } from "primereact/chip";
import { format, addDays, startOfWeek } from "date-fns";
import { InputTextarea } from "primereact/inputtextarea";

export default function CalendarOrder() {
  const toast = useRef(null);
  const [customDate, setCustomDate] = useState(null);
  const [chiNhanhData, setchiNhanhData] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedChiNhanhData, setSelectedChiNhanhData] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedDate, setSelectedDate] = useState("tomorrow");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [showConfirm, setShowConfirm] = useState(false);

  // Gọi API lấy chi nhánh và dịch vụ
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        const chiNhanhList = response.data.data || [];
        const options = chiNhanhList.map((cn) => ({
          label: cn.TenChiNhanh,
          value: cn,
        }));

        setchiNhanhData(options);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
    axios
      .get("http://localhost:3000/api/dichvu")
      .then((response) => {
        const dichVuList = response.data.data || [];
        const options = dichVuList.map((cn) => ({
          ...cn, // giữ nguyên toàn bộ object
          label: cn.TenDichVu,
          value: cn.MaDichVu,
        }));
        setServices(options);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
  }, []);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ];

  const handleAddService = (maDichVu) => {
    const selected = services.find((s) => s.MaDichVu === maDichVu);
    if (selected && !selectedServices.find((s) => s.MaDichVu === maDichVu)) {
      setSelectedServices([...selectedServices, selected]);
    }
  };

  const handleRemoveService = (maDichVu) => {
    setSelectedServices(
      selectedServices.filter((s) => s.MaDichVu !== maDichVu)
    );
  };

  const getBookingDate = () => {
    const today = new Date();

    const formatDate = (date) => {
      return date.toISOString().split("T")[0]; // yyyy-mm-dd
    };

    if (selectedDate === "today") return formatDate(today);

    if (selectedDate === "tomorrow") {
      const tmr = new Date(today);
      tmr.setDate(tmr.getDate() + 1);
      return formatDate(tmr);
    }

    if (selectedDate === "custom" && customDate) {
      return formatDate(new Date(customDate));
    }

    return formatDate(today); // fallback
  };

const handleSubmit = async () => {
    // Rút gọn regex cho số điện thoại 10 hoặc 11 số (tùy theo chuẩn bạn muốn)
    // Nếu bạn chỉ muốn 10 số như ban đầu: /^0?\d{9,10}$/ nếu có thể có số 0 đầu
    // Hoặc giữ nguyên /^\d{10}$/ nếu không cần 0 đầu và chỉ 10 số.
    // Dưới đây tôi giữ theo bạn là 10 chữ số
    if (!/^\d{10}$/.test(phone)) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Số điện thoại phải đủ 10 chữ số!",
        life: 10000,
      });
      return; // dừng hàm nếu không hợp lệ
    }

    // 1. Format ngày hẹn
    let ngayHen;
    const today = new Date();
    // Đảm bảo tạo một Date object mới cho tomorrow để tránh sửa đổi today
    if (selectedDate === "today") ngayHen = today;
    else if (selectedDate === "tomorrow") {
      const tomorrow = new Date(today); // Tạo bản sao của today
      tomorrow.setDate(today.getDate() + 1);
      ngayHen = tomorrow;
    } else if (selectedDate === "custom") ngayHen = customDate;

    // 2. Kiểm tra dữ liệu (có thể dùng Toast thay alert để thân thiện hơn)
    if (
      !fullName ||
      !phone ||
      !selectedChiNhanhData ||
      !ngayHen ||
      !selectedTime ||
      selectedServices.length === 0
    ) {
      // Thay alert bằng toast để thống nhất UI
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng điền đầy đủ thông tin bắt buộc!",
        life: 5000,
      });
      return;
    }

    // 3. Format payload
    const payload = {
      TenKhachHang: fullName,
      SDT: phone,
      MaChiNhanh: selectedChiNhanhData?.MaChiNhanh,
      NgayHen: ngayHen.toISOString().split("T")[0],
      GioHen: selectedTime,
      GhiChu: note,
      ChiTiet: selectedServices.map((svc) => ({
        MaDichVu: svc.MaDichVu,
        MaNhanVien: svc.MaNhanVien || null, // Đảm bảo gửi null nếu không có giá trị
        MaPhong: svc.MaPhong || null,     // Đảm bảo gửi null nếu không có giá trị
        MaGiuong: svc.MaGiuong || null,   // Đảm bảo gửi null nếu không có giá trị
        ThoiGianBatDau: svc.ThoiGianBatDau,
        ThoiGianKetThuc: svc.ThoiGianKetThuc
      })),
      // TrangThai không cần gửi nếu bạn đã set default ở Joi cho insert
      // Nếu không, bạn cần thêm: TrangThai: 'Chờ xác nhận',
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/lichhen",
        payload
      );
      console.log("✅ Đặt lịch thành công:", response.data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đặt lịch thành công!",
        life: 7000,
      });

      // 4. Reset nếu cần
      setFullName("");
      setPhone("");
      setSelectedChiNhanhData(null);
      setSelectedDate("today");
      setCustomDate(null);
      setSelectedTime(null);
      setNote("");
      setSelectedServices([]);
      setShowConfirm(false); // Đóng dialog xác nhận nếu có
    } catch (error) {
      let detailMessage = "Đặt lịch không thành công! Vui lòng kiểm tra lại thông tin.";
      if (error.response && error.response.data && error.response.data.message) {
        detailMessage = error.response.data.message;
      }
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: detailMessage,
        life: 5000,
      });
    }
    
  };
    console.log("🧪 Dịch vụ đã chọn:", selectedServices);
  console.log("🔥 selectedChiNhanhData:", selectedChiNhanhData);

  return (
    <div className="CalendarOrder">
      <div className="calenderHeader">
        <h2>ĐẶT HẸN VỚI SPA TRỊ LIỆU ĐÔNG Y HẢO NGUYỄN</h2>
        <span>
          <i className="pi pi-map"></i>Chi nhánh trung tâm: Đại Tập, Khoái Châu,
          Hưng Yên
        </span>
        <span>
          <i className="pi pi-phone"></i> 0377167619
        </span>
      </div>
      <AnimatePresence mode="wait">
        {!showConfirm && (
          <motion.div
            key="form"
            className="calenderBody"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container">
              <h2 className="time-grid">Đặt lịch hẹn</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Họ và tên</label>
                  <InputText
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Điền họ và tên"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Số điện thoại</label>
                  <InputText
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Điền số điện thoại"
                    required
                  />
                </div>
              </div>

              <Dropdown
                className="w-full mb-3"
                value={selectedChiNhanhData}
                options={chiNhanhData}
                onChange={(e) => setSelectedChiNhanhData(e.value)}
                optionLabel="label"
                placeholder="Chọn chi nhánh"
              />

              <div className="mb-3">
                <Dropdown
                  value={null}
                  options={services}
                  onChange={(e) => handleAddService(e.value)} // e.value là MaDichVu
                  placeholder="Chọn dịch vụ"
                  optionLabel="label"
                  optionValue="MaDichVu"
                  className="w-full"
                />

                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedServices.map((svc) => (
                    <Chip
                      key={svc.MaDichVu}
                      label={`${svc.TenDichVu} (${Number(
                        svc.ThoiGianThucHien
                      )} phút)`}
                      removable
                      onRemove={() => handleRemoveService(svc.MaDichVu)}
                      className="mr-2 mb-2"
                    />
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-2">Chọn ngày:</label>
                <div className="flex gap-2 mb-3">
                  <Button
                    className={`p-button ${
                      selectedDate === "today" ? "clor" : ""
                    }`}
                    label="Hôm nay"
                    outlined={selectedDate !== "today"}
                    onClick={() => setSelectedDate("today")}
                  />
                  <Button
                    className={`p-button ${
                      selectedDate === "tomorrow" ? "clor" : ""
                    }`}
                    label="Ngày mai"
                    outlined={selectedDate !== "tomorrow"}
                    onClick={() => setSelectedDate("tomorrow")}
                  />
                  <Button
                    label="Ngày khác"
                    className={`p-button ${
                      selectedDate === "custom" ? "clor" : ""
                    }`}
                    outlined={selectedDate !== "custom"}
                    onClick={() => setSelectedDate("custom")}
                  />
                  {selectedDate === "custom" && (
                    <Calendar
                      value={customDate}
                      onChange={(e) => setCustomDate(e.value)}
                      placeholder="Chọn ngày..."
                      dateFormat="dd/mm/yy"
                      className="mb-3"
                      minDate={new Date()} // Không cho chọn ngày quá khứ
                    />
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      label={time}
                      className={
                        time === selectedTime ? "bg-green-500 text-white" : ""
                      }
                      onClick={() => setSelectedTime(time)}
                    />
                  ))}
                </div>
                <div className="flex gap-4 mb-3">
                  <div className="w-full">
                    <label className="block mb-1">Ghi chú</label>
                    <InputTextarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Ghi chú cho chúng tôi (nếu có)"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              <Button
                label="Tiếp tục"
                className="w-full"
                onClick={() => setShowConfirm(true)}
              />
            </div>
          </motion.div>
        )}

        {showConfirm && (
          <motion.div
            className="dialog-overlay"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className="dialog-box">
              <h2 className="dialog-title">Xác nhận đặt lịch</h2>

              <div className="dialog-content">
                <p>
                  <strong>
                    <i
                      className="pi pi-building"
                      style={{ marginRight: "8px" }}
                    ></i>
                    Chi nhánh:
                  </strong>{" "}
                  {selectedChiNhanhData?.TenChiNhanh}
                </p>
                <p>
                  <strong>
                    <i
                      className="pi pi-calendar"
                      style={{ marginRight: "8px" }}
                    ></i>
                    Ngày:
                  </strong>{" "}
                  {getBookingDate()}
                </p>
                <p>
                  <strong>
                    <i
                      className="pi pi-clock"
                      style={{ marginRight: "8px" }}
                    ></i>
                    Giờ:
                  </strong>{" "}
                  {selectedTime}
                </p>
                <p>
                  <strong>
                    <i
                      className="pi pi-list"
                      style={{ marginRight: "8px" }}
                    ></i>
                    Dịch vụ:
                  </strong>
                </p>
                <ul>
                  {selectedServices.map((s) => (
                    <li key={s.MaDichVu}>
                      {s.TenDichVu} ({s.ThoiGianThucHien}’)
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dialog-actions">
                <button
                  className="btn cancel"
                  onClick={() => setShowConfirm(false)}
                >
                  Quay lại
                </button>
                <button className="btn confirm" onClick={handleSubmit}>
                  Xác nhận
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Toast
        ref={toast}
        position="top-right" // hoặc top-center, bottom-right, v.v.
      />
    </div>
  );
}
