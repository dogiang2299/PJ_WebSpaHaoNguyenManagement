"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import dayjs from "dayjs";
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
const employees = [
  { id: "NV0001", name: "Nguyễn Văn A" },
  { id: "NV0002", name: "Trần Thị B" },
];

const weekDays = [
  { label: "Thứ 2", date: "7/4" },
  { label: "Thứ 3", date: "8/4" },
  { label: "Thứ 4", date: "9/4" },
  { label: "Thứ 5", date: "10/4" },
  { label: "Thứ 6", date: "11/4" },
  { label: "Thứ 7", date: "12/4" },
  { label: "CN", date: "13/4" },
];
const LOAI_HINH_OPTIONS = [
  { label: "Thực hiện dịch vụ", value: "thuc_hien_dv" },
  { label: "Tư vấn bán hàng", value: "tu_van_bh" }
];
export default function CashBook() {
  const [openCell, setOpenCell] = useState(null); // cell được mở form
  const [formData, setFormData] = useState({
    shiftName: "",
    startTime: "",
    endTime: "",
  });

  const handleOpenForm = (empId, dayIndex) => {
    setOpenCell({ empId, dayIndex });
    setFormData({ shiftName: "", startTime: "", endTime: "" });
  };

  const handleCloseForm = () => setOpenCell(null);

  const handleSave = () => {
    console.log("Dữ liệu lưu:", formData, openCell);
    handleCloseForm();
  };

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
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [commissionData, setCommissionData] = useState([]);
  const [selectedCommission, setSelectedCommission] = useState(null);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
        const uniqueBrands = [
          ...new Map(
            response.data.data.map((item) => [item.NhanHieuXuatXu, item])
          ).values(),
        ];
        setBrands(uniqueBrands);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/danhmucnhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCategoryData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/danhmucnhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCategoryData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/hoahong")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCommissionData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
  // BẢNG KHÓA NGOẠI
  const enrichedCashBooks = data.map((product) => {
    const category = categoryData.find(
      (cat) => cat.MaDanhMucNhanVien === product.MaDanhMucNhanVien
    );

    return {
      ...product,
      TenDanhMucNhanVien: category
        ? category.TenDanhMucNhanVien
        : "Không xác định",
    };
  });

  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaNhanVien", header: "Mã phiếu" },
    { field: "HinhAnhNhanVien", header: "Thời gian" },
    { field: "TenNhanVien", header: "Loại thu chi" },
    { field: "GioiTinh", header: "Người nộp/nhận" },
    { field: "NgaySinh", header: "Mã người nộp/nhận" },
    { field: "SDT", header: "SDT người nộp/nhận" },
    { field: "Email", header: "Giá trị" },
    { field: "Facebook", header: "Tài khoản tạo" },
    { field: "DiaChi", header: "Chi nhánh" },
    { field: "KhuVuc", header: "Số tài khoản" },
    { field: "PhuongXa", header: "Loại sổ quỹ" },
    { field: "ChiNhanhLamViec", header: "Trạng thái" },
    { field: "ChiNhanhTraLuong", header: "Ghi chú" },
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

  // Hàm xóa nhân viên
  const handleDeleteCashBook = async (MaNhanVien) => {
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
  const handleSaveCashBook = async () => {
    const MaNhanVien = selectedCashBook?.MaNhanVien;
    const TenNhanVien = selectedCashBook?.TenNhanVien;
    const HinhAnhNhanVien = selectedCashBook?.HinhAnhNhanVien;
    const SDT = selectedCashBook?.SDT;
    const ChiNhanhLamViec = selectedCashBook?.ChiNhanhLamViec;
    const ChiNhanhTraLuong = selectedCashBook?.ChiNhanhTraLuong;
    const NgayBatDauLamViec = selectedCashBook?.NgayBatDauLamViec;
    const TaiKhoanDangNhap = selectedCashBook?.TaiKhoanDangNhap;
    const GhiChu = selectedCashBook?.GhiChu;
    const SoCMND = selectedCashBook?.SoCMND;
    const GioiTinh = selectedCashBook?.GioiTinh;
    const NgaySinh = selectedCashBook?.NgaySinh;
    const DiaChi = selectedCashBook?.DiaChi;
    const KhuVuc = selectedCashBook?.KhuVuc;
    const PhuongXa = selectedCashBook?.PhuongXa;
    const Email = selectedCashBook?.Email;
    const Facebook = selectedCashBook?.Facebook;
    const MaBacLuong = selectedCashBook?.MaBacLuong;
    const MaThuong = selectedCashBook?.MaThuong;
    const MaHoaHong = selectedCashBook?.MaHoaHong;
    const MaPhuCap = selectedCashBook?.MaPhuCap;
    const MaGiamTru = selectedCashBook?.MaGiamTru;

    console.log("📌 Giá trị MaNhanVien trước khi gửi API:", MaNhanVien);
    console.log("📌 Giá trị của TenNhanVien trước khi gửi:", TenNhanVien);
    console.log(
      "📌 Giá trị của HinhAnhNhanVien trước khi gửi:",
      HinhAnhNhanVien
    );
    console.log("📌 Giá trị của GiaNhap trước khi gửi:", GiaNhap);
    console.log("📌 Giá trị của GiaBan trước khi gửi:", GiaBan);
    console.log(
      "📌 Giá trị của GiaUuDaiThuongMai trước khi gửi:",
      GiaUuDaiThuongMai
    );
    console.log("📌 Giá trị của SoLuongTonKho trước khi gửi:", SoLuongTonKho);
    console.log(
      "📌 Giá trị của TrongLuongNhanVien trước khi gửi:",
      TrongLuongNhanVien
    );
    console.log("📌 Giá trị của NhanHieuXuatXu trước khi gửi:", NhanHieuXuatXu);
    console.log("📌 Giá trị của MaHoaHong trước khi gửi:", MaHoaHong);
    console.log("📌 Giá trị của MoTaNhanVien trước khi gửi:", MoTaNhanVien);
    console.log(
      "📌 Giá trị của MaDanhMucNhanVien trước khi gửi:",
      MaDanhMucNhanVien
    );
    console.log("📌 Giá trị của GhiChu trước khi gửi:", GhiChu);
    console.log(
      "📌 Giá trị của DinhMucTonItNhat trước khi gửi:",
      DinhMucTonItNhat
    );
    console.log(
      "📌 Giá trị của DinhMucTonNhieuNhat trước khi gửi:",
      DinhMucTonNhieuNhat
    );
    console.log("📌 Giá trị của DonViNhanVien trước khi gửi:", DonViNhanVien);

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
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    category: false,
    inventory: false,
    brand: false,
    status: false,
  });

  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");
  const itemInventory = [
    "Tất cả",
    "Dưới định mức tồn ít nhất",
    "Vượt định mức tồn nhiều nhất",
    "Còn nhân viên",
    "Hết nhân viên",
  ];
  const filteredCategory = categoryData.filter(
    (category) =>
      (category.TenDanhMucNhanVien?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      ) ||
      (category.MaDanhMucNhanVien?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      )
  );
  const itemStatus = [
    "Tất cả",
    "Hàng đang kinh doanh",
    "Hàng ngừng kinh doanh",
  ];
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Tiền mặt"},
    { label: "Ngân hàng"},
    { label: "Tổng quỹ"}
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedCashBook, setSelectedCashBook] = useState(null); // Lưu thông tin nhân viên
  console.log("Giá trị selectedCashBook:", selectedCashBook);
  console.log("Mã nhân viên trước khi gửi API:", selectedCashBook?.MaNhanVien);

  const handleAddCashBook = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
    setSelectedCashBook(null); // Xóa dữ liệu cũ
    setIsVisible(true); // Mở form
  };

  const handleEditCashBook = (product) => {
    console.log("Sổ quỹ tiền mặt được chọn:", product); // Kiểm tra product có dữ liệu chưa
    setFormMode("edit");
    setSelectedCashBook(product);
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
                    <div className="picSub">
                      <Image
                        src="https://primefaces.org/cdn/primereact/images/galleria/galleria10.jpg"
                        alt="Image"
                        width="60"
                        preview
                      />
                      <Image
                        src="https://primefaces.org/cdn/primereact/images/galleria/galleria10.jpg"
                        alt="Image"
                        width="60"
                        preview
                      />
                      <Image
                        src="https://primefaces.org/cdn/primereact/images/galleria/galleria10.jpg"
                        alt="Image"
                        width="60"
                        preview
                      />
                      <Image
                        src="https://primefaces.org/cdn/primereact/images/galleria/galleria10.jpg"
                        alt="Image"
                        width="60"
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
                          <td>Danh mục nhân viên: </td>
                          <td>{data.MaDanhMucNhanVien}</td>
                        </tr>
                        <tr>
                          <td>Thương hiệu: </td>
                          <td>{data.NhanHieuXuatXu}</td>
                        </tr>
                        <tr>
                          <td>Giá bán: </td>
                          <td>{data.GiaBan}</td>
                        </tr>
                        <tr>
                          <td>Giá vốn: </td>
                          <td>{data.GiaNhap}</td>
                        </tr>
                        <tr>
                          <td>Trọng lượng: </td>
                          <td>{data.TrongLuongNhanVien}</td>
                        </tr>
                        <tr>
                          <td>Định mức tồn nhân viên: </td>
                          <td>
                            {data.DinhMucTonItNhat} &gt;{" "}
                            {data.DinhMucTonNhieuNhat}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--notedesc">
                    <div className="desc">
                      <p>Mô tả nhân viên: {data.MoTaNhanVien}</p>
                    </div>
                    <div className="note">
                      <p>Ghi chú: {data.GhiChu}</p>
                    </div>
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
                      handleEditCashBook(data);
                    }}
                  >
                    Cập nhật
                  </Button>
                  <Button className="button stop" icon="pi pi-stop">
                    Ngừng kinh doanh
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteCashBook(data.MaNhanVien)}
                  >
                    Xóa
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
  const filteredCashBooks = enrichedCashBooks.filter((product) => {
    // 1. Điều kiện tìm kiếm từ khóa tên, mã,
    const matchesSearchTerm = [
      product.TenNhanVien || "",
      product.MaNhanVien || "",
      product.TenDanhMucNhanVien || "",
      product.MaDanhMucNhanVien || "",
    ].some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()));

    // 2. Điều kiện tìm kiếm theo
    const matchesCategory =
      searchCategoryTerm === "" ||
      (product.TenDanhMucNhanVien || "")
        .toLowerCase()
        .includes(searchCategoryTerm.toLowerCase()) ||
      (product.MaDanhMucNhanVien || "")
        .toLowerCase()
        .includes(searchCategoryTerm.toLowerCase());

    // 3. Điều kiện lọc theo tồn kho (radio button)
    const matchesInventoryFilter = (() => {
      switch (selectedItem) {
        case "Dưới định mức tồn ít nhất":
          return product.DinhMucTonItNhat < 5;
        case "Vượt định mức tồn nhiều nhất":
          return product.DinhMucTonNhieuNhat > 100;
        case "Còn nhân viên":
          return product.SoLuongTonKho > 0;
        case "Hết nhân viên":
          return product.SoLuongTonKho === 0;
        default:
          return true; // "Tất cả" hoặc không chọn
      }
    })();

    // 4. Điều kiện lọc theo trạng thái nhân viên
    const matchesStatusFilter = (() => {
      switch (selectedStatus) {
        case "Hàng đang kinh doanh":
          return product.TrangThai === "Hàng đang kinh doanh";
        case "Hàng ngừng kinh doanh":
          return product.TrangThai === "Hàng ngừng kinh doanh";
        default:
          return true;
      }
    })();
    // // 4. Điều kiện lọc theo brand nhân viên
    // const matchesBrand = NhanHieuXuatXu ? product.ThuongHieu === NhanHieuXuatXu : true;

    // 6. Trả về true nếu tất cả điều kiện đều đúng
    return (
      matchesSearchTerm &&
      matchesCategory &&
      matchesInventoryFilter &&
      matchesStatusFilter
    );
  });

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchCashBooks();
    }
  };

  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="CashBook">
        <div className="tabMenuWithCashbook">
        <TabMenu
            model={tabMenu}
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
        />
        {activeIndex === 0 && (
            <div className="product_left">
            <div className="product search">
              <h3>Tìm kiếm</h3>
              <InputText
                placeholder="Tìm theo mã phiếu"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <InputText
                placeholder="Ghi chú"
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
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
  
                  <Button
                    icon={
                      visibleSections.status
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("status")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
  
              <div className="menuGroupStatus">
                {visibleSections.status && (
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
            <div className="product groupCashBook">
              <div className="productTitle">
                <div className="leftT">
                  <h3>Phòng ban</h3>
                </div>
                <div className="rightT">
                  <Button
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
                  <Button
                    icon={
                      visibleSections.category
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("category")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
                </span>
                <InputText
                  placeholder="Tìm kiếm ..."
                  value={searchCategoryTerm}
                  onChange={(e) => setSearchCategoryTerm(e.target.value)}
                />
              </div>
              <div className="menuGroupCategory">
                {/* Menu với animation */}
                {visibleSections.category && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                    className="menuGroupCategory"
                    style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
                  >
                    {filteredCategory.map((item, index) => (
                      <li
                        key={item.MaDanhMucNhanVien}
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
                              <span>{item.TenDanhMucNhanVien}</span>
                            </div>
                          </div>
                          <div className="rightCate">
                            {hoveredIndex === index && (
                              <Button
                                icon="pi pi-pencil"
                                style={{
                                  padding: "5px",
                                  position: "absolute",
                                  right: "10px",
                                  top: "50%",
                                  transform: "translateY(-50%)",
                                }}
                              />
                            )}
                          </div>
                        </a>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>
            </div>
           
            <div className="product status">
              <div className="productTitle">
                <div className="leftT">
                  <h3>Chức danh</h3>
                </div>
                <div className="rightT">
                  <Button
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
  
                  <Button
                    icon={
                      visibleSections.status
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("status")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
  
              <div className="menuGroupStatus">
                {visibleSections.status && (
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
                      {itemInventory.map((item, index) => (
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
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.value)}
                      options={brands} // Giả sử đây là danh sách các thương hiệu
                      optionValue="MaNhanVien" // Đây có thể là mã nhân viên hoặc ID của thương hiệu
                      optionLabel="NhanHieuXuatXu" // Hiển thị tên thương hiệu trong dropdown
                      placeholder="Lựa chọn thương hiệu"
                      className="selectBrand"
                    />
                  </motion.ul>
                )}
              </div>
            </div>
          </div>
        )}
        {activeIndex === 1 && (
            <div className="product_left">
          <div className="product search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Tìm theo mã phiếu"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="product account">
            <h3>Tài khoản</h3>
           <Dropdown placeholder="Chọn tài khoản"></Dropdown>
          </div>
          <div className="product status">
            <div className="productTitle">
              <div className="leftT">
                <h3>Trạng thái</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.status
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("status")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupStatus">
              {visibleSections.status && (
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
          <div className="product time">
            <div className="productTitle">
              <div className="leftT">
                <h3>Thời gian</h3>
              </div>
              <div className="rightT">
                

                <Button
                  icon={
                    visibleSections.status
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("status")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupStatus">
              {visibleSections.status && (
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
                <h3>Tài khoản tạo</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>
          <div className="product employee">
            <div className="productTitle">
              <div className="leftT">
                <h3>Nhân viên</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>
          <div className="product nguoinop_nhan">
            <div className="productTitle">
              <div className="leftT">
                <h3>Nhân viên</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>
          <div className="product loaithuchi">
            <div className="productTitle">
              <div className="leftT">
                <h3>Nhân viên</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>
          <div className="product loaichungtu">
            <div className="productTitle">
              <div className="leftT">
                <h3>Nhân viên</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>
          <div className="product ketquakinhdoanh">
            <div className="productTitle">
              <div className="leftT">
                <h3>Nhân viên</h3>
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
                    {itemInventory.map((item, index) => (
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
                </motion.div>
              )}
            </div>
          </div>

        </div>
        )}
        {activeIndex === 2 && (
            <div className="product_left">
            <div className="product search">
              <h3>Tìm kiếm</h3>
              <InputText
                placeholder="Tìm theo mã phiếu"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <InputText
                placeholder="Ghi chú"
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
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
  
                  <Button
                    icon={
                      visibleSections.status
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("status")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
  
              <div className="menuGroupStatus">
                {visibleSections.status && (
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
            <div className="product groupCashBook">
              <div className="productTitle">
                <div className="leftT">
                  <h3>Phòng ban</h3>
                </div>
                <div className="rightT">
                  <Button
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
                  <Button
                    icon={
                      visibleSections.category
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("category")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
                </span>
                <InputText
                  placeholder="Tìm kiếm ..."
                  value={searchCategoryTerm}
                  onChange={(e) => setSearchCategoryTerm(e.target.value)}
                />
              </div>
              <div className="menuGroupCategory">
                {/* Menu với animation */}
                {visibleSections.category && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                    className="menuGroupCategory"
                    style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
                  >
                    {filteredCategory.map((item, index) => (
                      <li
                        key={item.MaDanhMucNhanVien}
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
                              <span>{item.TenDanhMucNhanVien}</span>
                            </div>
                          </div>
                          <div className="rightCate">
                            {hoveredIndex === index && (
                              <Button
                                icon="pi pi-pencil"
                                style={{
                                  padding: "5px",
                                  position: "absolute",
                                  right: "10px",
                                  top: "50%",
                                  transform: "translateY(-50%)",
                                }}
                              />
                            )}
                          </div>
                        </a>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>
            </div>
           
            <div className="product status">
              <div className="productTitle">
                <div className="leftT">
                  <h3>Chức danh</h3>
                </div>
                <div className="rightT">
                  <Button
                    icon="pi pi-plus"
                    onClick={() => {
                      setIsVisibles(true);
                    }}
                  ></Button>
  
                  <Button
                    icon={
                      visibleSections.status
                        ? "pi pi-chevron-up"
                        : "pi pi-chevron-down"
                    } // Dấu mũi tên lên/xuống
                    onClick={() => toggleMenu("status")}
                    className="p-button-rounded p-button-info"
                  />
                </div>
              </div>
  
              <div className="menuGroupStatus">
                {visibleSections.status && (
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
                      {itemInventory.map((item, index) => (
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
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.value)}
                      options={brands} // Giả sử đây là danh sách các thương hiệu
                      optionValue="MaNhanVien" // Đây có thể là mã nhân viên hoặc ID của thương hiệu
                      optionLabel="NhanHieuXuatXu" // Hiển thị tên thương hiệu trong dropdown
                      placeholder="Lựa chọn thương hiệu"
                      className="selectBrand"
                    />
                  </motion.ul>
                )}
              </div>
            </div>
          </div>
        )}
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Sổ quỹ tiền mặt</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddCashBook();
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
                  value={filteredCashBooks}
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
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="infCashBook">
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
                                    value={selectedCashBook?.MaNhanVien ?? ""}
                                    readOnly
                                  />
                                </div>
                                <div className="pro">
                                  <label>Tên nhân viên</label>
                                  <InputText
                                    placeholder="Tên nhân viên"
                                    id="TenNhanVien"
                                    value={selectedCashBook?.TenNhanVien ?? ""}
                                    onChange={(e) =>
                                      setSelectedCashBook({
                                        ...selectedCashBook,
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
                                    value={selectedCashBook?.SDT ?? ""}
                                  />
                                </div>
                                <div className="pro">
                                  <label>Chi nhánh trả lương</label>
                                  <Dropdown
                                    value={selectedCashBook?.MaChiNhanh}
                                    onChange={(e) =>
                                      setSelectedCashBook((prev) => ({
                                        ...prev,
                                        MaChiNhanh: e.value,
                                      }))
                                    }
                                    options={categoryData}
                                    optionValue="MaChiNhanh"
                                    optionLabel="TenChiNhanh"
                                    placeholder="Chọn chi nhánh trả lương"
                                  />
                                </div>
                              </div>
                              <div className="pro">
                                <label>Chi nhánh làm việc</label>
                                <Dropdown
                                  value={selectedCashBook?.MaChiNhanh}
                                  onChange={(e) =>
                                    setSelectedCashBook((prev) => ({
                                      ...prev,
                                      MaChiNhanh: e.value,
                                    }))
                                  }
                                  options={categoryData}
                                  optionValue="MaChiNhanh"
                                  optionLabel="TenMaChiNhanh"
                                  placeholder="Chọn chi nhánh làm việc"
                                />
                              </div>
                              </div>
                              <Button
                                className="isVisButton"
                                type="button"
                                label={isVisibleMoreInformation ? "Ẩn thông tin ˅" : "Thêm thông tin ^"}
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
                                      <Calendar id="buttondisplay" value={date} onChange={(e) => setDate(e.value)} showIcon />
                                      </div>
                                      <div className="pro">
                                      <label>Chọn chức danh</label>
                                      <div className="addButtonPro">
                                      <Dropdown
                                        value={selectedCashBook?.MaChiNhanh}
                                        onChange={(e) =>
                                          setSelectedCashBook((prev) => ({
                                            ...prev,
                                            MaChiNhanh: e.value,
                                          }))
                                        }
                                        options={categoryData}
                                        optionValue="MaChiNhanh"
                                        optionLabel="TenChiNhanh"
                                        placeholder="Chọn chức danh"
                                      />
                                      <Button icon="pi pi-plus"></Button>
                                      </div>
                                      
                                      </div>
                                    </div>
                                    <div className="pros">
                                      <div className="pro">
                                      <label>Chọn phòng ban</label>
                                      <div className="addButtonPro">
                                        <Dropdown
                                          value={selectedCashBook?.MaChiNhanh}
                                          onChange={(e) =>
                                            setSelectedCashBook((prev) => ({
                                              ...prev,
                                              MaChiNhanh: e.value,
                                            }))
                                          }
                                          options={categoryData}
                                          optionValue="MaChiNhanh"
                                          optionLabel="TenChiNhanh"
                                          placeholder="Chọn chi nhánh trả lương"
                                        />
                                        <Button icon="pi pi-plus"></Button>
                                      </div>
                                        
                                      </div>
                                      <div className="pro">
                                        <label>Tài khoản đăng nhập</label>
                                        <div className="addButtonPro">
                                        <Dropdown
                                          value={selectedCashBook?.MaChiNhanh}
                                          onChange={(e) =>
                                            setSelectedCashBook((prev) => ({
                                              ...prev,
                                              MaChiNhanh: e.value,
                                            }))
                                          }
                                          options={categoryData}
                                          optionValue="MaChiNhanh"
                                          optionLabel="TenChiNhanh"
                                          placeholder="Chọn chi nhánh trả lương"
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
                                          value={selectedCashBook?.GhiChu ?? ""}
                                          onChange={(e) =>
                                            setSelectedCashBook({
                                              ...selectedCashBook,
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
                                          value={selectedCashBook?.MaNhanVien ?? ""}
                                          readOnly
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Ngày sinh: </label>
                                      <Calendar id="buttondisplay" value={date} onChange={(e) => setDate(e.value)} showIcon />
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
                                              onChange={(e) => setIngredient(e.value)}
                                              checked={ingredient === 'Nam'}
                                            />
                                            <label htmlFor="Nam" className="ml-2">Nam</label>
                                          </div>
                                          <div className="flex align-items-center">
                                            <RadioButton
                                              inputId="Nu"
                                              name="GioiTinh"
                                              value="Nữ"
                                              onChange={(e) => setIngredient(e.value)}
                                              checked={ingredient === 'Nữ'}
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
                                          value={selectedCashBook?.MaNhanVien ?? ""}
                                         
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Khu vực</label>
                                        <InputText
                                          placeholder="Nhập khu vực"
                                          id="TenNhanVien"
                                          value={selectedCashBook?.TenNhanVien ?? ""}
                                          onChange={(e) =>
                                            setSelectedCashBook({
                                              ...selectedCashBook,
                                              TenNhanVien: e.target.value,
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
                                          id="TenNhanVien"
                                          value={selectedCashBook?.TenNhanVien ?? ""}
                                          onChange={(e) =>
                                            setSelectedCashBook({
                                              ...selectedCashBook,
                                              TenNhanVien: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                      <div className="pro">
                                        <label>Phường xã</label>
                                        <InputText
                                          placeholder="Nhập phường xã"
                                          id="TenNhanVien"
                                          value={selectedCashBook?.TenNhanVien ?? ""}
                                          onChange={(e) =>
                                            setSelectedCashBook({
                                              ...selectedCashBook,
                                              TenNhanVien: e.target.value,
                                            })
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="pro">
                                      <label>Facebook</label>
                                      <InputText
                                          placeholder="Đường link Facebook"
                                          id="TenNhanVien"
                                          value={selectedCashBook?.TenNhanVien ?? ""}
                                          onChange={(e) =>
                                            setSelectedCashBook({
                                              ...selectedCashBook,
                                              TenNhanVien: e.target.value,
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
                    
                  </form>
                  <div className="buttonCashBook">
                    <Button
                      label="Lưu"
                      icon="pi pi-save"
                      onClick={handleSaveCashBook}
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
                      onClick={handleDeleteCashBook}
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
              <div className="add_CashBook">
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
