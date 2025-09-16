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
export default function Supply() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/nhacungcap");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách nhà cung cấp!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách nhà cung cấp");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachNhaCungCap.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách nhà cung cấp:", error);
      alert("Không thể tải danh sách nhà cung cấp!");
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
  const [dataImport, setDataImport] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaNhaCungCap",
    "TenNhaCungCap",
    "SoDienThoai",
    "Email"
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    setDataImport([]);
    axios
      .get("http://localhost:3000/api/nhacungcap")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
      axios
      .get("http://localhost:3000/api/nhaphang")
      .then((response) => {
        console.log("Dữ liệu nhập hàng từ API:", response.data);
        setDataImport(response.data.data || []);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
   const filteredImportData = selectedSupplier
    ? dataImport.filter((item) => item.MaNhaCungCap === selectedSupplier.MaNhaCungCap)
    : [];
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaNhaCungCap", header: "Mã nhà cung cấp" },
    { field: "TenNhaCungCap", header: "Tên nhà cung cấp" },
    { field: "SDT", header: "Số điện thoại" },
    { field: "Email", header: "Email" },
    { field: "DiaChi", header: "Địa chỉ" },
    { field: "KhuVuc", header: "Khu vực" },
    { field: "PhuongXa", header: "Phường/Xã" },
    { field: "MaSoThue", header: "Mã số thuế" },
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
  // Khai báo các state cho dữ liệu nhà cung cấp
  const [MaNhaCungCap, setMaNhaCungCap] = useState("");
const [TenNhaCungCap, setTenNhaCungCap] = useState("");
const [SDT, setSDT] = useState("");
const [Email, setEmail] = useState("");
const [DiaChi, setDiaChi] = useState("");
const [KhuVuc, setKhuVuc] = useState("");
const [PhuongXa, setPhuongXa] = useState("");
const [MaSoThue, setMaSoThue] = useState("");
const [GhiChu, setGhiChu] = useState("");
const [NhaCungCapList, setNhaCungCapList] = useState([]);


  // Hàm xóa nhà cung cấp
  const handleDeleteSupply = async (MaNhaCungCap) => {
    if (!MaNhaCungCap) {
      alert("Vui lòng chọn nhà cung cấp trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/nhacungcap/${MaNhaCungCap}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa nhà cung cấp thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách nhà cung cấp
        setNhaCungCapList((prevList) => prevList.filter((sp) => sp.MaNhaCungCap !== MaNhaCungCap));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa nhà cung cấp:", error);
      alert("Có lỗi xảy ra khi xóa nhà cung cấp!");
    }
  };
  
  // Hàm xử lý lưu khi thêm nhà cung cấp
  const handleSaveSupply = async () => {
    const MaNhaCungCap = selectedSupply?.MaNhaCungCap || "";
    const TenNhaCungCap = selectedSupply?.TenNhaCungCap || "";
    const SDT = selectedSupply?.SDT || "";
    const Email = selectedSupply?.Email || "";
    const DiaChi = selectedSupply?.DiaChi || "";
    const KhuVuc = selectedSupply?.KhuVuc || "";
    const PhuongXa = selectedSupply?.PhuongXa || "";
    const MaSoThue = selectedSupply?.MaSoThue || "";
    const GhiChu = selectedSupply?.GhiChu || "";

console.log("📌 Giá trị MaNhaCungCap trước khi gửi API:", MaNhaCungCap);
console.log("📌 Giá trị TenNhaCungCap trước khi gửi API:", TenNhaCungCap);
console.log("📌 Giá trị SDT trước khi gửi API:", SDT);
console.log("📌 Giá trị Email trước khi gửi API:", Email);
console.log("📌 Giá trị DiaChi trước khi gửi API:", DiaChi);
console.log("📌 Giá trị KhuVuc trước khi gửi API:", KhuVuc);
console.log("📌 Giá trị PhuongXa trước khi gửi API:", PhuongXa);
console.log("📌 Giá trị MaSoThue trước khi gửi API:", MaSoThue);
console.log("📌 Giá trị GhiChu trước khi gửi API:", GhiChu);
    const supplyData = {
        TenNhaCungCap,
        SDT,
        Email,
        DiaChi,
        KhuVuc,
        PhuongXa,
        MaSoThue,
        GhiChu
    };
  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(supplyData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/NhaCungCap", supplyData);
      } else if (formMode === "edit") {
        if (!MaNhaCungCap || MaNhaCungCap.trim() === "") {
          console.error("❌ Lỗi: MaNhaCungCap không hợp lệ!", MaNhaCungCap);
          return;
        }
  
        console.log("🔗 Mã nhà cung cấp trong URL:", MaNhaCungCap);
        response = await axios.put(`http://localhost:3000/api/NhaCungCap/${MaNhaCungCap}`, supplyData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật nhà cung cấp thành công!" : "Thêm nhà cung cấp thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu nhà cung cấp:", error);
  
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
      (category.TenDanhMucNhaCungCap?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      ) ||
      (category.MaDanhMucNhaCungCap?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      )
  );
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    { label: "Lịch sử trả hàng", icon: "pi pi-receipt" },
    // { label: "Nợ cần trả NCC", icon: "pi pi-warehouse" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedSupply, setSelectedSupply] = useState(null); // Lưu thông tin nhà cung cấp
  console.log("Giá trị selectedSupply:", selectedSupply);
console.log("Mã nhà cung cấp trước khi gửi API:", selectedSupply?.MaNhaCungCap);

  const handleAddSupply = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
  setSelectedSupply(null); // Xóa dữ liệu cũ
  setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaNhaCungCap("");
  setTenNhaCungCap("");
  setSDT("");
  setEmail("");
  setDiaChi("");
  setKhuVuc("");
  setPhuongXa("");
  setMaSoThue("");
  setGhiChu("");
  
  };
  
  const handleEditSupply = (supply) => {
    console.log("Nhà cung cấp được chọn:", supply); // Kiểm tra supply có dữ liệu chưa
    setFormMode("edit");
    setSelectedSupply(supply);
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
                  <h3> {data.TenNhaCungCap}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã nhà cung cấp: </td>
                          <td>{data.MaNhaCungCap}</td>
                        </tr>
                        <tr>
                          <td>Tên nhà cung cấp: </td>
                          <td>{data.TenNhaCungCap}</td>
                        </tr>
                        <tr>
                          <td>Địa chỉ: </td>
                          <td>{data.DiaChi}</td>
                        </tr>
                        <tr>
                          <td>Khu vực: </td>
                          <td>{data.KhuVuc}</td>
                        </tr>
                        <tr>
                          <td>Phường xã: </td>
                          <td>{data.PhuongXa}</td>
                        </tr>
                        <tr>
                          <td>Mã số thuế: </td>
                          <td>{data.MaSoThue}</td>
                        </tr>
                        
                        <tr>
                          <td>Email: </td>
                          <td>
                            {data.Email}
                          </td>
                        </tr>
                       
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--notedesc">
                    <div className="note">
                      <p>Ghi chú: {data.GhiChu}</p>
                    </div>
                  </div>
                </div>
                <div className="cards_information-bottom">
                 
                  <Button className="button update" icon="pi pi-pencil" onClick={() => {
                    setIsVisible(true);
                    console.log("Dữ liệu nhà cung cấp:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditSupply(data);
                  }}>
                    Cập nhật
                  </Button>
                  
                  <Button className="button stop" icon="pi pi-stop">
                    Ngừng hoạt động
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteSupply(data.MaNhaCungCap)}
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
              {dataImport.length > 0 ? (  // 🟢 Dùng toán tử điều kiện đúng cách
              <DataTable value={dataImport} dataKey="MaNhapHang" paginator rows={10}>
                <Column field="MaNhapHang" header="Mã nhập hàng" sortable />
                <Column field="ThoiGianTaoPhieu" header="Thời gian tạo phiếu" />
                <Column field="MaNhaCungCap" header="Mã nhà cung cấp" />
                <Column field="TongSoMatHang" header="Tổng số mặt hàng" />
                <Column field="CanTraNCC" header="Cần trả NCC" />
                <Column field="TrangThai" header="Trạng thái" />
              </DataTable>
            ) : (
              <pre>{JSON.stringify(dataImport, null, 2)}</pre>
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
              <DataTable value={dataImport}  dataKey="MaNhaCungCap" >
                <Column field="MaNhapHang" header="Mã nhập hàng" sortable></Column>
                <Column field="ThoiGianTaoPhieu" header="Thời gian tạo phiếu" ></Column>
                <Column field="MaNhaCungCap" header="Mã nhà cung cấp" ></Column>
                <Column field="TongSoMatHang" header="Tổng số mặt hàng" ></Column>
                <Column field="CanTraNCC" header="Cần trả NCC" ></Column>
                <Column field="TrangThai" header="Trạng thái" ></Column>
                <Column headerStyle={{ width: '4rem' }}></Column>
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
  const filteredSupplys = data.filter((supply) =>
    [
      supply.TenNhaCungCap || "",
      supply.MaNhaCungCap || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (supply.TenNhaCungCap || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (supply.MaNhaCungCap || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchSupplys();
    }
  };
  
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Supply">
        <div className="supply_left">
          <div className="supply search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã, tên hàng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="supply groupSupply">
            <div className="supplyTitle">
              <div className="leftT">
                <h3>Danh mục nhà cung cấp</h3>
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
                    <li key={item.MaDanhMucNhaCungCap} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", padding: "8px", borderBottom: "1px solid #ccc", }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} >
                      <a href="#" style={{ display: "flex", alignItems: "center", width: "100%", }} >
                        <div style={{ display: "flex", alignItems: "center", flexGrow: 1, }} className="leftCate" >
                          <div><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368" style={{ marginRight: "8px" }} >
                            <path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z" />
                          </svg>
                          </div>
                          <div><span>{item.TenDanhMucNhaCungCap}</span></div>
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
              <h2>Nhà cung cấp</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddSupply();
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
                  value={filteredSupplys}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaNhaCungCap"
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
                <h3>{formMode === "add" ? "Thêm nhà cung cấp" : "Sửa nhà cung cấp"}</h3>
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
                        <label>Mã nhà cung cấp:</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.MaNhaCungCap ?? ""}
                          readOnly
                          placeholder="Mã sinh tự động..."
                        />

                      </div>
                     
                      <div className="pro">
                        <label>Tên nhà cung cấp</label>
                        <InputText
                          placeholder="Tên nhà cung cấp"
                          type="text"
                          value={selectedSupply?.TenNhaCungCap ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, TenNhaCungCap: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Email</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.Email ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, Email: e.target.value })}
                          id="nhomhang"
                        />
                      </div>
                      <div className="pro">
                        <label>Địa chỉ</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.DiaChi ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, DiaChi: e.target.value })}
                          id="nhomhang"
                        />
                      </div>
                      <div className="pro">
                        <label>Khu vực</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.KhuVuc ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, KhuVuc: e.target.value })}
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
                          value={selectedSupply?.PhuongXa ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, PhuongXa: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Điện thoại</label>
                        <InputText
                          id="giavon"
                          type="text"
                          value={selectedSupply?.SDT ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, SDT: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Mã số thuế</label>
                        <InputText
                          placeholder="0"
                          id="giauudai"
                          type="text"
                          value={selectedSupply?.MaSoThue ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, MaSoThue: e.target.value })}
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
                        placeholder="Ghi chú thông tin nhà cung cấp"
                        type="text"
                        value={selectedSupply?.GhiChu ?? ""}
                        onChange={(e) => setSelectedSupply({ ...selectedSupply, GhiChu: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </form>
              <div className="buttonSupply">
                <Button
                  label="Lưu"
                  icon="pi pi-save"
                  onClick={handleSaveSupply}
                />
                {/* <Button
                  label="Chỉnh sửa"
                  icon="pi pi-save"
                  onClick={handleUpdateSupply}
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
                  onClick={handleDeleteSupply}
                  disabled={!MaNhaCungCap}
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
