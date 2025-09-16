"use client";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { InputTextarea } from "primereact/inputtextarea";
import * as XLSX from "xlsx-js-style";
import React, { useState, useEffect, useRef } from "react";
import { SplitButton } from "primereact/splitbutton";
import { useSelector, useDispatch } from "react-redux";
import "@/styles/globals_admin.css"; // Import CSS riêng cho Admin
import { InputText } from "primereact/inputtext";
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
export default function Bill() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////
  const [selectedTime, setSelectedTime] = useState("today");

  const groupedTimes = [
    {
      label: "Theo ngày và tuần",
      items: [
        { label: "Hôm nay", value: "Hôm nay" },
        { label: "Hôm qua", value: "Hôm qua" },
        { label: "7 ngày qua", value: "7 ngày qua" },
      ],
    },
    {
      label: "Theo tháng và quý",
      items: [
        { label: "Tháng này", value: "Tháng này" },
        { label: "Tháng trước", value: "Tháng trước" },
        { label: "30 ngày qua", value: "30 ngày qua" },
      ],
    },
    {
      label: "Theo năm",
      items: [
        { label: "Năm nay", value: "Năm nay" },
        { label: "Năm trước", value: "Năm trước" },
      ],
    },
  ];
  const exportChiTietHoaDon = async () => {
    try {
      const hoaDonList = await axios.get("http://localhost:3000/api/hoadon");
      const hoaDons = hoaDonList.data.data || [];

      const allChiTietHoaDon = [];

      for (const hoaDon of hoaDons) {
        try {
          const chiTietRes = await axios.get(
            `http://localhost:3000/api/ChiTietHoaDon/HoaDon/${hoaDon.MaHoaDon}`
          );
          const chiTietList = chiTietRes.data.data || [];

          chiTietList.forEach((chiTiet) => {
            allChiTietHoaDon.push({
              "Mã hóa đơn": hoaDon.MaHoaDon,
              "Kênh thực hiện": chiTiet.KenhThucHien || "",
              "Mã sản phẩm": chiTiet.MaSanPham || "",
              "Số lượng sản phẩm KH mua":
                chiTiet.SoLuongDonKhachMuaVaSuDung || 0,
              "Mã dịch vụ": chiTiet.MaDichVu || "",
              "Số lượng dịch vụ KH mua":
                chiTiet.SoLuongDichVuKhachMuaVaSuDung || 0,
              "Trạng thái": chiTiet.TrangThai || "",
              "Ghi chú": chiTiet.GhiChu || "",
            });
          });
        } catch (err) {
          console.error(`Lỗi lấy chi tiết hóa đơn ${hoaDon.MaHoaDon}:`, err);
        }
      }

      const ws = XLSX.utils.json_to_sheet(allChiTietHoaDon);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "ChiTietHoaDon");

      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const filename = `DanhSachChiTietHoaDon_${timestamp}.xlsx`;

      saveAs(file, filename);
    } catch (error) {
      console.error("Lỗi khi export danh sách chi tiết hóa đơn:", error);
      alert("Không thể export danh sách chi tiết hóa đơn!");
    }
  };

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/hoadon");
      const data = response.data.data || [];

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách phiếu tổng quan hóa đơn!");
        return;
      }
      const chiNhanhList = await axios.get(
        "http://localhost:3000/api/chinhanh"
      ); // trả về [{MaChiNhanh, TenChiNhanh}]
      const nhanVienList = await axios.get(
        "http://localhost:3000/api/nhanvien"
      ); // trả về [{MaNhanVien, TenNhanVien}]

      const chiNhanhArray = chiNhanhList.data.data || []; // ← xử lý cẩn thận
      const nhanVienArray = nhanVienList.data.data || [];

      const mapChiNhanh = {};
      chiNhanhArray.forEach((cn) => {
        mapChiNhanh[cn.MaChiNhanh] = cn.TenChiNhanh;
      });

      const mapNhanVien = {};
      nhanVienArray.forEach((nv) => {
        mapNhanVien[String(nv.MaNhanVien)] = nv.TenNhanVien;
      });

      const exportData = data.map((item) => ({
        "Mã hóa đơn": item.MaHoaDon,
        "Thời gian tạo đơn": item.ThoiGianTaoDon,
        "Khách hàng": item.TenKhachHang,
        "Tiền hàng ban đầu": item.TienHangBanDau,
        "Giảm giá": item.GiamGia,
        "Tổng tiền sau giảm giá": item.TongTienSauGiamGia,
        "Số tiền khách đã thanh toán": item.SoTienKhachDaThanhToan,
        "Chi nhánh": mapChiNhanh[item.MaChiNhanh] || "Không rõ",
        "Người tạo phiếu":
          mapNhanVien[String(item.MaNguoiTaoPhieu)] || "Không rõ",
        "Phương thức thanh toán": item.PhuongThucThanhToan,
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Phiếu hóa đơn");

      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });

      // 🔥 Thêm ngày giờ hiện tại vào tên file
      const now = new Date();
      const timestamp = now.toISOString().replace(/[:.]/g, "-"); // "2025-05-31T14-30-15"
      const filename = `DanhSachTongQuanHoaDon_${timestamp}.xlsx`;

      saveAs(file, filename);
    } catch (error) {
      console.error("Lỗi khi tải danh sách phiếu tổng quan hóa đơn:", error);
      alert("Không thể tải danh sách phiếu tổng quan hóa đơn!");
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

  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [dataDtail, setDataDetail] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaHoaDon",
    "ThoiGianTaoDon",
    "MaKhachHang",
    "TongTienSauGiamGia",
    "PhuongThucThanhToan",
  ]);
  const [selectedColumn, setSelectedColumn] = useState([
    "MaChiTietHoaDon",
    "MaHoaDon",
    "KenhThucHien",
    "MaSanPham",
    "SoLuongDonKhachMuaVaSuDung",
    "MaDichVu",
    "SoLuongDichVuKhachMuaVaSuDung",
    "PhuongThucThanhToan",
    "GhiChu",
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null); // Lưu thông tin Hóa đơn

  const [expandedRows, setExpandedRows] = useState(null);
  const [customerData, setCustomerData] = useState([]);
  const [dataEmp, setDataEmp] = useState(null);
  const [commissionData, setCommissionData] = useState([]);
  const [dataProducts, setDataProducts] = useState(null);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  const items = [
    {
      label: "File tổng quan",
      icon: "pi pi-file-excel",
      command: () => {
        exportToExcel(); // chỉ cần gọi hàm
      },
    },
    {
      label: "File chi tiết",
      icon: "pi pi-file-excel",
      command: () => {
        exportChiTietHoaDon();
      },
    },
  ];
  const [dataDichVu, setDataDichVu] = useState([]);
  // 🟢 GỌI API LẤY DỮ LIỆU Hóa đơn
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/hoadon")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setDataProducts(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/khachhang")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCustomerData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setDataEmp(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setBrands(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/dichvu")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setDataDichVu(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);

  useEffect(() => {
    if (selectedProduct?.MaHoaDon) {
      axios
        .get(
          `http://localhost:3000/api/chitiethoadon/hoadon/${selectedProduct.MaHoaDon}`
        )
        .then((response) => {
          console.log("✅ Dữ liệu chi tiết hóa đơn:", response.data.data);
          setDataDetail(response.data.data);
        })
        .catch((error) => {
          console.error("❌ Lỗi khi gọi API chi tiết hóa đơn:", error);
        });
    } else {
      setDataDetail([]);
    }
  }, [selectedProduct]);

  console.log("State data trong component:", data);
  // BẢNG KHÓA NGOẠI
  // const enrichedProducts = data.map((product) => {
  //   const branch = brands.find(
  //     (br) => br.MaChiNhanh === product.MaChiNhanh
  //   );

  //   return {
  //     ...product,
  //     TenChiNhanh: branch ? branch.TenChiNhanh : "Khách lẻ",
  //   };

  // });

  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaHoaDon", header: "Mã hóa đơn" },
    { field: "ThoiGianTaoDon", header: "Thời gian tạo đơn" },
    { field: "MaKhachHang", header: "Khách hàng"},
    { field: "TienHangBanDau", header: "Tiền hàng ban đầu" },
    { field: "GiamGia", header: "Giảm giá" },
    { field: "TongTienSauGiamGia", header: "Tổng tiền sau giảm giá" },
    { field: "SoTienKhachDaThanhToan", header: "Số tiền khách đã thanh toán" },
    { field: "MaChiNhanh", header: "Mã chi nhánh" },
    { field: "MaNguoiTaoPhieu", header: "Mã người tạo phiếu" },
    { field: "PhuongThucThanhToan", header: "Phương thức thanh toán" },
    { field: "TrangThai", header: "Trạng thái đơn hàng" },
    { field: "TrangThaiThanhToan", header: "Trạng thái thanh toán" },
    { field: "GhiChu", header: "Ghi chú" },
  ];
  const columns = [
    { field: "MaChiTietHoaDon", header: "Mã chi tiết hóa đơn" },
    { field: "MaHoaDon", header: "Mã hóa đơn" },
    { field: "KenhThucHien", header: "Kênh thực hiện" },
    { field: "MaSanPham", header: "Mã sản phẩm", visible: true },
    {
      field: "SoLuongDonKhachMuaVaSuDung",
      header: "Số lượng sản phẩm",
      visible: true,
    },
    { field: "MaDichVu", header: "Mã dịch vụ", visible: false },
    {
      field: "SoLuongDichVuKhachMuaVaSuDung",
      header: "Số lượng dịch vụ",
      visible: false,
    },
    { field: "PhuongThucThanhToan", header: "Trạng thái" },
    { field: "GhiChu", header: "Ghi chú" },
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
  // Khai báo các state cho dữ liệu Hóa đơn
  const [hoaDonList, setHoaDonList] = useState([]);
  const [chiNhanh, setchiNhanh] = useState("Không xác định");

  // Hàm xóa Hóa đơn
  const handleDeleteProduct = async (MaHoaDon) => {
    if (!MaHoaDon) {
      alert("Vui lòng chọn Hóa đơn trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/hoadon/${MaHoaDon}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa Hóa đơn thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });

        // Cập nhật danh sách Hóa đơn
        setHoaDonList((prevList) =>
          prevList.filter((sp) => sp.MaHoaDon !== MaHoaDon)
        );
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa Hóa đơn:", error);
      alert("Có lỗi xảy ra khi xóa Hóa đơn!");
    }
  };
  const [nhanVienTao, setNhanVienTao] = useState("Không xác định");

  const [visible, setVisible] = useState(false); // Trạng thái hiển thị menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    branch: false,
    time: false,
    operation: true,
    purchase: true,
  });

  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
  const [searchBranchTerm, setSearchBranchTerm] = useState("");
  const [searchPurchaseTerm, setSearchPurchaseTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");

  const itemStatus = ["Tất cả", "Chuyển khoản", "Tiền mặt", "Thẻ"];
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    // { label: "Thẻ kho", icon: "pi pi-receipt" },
    // { label: "Tồn kho", icon: "pi pi-warehouse" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  console.log("Giá trị selectedProduct:", selectedProduct);
  console.log("MaHoaDon trước khi gửi API:", selectedProduct?.MaHoaDon);
  console.log("Kiểm tra brands:", brands);

  const filteredBranch = Array.isArray(brands)
    ? brands.filter(
        (category) =>
          (category.TenChiNhanh?.toLowerCase() || "").includes(
            searchBranchTerm.toLowerCase()
          ) ||
          (category.MaChiNhanh?.toLowerCase() || "").includes(
            searchBranchTerm.toLowerCase()
          )
      )
    : [];
 const suaGhiChuPhieuNhapHang = async (MaHoaDon, ghiChu) => {
    return axios.put(
      `http://localhost:3000/api/hoadon/${MaHoaDon}/ghichu`,
      {
        GhiChu: ghiChu,
      }
    );
  };
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const fetchDanhSachPhieuHoaDon = async () => {
    const res = await axios.get("http://localhost:3000/api/hoadon");
    setData(res.data.data); // hoặc tên state bạn dùng để render bảng
  };

  //#region HIỂN THỊ CHI TIẾT HÓA ĐƠN
  const RowExpansionTemplate = ({ data, dataNhanVien, onReload }) => {
    const [note, setNote] = useState(() => data.GhiChu || "");
    const [list, setList] = useState([]);
    console.log("Dữ liệu chi tiết hóa đơn:", list);

    useEffect(() => {
      setNote(data.GhiChu || "");
    }, [data.MaHoaDon]);

    const exportChiTietHoaDon = () => {
      if (!list || list.length === 0) {
        alert("Không có dữ liệu để xuất.");
        return;
      }
      // Column để hiển thị trạng thái xóa

      const today = new Date();
      const dateStr = today
        .toLocaleDateString("en-US")
        .split("/")
        .reverse()
        .join(""); // 31052025
      const fileName = `ChiTietHoaDon_${data.MaHoaDon}_${dateStr}.xlsx`;

      const worksheet = XLSX.utils.json_to_sheet(
        list.map((item, index) => ({
          STT: index + 1,
          "Mã sản phẩm": item.MaSanPham,
          "Tên sản phẩm": item.TenSanPham,
          "Số lượng SP mua": item.SoLuongDonKhachMuaVaSuDung,
          "Giá sản phẩm": item.GiaBan,
          "Mã dịch vụ": item.MaDichVu,
          "Tên sản phẩm": item.TenDichVu,
          "Giá dịch vụ": item.DonGiaDichVu,
          "Số lượng DV sử dụng": item.SoLuongDichVuKhachMuaVaSuDung,
        }))
      );

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "ChiTietHoaDon");

      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });
      const dataBlob = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(dataBlob, fileName);
    };
    
    useEffect(() => {
  if (
    !data.MaHoaDon ||
    !Array.isArray(dataDichVu) ||
    !Array.isArray(dataProducts) ||
    !Array.isArray(brands)
  )
    return;

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/ChiTietHoaDon/hoadon/${data.MaHoaDon}`
      );
      const chiTiet = Array.isArray(res.data.data) ? res.data.data : [];

      const maNhanVien = chiTiet[0]?.MaNguoiTaoPhieu;
      const nhanvienTaoPhieu = dataNhanVien.find(
        (nv) => String(nv.MaNhanVien) === String(maNhanVien)
      );

      const maChiNhanh = chiTiet[0]?.MaChiNhanh;
      const chiNhanh = brands.find(
        (b) => String(b.MaChiNhanh) === String(maChiNhanh)
      );

      const enriched = chiTiet.map((item) => {
        const sp = dataProducts.find(
          (sp) => sp.MaSanPham === item.MaSanPham
        );
        const dv = dataDichVu.find((dv) => dv.MaDichVu === item.MaDichVu);
        return {
          ...item,
          TenDichVu: dv?.TenDichVu || "",
          TenChiNhanh: chiNhanh?.TenChiNhanh || "Không xác định",
          TenNhanVien: nhanvienTaoPhieu?.TenNhanVien || "Không xác định",
          GiaBan: sp?.GiaBan || 0,
          DonGiaDichVu: dv?.DonGiaDichVu || 0,
          TenSanPham: sp?.TenSanPham || "-",
          GiaNhap: sp?.GiaNhap || "Không rõ",
        };
      });

      setList(enriched);
    } catch (err) {
      console.error("Lỗi khi gọi API chi tiết hóa đơn:", err);
    }
  };

  fetchData();
  console.log("brands:", brands);
console.log("dataProducts:", dataProducts);
console.log("dataDichVu:", dataDichVu);
console.log("dataNhanVien:", dataNhanVien);

}, [data.MaHoaDon, dataDichVu, dataProducts, brands, dataNhanVien]);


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
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã hóa đơn: </td>
                          <td>{data.MaHoaDon}</td>
                        </tr>
                        <tr>
                          <td>Thời gian tạo hóa đơn:</td>
                          <td>
                            {new Date(data.ThoiGianTaoDon).toLocaleString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                                hour12: false,
                                timeZone: "Asia/Ho_Chi_Minh",
                              }
                            )}
                          </td>
                        </tr>

                        <tr>
                          <td>Khách hàng: </td>
                          <td>{data.TenKhachHang || "Khách lẻ"}</td>
                        </tr>
                        <tr>
                          <td>Kênh bán hàng: </td>
                          <td>{data.KenhThucHien || "💁 Khách đến trực tiếp"}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Chi nhánh: </td>
                          <td>{list[0]?.TenChiNhanh || "Không xác định"}</td>
                        </tr>
                        <tr>
                          <td>Nhân viên tạo phiếu:</td>
                          <td>{list[0]?.TenNhanVien || "Không xác định"}</td>
                        </tr>
                        <tr>
                          <td>Ghi chú:</td>
                          <td>
                            <InputTextarea
                              style={{
                                fontFamily: "VNI-AVO",
                                fontSize: "13px",
                              }}
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              rows={3}
                              placeholder="Nhập ghi chú..."
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="cards_information-datatable">
                  <DataTable
                    value={list}
                    emptyMessage="Không có dữ liệu chi tiết."
                    dataKey="MaChiTietHoaDon"
                    paginator
                    rows={10}
                    expandedRows={expandedRows}
                    onRowToggle={(e) => setExpandedRows(e.data)}
                    responsiveLayout="scroll"
                    scrollable 
                  >
                    <Column
                      header="STT"
                      body={(rowData, options) => options.rowIndex + 1}
                    />
                    <Column
                      field="MaSanPham"
                      header="Mã hàng hóa"
                      body={(rowData) => rowData.MaSanPham || "-"}
                    />
                    <Column
                      field="TenSanPham"
                      header="Tên hàng hóa"
                      body={(rowData) => rowData.TenSanPham || "-"}
                    />
                    <Column
                      field="SoLuongDonKhachMuaVaSuDung"
                      header="Số lượng SP sử dụng"
                      body={(rowData) =>
                      rowData.SoLuongDonKhachMuaVaSuDung 
                      && Number(rowData.SoLuongDonKhachMuaVaSuDung) !== 0
                        ? new Intl.NumberFormat("en-US", {
                            minimumFractionDigits: 0,
                          }).format(rowData.SoLuongDonKhachMuaVaSuDung)
                        : "-"
                    }

                    />
                    <Column
                      field="GiaBan"
                      header="Giá bán"
                     body={(rowData) =>
                      rowData.GiaBan 
                      && Number(rowData.GiaBan) !== 0
                        ? new Intl.NumberFormat("en-US", {
                            minimumFractionDigits: 0,
                          }).format(rowData.GiaBan)
                        : "-"
                    }
                    />
                    <Column
                      field="MaDichVu"
                      header="Mã dịch vụ"
                      body={(rowData) => rowData.MaDichVu || "-"}
                    />
                    <Column
                      field="TenDichVu"
                      header="Tên dịch vụ"
                      body={(rowData) => rowData.TenDichVu || "-"}
                    />
                    <Column
                      field="DonGiaDichVu"
                      header="Đơn giá dịch vụ"
                      body={(rowData) =>
                      rowData.DonGiaDichVu 
                      && Number(rowData.DonGiaDichVu) !== 0
                        ? new Intl.NumberFormat("en-US", {
                            minimumFractionDigits: 0,
                          }).format(rowData.DonGiaDichVu)
                        : "-"
                    }
                    />
                    <Column
                      field="SoLuongDichVuKhachMuaVaSuDung"
                      header="Số lượng DV sử dụng"
                      body={(rowData) =>
                      rowData.SoLuongDichVuKhachMuaVaSuDung 
                      && Number(rowData.SoLuongDichVuKhachMuaVaSuDung) !== 0
                        ? new Intl.NumberFormat("en-US", {
                            minimumFractionDigits: 0,
                          }).format(rowData.SoLuongDichVuKhachMuaVaSuDung)
                        : "-"
                    }
                    />
                  </DataTable>

                  <div
                    className="summary-section"
                    style={{
                      marginTop: "20px",
                      marginRight: "20px",
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <table>
                      <tbody>
                        {list.length > 0 && (
                          <React.Fragment key="summary-row">
                            {(() => {
                              const tongSoMatHang = list.length;

                              const tongTienHang = list.reduce((sum, item) => {
                                const soLuong = item.MaSanPham
                                  ? Number(item.SoLuongDonKhachMuaVaSuDung || 0)
                                  : Number(item.SoLuongDichVuKhachMuaVaSuDung || 0);

                                const donGia = item.MaSanPham
                                  ? Number(item.GiaBan || 0)
                                  : Number(item.DonGiaDichVu || 0);

                                return sum + soLuong * donGia;
                              }, 0);

                              const giamGiaPhieuNhap = list.reduce(
                                (sum, i) => sum + Number(i.GiamGia || 0),
                                0
                              );
                              const canTraNCC = tongTienHang - giamGiaPhieuNhap;
                              const daTraNCC = list.reduce(
                                (sum, i) => sum + Number(i.SoTienKhachDaThanhToan || 0),
                                0
                              );


                              return (
                                <>
                                  <tr>
                                    <td>
                                      <strong>Tổng số mặt hàng</strong>
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "right",
                                        paddingLeft: "20px",
                                      }}
                                    >
                                      {tongSoMatHang}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <strong>Tổng tiền hàng</strong>
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "right",
                                        paddingLeft: "20px",
                                      }}
                                    >
                                      {tongTienHang.toLocaleString("en-US")}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <strong>Giảm giá hóa đơn</strong>
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "right",
                                        paddingLeft: "20px",
                                      }}
                                    >
                                      {giamGiaPhieuNhap.toLocaleString("en-US")}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <strong>Khách cần trả</strong>
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "right",
                                        paddingLeft: "20px",
                                      }}
                                    >
                                      {canTraNCC.toLocaleString("en-US")}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td><strong style={{ fontWeight: 'bold' }}>Khách đã trả</strong></td>
                                    <td style={{ textAlign: "right", paddingLeft: "20px" }}>
                                      {Number(data.SoTienKhachDaThanhToan || 0).toLocaleString("en-US")}
                                    </td>
                                  </tr>

                                </>
                              );
                            })()}
                          </React.Fragment>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="cards_information-bottom">
                  <Button
                    label="Lưu"
                    type="button"
                    icon="pi pi-save"
                    className="p-button-success"
                    onClick={async () => {
                      if (!data.MaHoaDon) {
                        alert("Chưa chọn phiếu hóa đơn!");
                        return;
                      }
                      try {
                        await suaGhiChuPhieuNhapHang(data.MaHoaDon, note);
                        toast.current?.show({
                          severity: "success",
                          summary: "Thành công",
                          detail: "Cập nhật phiếu hóa đơn thành công!",
                          life: 3000,
                        });

                        // Gọi lại hàm lấy danh sách để load lại dữ liệu ngay sau khi lưu
                        onReload(); // gọi hàm do bạn truyền từ cha xuống
                      } catch (error) {
                        toast.current?.show({
                          severity: "error",
                          summary: "Lỗi",
                          detail: error.response?.data.message || error.message,
                          life: 3000,
                        });
                      }
                    }}
                  />
          

                  <Button
                    label="In PDF"
                    icon="pi pi-print"
                    className="p-button-warning"
                    onClick={() => {
                      const printWindow = window.open("", "_blank");
                      const firstItem = list[0];
                      const formatNumber = (num) =>
                        Number(num).toLocaleString("en-US");
                      const htmlContent = `
                        <html>
                          <head>
                            <title>Chi tiết hóa đơn</title>
                            <style>
                              body { font-family: Arial, sans-serif; padding: 20px; }
                              table { width: 100%; border-collapse: collapse; }
                              th, td { border: 1px solid #333; padding: 8px; text-align: left; }
                            </style>
                          </head>
                          <body>
                            <h2>Chi tiết phiếu hóa đơn - ${
                              firstItem.MaHoaDon
                            }</h2>

                            <table>
                              <thead>
                                <tr>
                                  <th>STT</th>
                                  <th>Mã SP</th>
                                  <th>Tên SP</th>
                                  <th>Số lượng nhập</th>
                                  <th>Đơn giá</th>
                                  <th>Giảm giá</th>
                                  <th>Thành tiền</th>
                                </tr>
                              </thead>
                              <tbody>
                                ${list
                                  .map(
                                    (item, index) => `
                                  <tr>
                                    <td>${index + 1}</td>
                                    <td>${item.MaSanPham}</td>
                                    <td>${item.TenSanPham}</td>
                                    <td>${formatNumber(item.SoLuongNhap)}</td>
                                    <td>${formatNumber(item.DonGiaNhap)}</td>
                                    <td>${formatNumber(item.GiamGia)}</td>
                                    <td>${formatNumber(
                                      item.ThanhTien
                                    )}</td>                                  
                                  </tr>
                                `
                                  )
                                  .join("")}
                              </tbody>
                            </table>

                            <p>Chi nhánh: ${firstItem.TenChiNhanh}</p>
                            <p>Người tạo: ${firstItem.TenNhanVien}</p>
                            <p>Tổng số lượng hàng: ${formatNumber(
                              firstItem.TongSoLuong
                            )}</p>
                            <p>Tổng tiền hàng: ${formatNumber(
                              firstItem.TongTienHang
                            )}</p>
                            <p>Chiết khấu hóa đơn: ${formatNumber(
                              firstItem.GiamGiaPhieuNhap
                            )}</p>
                            <p>Số tiền đã trả NCC: ${formatNumber(
                              firstItem.TienDaTra
                            )}</p>
                            <p>Ghi chú: ${note}</p>
                          </body>
                        </html>
                      `;
                      printWindow.document.write(htmlContent);
                      printWindow.document.close();
                      printWindow.focus();
                      printWindow.print();
                      // Optionally: printWindow.close(); // nếu muốn tự đóng
                    }}
                  />
                  <Button
                    className="button stop"
                    icon="pi pi-download"
                    type="button"
                    onClick={exportChiTietHoaDon}
                  >
                    Xuất file
                  </Button>
                  <Button
                    className="button delete"
                    type="button"
                    icon="pi pi-trash"
                    onClick={async () => {
                      if (!data.MaHoaDon) {
                        toast.current?.show({
                          severity: "warn",
                          summary: "Thiếu thông tin",
                          detail: "Vui lòng chọn phiếu hóa đơn trước khi xóa!",
                          life: 3000,
                        });
                        return;
                      }

                      const confirmed = confirm(
                        "Bạn có chắc chắn muốn hủy bỏ phiếu này?"
                      );
                      if (!confirmed) return;

                      try {
                        const response = await axios.delete(
                          `http://localhost:3000/api/hoadon/${data.MaHoaDon}`
                        );

                        if (response.status === 200) {
                          toast.current?.show({
                            severity: "success",
                            summary: "Thành công",
                            detail: "Xóa phiếu hóa đơn thành công!",
                            life: 3000,
                          });

                          // Reload lại dữ liệu
                          onReload?.();
                        }
                      } catch (error) {
                        console.error("❌ Lỗi khi xóa phiếu hóa đơn:", error);
                        toast.current?.show({
                          severity: "error",
                          summary: "Lỗi",
                          detail:
                            error.response?.data?.message ||
                            "Đã có lỗi xảy ra khi xóa.",
                          life: 4000,
                        });
                      }
                    }}
                  >
                    Hủy bỏ
                  </Button>
                </div>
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
  const getDateRange = (selectedTimeRange) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let from = null;
    let to = null;

    switch (selectedTimeRange) {
      case "Hôm nay":
        from = today;
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Hôm qua":
        from = new Date(today);
        from.setDate(from.getDate() - 1);
        to = new Date(today);
        break;

      case "7 ngày qua":
        from = new Date(today);
        from.setDate(from.getDate() - 6);
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Tháng này":
        from = new Date(now.getFullYear(), now.getMonth(), 1);
        to = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;

      case "Tháng trước":
        from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        to = new Date(now.getFullYear(), now.getMonth(), 1);
        break;

      case "30 ngày qua":
        from = new Date(today);
        from.setDate(from.getDate() - 29);
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Năm nay":
        from = new Date(now.getFullYear(), 0, 1);
        to = new Date(now.getFullYear() + 1, 0, 1);
        break;

      case "Năm trước":
        from = new Date(now.getFullYear() - 1, 0, 1);
        to = new Date(now.getFullYear(), 0, 1);
        break;

      default:
        return null;
    }

    return { from, to };
  };
  const filteredProducts = data.filter((bill) => {
    const MaHoaDon = (bill.MaHoaDon || "").toLowerCase();
    const MaSanPham = (bill.MaSanPham || "").toLowerCase();
    const maNhanVien = (bill.MaNhanVien || "").toLowerCase();
    const tenSanPham = (bill.TenSanPham || "").toLowerCase();
    const tenNhanVien = (bill.TenNhanVien || "").toLowerCase();
    const lowerSearchTerm = (searchTerm || "").toLowerCase();
    const matchesAnySearchTerm =
      MaHoaDon.includes(lowerSearchTerm) ||
      MaSanPham.includes(lowerSearchTerm) ||
      maNhanVien.includes(lowerSearchTerm) ||
      tenSanPham.includes(lowerSearchTerm) ||
      tenNhanVien.includes(lowerSearchTerm);

    // 2. Điều kiện tìm kiếm theo danh mục
    const matchesCategory =
      searchBranchTerm === "" ||
      (bill.TenChiNhanh || "")
        .toLowerCase()
        .includes(searchBranchTerm.toLowerCase()) ||
      (bill.MaChiNhanh || "")
        .toLowerCase()
        .includes(searchBranchTerm.toLowerCase());

    // 4. Điều kiện lọc theo trạng thái Hóa đơn
    const matchesStatusFilter = (() => {
      switch (selectedStatus) {
        case "Chuyển khoản":
          return bill.PhuongThucThanhToan === "Chuyển khoản";
        case "Tiền mặt":
          return bill.PhuongThucThanhToan === "Tiền mặt";
        case "Thẻ":
          return bill.PhuongThucThanhToan === "Thẻ";
        default:
          return true;
      }
    })();

    const range = getDateRange(selectedTimeRange);
    const matchesTimeRange = (() => {
      if (!range) return true; // Nếu không có bộ lọc thời gian nào được chọn
      const time = new Date(bill.ThoiGianTaoDon);
      return time >= range.from && time < range.to;
    })();
    // // 4. Điều kiện lọc theo brand Hóa đơn
    // const matchesBrand = NhanHieuXuatXu ? product.ThuongHieu === NhanHieuXuatXu : true;

    // 6. Trả về true nếu tất cả điều kiện đều đúng
    return (
      matchesAnySearchTerm &&
      matchesCategory &&
      matchesStatusFilter &&
      matchesTimeRange
    );
  });

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchProducts();
    }
  };
  console.log("selectedProduct:", selectedProduct);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Product">
        <div className="product_left">
          <div className="product search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã hóa đơn"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="product groupProduct">
            <div className="productTitle">
              <div className="leftT">
                <h3>Chi nhánh</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.branch
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  }
                  onClick={() => toggleMenu("branch")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText
                placeholder="Tìm kiếm chi nhánh..."
                value={searchBranchTerm}
                onChange={(e) => setSearchBranchTerm(e.target.value)}
              />
            </div>
            <div className="menuGroupCategory">
              {/* Menu với animation */}
              {visibleSections.branch && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                  className="menuGroupCategory"
                  style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
                >
                  {filteredBranch.map((item, index) => (
                    <li
                      key={item.MaChiNhanh}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        position: "relative",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <a
                        href="#"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          width: "100%",
                        }}
                        onClick={(e) => {
                          e.preventDefault(); // Để không bị nhảy trang
                          setSearchBranchTerm(item.TenChiNhanh); // hoặc item.MaChiNhanh nếu thích lọc theo mã
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            flexGrow: 1,
                          }}
                          className="leftCate"
                        >
                          <div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="24px"
                              viewBox="0 -960 960 960"
                              width="24px"
                              fill="#5f6368"
                              style={{ marginRight: "8px" }}
                            >
                              <path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z" />
                            </svg>
                          </div>
                          <div>
                            <span>{item.TenChiNhanh}</span>
                          </div>
                        </div>
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>
          </div>
          <div className="inventory time">
            <div className="inventoryTitle">
              <div className="leftT">
                <h3>Thời gian</h3>
              </div>
            </div>

            <div className="menuGroupBrand">
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                className="menuGroupCategory"
                style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {/* Radio + Dropdown */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Dropdown
                      value={selectedTime}
                      onChange={(e) => {
                        setSelectedTime(e.value);
                        setSelectedTimeRange(e.value); // đồng bộ để lọc
                      }}
                      options={groupedTimes}
                      optionLabel="label"
                      optionGroupLabel="label"
                      optionGroupChildren="items"
                      placeholder="Thời gian lọc"
                    />
                  </div>
                </div>
              </motion.ul>
            </div>
          </div>
          <div className="product status">
            <div className="productTitle">
              <div className="leftT">
                <h3>Phương thức</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.operation
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("operation")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupStatus">
              {visibleSections.operation && (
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
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Hóa đơn</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    window.location.href =
                      "http://localhost:3001/cashier/banhang";
                  }}
                ></Button>{" "}
              </div>

              <div className="button export">
                <Toast ref={toast}></Toast>
                <SplitButton
                  label="Xuất file"
                  icon="pi pi-check"
                  dropdownIcon="pi pi-cog"
                  model={items}
                />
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
          <Menu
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
                  value={filteredProducts}
                  paginator
                  rows={10}
                  emptyMessage="Không có dữ liệu để hiển thị"
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={(rowData) => (
                    <RowExpansionTemplate
                      data={rowData}
                      dataNhanVien={dataEmp}
                      dataSanPham={dataProducts}
                      onReload={fetchDanhSachPhieuHoaDon}
                    />
                  )}
                  selection={selectedProduct} // 👈 THÊM
                  onSelectionChange={(e) => {
                    console.log("✅ Bạn đã chọn hóa đơn:", e.value);
                    setSelectedProduct(e.value); // 👈 BẮT BUỘC
                  }}
                  selectionMode="single" // 👈 THÊM
                  dataKey="MaHoaDon"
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
                        body={(rowData) => {
                          if (col.field === "MaChiNhanh") {
                            const cn = brands.find(b => b.MaChiNhanh === rowData.MaChiNhanh);
                            return cn?.TenChiNhanh || "-";
                          }
                          if (col.field === "MaNguoiTaoPhieu") {
                            const nv = dataEmp.find(e => e.MaNhanVien === rowData.MaNguoiTaoPhieu);
                            return nv?.TenNhanVien || "-";
                          }
                          if (col.field === "MaKhachHang") {
                            const kh = customerData.find(k => k.MaKhachHang === rowData.MaKhachHang);
                            return kh?.TenKhachHang || "Khách lẻ";
                          }
                          return rowData[col.field]; // mặc định trả về giá trị gốc
                        }}
                      />
                    ))}
                </DataTable>
              </div>
            </div>
          </div>
        </div>
        {/* Thêm Toast component */}
        <Toast ref={toast} />
      </div>
    </motion.div>
  );
}
