"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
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
import { Messages } from "primereact/messages";
import { RadioButton } from "primereact/radiobutton";
import { Toast } from "primereact/toast";
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import "@/styles/cashier.css";
import { InputNumber } from "primereact/inputnumber";

export default function Bill() {

  const router = useRouter();
  const searchParams = useSearchParams();

  const mode = searchParams.get('mode'); // null | 'return'
  const isReturn = mode === 'return';
    // API
  const [time, setTime] = useState(null);
  const [date, setDate] = useState(null);
  const [data, setData] = useState([]);
  const [dataService, setDataService] = useState([]);
  const [dataEmployee, setDataEmployee] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [dataCustomer, setDataCustomer] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [createdAt, setCreatedAt] = useState(null);
    const toast = useRef(null);
  
  // Mặc định chọn tab đầu tiên
  const kenhThucHienOptions = [
    { label: "💁 Khách đến trực tiếp", value: "Khách đến trực tiếp" },
    { label: "🌐 Đặt lịch online", value: "Đặt lịch online" },
    { label: "📘 Facebook", value: "Facebook" },
    { label: "🔍 Google", value: "Google" },
    { label: "📸 Instagram", value: "Instagram" },
    { label: "📞 Qua điện thoại", value: "Khách đặt qua điện thoại" },
    { label: "🗣️ Khách giới thiệu", value: "Khách giới thiệu" },
    { label: "👔 Nhân viên giới thiệu", value: "Nhân viên giới thiệu" },
    { label: "🌐 Website", value: "Website" },
    { label: "💬 Zalo", value: "Zalo" },
    { label: "❓ Khác", value: "Khác" },
  ];
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCustomer, setSearchCustomer] = useState("");
  const [searchProduct, setSearchProduct] = useState("");
  const [searchService, setSearchService] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isVisibleBill, setIsVisibleBill] = useState(false);
  const [isVisibleAddcustomer, setIsVisibleAddcustomer] = useState(false);
  const [isVisibleAddEmBill, setIsVisibleAddEmBill] = useState(false);
  const [isVisibleCus, setIsVisibleCus] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState(kenhThucHienOptions[0].value);
  const itemBills = ["Tiền mặt", "Thẻ", "Chuyển khoản"];
  const [selectedItem, setSelectedItem] = useState("Tiền mặt");
  const [itemChoosing, setItemChoosing] = useState(null);
  const [soTienKhachDua, setSoTienKhachDua] = useState(0); 
 const [soTienTraKhach, setsoTienTraKhach] = useState(0);
  const [chiNhanhData, setchiNhanhData] = useState([]);
  const [selectedChiNhanhData, setSelectedChiNhanhData] = useState(null);
  const [ghiChuDonHang, setGhiChuDonHang] = useState("");
  const [trangThaiDonHang, settrangThaiDonHang] = useState("Hoàn thành");
  const [maHoaDon, setMaHoaDon] = useState("");
  const [maTraHang, setMaTraHang]= useState("");
    const handleClosePayment = () => {
    setIsVisibleBill(false);
  };
  const handleShowPayment = () => {
    setIsVisibleBill(true);
  };
  useEffect(() => {
    // Gán thời điểm hiện tại khi component được render lần đầu
    const now = new Date();
    setCreatedAt(now);
  }, []);
  // LẤY API SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setData(response.data.data || []);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        const chiNhanhList = response.data.data || [];
        const options = chiNhanhList.map((cn) => ({
          label: cn.TenChiNhanh,
          value: cn.MaChiNhanh,
        }));

        setchiNhanhData(options);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
    axios
      .get("http://localhost:3000/api/dichvu")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setDataService(response.data.data || []);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        const nhanVienList = response.data.data || [];
        const options = nhanVienList.map((nv) => ({
          label: nv.TenNhanVien,
          value: nv.MaNhanVien,
        }));

        setDataEmployee(options);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
    axios
      .get("http://localhost:3000/api/khachhang")
      .then((response) => {
        const khachHangList = response.data.data || [];
        const choose = khachHangList.map((nv) => ({
          label: nv.TenKhachHang,
          value: nv.MaKhachHang,
        }));

        setDataCustomer(choose);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
  }, []);

  const tabMenu = isReturn
    ? [{ label: "Sản phẩm", icon: "pi pi-receipt" }]
    : [
        { label: "Dịch vụ", icon: "pi pi-info-circle" },
        { label: "Sản phẩm", icon: "pi pi-receipt" },
      ];
      

  // Hàm xử lý khi người dùng thay đổi tìm kiếm
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setSearchCustomer(e.target.value);
    setIsVisible(e.target.value.length > 0); // Chỉ hiển thị danh sách khi có từ khóa tìm kiếm
  };
  const handleSearch = (e) => {
    setSearchCustomer(e.target.value);
    setIsVisibleCus(e.target.value.length > 0); // Chỉ hiển thị danh sách khi có từ khóa tìm kiếm
  };
  // State để theo dõi việc hiển thị/ẩn div
  const [isCategoryVisible, setCategoryVisible] = useState(false);
  const closeForm = () => {
    setIsVisibleAddEmBill(false); // Đóng form khi click vào dấu X
  };
  const closeFormAdd = () => {
    setIsVisibleAddcustomer(false); // Đóng form khi click vào dấu X
  };
  // Hàm để toggle trạng thái hiển thị/ẩn div
  const toggleAddEmpVisibility = () => {
    setIsVisibleAddEmBill(!isVisibleAddEmBill); // Chuyển đổi giữa true/false
  };
  
  const [danhSachDichVuSD, setdanhSachDichVuSD] = useState([]);
  const bothFilterData = () => {
    const keyword = searchTerm.toLowerCase();

    const filteredProducts = data
      .filter(
        (item) =>
          item.TenSanPham && item.TenSanPham.toLowerCase().includes(keyword)
      )
      .map((item) => ({
        type: "product",
        ...item,
      }));

    const filteredServices = dataService
      .filter(
        (item) =>
          item.TenDichVu && item.TenDichVu.toLowerCase().includes(keyword)
      )
      .map((item) => ({
        type: "service",
        ...item,
      }));

    const combined = [...filteredProducts, ...filteredServices];
    return combined;
  };
  
  const tangSoLuong = (index) => {
    const updated = [...danhSachDichVuSD];
    updated[index].SoLuong += 1;
    setdanhSachDichVuSD(updated);
  };

  const giamSoLuong = (index) => {
    const updated = [...danhSachDichVuSD];
    if (updated[index].SoLuong > 1) {
      updated[index].SoLuong -= 1;
      setdanhSachDichVuSD(updated);
    }
  };

  const capNhatSoLuong = (index, value) => {
    const updated = [...danhSachDichVuSD];
    updated[index].SoLuong = parseInt(value) || 1;
    setdanhSachDichVuSD(updated);
  };
  const xoaDichVu = (index) => {
    const updated = [...danhSachDichVuSD];
    updated.splice(index, 1);
    setdanhSachDichVuSD(updated);
  };
  const items = [
    { id: 1, name: "Nhuộm tóc nữ dài (1h20')", quantity: 1, price: 850000 },
    { id: 2, name: "Duỗi tóc nữ dài (3h20')", quantity: 1, price: 850000 },
    { id: 3, name: "Chấm chân tóc (30')", quantity: 1, price: 450000 },
  ];

  const nameTemplate = (rowData, index) => {
    const number = index + 1;
    const name = `${number}. ${rowData.TenSanPham || rowData.TenDichVu}`;
    return name;
  };

  const priceTemplate = (rowData) => {
    const gia = Number(rowData.DonGiaDichVu || rowData.GiaBan);
    return isNaN(gia) ? "0" : gia.toLocaleString("vi-VN");
  };
  // const totalTemplate = (rowData) => formatCurrency(rowData.price * rowData.quantity);
  const totalTemplate = (rowData) => {
    const gia = Number(
      rowData.DonGiaDichVu * rowData.SoLuong || rowData.GiaBan * rowData.SoLuong
    );
    return isNaN(gia) ? "0" : gia.toLocaleString("vi-VN");
  };
  const selectedCustomerLabel = dataCustomer.find(
    (c) => c.value === selectedCustomer
  )?.label;
  const handleServiceClick = (item) => {
    const isExist = danhSachDichVuSD.some((p) => p.MaDichVu === item.MaDichVu);
    if (!isExist) {
      const newItem = {
        MaDichVu: item.MaDichVu,
        TenDichVu: item.TenDichVu,
        DonGiaDichVu: item.DonGia || item.DonGiaDichVu || 0,
        SoLuong: 1,
        MaNhanVien: item.MaNguoiTaoPhieu,
        TenKhachHang: selectedCustomerLabel || "Khách lẻ",
        KenhThucHien: selectedChannel || "",
        loai: "dichvu",
        ThanhTien: 0,
      };
      setdanhSachDichVuSD((prev) => [...prev, newItem]);
    }
  };

  const handleProductClick = (item) => {
    const isExist = danhSachDichVuSD.some(
      (p) => p.MaSanPham === item.MaSanPham
    );
    if (!isExist) {
      const newItem = {
        MaSanPham: item.MaSanPham,
        TenSanPham: item.TenSanPham,
        GiaBan: item.GiaBan,
        SoLuong: 1,
        MaNhanVien: selectedEmployee,
        TenKhachHang: selectedCustomerLabel || "Khách lẻ",
        KenhThucHien: selectedChannel || "",
        loai: "sanpham",
        ThanhTien: 0,
      };
      setdanhSachDichVuSD((prev) => [...prev, newItem]);
    }
  };
  const handleClearForm = () => {
    document.querySelectorAll(".pro").forEach((input) => {
      if (input.type === "checkbox") {
        input.checked = false; // Bỏ chọn checkbox
      } else {
        input.value = ""; // Xóa nội dung input
      }
    });
  };
  const ganKhachHangChoTatCa = (maKhachHang) => {
    const khach = dataCustomer.find((c) => c.value === maKhachHang);
    const updated = danhSachDichVuSD.map((item) => ({
      ...item,
      MaKhachHang: maKhachHang,
      TenKhachHang: khach ? khach.label : "",
    }));
    setdanhSachDichVuSD(updated);
    setSelectedCustomer(maKhachHang); // vẫn giữ lại selected
    setItemChoosing(khach);
  };

  const capNhatNhanVien = (index, maNhanVien) => {
    const updatedList = [...danhSachDichVuSD];
    updatedList[index].MaNhanVien = maNhanVien;
    setdanhSachDichVuSD(updatedList);
  };
  // 👉 Tách dữ liệu dịch vụ & sản phẩm
  const dichVuItems = danhSachDichVuSD.filter((item) => item.TenDichVu);
  const sanPhamItems = danhSachDichVuSD.filter((item) => item.TenSanPham);

  // 👉 Hàm tính tổng tiền
  const tinhTongTien = (items) => {
    return items.reduce((sum, item) => {
      const donGia = item.DonGiaDichVu ?? item.GiaBan ?? 0;
      return sum + item.SoLuong * donGia;
    }, 0);
  };

  // const tienTraKhach = 
  const [giamGia, setGiamGia] = useState(0); // Giảm giá (số)

  const tongTienDichVu = tinhTongTien(dichVuItems); // Tổng tiền dịch vụ
  const tongTienSanPham = tinhTongTien(sanPhamItems); // Tổng tiền sản phẩm
  const tongTatCa = tongTienDichVu + tongTienSanPham; // Tổng tiền hàng
  const [tongSoLuongTraKhach, settongSoLuongTraKhach] = useState(0);
  const tongKhachCanTra = tongTatCa - giamGia; // Khách cần trả
  const tongKhachThanhToan = soTienKhachDua; // Khách đưa bao nhiêu tiền
  const tienKhachTra = tongKhachThanhToan; // Giống dòng trên
  const tienThua = tienKhachTra - tongKhachCanTra; // Trả lại khách
  useEffect(() => {
  const tongSoLuong = danhSachDichVuSD.reduce((acc, item) => {
    return acc + (Number(item.SoLuong) || 0);
  }, 0);
  settongSoLuongTraKhach(tongSoLuong);
}, [danhSachDichVuSD]);
  const handleBothClick = (item) => {
  let newItem = {
    ...item,
    SoLuong: 1,
    MaNhanVien: null,
    loai: item.type === "product" ? "sanpham" : "dichvu",
  };

  // Kiểm tra trùng mã (có thể dùng MaSanPham hoặc MaDichVu tùy loại)
  const isExisted = danhSachDichVuSD.some((dv) => {
    if (item.type === "product") return dv.MaSanPham === item.MaSanPham;
    if (item.type === "service") return dv.MaDichVu === item.MaDichVu;
    return false;
  });

  if (isExisted) {
    toast.current?.show({
      severity: "warn",
      summary: "Trùng sản phẩm/dịch vụ",
      detail: "Sản phẩm hoặc dịch vụ này đã được thêm rồi!",
      life: 3000,
    });
    return;
  }

  setDanhSachDichVuSD((prev) => [...prev, newItem]); // thêm vào danh sách
  setSearchTerm(""); // xoá ô tìm kiếm
  setIsVisible(false); // ẩn gợi ý
};

  const handleSaveAll = async () => {
    settrangThaiDonHang("Hoàn thành");
    let trangThaiThanhToan = "Chưa thanh toán";
    if (tongKhachThanhToan >= tongKhachCanTra) {
      trangThaiThanhToan = "Đã thanh toán";
    } else if (tongKhachThanhToan > 0 && tongKhachThanhToan < tongKhachCanTra) {
      trangThaiThanhToan = "Thanh toán một phần";
    }
  
    // 1️⃣ Tạo hóa đơn
    const hoaDon = {
      MaKhachHang: selectedCustomer || null,
      TienHangBanDau: tongTatCa,
      GiamGia: giamGia,
      TongTienSauGiamGia: tongKhachCanTra,
      SoTienKhachDaThanhToan: tongKhachThanhToan,
      MaChiNhanh: selectedChiNhanhData || null,
      MaNguoiTaoPhieu: selectedEmployee || null,
      PhuongThucThanhToan: selectedItem || null,
      TrangThai: trangThaiDonHang,
      GhiChu: ghiChuDonHang,
      TrangThaiThanhToan: trangThaiThanhToan,
    };
  
    // 2️⃣ Xử lý chi tiết hóa đơn
    const chiTietList = danhSachDichVuSD
      .filter(item => item.MaSanPham || item.MaDichVu)
      .map(item => ({
        MaHoaDon: null,  // Chưa có MaHoaDon, sẽ gán sau
        MaSanPham: item.MaSanPham || null,
        MaDichVu: item.MaDichVu || null,
        KenhThucHien: selectedChannel || "",
        SoLuongDonKhachMuaVaSuDung: item.MaSanPham ? item.SoLuong : 0,
        SoLuongDichVuKhachMuaVaSuDung: item.MaDichVu ? item.SoLuong : 0,
      }));
  
    if (chiTietList.length === 0) {
      console.error("❌ Không có chi tiết hóa đơn để lưu!");
      toast.current.show({
        severity: "error",
        summary: "Không có chi tiết hóa đơn",
        detail: "Hãy thêm ít nhất một dịch vụ hoặc sản phẩm!",
        life: 3000,
      });
      return;
    }
  
    try {
      // Tạo hóa đơn và nhận mã hóa đơn
      const res = await axios.post("http://localhost:3000/api/hoadon", hoaDon);
      const maHoaDon = res.data.data?.MaHoaDon;
      console.log("🔍 Mã hóa đơn nhận được từ API:", maHoaDon);
      
      if (maHoaDon) {
        // Cập nhật MaHoaDon cho các chi tiết hóa đơn
        const chiTietListWithMaHoaDon = chiTietList.map(item => ({
          ...item,
          MaHoaDon: maHoaDon,  // Gán MaHoaDon từ API
        }));
  
        // Gửi chi tiết hóa đơn
        try {
          const chiTietPromises = chiTietListWithMaHoaDon.map(async (chiTiet, index) => {
            try {
              const chiTietRes = await axios.post("http://localhost:3000/api/chitiethoadon", chiTiet);
              console.log(`✅ Chi tiết hóa đơn [${index + 1}] đã gửi:`, chiTiet);
              console.log("📥 Phản hồi server:", chiTietRes.data);
            } catch (error) {
              console.error("❌ Lỗi khi tạo chi tiết hóa đơn:", error.response?.data || error.message);
              toast.current.show({
                severity: "error",
                summary: "Lỗi khi tạo chi tiết hóa đơn",
                detail: error.response?.data?.message || error.message || "Có lỗi xảy ra, thử lại sau!",
                life: 3000,
              });
            }
          });
  
          // Chờ tất cả các chi tiết hóa đơn được gửi
          await Promise.all(chiTietPromises);
  
          // Kiểm tra và hiển thị kết quả
          const chiTietRes = await axios.get(`http://localhost:3000/api/chitiethoadon/hoadon/${maHoaDon}`);
          const chiTietDaTao = chiTietRes.data?.data || [];
  
          if (chiTietDaTao.length > 0) {
            toast.current.show({
              severity: "success",
              summary: "Tạo hóa đơn thành công",
              detail: "Đơn hàng và chi tiết đã được lưu!",
              life: 3000,
            });
            setIsVisibleBill(false);
            setTimeout(() => {
            router.push("/cashier/banhang"); // chuyển về trang Hóa đơn (không có mode=return)
          
          }, 1000);
          router.refresh();
          } else {
            toast.current.show({
              severity: "warn",
              summary: "Không tìm thấy chi tiết hóa đơn",
              detail: "Không có chi tiết hóa đơn cho mã này",
              life: 3000,
            });
          }
        } catch (error) {
          console.error("💥 Lỗi khi lấy chi tiết hóa đơn:", error);
          toast.current.show({
            severity: "error",
            summary: "Lỗi khi lấy chi tiết hóa đơn",
            detail: error.response?.data?.message || error.message || "Lỗi hệ thống, thử lại sau!",
            life: 3000,
          });
        }
      } else {
        toast.current.show({
          severity: "warn",
          summary: "Không thể tạo hóa đơn",
          detail: res.data?.message || "Có gì đó sai sai...",
          life: 3000,
        });
      }
    } catch (error) {
      console.error("💥 Lỗi khi tạo hóa đơn:", error);
      toast.current.show({
        severity: "error",
        summary: "Lỗi khi tạo hóa đơn",
        detail: error.response?.data?.message || error.message || "Lỗi hệ thống, thử lại sau!",
        life: 3000,
      });
    }
  };

  const tienDaTraKhach = soTienTraKhach;
  const tongSauGiamGia = tongTatCa - giamGia;
  const tongTienHang = tinhTongTien(sanPhamItems);
  const handleSaveReturn = async () => {
     let trangThai = "Đã trả";
       // 1️⃣ Tạo trả hàng
    const traHang = {
      MaKhachHang: selectedCustomer || null,
      TongTienHang: tongTienHang,
      GiamGia: giamGia,
      TongSauGiamGia: tongSauGiamGia,
    };
  
    // 2️⃣ Xử lý chi tiết hóa đơn
    const chiTietList = danhSachSanPhamSD
  .filter(item => item.MaSanPham)
  .map(item => {
    const soLuong = item.SoLuong || 0;
    const giaBan = item.GiaBan || 0;
    const thanhTien = soLuong * giaBan;
    
    return {
      MaTraHang: null, // Gán sau khi insert
      MaChiNhanh: item.MaChiNhanh || null,
      MaNhanVien: item.MaNhanVien || null,
      MaSanPham: item.MaSanPham || null,
      SoLuongSPKhachTra: soLuong,
      TongTienHangTra: thanhTien,
      GiamGiaPhieuTra: giamGia || 0, // Nếu bạn chia đều thì cần chỉnh
      PhiTraHang: 0,
      CanTraKhach: soTienTraKhach || 0,
      DaTraKhach: (tienDaTraKhach || 0) - (soTienTraKhach || 0),
      TrangThai: trangThai,
      GhiChu: ghiChuDonHang || "",
    };
  });

  
    if (chiTietList.length === 0) {
      console.error("❌ Không có chi tiết hóa đơn trả hàng để lưu!");
      toast.current.show({
        severity: "error",
        summary: "Không có chi tiết hóa đơn trả hàng",
        detail: "Hãy thêm ít nhất một sản phẩm!",
        life: 3000,
      });
      return;
    }
  
    try {
      // Tạo hóa đơn và nhận mã hóa đơn
      const res = await axios.post("http://localhost:3000/api/trahang", traHang);
      const maTraHang = res.data.data?.MaTraHang;
      console.log("🔍 Mã hóa đơn nhận được từ API:", maTraHang);
      
      if (maTraHang) {
        // Cập nhật MaHoaDon cho các chi tiết hóa đơn
        const chiTietListWithMaTraHang = chiTietList.map(item => ({
          ...item,
          MaTraHang: maTraHang,  // Gán MaHoaDon từ API
        }));
  
        // Gửi chi tiết hóa đơn
        try {
          const chiTietPromises = chiTietListWithMaTraHang.map(async (chiTiet, index) => {
            try {
              const chiTietRes = await axios.post("http://localhost:3000/api/ChiTietDonTra", chiTiet);
              console.log(`✅ Chi tiết hóa đơn [${index + 1}] đã gửi:`, chiTiet);
              console.log("📥 Phản hồi server:", chiTietRes.data);
            } catch (error) {
              console.error("❌ Lỗi khi tạo chi tiết hóa đơn trả hàng:", error.response?.data || error.message);
              toast.current.show({
                severity: "error",
                summary: "Lỗi khi tạo chi tiết hóa đơn trả hàng",
                detail: error.response?.data?.message || error.message || "Có lỗi xảy ra, thử lại sau!",
                life: 3000,
              });
            }
          });
  
          // Chờ tất cả các chi tiết hóa đơn được gửi
          await Promise.all(chiTietPromises);
  
          // Kiểm tra và hiển thị kết quả
          const chiTietRes = await axios.get(`http://localhost:3000/api/ChiTietDonTra/TraHang/${maTraHang}`);
          const chiTietDaTao = chiTietRes.data?.data || [];
  
          if (chiTietDaTao.length > 0) {
            toast.current.show({
              severity: "success",
              summary: "Tạo hóa đơn trả hàng thành công",
              detail: "Đơn hàng và chi tiết đã được lưu!",
              life: 3000,
            });
            setTimeout(() => {
            router.push("/cashier/banhang"); // chuyển về trang Hóa đơn (không có mode=return)
          }, 1000);
          router.refresh();
          } else {
            toast.current.show({
              severity: "warn",
              summary: "Không tìm thấy chi tiết hóa đơn",
              detail: "Không có chi tiết hóa đơn cho mã này",
              life: 3000,
            });
          }
        } catch (error) {
          console.error("💥 Lỗi khi lấy chi tiết hóa đơn:", error);
          toast.current.show({
            severity: "error",
            summary: "Lỗi khi lấy chi tiết hóa đơn",
            detail: error.response?.data?.message || error.message || "Lỗi hệ thống, thử lại sau!",
            life: 3000,
          });
        }
      } else {
        toast.current.show({
          severity: "warn",
          summary: "Không thể tạo hóa đơn",
          detail: res.data?.message || "Có gì đó sai sai...",
          life: 3000,
        });
      }
    } catch (error) {
      console.error("💥 Lỗi khi tạo hóa đơn:", error);
      toast.current.show({
        severity: "error",
        summary: "Lỗi khi tạo hóa đơn",
        detail: error.response?.data?.message || error.message || "Lỗi hệ thống, thử lại sau!",
        life: 3000,
      });
    }
  }
    const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  
   // Hàm xử lý lưu khi thêm khách hàng
   const handleSaveCustomer = async () => {
    const TenKhachHang = selectedCustomer?.TenKhachHang || "";
    const SDT = selectedCustomer?.SDT || "";
    const DiaChi = selectedCustomer?.DiaChi || "";
    const KhuVuc = selectedCustomer?.KhuVuc || "";
    const PhuongXa = selectedCustomer?.PhuongXa || "";
    const MaSoThue = selectedCustomer?.MaSoThue || "";
    const GioiTinh = selectedCustomer?.GioiTinh || "";
    const Email = selectedCustomer?.Email || "";
    const Facebook = selectedCustomer?.Facebook || "";
  
    console.log("📌 Thêm khách hàng với các thông tin:");
    console.log("Tên KH:", TenKhachHang);
    console.log("SDT:", SDT);
    console.log("Email:", Email);
    console.log("Địa chỉ:", DiaChi);
    console.log("Khu vực:", KhuVuc);
    console.log("Phường/Xã:", PhuongXa);
    console.log("MST:", MaSoThue);
  
    const newCustomerData = {
      TenKhachHang,
      SDT,
      DiaChi,
      KhuVuc,
      PhuongXa,
      MaSoThue,
      GioiTinh,
      Email,
      Facebook,
    };
  
    try {
      const response = await axios.post("http://localhost:3000/api/KhachHang", newCustomerData);
      console.log("✅ Thêm khách hàng thành công:", response.data);
      toast.current.show({
        severity: "success",
        summary: "Thêm khách hàng thành công!",
        detail: "Khách hàng đã được thêm vào hệ thống.",
        life: 3000,
      });
      setIsVisibleAddcustomer(false); // Ẩn form
    } catch (error) {
      console.error("❌ Lỗi khi thêm khách hàng:", error);
      toast.current.show({
        severity: "error",
        summary: "Thêm khách hàng thất bại!",
        detail: "Vui lòng kiểm tra lại thông tin hoặc thử lại sau.",
        life: 3000,
      });
    }
  };
  
          
  return (
    <div className="CashierBill">
      <div className="cashierLeft">
        <div className="billSearch">
          <div className="leftTopLeft">
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText
                placeholder="Tìm sản phẩm theo mã hoặc tên"
                value={searchTerm} // Liên kết state searchTerm với giá trị của input
                onChange={handleSearchChange} // Gọi hàm handleSearchChange khi người dùng thay đổi giá trị
              />
              {isVisible && (
                <ul>
                  {bothFilterData().length > 0 ? (
                    bothFilterData().map((item) => (
                      <li
                        key={item.type + (item.MaSanPham || item.MaDichVu)}
                        className="searchInventoryProduct"
                        onClick={() => handleBothClick(item)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inf">
                          <div className="infLeft">
                            <img src="/1.png" width={"20px"}></img>
                          </div>
                          <div className="infRight">
                            <div className="infRight1">
                              <strong>
                                {item.type === "product"
                                  ? item.TenSanPham
                                  : item.TenDichVu}
                              </strong>
                            </div>
                            <div className="infRight2">
                              {item.type === "product" ? (
                                <>
                                  <span>Mã sản phẩm: {item.MaSanPham}</span>
                                  <span>Giá tiền: {item.GiaNhap}</span>
                                </>
                              ) : (
                                <>
                                  <span>
                                    Thời gian: {item.ThoiGianThucHien}
                                  </span>
                                  <span>Giá tiền: {item.DonGiaDichVu}</span>
                                </>
                              )}
                            </div>
                            {item.type === "product" && (
                              <div className="infRight3">
                                <span>Tồn kho: {item.SoLuongTonKho}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li>Không tìm thấy sản phẩm nào</li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
        <div className="billGroupSerPro">
          <TabMenu
            model={tabMenu}
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
          />
          {!isReturn &&  activeIndex === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="ServiceBill scroll">
                <ul>
                  {dataService.length > 0 ? (
                    dataService.map((items) => (
                      <li
                        key={items.MaDichVu}
                        className="displayService"
                        onClick={() => handleServiceClick(items)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inf">
                          <div className="infLeft">
                            <img src="/1.png" width={"20px"}></img>
                          </div>
                          <div className="infRight">
                            <div className="infRight1">
                              <strong>{items.TenDichVu}</strong>
                            </div>
                            <div className="infRight2">
                              <span>Thời gian: {items.ThoiGianThucHien}</span>
                              <span>Giá tiền: {items.DonGiaDichVu}</span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li>Không tìm thấy sản phẩm nào</li>
                  )}
                </ul>
              </div>
            </motion.div>
          )}
           {(isReturn || activeIndex === (isReturn ? 0 : 1)) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="ProductBill scroll">
                <ul>
                  {data.length > 0 ? (
                    data.map((itemss) => (
                      <li
                        key={itemss.MaSanPham}
                        className="displayService"
                        onClick={() => handleProductClick(itemss)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inf">
                          <div className="infLeft">
                            <img src="/1.png" width={"20px"}></img>
                          </div>
                          <div className="infRight">
                            <div className="infRight1">
                              <strong>{itemss.TenSanPham}</strong>
                            </div>
                            <div className="infRight2">
                              <span>Giá tiền: {itemss.GiaBan}</span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li>Không tìm thấy sản phẩm nào</li>
                  )}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <div className="cashierRight">
        <div className="cashierRTop">
          <div className="p-inputgroup">
            <Dropdown
              value={selectedCustomer}
              options={dataCustomer}
              optionLabel="label"
              optionValue="value"
              onChange={(e) => ganKhachHangChoTatCa(e.value)}
              placeholder="Tìm kiếm khách hàng"
            />

            <Button icon="pi pi-plus" onClick={() => setIsVisibleAddcustomer(true)}></Button>
            {
              isVisibleAddcustomer && (
                <div className="overlays">
                  <div className="formAddCustomer">
                    <div className="form">
                    <h3>Thông tin thông số</h3>

                    <form className="formInfors">
                      <div className="form_parameter">
                        <div className="columnnn">
                          <div className="infor_text">
                            <div className="pro">
                              <label>Mã khách hàng:</label>
                              <InputText
                                type="text"
                                value={selectedCustomer?.MaKhachHang ?? ""}
                                readOnly
                                placeholder="Mã sinh tự động..."
                              />

                            </div>
                            
                            <div className="pro">
                              <label>Tên khách hàng</label>
                              <InputText
                                placeholder="Tên khách hàng"
                                type="text"
                                value={selectedCustomer?.TenKhachHang ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, TenKhachHang: e.target.value })}
                              />
                            </div>
                            <div className="pro">
                              <label>Email</label>
                              <InputText
                                type="text"
                                value={selectedCustomer?.Email ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, Email: e.target.value })}
                                id="nhomhang"
                              />
                            </div>
                            <div className="pro">
                              <label>Địa chỉ</label>
                              <InputText
                                type="text"
                                value={selectedCustomer?.DiaChi ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, DiaChi: e.target.value })}
                                id="nhomhang"
                              />
                            </div>
                            
                            
                          </div>
                        
                        </div>
                      </div>
                      <div className="form_desc">
                      <div className="pro">
                              <label>Khu vực</label>
                              <InputText
                                type="text"
                                value={selectedCustomer?.KhuVuc ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, KhuVuc: e.target.value })}
                                id="thuonghieu"
                              />
                            </div>
                      <div className="pro">
                              <label>Phường Xã</label>
                              <InputText
                                id="giaban"
                                type="text"
                                value={selectedCustomer?.PhuongXa ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, PhuongXa: e.target.value })}
                              />
                            </div>
                            <div className="pro">
                              <label>Điện thoại</label>
                              <InputText
                                id="giavon"
                                type="text"
                                value={selectedCustomer?.SDT ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, SDT: e.target.value })}
                              />
                            </div>
                            <div className="pro">
                              <label>Mã số thuế</label>
                              <InputText
                                placeholder="0"
                                id="giauudai"
                                type="text"
                                value={selectedCustomer?.MaSoThue ?? ""}
                                onChange={(e) => setSelectedCustomer({ ...selectedCustomer, MaSoThue: e.target.value })}
                              />
                            </div>
                            
                      </div>
                    </form>

                    </div>
                   
                    <div className="buttonCustomer">
                              <Button
                                label="Lưu"
                                icon="pi pi-save"
                                onClick={handleSaveCustomer}
                              />
                              {/* <Button
                                label="Chỉnh sửa"
                                icon="pi pi-save"
                                onClick={handleUpdateCustomer}
                              /> */}
                              <Button
                                label="Bỏ qua"
                                icon="pi pi-ban"
                                className="grayyButton"
                                onClick={() => {
                                  setIsVisibleAddcustomer(false);
                                  handleClearForm();
                                }}
                              />
                             
                    </div>
                 </div>
                </div>
              )
            }
            
          </div>
          <div className="inforBill">
            <Dropdown
              value={selectedEmployee} // <-- MÃ nhân viên (value)
              options={dataEmployee} // <-- Array [{ label, value }]
              optionLabel="label" // <-- Dùng label để hiển thị
              optionValue="value" // <-- Dùng value để lưu
              onChange={(e) => setSelectedEmployee(e.value)}
              placeholder="Tìm kiếm nhân viên"
            />

            <Dropdown
              value={selectedChannel}
              options={kenhThucHienOptions}
              onChange={(e) => setSelectedChannel(e.value)}
              placeholder="Tìm kênh thực hiện..."
            />
          </div>
        </div>
        <div className="cashierRBottom">
            {danhSachDichVuSD.length === 0 ? (
              <div className="nodisplay">
                <p>Bạn chưa chọn sản phẩm nào vào hóa đơn</p>
              </div>
            ) : (
              <div className="display">
                {danhSachDichVuSD.map((item, index) => (
                  <div key={index} className="itemBill">
                    <div className="itemAction">
                      <Button
                        icon="pi pi-trash"
                        severity="danger"
                        onClick={() => xoaDichVu(index)}
                      />
                    </div>

                    <div className="itemOrder">
                      <div className="orderByName">
                        <div className="byNameLeft">
                          <span>{index + 1}</span>
                          <span>
                            {item.loai === "dichvu"
                              ? item.TenDichVu
                              : item.TenSanPham}
                          </span>
                        </div>

                        <div className="byNameRight">
                          <div className="quantityGroup">
                            <Button
                              icon="pi pi-minus"
                              onClick={() => giamSoLuong(index)}
                            />
                            <InputText
                              value={item.SoLuong}
                              onChange={(e) =>
                                capNhatSoLuong(index, e.target.value)
                              }
                              style={{ width: "40px", textAlign: "center" }}
                            />
                            <Button
                              icon="pi pi-plus"
                              onClick={() => tangSoLuong(index)}
                            />
                          </div>
                          <span>
                            {Number(
                              item.GiaBan || item.DonGiaDichVu
                            ).toLocaleString("vi-VN", {
                              minimumFractionDigits: 0,
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="billByEmployee">
                        <span>Nhân viên phục vụ: </span>
                        <Dropdown
                          value={item.MaNhanVien || null}
                          options={dataEmployee}
                          optionLabel="label"
                          optionValue="value"
                          onChange={(e) => capNhatNhanVien(index, e.value)}
                          placeholder="Chọn nhân viên"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        {isVisibleAddEmBill && (
          <div className="overlayss">
            {isVisibleAddEmBill && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <div className="toggleAddEmpVisibility">
                  <div className="headerFormAddTime">
                    {itemChoosing && (
                      <div className="headerLeft">
                        <span>{itemChoosing.TenKhachHang || "Khách lẻ"}</span>
                        <i
                          className="pi pi-circle-fill"
                          style={{
                            fontSize: "0.4rem",
                            margin: "0px",
                            color: "#ccc",
                          }}
                        ></i>
                        <span>
                          {itemChoosing.TenDichVu || itemChoosing.TenSanPham}
                        </span>
                      </div>
                    )}
                    <div className="headerRight">
                      <Button icon="pi pi-times" onClick={closeForm} />
                    </div>
                  </div>
                  <div className="bodyAddtime">
                    <div className="itemBills">
                      <div className="icon_">
                        <i className="pi pi-search"></i>
                      </div>
                      <div className="card flex justify-content-center">
                        <Calendar
                          value={date}
                          onChange={(e) => setDate(e.value)}
                          dateFormat="dd/mm/yy"
                        />
                      </div>
                    </div>
                    <div className="itemBills">
                      <div className="icon_">
                        <i className="pi pi-clock"></i>
                      </div>
                      <div className="card flex justify-content-center">
                        <Calendar
                          value={time}
                          onChange={(e) => setTime(e.value)}
                          timeOnly // <-- Cái này mới là chìa khóa nè!
                          showSeconds={false} // Bỏ nếu không cần giây
                          hourFormat="24" // Hoặc "12" nếu thích AM/PM
                          placeholder="Chọn giờ"
                          showIcon
                        />
                      </div>
                      <span>đến</span>
                      <div className="card flex justify-content-center">
                        <Calendar
                          value={time}
                          onChange={(e) => setTime(e.value)}
                          timeOnly // <-- Cái này mới là chìa khóa nè!
                          showSeconds={false} // Bỏ nếu không cần giây
                          hourFormat="24" // Hoặc "12" nếu thích AM/PM
                          placeholder="Chọn giờ"
                          showIcon
                        />
                      </div>
                      <div className="bed">
                        <Dropdown placeholder="Chọn giường"></Dropdown>
                      </div>
                      <div className="room">
                        <Dropdown placeholder="Chọn phòng"></Dropdown>
                      </div>
                    </div>
                    <div className="itemBills">
                      <div className="icon_">
                        <i className="pi pi-search"></i>
                      </div>
                      <div className="card flex justify-content-center">
                        <Dropdown placeholder="Chọn nhân viên"></Dropdown>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
        <div className="buttonInvoice">
          {!isReturn && (
            <Button label="THANH TOÁN HÓA ĐƠN" 
            onClick={() => {
              handleShowPayment();
              setItemChoosing(items);
            }}>
            </Button>
          )}

          {isReturn && (
            <Button label="TRẢ HÀNG"
             onClick={() => {
              handleShowPayment();
              setItemChoosing(items);
            }}
            ></Button>
          )}
         
        </div>
      </div>
      {isVisibleBill && (
        <div className="overlay">
          {
            <motion.div
              initial={{ opacity: 0, x: 300 }} // bắt đầu lệch hẳn sang phải
              animate={{ opacity: 1, x: 0 }} // trượt về đúng vị trí right: 0
              exit={{ opacity: 0, x: 300 }} // khi ẩn thì trượt ngược lại
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {isVisibleBill && (
                <div className="whenPaid">
                  <div className="paidTop">
                    <div className="topLeft">
                      
                      {!isReturn && (
                        <h2>
                      Hóa đơn - {
                        dataCustomer.find(c => c.value === selectedCustomer)?.label || "Khách lẻ"
                      }
                      </h2>
                      )}

                      {isReturn && (
                        <h2>
                      Trả hàng - {
                        dataCustomer.find(c => c.value === selectedCustomer)?.label || "Khách lẻ"
                      }
                      </h2>
                      )}
                      
                    </div>
                    <div className="topRight">
                      <Button
                        icon="pi pi-times"
                        onClick={handleClosePayment}
                      ></Button>
                    </div>
                  </div>
                  <div className="paidBottom">
                    <div className="BottomLeft">
                      <div className="card">
                        {dichVuItems.length > 0 && (
                          <DataTable
                            value={dichVuItems}
                            className="p-datatable-sm"
                            scrollable
                            responsiveLayout="scroll"
                          >
                            <Column
                              field="TenDichVu"
                              header="Dịch vụ, Thẻ"
                              body={(rowData, { rowIndex }) =>
                                nameTemplate(rowData, rowIndex)
                              }
                              style={{ width: "40%" }}
                            />
                            <Column
                              field="SoLuong"
                              header="Số lượng"
                              style={{ textAlign: "center", width: "20%" }}
                            />
                            <Column
                              field="DonGiaDichVu"
                              header="Giá bán"
                              body={priceTemplate}
                              style={{ textAlign: "center", width: "20%" }}
                            />
                            <Column
                              header="Thành tiền"
                              body={totalTemplate}
                              style={{ textAlign: "center", width: "20%" }}
                            />
                          </DataTable>
                        )}

                        {sanPhamItems.length > 0 && (
                          <DataTable
                            value={sanPhamItems}
                            className="p-datatable-sm"
                            scrollable
                            responsiveLayout="scroll"
                          >
                            <Column
                              field="TenSanPham"
                              header="Sản phẩm"
                              body={(rowData, { rowIndex }) =>
                                nameTemplate(rowData, rowIndex)
                              }
                              style={{ width: "40%" }}
                            />
                            <Column
                              field="SoLuong"
                              header="Số lượng"
                              style={{ textAlign: "center", width: "20%" }}
                            />
                            <Column
                              field="GiaBan"
                              header="Giá bán"
                              body={priceTemplate}
                              style={{ textAlign: "center", width: "20%" }}
                            />
                            <Column
                              header="Thành tiền"
                              body={totalTemplate}
                              style={{ textAlign: "center", width: "20%" }}
                            />
                          </DataTable>
                        )}
                      </div>
                    </div>
                    <div className="BottomRight">
                      <div className="rightOne">
                        <Dropdown
                          value={selectedEmployee} // <-- MÃ nhân viên (value)
                          options={dataEmployee} // <-- Array [{ label, value }]
                          optionLabel="label" // <-- Dùng label để hiển thị
                          optionValue="value" // <-- Dùng value để lưu
                          onChange={(e) => setSelectedEmployee(e.value)}
                          placeholder="Tìm kiếm nhân viên"
                        />
                        <Calendar
                          id="createdAt"
                          value={createdAt}
                          showTime
                          hourFormat="24"
                          showIcon
                          dateFormat="dd/mm/yy"
                          readOnlyInput
                          disabled
                        />
                      </div>
                     <div className="Bill_Return">
                      {!isReturn && 
                        <div className="Bill">
                          
                        <div className="payment-summary">
                        <div className="summary-row madonhang">
                        <Dropdown
                          value={selectedChiNhanhData}
                          options={chiNhanhData}
                          optionLabel="label"
                          optionValue="value"
                          onChange={(e) => setSelectedChiNhanhData(e.value)}
                          placeholder="Tại chi nhánh"
                        />

                        <InputText
                        value={maHoaDon}
                            placeholder="Mã đơn hàng được tạo tự động"
                            readOnly
                          />
                           
                        </div>
                        <div className="summary-row giamgia">
                          <span className="label">Trạng thái đơn hàng</span>
                          <InputText
                          placeholder="Trạng thái đơn hàng"
                          value={trangThaiDonHang}
                          readOnly
                          onChange={(e) => settrangThaiDonHang(e.target.value)}
                        />
                          </div>
                        <div className="summary-row">
                          <span className="label">Tổng tiền hàng</span>
                          <span className="value">
                            {tongTatCa.toLocaleString()}
                          </span>
                        </div>

                        <div className="summary-row giamgia">
                          <span className="label">Giảm giá</span>
                          <InputNumber
                            value={giamGia}
                            onChange={(e) => setGiamGia(Number(e.value ?? 0))}
                          ></InputNumber>
                        </div>

                        <div className="summary-row highlight">
                          <span className="label bold">Khách cần trả</span>
                          <span className="value bold green">
                            {tongKhachCanTra.toLocaleString()}
                          </span>
                        </div>
                        <div className="summary-row">
                          <span className="label">
                            Khách thanh toán (F8){" "}
                            <i
                              className="pi pi-credit-card"
                              style={{ color: "green", marginLeft: 4 }}
                            ></i>
                          </span>
                          <span className="value">
                            {tongKhachThanhToan.toLocaleString()}
                          </span>
                        </div>
                        <div className="summary-row block">
                          <span>Số tiền khách đưa</span>
                          <InputNumber
                           value={soTienKhachDua}
                           onChange={(e) => setSoTienKhachDua(Number(e.value ?? 0))}
                          ></InputNumber>
                        </div>
                      </div>
                      <div className="rightThree">
                        {itemBills.map((item, index) => (
                          <div key={index} className="radio-item">
                            <RadioButton
                              inputId={item}
                              name="selectedItem"
                              value={item}
                              onChange={(e) => setSelectedItem(e.value)}
                              checked={selectedItem === item}
                            />
                            <label htmlFor={item}>{item}</label>
                          </div>
                        ))}
                      </div>
                      <div className="rightFour">
                        <span className="label">Tiền thừa trả khách</span>
                        <span className="value">
                          {tienThua.toLocaleString()}
                        </span>
                      </div>
                      <div className="rightFive">
                        <span className="p-inputgroup-addon">
                          <i className="pi pi-pencil"></i>
                        </span>
                        <InputText
                          placeholder="Ghi chú đơn hàng"
                          value={ghiChuDonHang}
                          onChange={(e) => setGhiChuDonHang(e.target.value)}
                        />
                      </div>
                      
                        </div>
                      }
                      {isReturn && 
                      <div className="Return">
                        <div className="payment-summary">
                        <div className="summary-row madonhang">
                        <Dropdown
                          value={selectedChiNhanhData}
                          options={chiNhanhData}
                          optionLabel="label"
                          optionValue="value"
                          onChange={(e) => setSelectedChiNhanhData(e.value)}
                          placeholder="Tại chi nhánh"
                        />

                        <InputText
                        value={maTraHang}
                            placeholder="Mã phiếu trả được tạo tự động"
                            readOnly
                          />
                        </div>
                       <div className="summary-row">
                        <span className="label">
                          Tổng tiền trả hàng {"("} {tongSoLuongTraKhach.toLocaleString()} {")"}
                        </span>
                        <span className="value">{tongTatCa.toLocaleString()}</span>
                      </div>


                        <div className="summary-row giamgia">
                          <span className="label">Giảm giá</span>
                          <InputNumber
                            value={giamGia}
                            onChange={(e) => setGiamGia(Number(e.value ?? 0))}
                          ></InputNumber>
                        </div>
                        <div className="summary-row highlight">
                          <span className="label bold">Cần trả khách</span>
                          <span className="value bold green">
                            {tongKhachCanTra.toLocaleString()}
                          </span>
                        </div>
                        <div className="summary-row highlight cantrakhach">
                          <span className="label bold">
                            Tiền trả khách{" "}
                            <i
                              className="pi pi-credit-card"
                              style={{ color: "green", marginLeft: 4 }}
                            ></i>
                          </span>
                           <InputNumber
                           value={soTienKhachDua}
                           onChange={(e) => setSoTienKhachDua(Number(e.value ?? 0))}
                          ></InputNumber>
                        </div>
                      </div>
                      <div className="rightThree">
                        {itemBills.map((item, index) => (
                          <div key={index} className="radio-item">
                            <RadioButton
                              inputId={item}
                              name="selectedItem"
                              value={item}
                              onChange={(e) => setSelectedItem(e.value)}
                              checked={selectedItem === item}
                            />
                            <label htmlFor={item}>{item}</label>
                          </div>
                        ))}
                      </div>
                      <div className="rightFour">
                        <span className="label"> </span>
                        <span className="value">
                          {tienThua.toLocaleString()}
                        </span>
                      </div>
                      <div className="rightFive">
                        <span className="p-inputgroup-addon">
                          <i className="pi pi-pencil"></i>
                        </span>
                        <InputText
                          placeholder="Ghi chú đơn hàng"
                          value={ghiChuDonHang}
                          onChange={(e) => setGhiChuDonHang(e.target.value)}
                        />
                      </div>
                     
                      </div>
                      }
                     </div>
                      <div className="buttonPay">
                        {!isReturn && (
                        <Button
                          label="HOÀN THÀNH"
                          onClick={() => {
                            if (!selectedChiNhanhData || !selectedEmployee ) {
                              toast.current?.show({
                                severity: 'warn',
                                summary: 'Thiếu thông tin',
                                detail: 'Vui lòng chọn chi nhánh, nhân viên',
                                life: 3000,
                              });
                              return;
                            }

                            handleSaveAll(); // 👈 Đừng quên ngoặc ()
                          }}
                        />
                      )}


                        {isReturn && (
                          <Button label="TRẢ HÀNG" onClick={handleSaveReturn}></Button>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          }
        </div>
      )}
      <Toast ref={toast} />
    </div>
  );
}
