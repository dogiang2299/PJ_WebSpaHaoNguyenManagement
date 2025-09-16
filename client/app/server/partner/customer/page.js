"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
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

// import { Panel } from 'primereact/panel';
import { Toast } from "primereact/toast";
import axios from "axios";
export default function Customer() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/khachhang");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách khách hàng!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách khách hàng");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachKhachHang.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách khách hàng:", error);
      alert("Không thể tải danh sách khách hàng!");
    }
  };
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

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
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [dataEmployee, setDataEmployee] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaKhachHang",
    "TenKhachHang",
    "SDT",
    "DiaChi",
    "Email"
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    setDataEmployee([]);
    axios
      .get("http://localhost:3000/api/khachhang")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
      axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu nhập hàng từ API:", response.data);
        setDataEmployee(response.data.data || []);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
   const filteredImportData = selectedSupplier
    ? dataEmployee.filter((item) => item.MaKhachHang === selectedSupplier.MaKhachHang)
    : [];
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaKhachHang", header: "Mã khách hàng" },
    { field: "TenKhachHang", header: "Tên khách hàng" },
    { field: "SDT", header: "Số điện thoại" },
    { field: "NgaySinh", header: "Ngày sinh" },
    { field: "DiaChi", header: "Địa chỉ" },
    { field: "KhuVuc", header: "Khu vực" },
    { field: "PhuongXa", header: "Phường xã" },
    { field: "MaSoThue", header: "Mã số thuế" },
    { field: "GioiTinh", header: "Giới tính" },
    { field: "NguonKhach", header: "Nguồn khách" },
    { field: "Email", header: "Email" },
    { field: "Facebook", header: "Facebook" },
    { field: "QuocTich", header: "Quốc tịch" },
    { field: "SoCMND", header: "Số CMND" },
    { field: "NhanVienPhuTrach", header: "Nhân viên phụ trách" },
    { field: "NhanVienLienHe", header: "Nhân viên liên hệ" },
    { field: "MaGioiThieu", header: "Mã giới thiệu" },
    { field: "TienSuBenhLyDangMac", header: "Tiền sử bệnh lý đang mắc" },
    { field: "TienSuMangThaiHoacDiUngThuoc", header: "Tiền sử mang thai hoặc dị ứng thuốc" },
    { field: "NhuCauHienTai", header: "Nhu cầu hiện tại" },
    { field: "KhaNangTuVanHuongToi", header: "Khả năng tư vấn hướng tới" },
    { field: "NgayTaoKhachHang", header: "Ngày tạo khách hàng" },
    { field: "DichVuQuanTam", header: "Dịch vụ quan tâm" },
    { field: "TenChuTheNganHang", header: "Tên chủ thể ngân hàng" },
    { field: "TenNganHang", header: "Tên ngân hàng" },
    { field: "SoTaiKhoan", header: "Số tài khoản" }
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
  // Khai báo các state cho dữ liệu khách hàng
  const [MaKhachHang, setMaKhachHang] = useState("");
