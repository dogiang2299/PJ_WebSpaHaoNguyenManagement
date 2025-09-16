"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
import { InputSwitch } from 'primereact/inputswitch';
import { useSelector, useDispatch } from "react-redux";
import "@/styles/globals_admin.css"; // Import CSS riêng cho Admin
import { InputText } from "primereact/inputtext";
import { Calendar } from 'primereact/calendar';
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { DataTable } from "primereact/datatable";
import { TabMenu } from "primereact/tabmenu";
import { Image } from "primereact/image";
import { Dropdown } from "primereact/dropdown";
import { Column } from "primereact/column";
import { useMountEffect } from "primereact/hooks";
import { Messages } from "primereact/messages";
import { RadioButton } from "primereact/radiobutton";
import { Toast } from "primereact/toast";
import axios from "axios";
const LOAI_HINH_OPTIONS = [
  { label: "Thực hiện dịch vụ", value: "thuc_hien_dv" },
  { label: "Tư vấn bán hàng", value: "tu_van_bh" }
];
export default function Staff() {
  const [rows, setRows] = useState([
    { loaiHinh: null, doanhThu: "", thuong: "" }
  ]);

  const handleAddRow = () => {
    setRows([...rows, { loaiHinh: null, doanhThu: "", thuong: "" }]);
  };

  const handleRemoveRow = (indexToRemove) => {
    const updated = rows.filter((_, index) => index !== indexToRemove);
    setRows(updated);
  };

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////
  const [date, setDate] = useState(null);
  const [ingredient, setIngredient] = useState('');
  const [value, setValue] = useState(false);
  const [valueHoaHong, setValueHoaHong] = useState(false);
  const [valuePhuCap, setValuePhuCap] = useState(false);
  const [valueGiamTru, setValueGiamTru] = useState(false);

  
  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/nhanvien");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách nhân viên!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách nhân viên");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachNhanVien.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách nhân viên:", error);
      alert("Không thể tải danh sách nhân viên!");
    }
  };
  //////////////////////////// KHI THOÁT KHỎI FORM THÊM THÌ DỮ LIỆU TRONG INPUT SẼ BỊ XÓA ////////////////////////////////////////////////////
  const msgs = useRef(null);
  const handleClearForm = () => {
    document.querySelectorAll(".pro").forEach((input) => {
      if (input.type === "checkbox") {
        input.checked = false; // Bỏ chọn checkbox
      } else {
        input.value = ""; // Xóa nội dung input
      }
    });
  };
  //////////////////////////////////////////////////// MESSAGE THÔNG BÁO ////////////////////////////////////////////////////

  useMountEffect(() => {
    if (msgs.current) {
      msgs.current.clear();
      msgs.current.show([
        {
          sticky: true,
          severity: "success",
          summary: "Success",
          detail: "Closable Message",
        },
        {
          sticky: true,
          severity: "info",
          summary: "Info",
          detail: "Not Closable Message",
          closable: false,
        },
      ]);
    }
  });

  const [isVisible, setIsVisible] = useState(false);
  const [isVisibles, setIsVisibles] = useState(false);
  const [isVisibleMoreInformation, setisVisibleMoreInformation] =
    useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaNhanVien",
    "TenNhanVien",
    "SDT",
    "GiaNhap",
    "SoCMND",
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [chinhanhtraluong, setChiNhanhTraLuongData] = useState([]);
  const [nguoidung, setNguoiDungData] = useState([]);
  const [chinhanhlamviecData, setChiNhanhLamViecData] = useState([]);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
        
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setChiNhanhTraLuongData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setChiNhanhLamViecData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nguoidung")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setNguoiDungData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
  // BẢNG KHÓA NGOẠI
  const enrichedStaffs = data.map((staff) => {
    
    // Tìm chi nhánh làm việc
    const chiNhanhLamViec = chinhanhlamviecData.find(
      (cnlv) => cnlv.MaChiNhanh === staff.MaChiNhanh
    );
  
    // Tìm chi nhánh trả lương
    const chiNhanhTraLuong = chinhanhtraluong.find(
      (cntl) => cntl.MaChiNhanh === staff.MaChiNhanh
    );
    const nguoiDung = nguoidung.find(
      (nd) => nd.MaNguoiDung === staff.TaiKhoanDangNhap
    );
    
    return {
      ...staff,
      TenDangNhap: nguoiDung ? nguoiDung.TenDangNhap : "Không xác định",
      TenChiNhanhLamViec: chiNhanhLamViec ? chiNhanhLamViec.TenChiNhanh : "Không rõ",
      TenChiNhanhTraLuong: chiNhanhTraLuong ? chiNhanhTraLuong.TenChiNhanh : "Không rõ"
    };
  });
  
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaNhanVien", header: "Mã nhân viên" },
    { field: "HinhAnhNhanVien", header: "Hình ảnh" },
    { field: "TenNhanVien", header: "Tên nhân viên" },
    { field: "GioiTinh", header: "Giới tính" },
    { field: "NgaySinh", header: "Ngày sinh" },
    { field: "SoCMND", header: "CMND/CCCD" },
    { field: "SDT", header: "Số điện thoại" },
    { field: "Email", header: "Email" },
    { field: "Facebook", header: "Facebook" },
    { field: "DiaChi", header: "Địa chỉ" },
    { field: "KhuVuc", header: "Khu vực" },
    { field: "PhuongXa", header: "Phường/Xã" },
    { field: "ChiNhanhLamViec", header: "Chi nhánh làm việc" },
    { field: "ChiNhanhTraLuong", header: "Chi nhánh trả lương" },
    { field: "NgayBatDauLamViec", header: "Ngày bắt đầu" },
    { field: "TaiKhoanDangNhap", header: "Tài khoản đăng nhập" },
    // { field: "MaBacLuong", header: "Bậc lương" },
    // { field: "MaThuong", header: "Mã thưởng" },
    // { field: "MaHoaHong", header: "Mã hoa hồng" },
    // { field: "MaPhuCap", header: "Mã phụ cấp" },
    // { field: "MaGiamTru", header: "Mã giảm trừ" },
    { field: "TrangThaiNhanVien ", header: "Trạng thái nhân viên" },
  ];

  // 🔵 XỬ LÝ CHỌN CỘT
  const toggleColumn = (field) => {
    setSelectedColumns((prev) =>
      prev.includes(field)
        ? prev.filter((col) => col !== field)
        : [...prev, field]
    );
  };

  ///////////////////////////////////////PHẦN DROPDOWN BÊN LOẠI HÀNG

  ///////////////////////////////// ADD
  // Khai báo các state cho dữ liệu nhân viên
  const [MaNhanVien, setMaNhanVien] = useState("");
  const [TenNhanVien, setTenNhanVien] = useState("");
  const [HinhAnhNhanVien, setHinhAnhNhanVien] = useState("");
  const [SDT, setSDT] = useState("");
  const [ChiNhanhLamViec, setChiNhanhLamViec] = useState("");
  const [ChiNhanhTraLuong, setChiNhanhTraLuong] = useState("");
  const [NgayBatDauLamViec, setNgayBatDauLamViec] = useState("");
  const [TaiKhoanDangNhap, setTaiKhoanDangNhap] = useState("");
  const [GhiChu, setGhiChu] = useState("");
  const [SoCMND, setSoCMND] = useState("");
  const [GioiTinh, setGioiTinh] = useState("");
  const [NgaySinh, setNgaySinh] = useState("");
  const [DiaChi, setDiaChi] = useState("");
  const [KhuVuc, setKhuVuc] = useState("");
  const [PhuongXa, setPhuongXa] = useState("");
  const [Email, setEmail] = useState("");
  const [Facebook, setFacebook] = useState("");
  const [MaBacLuong, setMaBacLuong] = useState("");
  const [MaThuong, setMaThuong] = useState("");
  const [MaHoaHong, setMaHoaHong] = useState("");
  const [MaPhuCap, setMaPhuCap] = useState("");
  const [MaGiamTru, setMaGiamTru] = useState("");
  const [nhanVienList, setNhanVienList] = useState([]);
  // Hàm xóa nhân viên
  const handleDeleteStaff = async (MaNhanVien) => {
    if (!MaNhanVien) {
      alert("Vui lòng chọn nhân viên trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/nhanvien/${MaNhanVien}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa nhân viên thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });

        // Cập nhật danh sách nhân viên
        setNhanVienList((prevList) =>
          prevList.filter((sp) => sp.MaNhanVien !== MaNhanVien)
        );
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa nhân viên:", error);
      alert("Có lỗi xảy ra khi xóa nhân viên!");
    }
  };
  // Hàm xử lý lưu khi thêm nhân viên
  const handleSaveStaff = async () => {
    const MaNhanVien = selectedStaff?.MaNhanVien;
    const TenNhanVien = selectedStaff?.TenNhanVien;
    const HinhAnhNhanVien = selectedStaff?.HinhAnhNhanVien;
    const SDT = selectedStaff?.SDT;
    const ChiNhanhLamViec = selectedStaff?.ChiNhanhLamViec;
    const ChiNhanhTraLuong = selectedStaff?.ChiNhanhTraLuong;
    const NgayBatDauLamViec = selectedStaff?.NgayBatDauLamViec;
    const TaiKhoanDangNhap = selectedStaff?.TaiKhoanDangNhap;
    const GhiChu = selectedStaff?.GhiChu;
    const SoCMND = selectedStaff?.SoCMND;
    const GioiTinh = selectedStaff?.GioiTinh;
    const NgaySinh = selectedStaff?.NgaySinh;
    const DiaChi = selectedStaff?.DiaChi;
    const KhuVuc = selectedStaff?.KhuVuc;
    const PhuongXa = selectedStaff?.PhuongXa;
    const Email = selectedStaff?.Email;
    const Facebook = selectedStaff?.Facebook;
    const MaBacLuong = selectedStaff?.MaBacLuong;
    const MaThuong = selectedStaff?.MaThuong;
    const MaHoaHong = selectedStaff?.MaHoaHong;
    const MaPhuCap = selectedStaff?.MaPhuCap;
    const MaGiamTru = selectedStaff?.MaGiamTru;
    const TrangThaiNhanVien = selectedStaff.TrangThaiNhanVien;

    console.group("📌 Thông tin nhân viên trước khi gửi API");

console.log("📍 Mã nhân viên:", selectedStaff?.MaNhanVien);
console.log("📍 Tên nhân viên:", selectedStaff?.TenNhanVien);
console.log("📍 Hình ảnh:", selectedStaff?.HinhAnhNhanVien);
console.log("📍 Số điện thoại:", selectedStaff?.SDT);
console.log("📍 Chi nhánh làm việc:", selectedStaff?.ChiNhanhLamViec);
console.log("📍 Chi nhánh trả lương:", selectedStaff?.ChiNhanhTraLuong);
console.log("📍 Ngày bắt đầu làm:", selectedStaff?.NgayBatDauLamViec);
console.log("📍 Tài khoản đăng nhập:", selectedStaff?.TaiKhoanDangNhap);
console.log("📍 Ghi chú:", selectedStaff?.GhiChu);
console.log("📍 Số CMND:", selectedStaff?.SoCMND);
console.log("📍 Giới tính:", selectedStaff?.GioiTinh);
console.log("📍 Ngày sinh:", selectedStaff?.NgaySinh);
console.log("📍 Địa chỉ:", selectedStaff?.DiaChi);
console.log("📍 Khu vực:", selectedStaff?.KhuVuc);
console.log("📍 Phường xã:", selectedStaff?.PhuongXa);
console.log("📍 Email:", selectedStaff?.Email);
console.log("📍 Facebook:", selectedStaff?.Facebook);
console.log("📍 Mã bậc lương:", selectedStaff?.MaBacLuong);
console.log("📍 Mã thưởng:", selectedStaff?.MaThuong);
console.log("📍 Mã hoa hồng:", selectedStaff?.MaHoaHong);
console.log("📍 Mã phụ cấp:", selectedStaff?.MaPhuCap);
console.log("📍 Mã giảm trừ:", selectedStaff?.MaGiamTru);
console.log("📍 Trạng thái nhân viên:", selectedStaff?.TrangThaiNhanVien);

console.groupEnd();
    const productData = {
      MaNhanVien,
      TenNhanVien,
      HinhAnhNhanVien,
      SDT,
      ChiNhanhLamViec,
      ChiNhanhTraLuong,
      NgayBatDauLamViec,
      TaiKhoanDangNhap,
      GhiChu,
      SoCMND,
      GioiTinh,
      NgaySinh,
      DiaChi,
      KhuVuc,
      PhuongXa,
      Email,
      Facebook,
      MaBacLuong,
      MaThuong,
      MaHoaHong,
      MaPhuCap,
      MaGiamTru,
      TrangThaiNhanVien
    };

    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(productData, null, 2));

    try {
      let response;
      if (formMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/NhanVien",
          productData
        );
      } else if (formMode === "edit") {
        if (!MaNhanVien || MaNhanVien.trim() === "") {
          console.error("❌ Lỗi: MaNhanVien không hợp lệ!", MaNhanVien);
          return;
        }

        console.log("🔗 Mã nhân viên trong URL:", MaNhanVien);
        response = await axios.put(
          `http://localhost:3000/api/NhanVien/${MaNhanVien}`,
          productData
        );
      }

      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary:
          formMode === "edit"
            ? "Cập nhật nhân viên thành công!"
            : "Thêm nhân viên thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });

      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu nhân viên:", error);

      if (error.response) {
        console.error(
          "📌 Response Data:",
          error.response.data || "Không có dữ liệu"
        );
        console.error("📌 Status Code:", error.response.status);
        console.error("📌 Headers:", error.response.headers);
      } else if (error.request) {
        console.error("📌 Không nhận được phản hồi từ server:", error.request);
      } else {
        console.error("📌 Lỗi khi gửi request:", error.message);
      }
    }
  };
  const [visibleSections, setVisibleSections] = useState({
    trangthainhanvien: false,
    chinhanhlamviec: false,
    chinhanhtraluong: false,
    phongban: false,
    chucdanh: false,
  });

  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
  const [selectedChiNhanhLamViec, setSecltedChiNhanhLamViec] = useState(null);
  const [selectedChiNhanhTraLuong, setSecltedChiNhanhTraLuong] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");
  
  const dropOptionAllChiNhanhTraLuong = [
    { MaChiNhanh: null, TenChiNhanh: "Tất cả các chi nhánh" },
    ...chinhanhtraluong
  ];
  const dropOptionAllChiNhanhLamViec = [
    { MaChiNhanh: null, TenChiNhanh: "Tất cả các chi nhánh" },
    ...chinhanhlamviecData
  ];
  const itemStatus = [
    "Tất cả",
    "Đang làm việc",
    "Đã nghỉ việc",
  ];
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    { label: "Thiết lập lương", icon: "pi pi-money-bill" },
    // { label: "Thiết lập lương", icon: "pi pi-info-circle" },
    // { label: "Phiếu lương", icon: "pi pi-info-circle" },
    // { label: "Nợ tạm ứng", icon: "pi pi-receipt" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedStaff, setSelectedStaff] = useState(null); // Lưu thông tin nhân viên
  console.log("Giá trị selectedStaff:", selectedStaff);
  console.log("Mã nhân viên trước khi gửi API:", selectedStaff?.MaNhanVien);

  const handleAddStaff = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
    setSelectedStaff(null); // Xóa dữ liệu cũ
    setIsVisible(true); // Mở form
  };

  const handleEditStaff = (staff) => {
    console.log("Nhân viên được chọn:", staff); // Kiểm tra staff có dữ liệu chưa
    setFormMode("edit");
    setSelectedStaff(staff);
    setIsVisible(true);
  };

  const rowExpansionTemplate = (data) => {
    return (
      <div className="orders-subtable">
        <div className="card">
          <TabMenu
            model={tabMenu}
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
          />
          {activeIndex === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="cards_information">
                <div className="cards_information-top">
                  <h3> {data.TenNhanVien}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--image">
                    <div className="picImport">
                      <Image
                        src="https://primefaces.org/cdn/primereact/images/galleria/galleria10.jpg"
                        alt="Image"
                        width="214.96"
                        preview
                      />
                    </div>
                    
                  </div>
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã nhân viên: </td>
                          <td>{data.MaNhanVien}</td>
                        </tr>
                        <tr>
                          <td>Tên nhân viên: </td>
                          <td>{data.TenNhanVien}</td>
                        </tr>
                        <tr>
                          <td>Ngày sinh: </td>
                          <td>{data.NgaySinh}</td>
                        </tr>
                        <tr>
                          <td>Giới tính: </td>
                          <td>{data.GioiTinh}</td>
                        </tr>
                        <tr>
                          <td>Số CMND/CCCD: </td>
                          <td>{data.SoCMND}</td>
                        </tr>
                        <tr>
                          <td>Ngày bắt đầu làm việc: </td>
                          <td>
                            {data.NgayBatDauLamViec} 
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--notedesc">
                    <table>
                      <tbody>
                        <tr>
                          <td>Chi nhánh làm việc: </td>
                          <td>{data.ChiNhanhLamViec}</td>
                        </tr>
                        <tr>
                          <td>Chi nhánh trả lương: </td>
                          <td>{data.ChiNhanhTraLuong}</td>
                        </tr>
                        <tr>
                          <td>Tài khoản SpaDYHaoNguyen: </td>
                          <td>{data.TenDangNhap}</td>
                        </tr>

                        <tr>
                          <td>Số điện thoại: </td>
                          <td>{data.SDT}</td>
                        </tr>
                        <tr>
                          <td>Email: </td>
                          <td>{data.Email}</td>
                        </tr>
                        <tr>
                          <td>Facebook: </td>
                          <td>{data.Facebook}</td>
                        </tr>
                        <tr>
                          <td>Địa chỉ: </td>
                          <td>
                            {data.DiaChi}{" , "}
                            {data.KhuVuc}{" , "}
                            {data.PhuongXa}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="cards_information-bottom">
                  <Button className="button printbarcode" icon="pi pi-barcode">
                    {" "}
                    In tem mã
                  </Button>
                  <Button
                    className="button update"
                    icon="pi pi-pencil"
                    onClick={() => {
                      setIsVisible(true);
                      console.log("Dữ liệu nhân viên:", data); // Kiểm tra dữ liệu trước khi truyền vào
                      handleEditStaff(data);
                    }}
                  >
                    Cập nhật
                  </Button>
                
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteStaff(data.MaNhanVien)}
                  >
                    Xóa
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
          {activeIndex === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="cards_bills">
                <DataTable
                  value={Array.isArray(data) ? data : []}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaNhanVien"
                >
                  <Column expander style={{ width: "3em" }} />
                  <Column field="MaNhanVien" header="Chứng từ" sortable />
                  <Column field="TenNhanVien" header="Phương thức" />
                  <Column field="GiaNhap" header="Đối tác" />
                  <Column field="GiaBan" header="Thời gian" />
                  <Column field="SoLuongTonKho" header="Giá vốn" />
                  <Column field="TrongLuong" header="Số lượng" />
                  <Column field="ThuongHieu" header="Tồn cuối" />
                </DataTable>
              </div>
            </motion.div>
          )}
          {activeIndex === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="cards_inventory">
                <DataTable
                  value={Array.isArray(data) ? data : []}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaNhanVien"
                >
                  <Column expander style={{ width: "3em" }} />
                  <Column field="MaNhanVien" header="ChiNhanh" sortable />
                  <Column field="TenNhanVien" header="Tồn kho" />
                </DataTable>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    );
  };
  const toggleAll = () => {
    if (allExpanded) collapseAll();
    else expandAll();
  };

  const expandAll = () => {
    let _expandedRows = {};
    data.forEach((p) => (_expandedRows[`${p.id}`] = true));

    setExpandedRows(_expandedRows);
    setAllExpanded(true);
  };

  const collapseAll = () => {
    setExpandedRows(null);
    setAllExpanded(false);
  };
  const [searchTerm, setSearchTerm] = useState("");
  const filteredStaffs = enrichedStaffs.filter((staff) => {
    // 1. Điều kiện tìm kiếm từ khóa tên, mã,
    const matchesSearchTerm = [
      staff.TenNhanVien || "",
      staff.MaNhanVien || "",
    ].some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesChiNhanhLamViecFilter = (() => {
      if (!selectedChiNhanhLamViec) return true;
      return staff.ChiNhanhLamViec === selectedChiNhanhLamViec;
    })();
    const matchesChiNhanhTraLuongFilter = (() => {
      if (!selectedChiNhanhTraLuong) return true;
      return staff.ChiNhanhTraLuong === selectedChiNhanhTraLuong;
    })();

    // 4. Điều kiện lọc theo trạng thái nhân viên
    const matchesStatusFilter = (() => {
      switch (selectedStatus) {
        case "Đang làm việc":
          return staff.TrangThaiNhanVien === "Đang làm việc";
        case "Đã nghỉ việc":
          return staff.TrangThaiNhanVien === "Đã nghỉ việc";
        default:
          return true;
      }
    })();
    // // 4. Điều kiện lọc theo brand nhân viên
    // const matchesBrand = NhanHieuXuatXu ? staff.ThuongHieu === NhanHieuXuatXu : true;

    // 6. Trả về true nếu tất cả điều kiện đều đúng
    return (
      matchesSearchTerm &&
      matchesChiNhanhLamViecFilter &&
      matchesStatusFilter &&
      matchesChiNhanhTraLuongFilter
    );
  });

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchStaffs();
    }
  };
  const scheduleData = [
    {
      name: "Hoàng Long",
      code: "NV000002",
      shifts: {
        "2025-04-07": [{ type: "Ca sáng", color: "bg-blue-100" }],
        "2025-04-08": [{ type: "Ca sáng", color: "bg-blue-100" }],
        // ...
      },
    },
    {
      name: "Mai Hương",
      code: "NV000003",
      shifts: {
        "2025-04-07": [{ type: "Ca chiều - tối", color: "bg-green-100" }],
        // ...
      },
    },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Staff">
        <div className="product_left">
          <div className="product search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Tìm theo mã, tên nhân viên"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="product status">
            <div className="productTitle">
              <div className="leftT">
                <h3>Trạng thái nhân viên</h3>
              </div>
              <div className="rightT">
               
                <Button
                  icon={
                    visibleSections.trangthainhanvien
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("trangthainhanvien")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupStatus">
              {visibleSections.trangthainhanvien && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <div className="itemStatus">
                    {itemStatus.map((item, index) => (
                      <div key={index} className="radio-item">
                        <RadioButton
                          inputId={item}
                          name="selectedStatus"
                          value={item}
                          onChange={(e) => setSelectedStatus(e.value)}
                          checked={selectedStatus === item}
                        />
                        <label htmlFor={item}>{item}</label>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          <div className="product inventory">
            <div className="productTitle">
              <div className="leftT">
                <h3>Chi nhánh làm việc</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.inventory
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("inventory")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupInventory">
              {visibleSections.inventory && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <div className="itemInven">
                  <Dropdown
                   placeholder="Chọn chi nhánh làm việc"
                   value={selectedChiNhanhLamViec}
                   options={dropOptionAllChiNhanhLamViec}
                   onChange={(e) => setSecltedChiNhanhLamViec(e.value)}
                   optionLabel="TenChiNhanh"
                   optionValue="MaChiNhanh"
                   ></Dropdown>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          <div className="product brand">
            <div className="productTitle">
              <div className="leftT">
                <h3>Chi nhánh trả lương</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.brand
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("brand")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupBrand">
              {visibleSections.brand && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                  className="menuGroupCategory"
                  style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
                >
                 <Dropdown
                   placeholder="Chọn chi nhánh trả lương"
                   value={selectedChiNhanhTraLuong}
                   options={dropOptionAllChiNhanhTraLuong}
                   onChange={(e) => setSecltedChiNhanhTraLuong(e.value)}
                   optionLabel="TenChiNhanh"
                   optionValue="MaChiNhanh"
                   ></Dropdown>
                </motion.ul>
              )}
            </div>
          </div>
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Nhân viên</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddStaff();
                  }}
                ></Button>{" "}
              </div>
              {/* <div className="button import">
                <Button
                  label="Import Excel"
                  icon="pi pi-download"
                  onClick={handleImportClick}
                  className="p-button-success"
                />
                <input
                  type="file"
                  accept=".xlsx, .xls"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </div> */}

              <div className="button export">
                <Button
                  label="Xuất file"
                  icon="pi pi-upload"
                  onClick={exportToExcel}
                ></Button>
              </div>
              <div className="button choose">
                <Button
                  icon="pi pi-ellipsis-v"
                  onClick={(event) => menuRef.current.toggle(event)}
                ></Button>
              </div>
            </div>
          </div>
          {/* 🟢 MENU CHỌN CỘT */}
          <Menu className="menuDisplayItemDataTable"
            model={[
              {
                label: "Chọn cột hiển thị",
                items: column.map((col) => ({
                  label: (
                    <div
                      key={col.field}
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      <Checkbox
                        inputId={col.field}
                        checked={selectedColumns.includes(col.field)}
                        onChange={() => toggleColumn(col.field)}
                      />
                      <label htmlFor={col.field} style={{ marginLeft: "8px" }}>
                        {col.header}
                      </label>
                    </div>
                  ),
                })),
              },
            ]}
            popup
            ref={menuRef}
          />
          <div className="product_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredStaffs}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaNhanVien"
                >
                  <Column expander style={{ width: "3em" }} />
                  {column
                    .filter((col) => selectedColumns.includes(col.field))
                    .map((col) => (
                      <Column
                        key={col.field}
                        field={col.field}
                        header={col.header}
                        sortable
                      />
                    ))}
                </DataTable>
              </div>
            </div>
          </div>
        </div>
        {isVisible && (
          <div className="overlay">
            {isVisible && (
              <div className="addP_product">
                <div className="information_title">
                  <div>
                    <h3>
                      {formMode === "add" ? "Thêm nhân viên" : "Sửa nhân viên"}
                    </h3>
                  </div>
                  <div>
                    <Button
                      icon="pi pi-times text-xl"
                      onClick={() => {
                        setIsVisible(false);
                        handleClearForm();
                      }}
                    ></Button>
                  </div>
                </div>
                <div className="information_product">
                  <form className="formInfor">
                    <TabMenu
                      model={tabMenu}
                      activeIndex={activeIndex}
                      onTabChange={(e) => setActiveIndex(e.index)}
                    />
                    {activeIndex === 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="infStaff">
                          <div className="staffImage">
                            <InputText type="file" multiple></InputText>
                          </div>
                          <div className="staffInf">
                              <div className="column">
                              <h3>Thông tin khởi tạo</h3>
                              <div className="pros">
                                <div className="pro">
                                  <label>Mã nhân viên:</label>
                                  <InputText
                                    type="text"
                                    placeholder="Mã nhân viên tự động"
                                    value={selectedStaff?.MaNhanVien ?? ""}
                                    readOnly
                                  />
                                </div>
                                <div className="pro">
                                  <label>Tên nhân viên</label>
                                  <InputText
                                    placeholder="Tên nhân viên"
                                    id="TenNhanVien"
                                    value={selectedStaff?.TenNhanVien ?? ""}
                                    onChange={(e) =>
                                      setSelectedStaff({
                                        ...selectedStaff,
                                        TenNhanVien: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                              </div>
                              <div className="pros">
                                <div className="pro">
                                  <label>Số điện thoại:</label>
                                  <InputText
                                    type="text"
                                    value={selectedStaff?.SDT ?? ""}
                                    onChange={(e) =>
                                      setSelectedStaff({
                                        ...selectedStaff,
                                        SDT: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="pro">
                                  <label>Chi nhánh trả lương</label>
                                  <Dropdown
                                    value={selectedStaff?.ChiNhanhTraLuong}
                                    onChange={(e) =>
                                      setSelectedStaff((prev) => ({
                                        ...prev,
                                        ChiNhanhTraLuong: e.value,
                                      }))
                                    }
                                    options={dropOptionAllChiNhanhTraLuong}
                                    optionValue="MaChiNhanh"
                                    optionLabel="TenChiNhanh"
                                    placeholder="Chọn chi nhánh trả lương"
                                  />
                                </div>
                              </div>
                              <div className="pro">
                                <label>Chi nhánh làm việc</label>
                                <Dropdown
                                    value={selectedStaff?.ChiNhanhLamViec}
                                    onChange={(e) =>
                                      setSelectedStaff((prev) => ({
                                        ...prev,
                                        ChiNhanhLamViec: e.value,
                                      }))
                                    }
                                    options={dropOptionAllChiNhanhLamViec}
                                    optionValue="MaChiNhanh"
                                    optionLabel="TenChiNhanh"
                                    placeholder="Chọn chi nhánh làm việc"
                                  />
                              </div>
                              </div>
                              <Button
                                className="isVisButton"
                                type="button"
                                label={isVisibleMoreInformation ? "Ẩn thông tin ▲" : "Thêm thông tin ▼"}
                                onClick={() => setisVisibleMoreInformation((prev) => !prev)}
                              />
                              <div className="moreInformation">
                                {isVisibleMoreInformation && (
                                  <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -20 }}
                                  transition={{ duration: 0.7 }}
                                >
                                  <div className="infWork isVisibleInformation">
                                  <h3>Thông tin công việc</h3>
                                    <div className="pros">
                                      <div className="pro">
                                        <label>Ngày bắt đầu làm việc:</label>
                                        <Calendar
                                            id="workdaydisplay"
                                            value={selectedStaff?.NgayBatDauLamViec ? new Date(selectedStaff.NgayBatDauLamViec) : null}
                                            onChange={(e) =>
                                              setSelectedStaff({
                                                ...selectedStaff,
                                                NgayBatDauLamViec: e.value ? e.value.toISOString().split("T")[0] : null,
                                              })
                                            }
                                            showIcon
                                          />

                                      </div>
                                      <div className="pro">
                                        <label>Tài khoản đăng nhập</label>
                                        <div className="addButtonPro">
                                        <Dropdown
                                          value={selectedStaff?.TaiKhoanDangNhap}
                                          onChange={(e) =>
                                            setSelectedStaff((prev) => ({
                                              ...prev,
                                              TaiKhoanDangNhap: e.value,
                                            }))
                                          }
                                          options={nguoidung}
                                          optionValue="MaNguoiDung"
                                          optionLabel="TenDangNhap"
                                          placeholder="Chọn tài khoản đăng nhập"
                                        />
                                        <Button icon="pi pi-plus"></Button>
                                        </div>
                                      </div>
                                    </div>
                                    
                                    <div className="pro">
                                      <label>Ghi chú</label>
                                      <InputText
                                          id="GhiChu"
                                          placeholder="Có thể viết thêm ghi chú về nhân viên tại đây "
                                          value={selectedStaff?.GhiChu ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              GhiChu: e.target.value,
                                            })
                                          }
                                        />
                                    </div>
                                  </div>
                                  <div className="infPer isVisibleInformation">
                                  <h3>Thông tin cá nhân</h3>
                                  <div className="pros">
                                      <div className="pro">
                                        <label>Số CMND/CCCD</label>
                                        <InputText
                                          type="text"
                                          placeholder="Nhập Số CMND/CCCD"
                                          value={selectedStaff?.SoCMND ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              SoCMND: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Ngày sinh: </label>
                                        <Calendar
                                          id="birdthdisplay"
                                          value={selectedStaff?.NgaySinh ? new Date(selectedStaff.NgaySinh) : null}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              NgaySinh: e.value ? e.value.toISOString().split("T")[0] : null,
                                            })
                                          }
                                          showIcon
                                        />

                                      </div>
                                    </div>
                                    <div className="pros">
                                      <div className="pro">
                                        <label>Giới tính:</label>
                                        <div className="pro_gender">
                                          <div className="flex align-items-center">
                                          <RadioButton
                                            inputId="Nam"
                                            name="GioiTinh"
                                            value="Nam"
                                            onChange={(e) =>
                                              setSelectedStaff({
                                                ...selectedStaff,
                                                GioiTinh: e.value,
                                              })
                                            }
                                            checked={selectedStaff?.GioiTinh === 'Nam'}
                                          />
                                          <label htmlFor="Nam" className="ml-2">Nam</label>

                                          </div>
                                          <div className="flex align-items-center">
                                          <RadioButton
                                            inputId="Nu"
                                            name="GioiTinh"
                                            value="Nữ"
                                            onChange={(e) =>
                                              setSelectedStaff({
                                                ...selectedStaff,
                                                GioiTinh: e.value,
                                              })
                                            }
                                            checked={selectedStaff?.GioiTinh === 'Nữ'}
                                          />
                                          <label htmlFor="Nu" className="ml-2">Nữ</label>

                                          </div>
                                        </div>
                                      </div>
                                    </div>


                                  </div>
                                  <div className="infContact isVisibleInformation">
                                  <h3>Thông tin liên hệ</h3>
                                  <div className="pros">
                                      <div className="pro">
                                        <label>Địa chỉ</label>
                                        <InputText
                                          type="text"
                                          placeholder="Nhập địa chỉ"
                                          value={selectedStaff?.DiaChi ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              DiaChi: e.target.value,
                                            })
                                          }
                                         
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Khu vực</label>
                                        <InputText
                                          placeholder="Nhập khu vực"
                                          id="KhuVuc"
                                          value={selectedStaff?.KhuVuc ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              KhuVuc: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="pros">
                                      <div className="pro">
                                        <label>Email:</label>
                                        <InputText
                                          placeholder="Nhập email"
                                          id="Email "
                                          value={selectedStaff?.Email ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              Email: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Phường xã</label>
                                        <InputText
                                          placeholder="Nhập phường xã"
                                          id="PhuongXa"
                                          value={selectedStaff?.PhuongXa  ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              PhuongXa: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="pro">
                                      <label>Facebook</label>
                                      <InputText
                                          placeholder="Đường link Facebook"
                                          id="Facebook"
                                          value={selectedStaff?.Facebook  ?? ""}
                                          onChange={(e) =>
                                            setSelectedStaff({
                                              ...selectedStaff,
                                              Facebook: e.target.value,
                                            })
                                          }
                                        />
                                    </div>
                                  </div>
                                </motion.div>
                                
                                )}
                              </div>
                            </div>
                        </div>
                      </motion.div>
                    )}
                    {activeIndex === 1 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="esteblish">
                          
                            <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.7 }}
                          >
                        <div className="loailuong isVisibleInformation">
                        <h3>Lương chính</h3>
                          <div className="pros">
                            <div className="pro">
                            <label>Loại lương</label>
                            <Dropdown
                              value={selectedStaff?.MaChiNhanh}
                              onChange={(e) =>
                                setSelectedStaff((prev) => ({
                                  ...prev,
                                  MaChiNhanh: e.value,
                                }))
                              }
                              options={chinhanhtraluong}
                              optionValue="MaChiNhanh"
                              optionLabel="TenChiNhanh"
                              placeholder="Chọn chức danh"
                            />
                            </div>
                            
                          </div>
                        </div>
                        <div className="thuong isVisibleInformation">
                          <div className="headerEsteblish">
                            <h3>Thưởng</h3>
                            <InputSwitch checked={value} onChange={(e) => setValue(e.value)} />
                          </div>
                          {value && (
                             <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -20 }}
                             transition={{ duration: 0.7 }}
                           >
                            <div className="onSwitch">
                              <div className="pros">
                                <div className="pro">
                                  <label>Loại thưởng</label>
                                  <Dropdown
                              value={selectedStaff?.MaChiNhanh}
                              onChange={(e) =>
                                setSelectedStaff((prev) => ({
                                  ...prev,
                                  MaChiNhanh: e.value,
                                }))
                              }
                              options={chinhanhtraluong}
                              optionValue="MaChiNhanh"
                              optionLabel="TenChiNhanh"
                              placeholder="Chọn chức danh"
                            />
                                </div>
                                <div className="pro">
                                  <label>Hình thức: </label>
                                  <Dropdown
                                  value={selectedStaff?.MaChiNhanh}
                                  onChange={(e) =>
                                    setSelectedStaff((prev) => ({
                                      ...prev,
                                      MaChiNhanh: e.value,
                                    }))
                                  }
                                  options={chinhanhtraluong}
                                  optionValue="MaChiNhanh"
                                  optionLabel="TenChiNhanh"
                                  placeholder="Chọn chức danh"
                                />
                                </div>
                              </div>

                              <div className="pros">
                              <div className="bonus-table">
                                <div className="header-row">
                                  <div>Loại hình</div>
                                  <div>Doanh thu thuần</div>
                                  <div>Thưởng</div>
                                  <div></div>
                                </div>

                                {rows.map((row, idx) => (
                                  <div className="data-row" key={idx}>
                                    <Dropdown
                                      options={LOAI_HINH_OPTIONS}
                                      value={row.loaiHinh}
                                      onChange={(e) => handleChange(idx, "loaiHinh", e.value)}
                                      placeholder="Chọn loại hình"
                                      className="w-full"
                                    />

                                    <InputText
                                      placeholder="Từ"
                                      value={row.doanhThu}
                                      onChange={(e) => handleChange(idx, "doanhThu", e.target.value)}
                                    />

                                    <InputText
                                      placeholder="0% Doanh thu"
                                      value={row.thuong}
                                      onChange={(e) => handleChange(idx, "thuong", e.target.value)}
                                    />

                                    <Button
                                      type="button"
                                      icon="pi pi-trash"
                                      severity="danger"
                                      onClick={() => handleRemoveRow(idx)}
                                    />
                                  </div>
                                ))}

                                <div>
                                <Button
                                  label="Thêm thưởng"
                                  link
                                  type="button" // 
                                  className="add_"
                                  onClick={handleAddRow}
                                />

                                </div>
                              </div>
                              </div>
                            </div>
                           </motion.div>
                            
                          )}
                        </div>
                        <div className="hoahong isVisibleInformation">
                        <div className="headerEsteblish">
                            <h3>Hoa hồng</h3>
                            <InputSwitch checked={valueHoaHong} onChange={(e) => setValueHoaHong(e.value)} />
                          </div>

                          {valueHoaHong && (
                            <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.7 }}
                          > 
                          <div className="onSwitch">
                              <div className="bonus-table">
                                <div className="header-row">
                                  <div>Loại hình</div>
                                  <div>Doanh thu thuần</div>
                                  <div>Hoa hồng thụ hưởng</div>
                                  <div></div>
                                </div>

                                {rows.map((row, idx) => (
                                  <div className="data-row" key={idx}>
                                    <Dropdown
                                      options={LOAI_HINH_OPTIONS}
                                      value={row.loaiHinh}
                                      onChange={(e) => handleChange(idx, "loaiHinh", e.value)}
                                      placeholder="Chọn loại hình"
                                      className="w-full"
                                    />

                                    <InputText
                                      placeholder="Từ"
                                      value={row.doanhThu}
                                      onChange={(e) => handleChange(idx, "doanhThu", e.target.value)}
                                    />

                                    <InputText
                                      placeholder="0% Doanh thu"
                                      value={row.thuong}
                                      onChange={(e) => handleChange(idx, "thuong", e.target.value)}
                                    />

                                    <Button
                                      type="button"
                                      icon="pi pi-trash"
                                      severity="danger"
                                      onClick={() => handleRemoveRow(idx)}
                                    />
                                  </div>
                                ))}

                                <div>
                                <Button
                                  label="Thêm hoa hồng"
                                  link
                                  type="button" // 
                                  className="add_"
                                  onClick={handleAddRow}
                                />

                                </div>
                              </div>
                            </div>
                          </motion.div>
                            
                          )}
                        </div>
                        <div className="phucap isVisibleInformation">
                        <div className="headerEsteblish">
                            <h3>Phụ cấp</h3>
                            <InputSwitch checked={valuePhuCap} onChange={(e) => setValuePhuCap(e.value)} />
                          </div>
                          
                          {valuePhuCap && (
                            <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.7 }}
                          > 
                          <div className="onSwitch">
                              <div className="bonus-table">
                                <div className="header-row">
                                  <div>Tên phụ cấp</div>
                                  <div>Loại phụ cấp</div>
                                  <div>Phụ cấp thụ hưởng</div>
                                  <div></div>
                                </div>

                                {rows.map((row, idx) => (
                                  <div className="data-row" key={idx}>
                                    <Dropdown
                                      options={LOAI_HINH_OPTIONS}
                                      value={row.loaiHinh}
                                      onChange={(e) => handleChange(idx, "loaiHinh", e.value)}
                                      placeholder="Chọn loại hình"
                                      className="w-full"
                                    />

                                    <InputText
                                      placeholder="Từ"
                                      value={row.doanhThu}
                                      onChange={(e) => handleChange(idx, "doanhThu", e.target.value)}
                                    />

                                    <InputText
                                      placeholder="0% Doanh thu"
                                      value={row.thuong}
                                      onChange={(e) => handleChange(idx, "thuong", e.target.value)}
                                    />

                                    <Button
                                      type="button"
                                      icon="pi pi-trash"
                                      severity="danger"
                                      onClick={() => handleRemoveRow(idx)}
                                    />
                                  </div>
                                ))}

                                <div>
                                <Button
                                  label="Thêm phụ cấp"
                                  link
                                  type="button" // 
                                  className="add_"
                                  onClick={handleAddRow}
                                />

                                </div>
                              </div>
                            </div>
                          </motion.div>
                            
                          )}
                        </div>
                        <div className="giamtru isVisibleInformation">
                        <div className="headerEsteblish">
                            <h3>Giảm trừ</h3>
                            <InputSwitch checked={valueGiamTru} onChange={(e) => setValueGiamTru(e.value)} />
                          </div>

                          {valueGiamTru && (
                            <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.7 }}
                          > 
                          <div className="onSwitch">
                              <div className="bonus-table">
                                <div className="header-row">
                                  <div>Tên giảm trừ</div>
                                  <div>Loại giảm trừ</div>
                                  <div>Khoản giảm trừ</div>
                                  <div></div>
                                </div>

                                {rows.map((row, idx) => (
                                  <div className="data-row" key={idx}>
                                    <Dropdown
                                      options={LOAI_HINH_OPTIONS}
                                      value={row.loaiHinh}
                                      onChange={(e) => handleChange(idx, "loaiHinh", e.value)}
                                      placeholder="Chọn loại hình"
                                      className="w-full"
                                    />
                                    <div>
                                    <Dropdown
                                      options={LOAI_HINH_OPTIONS}
                                      value={row.loaiHinh}
                                      onChange={(e) => handleChange(idx, "loaiHinh", e.value)}
                                      placeholder="Đi muộn"
                                      className="w-full"
                                    />
                                    <InputText
                                      placeholder="Từ"
                                      value={row.doanhThu}
                                      onChange={(e) => handleChange(idx, "doanhThu", e.target.value)}
                                    />
                                    </div>
                                    

                                    <InputText
                                      placeholder="0% Doanh thu"
                                      value={row.thuong}
                                      onChange={(e) => handleChange(idx, "thuong", e.target.value)}
                                    />

                                    <Button
                                      type="button"
                                      icon="pi pi-trash"
                                      severity="danger"
                                      onClick={() => handleRemoveRow(idx)}
                                    />
                                  </div>
                                ))}

                                <div>
                                <Button
                                  label="Thêm giảm trừ"
                                  link
                                  type="button" // 
                                  className="add_"
                                  onClick={handleAddRow}
                                />

                                </div>
                              </div>
                            </div>
                          </motion.div>
                            
                          )}
                        </div>
                        
                      </motion.div>
                                
                              </div>
                      </motion.div>
                    )}
                  </form>
                  <div className="buttonStaff">
                    <Button
                      label="Lưu"
                      icon="pi pi-save"
                      onClick={handleSaveStaff}
                    />
                    <Button
                      label="Bỏ qua"
                      icon="pi pi-ban"
                      className="grayyButton"
                      onClick={() => {
                        setIsVisible(false);
                        handleClearForm();
                      }}
                    />
                    <Button
                      label="Hủy bỏ"
                      icon="pi pi-save"
                      onClick={handleDeleteStaff}
                      disabled={!MaNhanVien}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {isVisibles && (
          <div className="overlays">
            {isVisibles && (
              <div className="add_Staff">
                <h3>Thêm nhân viên</h3>
                <div className="groupAddCate">
                  <div className="cat">
                    <label>Tên nhân viên</label>
                    <InputText placeholder="Nhập tên  nhân viên"></InputText>
                  </div>
                </div>
                <div className="buttonCategory">
                  <Button icon="pi pi-save">Lưu</Button>
                  <Button
                    icon="pi pi-ban"
                    onClick={() => {
                      setIsVisibles(false);
                      handleClearForm();
                    }}
                  >
                    Bỏ qua
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
        {/* Thêm Toast component */}
        <Toast ref={toast} />
      </div>
    </motion.div>
  );
}