const [KhachHangList, setKhachHangList] = useState([]);


  // Hàm xóa khách hàng
  const handleDeleteCustomer = async (MaKhachHang) => {
    if (!MaKhachHang) {
      alert("Vui lòng chọn khách hàng trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/khachhang/${MaKhachHang}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa khách hàng thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách khách hàng
        setKhachHangList((prevList) => prevList.filter((sp) => sp.MaKhachHang !== MaKhachHang));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa khách hàng:", error);
      alert("Có lỗi xảy ra khi xóa khách hàng!");
    }
  };
  
  // Hàm xử lý lưu khi thêm khách hàng
  const handleSaveCustomer = async () => {
    const MaKhachHang = selectedCustomer?.MaKhachHang || "";
    const TenKhachHang = selectedCustomer?.TenKhachHang || "";
    const SDT = selectedCustomer?.SDT || "";
    const NgaySinh = selectedCustomer?.NgaySinh || "";
    const DiaChi = selectedCustomer?.DiaChi || "";
    const KhuVuc = selectedCustomer?.KhuVuc || "";
    const PhuongXa = selectedCustomer?.PhuongXa || "";
    const MaSoThue = selectedCustomer?.MaSoThue || "";
    const GioiTinh = selectedCustomer?.GioiTinh || "";
    const NguonKhach = selectedCustomer?.NguonKhach || "";
    const Email = selectedCustomer?.Email || "";
    const Facebook = selectedCustomer?.Facebook || "";
    const QuocTich = selectedCustomer?.QuocTich || "";
    const SoCMND = selectedCustomer?.SoCMND || "";
    const NhanVienPhuTrach = selectedCustomer?.NhanVienPhuTrach || null;
    const NhanVienLienHe = selectedCustomer?.NhanVienLienHe || null;
    const MaGioiThieu = selectedCustomer?.MaGioiThieu || "";
    const TienSuBenhLyDangMac = selectedCustomer?.TienSuBenhLyDangMac || "";
    const TienSuMangThaiHoacDiUngThuoc = selectedCustomer?.TienSuMangThaiHoacDiUngThuoc || "";
    const NhuCauHienTai = selectedCustomer?.NhuCauHienTai || "";
    const KhaNangTuVanHuongToi = selectedCustomer?.KhaNangTuVanHuongToi || "";
    const NgayTaoKhachHang = selectedCustomer?.NgayTaoKhachHang || "";
    const DichVuQuanTam = selectedCustomer?.DichVuQuanTam || null;
    const TenChuTheNganHang = selectedCustomer?.TenChuTheNganHang || "";
    const TenNganHang = selectedCustomer?.TenNganHang || "";
    const SoTaiKhoan = selectedCustomer?.SoTaiKhoan || "";
    
console.log("📌 Giá trị MaKhachHang trước khi gửi API:", MaKhachHang);
console.log("📌 Giá trị TenKhachHang trước khi gửi API:", TenKhachHang);
console.log("📌 Giá trị SDT trước khi gửi API:", SDT);
console.log("📌 Giá trị Email trước khi gửi API:", Email);
console.log("📌 Giá trị DiaChi trước khi gửi API:", DiaChi);
console.log("📌 Giá trị KhuVuc trước khi gửi API:", KhuVuc);
console.log("📌 Giá trị PhuongXa trước khi gửi API:", PhuongXa);
console.log("📌 Giá trị MaSoThue trước khi gửi API:", MaSoThue);
const supplyData = {
    TenKhachHang,
    SDT,
    NgaySinh,
    DiaChi,
    KhuVuc,
    PhuongXa,
    MaSoThue,
    GioiTinh,
    NguonKhach,
    Email,
    Facebook,
    QuocTich,
    SoCMND,
    NhanVienPhuTrach,
    NhanVienLienHe,
    MaGioiThieu,
    TienSuBenhLyDangMac,
    TienSuMangThaiHoacDiUngThuoc,
    NhuCauHienTai,
    KhaNangTuVanHuongToi,
    NgayTaoKhachHang,
    DichVuQuanTam,
    TenChuTheNganHang,
    TenNganHang,
    SoTaiKhoan
};

  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(supplyData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/KhachHang", supplyData);
      } else if (formMode === "edit") {
        if (!MaKhachHang || MaKhachHang.trim() === "") {
          console.error("❌ Lỗi: MaKhachHang không hợp lệ!", MaKhachHang);
          return;
        }
  
        console.log("🔗 Mã khách hàng trong URL:", MaKhachHang);
        response = await axios.put(`http://localhost:3000/api/KhachHang/${MaKhachHang}`, supplyData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật khách hàng thành công!" : "Thêm khách hàng thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu khách hàng:", error);
  
      if (error.response) {
        console.error("📌 Response Data:", error.response.data || "Không có dữ liệu");
        console.error("📌 Status Code:", error.response.status);
        console.error("📌 Headers:", error.response.headers);
      } else if (error.request) {
        console.error("📌 Không nhận được phản hồi từ server:", error.request);
      } else {
        console.error("📌 Lỗi khi gửi request:", error.message);
      }
    }
  };
  

  const [visible, setVisible] = useState(false); // Trạng thái hiển thị menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    category: false,
    inventory: false,
    brand: false
  });
  
  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section] // Chỉ đổi trạng thái của section được click
    }));
  };
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const itemInventory = ["Tất cả", "Dưới định mức tồn ít nhất", "Vượt định mức tồn nhiều nhất", "Còn hàng", "Hết hàng"];
  const filteredCategory = categoryData.filter(
    (category) =>
      (category.TenKhachHang?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      ) ||
      (category.MaKhachHang?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      )
  );
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    // { label: "Nợ cần trả NCC", icon: "pi pi-warehouse" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedCustomer, setSelectedCustomer] = useState(null); // Lưu thông tin khách hàng
  console.log("Giá trị selectedCustomer:", selectedCustomer);
  console.log("Mã khách hàng trước khi gửi API:", selectedCustomer?.MaKhachHang);

  const handleAddCustomer = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
    setSelectedCustomer(null); // Xóa dữ liệu cũ
    setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaKhachHang("");
  setTenKhachHang("");
  setSDT("");
  setNgaySinh("");
  setDiaChi("");
  setKhuVuc("");
  setPhuongXa("");
  setMaSoThue("");
  setGioiTinh("");
  setNguonKhach("");
  setEmail("");
  setFacebook("");
  setMaMucHangKhachHang("");
  setQuocTich("");
  setSoCMND("");
  setNhanVienPhuTrach("");
  setNhanVienLienHe("");
  setMaGioiThieu("");
  setTienSuBenhLyDangMac("");
  setTienSuMangThaiHoacDiUngThuoc("");
  setNhuCauHienTai("");
  setKhaNangTuVanHuongToi("");
  setNgayTaoKhachHang(""); 
  setDichVuQuanTam("");
  setTenChuTheNganHang("");
  setTenNganHang("");
  setSoTaiKhoan("");
  
  
  };
  
  const handleEditCustomer = (supply) => {
    console.log("Khách hàng được chọn:", supply); // Kiểm tra supply có dữ liệu chưa
    setFormMode("edit");
    setSelectedCustomer(supply);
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
                  <h3> {data.TenKhachHang}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                      <tr>
                            <td>Mã khách hàng: </td>
                            <td>{data?.MaKhachHang || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Tên khách hàng: </td>
                            <td>{data?.TenKhachHang || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Địa chỉ: </td>
                            <td>{data?.DiaChi || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Khu vực: </td>
                            <td>{data?.KhuVuc || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Phường xã: </td>
                            <td>{data?.PhuongXa || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Mã số thuế: </td>
                            <td>{data?.MaSoThue || "Không có dữ liệu"}</td>
                            </tr>
                            <tr>
                            <td>Email: </td>
                            <td>{data?.Email || "Không có dữ liệu"}</td>
                            </tr>

                       
                      </tbody>
                    </table>
                  </div>
                 
                </div>
                <div className="cards_information-bottom">
                 
                  <Button className="button update" icon="pi pi-pencil" onClick={() => {
                    setIsVisible(true);
                    console.log("Dữ liệu khách hàng:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditCustomer(data);
                  }}>
                    Cập nhật
                  </Button>
                  
                  <Button className="button stop" icon="pi pi-stop">
                    Ngừng hoạt động
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteCustomer(data.MaKhachHang)}
                  >
                    Xóa
                  </Button>

                </div>
              </div>
            </motion.div>
          )}
          {/* {activeIndex === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="cards_bills">
              {dataEmployee.length > 0 ? (  // 🟢 Dùng toán tử điều kiện đúng cách
              <DataTable value={dataEmployee} dataKey="MaNhapHang" paginator rows={10}>
                <Column field="MaNhapHang" header="Mã nhập hàng" sortable />
                <Column field="ThoiGianTaoPhieu" header="Thời gian tạo phiếu" />
                <Column field="MaKhachHang" header="Mã khách hàng" />
                <Column field="TongSoMatHang" header="Tổng số mặt hàng" />
                <Column field="CanTraNCC" header="Cần trả NCC" />
                <Column field="TrangThai" header="Trạng thái" />
              </DataTable>
            ) : (
              <pre>{JSON.stringify(dataEmployee, null, 2)}</pre>
            )}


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
              <DataTable value={dataEmployee}  dataKey="MaKhachHang" >
                <Column field="MaNhapHang" header="Mã nhập hàng" sortable></Column>
                <Column field="ThoiGianTaoPhieu" header="Thời gian tạo phiếu" ></Column>
                <Column field="MaKhachHang" header="Mã khách hàng" ></Column>
                <Column field="TongSoMatHang" header="Tổng số mặt hàng" ></Column>
                <Column field="CanTraNCC" header="Cần trả NCC" ></Column>
                <Column field="TrangThai" header="Trạng thái" ></Column>
                <Column headerStyle={{ width: '4rem' }}></Column>
              </DataTable>
              </div>
            </motion.div>
          )} */}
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
  const filteredCustomers = data.filter((supply) =>
    [
      supply.TenKhachHang || "",
      supply.MaKhachHang || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (supply.TenKhachHang || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (supply.MaKhachHang || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchCustomers();
    }
  };
  
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Customer">
        <div className="supply_left">
          
          <div className="supply groupCustomer">
            <div className="supplyTitle">
              <div className="leftT">
                <h3>Tìm kiếm khách hàng</h3>
              </div>
              <div className="rightT">
                <Button icon="pi pi-plus"></Button>
                <Button
                  icon={visibleSections.category ? "pi pi-chevron-up" : "pi pi-chevron-down"} // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("category")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText placeholder="Tìm kiếm danh mục..."
              value={searchCategoryTerm}
              onChange={(e) => setSearchCategoryTerm(e.target.value)}/>
            </div>
            <div className="menuGroupCategory">
              {/* Menu với animation */}
              {visibleSections.category && (
                <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                 className="menuGroupCategory" style={{ overflow: "hidden", listStyle: "none", padding: 0 }} >
                  {filteredCategory.map((item, index) => (
                    <li key={item.MaDanhMucKhachHang} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", padding: "8px", borderBottom: "1px solid #ccc", }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} >
                      <a href="#" style={{ display: "flex", alignItems: "center", width: "100%", }} >
                        <div style={{ display: "flex", alignItems: "center", flexGrow: 1, }} className="leftCate" >
                          <div><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368" style={{ marginRight: "8px" }} >
                            <path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z" />
                          </svg>
                          </div>
                          <div><span>{item.TenDanhMucKhachHang}</span></div>
                        </div>
                        <div className="rightCate">
                          {hoveredIndex === index && (
                          <Button icon="pi pi-pencil" style={{ padding: "5px", position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", }} /> )}
                        </div>
                        
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>
          </div>
        </div>
        <div className="supply_right">
          <div className="supply_right-header">
            <div className="title-header">
              <h2>Khách hàng</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddCustomer();
                  }}
                ></Button>{" "}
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
          <div className="supply_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredCustomers}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaKhachHang"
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
            <div className="addP_supply">
            <div className="information_title">
              <div>
                <h3>{formMode === "add" ? "Thêm khách hàng" : "Sửa khách hàng"}</h3>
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
            <div className="information_supply">
              <form className="formInfor">
                <div className="form_parameter">
                  <h5>Thông tin thông số</h5>
                  <div className="column">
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
                      <div className="pro">
                        <label>Khu vực</label>
                        <InputText
                          type="text"
                          value={selectedCustomer?.KhuVuc ?? ""}
                          onChange={(e) => setSelectedCustomer({ ...selectedCustomer, KhuVuc: e.target.value })}
                          id="thuonghieu"
                        />
                      </div>
                    </div>
                    <div className="infor_number">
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
                  </div>
                </div>
                <div className="form_desc">
                  <h5>Thông tin chi tiết</h5>
                  <div className="columns">
                   
                    <div className="panelGhiChu">
                      <label>Ghi chú</label>
                      <textarea
                        placeholder="Ghi chú thông tin khách hàng"
                        type="text"
                        value={selectedCustomer?.GhiChu ?? ""}
                        onChange={(e) => setSelectedCustomer({ ...selectedCustomer, GhiChu: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </form>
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
                    setIsVisible(false);
                    handleClearForm();
                  }}
                />
                <Button
                  label="Hủy bỏ"
                  icon="pi pi-save"
                  onClick={handleDeleteCustomer}
                  disabled={!MaKhachHang}
                />
              </div>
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
