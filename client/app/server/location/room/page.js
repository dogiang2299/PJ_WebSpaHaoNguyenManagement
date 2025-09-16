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
export default function Room() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////
  const [searchTerm, setSearchTerm] = useState("");

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/phong");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách phòng!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách phòng");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachPhong.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách phòng:", error);
      alert("Không thể tải danh sách phòng!");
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
  const [dateChiNhanh, setDataChiNhanh] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaPhong",
    "TenPhong",
    "MaChiNhanh",
    "TrangThai"
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    setDataChiNhanh([]);
    axios
      .get("http://localhost:3000/api/phong")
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
        console.log("Dữ liệu nhập hàng từ API:", response.data);
        setDataChiNhanh(response.data.data || []);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
   const filteredImportData = selectedSupplier
    ? dateChiNhanh.filter((item) => item.MaPhong === selectedSupplier.MaPhong)
    : [];
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaPhong", header: "Mã phòng" },
  { field: "TenPhong", header: "Tên phòng" },
  { field: "MaChiNhanh", header: "Mã chi nhánh" },
  { field: "TrangThai", header: "Trạng thái" }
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
  // Khai báo các state cho dữ liệu phòng
  const [MaPhong, setMaPhong] = useState("");
const [TenNhaCungCap, setTenNhaCungCap] = useState("");
const [SDT, setSDT] = useState("");
const [Email, setEmail] = useState("");
const [DiaChi, setDiaChi] = useState("");
const [KhuVuc, setKhuVuc] = useState("");
const [PhuongXa, setPhuongXa] = useState("");
const [MaSoThue, setMaSoThue] = useState("");
const [GhiChu, setGhiChu] = useState("");
const [NhaCungCapList, setNhaCungCapList] = useState([]);


  // Hàm xóa phòng
  const handleDeleteChiNhanh = async (MaPhong) => {
    if (!MaPhong) {
      alert("Vui lòng chọn phòng trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/phong/${MaPhong}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa phòng thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách phòng
        setNhaCungCapList((prevList) => prevList.filter((sp) => sp.MaPhong !== MaPhong));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa phòng:", error);
      alert("Có lỗi xảy ra khi xóa phòng!");
    }
  };
  
  // Hàm xử lý lưu khi thêm phòng
  const handleSaveChiNhanh = async () => {
    const MaPhong = selectedChiNhanh?.MaPhong || "";
    const TenPhong = selectedChiNhanh?.TenPhong || "";
    const MaChiNhanh = selectedChiNhanh?.MaChiNhanh || "";
    const TrangThai = selectedChiNhanh?.TrangThai || "";
    
    console.log("📌 Giá trị MaPhong trước khi gửi API:", MaPhong);
    console.log("📌 Giá trị TenPhong trước khi gửi API:", TenPhong);
    console.log("📌 Giá trị MaChiNhanh trước khi gửi API:", MaChiNhanh);
    console.log("📌 Giá trị TrangThai trước khi gửi API:", TrangThai);
        const supplyData = {
          TenPhong,
          MaChiNhanh,
          TrangThai
    };
  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(supplyData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/NhaCungCap", supplyData);
      } else if (formMode === "edit") {
        if (!MaPhong || MaPhong.trim() === "") {
          console.error("❌ Lỗi: MaPhong không hợp lệ!", MaPhong);
          return;
        }
  
        console.log("🔗 Mã phòng trong URL:", MaPhong);
        response = await axios.put(`http://localhost:3000/api/NhaCungCap/${MaPhong}`, supplyData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật phòng thành công!" : "Thêm phòng thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu phòng:", error);
  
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
  // BẢNG KHÓA NGOẠI
  const enrichedProducts = data.map((product) => {
    const category = categoryData.find(
      (cat) => cat.MaDanhMucSanPham === product.MaDanhMucSanPham
    );

    return {
      ...product,
      TenDanhMucSanPham: category
        ? category.TenDanhMucSanPham
        : "Không xác định",
    };
  });
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const itemInventory = ["Tất cả", "Trống", "Đang sử dụng", "Đang vệ sinh", "Bảo trì", "Đã đặt trước", "Ngừng hoạt động"];
  const filteredProducts = enrichedProducts.filter((product) => {
    // 1. Điều kiện tìm kiếm từ khóa tên, mã, danh mục
    const matchesSearchTerm = [
      product.TenPhong || "",
      product.MaPhong || "",
      product.TenChiNhanh || "",
      product.MaChiNhanh || "",
    ].some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()));

    // 3. Điều kiện lọc theo tồn kho (radio button)
    const matchesInventoryFilter = (() => {
      switch (selectedItem) {
        case "Trống":
          return product.TrangThai === "Trống";
        case "Đang sử dụng":
          return product.TrangThai === "Đang sử dụng";
        case "Đang vệ sinh":
          return product.TrangThai === "Đang vệ sinh";
        case "Bảo trì":
          return product.TrangThai === "Bảo trì";
        case "Đã đặt trước":
          return product.TrangThai === "Đã đặt trước";
        default:
          return true; // "Tất cả" hoặc không chọn
      }
    })();

  
    // // 4. Điều kiện lọc theo brand sản phẩm
    // const matchesBrand = NhanHieuXuatXu ? product.ThuongHieu === NhanHieuXuatXu : true;

    // 6. Trả về true nếu tất cả điều kiện đều đúng
    return (
      matchesSearchTerm &&
      matchesInventoryFilter 
    );
  });

  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    // { label: "Nợ cần trả NCC", icon: "pi pi-warehouse" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedChiNhanh, setSelectedChiNhanh] = useState(null); // Lưu thông tin phòng
  console.log("Giá trị selectedChiNhanh:", selectedChiNhanh);
console.log("Mã phòng trước khi gửi API:", selectedChiNhanh?.MaPhong);

  const handleAddChiNhanh = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
  setSelectedChiNhanh(null); // Xóa dữ liệu cũ
  setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaPhong("");
  setTenNhaCungCap("");
  setSDT("");
  setEmail("");
  setDiaChi("");
  setKhuVuc("");
  setPhuongXa("");
  setMaSoThue("");
  setGhiChu("");
  
  };
  
  const handleEditChiNhanh = (supply) => {
    console.log("Phòng được chọn:", supply); // Kiểm tra supply có dữ liệu chưa
    setFormMode("edit");
    setSelectedChiNhanh(supply);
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
                          <td>Mã phòng: </td>
                          <td>{data.MaPhong}</td>
                        </tr>
                        <tr>
                          <td>Tên phòng: </td>
                          <td>{data.TenPhong}</td>
                        </tr>
                       
                        <tr>
                          <td>Mã chi nhánh: </td>
                          <td>{data.MaChiNhanh}</td>
                        </tr>
                        <tr>
                          <td>Trạng thái: </td>
                          <td>{data.TrangThai}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="cards_information-bottom">
                 
                  <Button className="button update" icon="pi pi-pencil" onClick={() => {
                    setIsVisible(true);
                    console.log("Dữ liệu phòng:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditChiNhanh(data);
                  }}>
                    Cập nhật
                  </Button>
                  
                  <Button className="button stop" icon="pi pi-stop">
                    Ngừng hoạt động
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteChiNhanh(data.MaPhong)}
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
  const filteredChiNhanhs = data.filter((supply) =>
    [
      supply.TenNhaCungCap || "",
      supply.MaPhong || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (supply.TenNhaCungCap || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (supply.MaPhong || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchChiNhanhs();
    }
  };
  
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Room">
        <div className="supply_left">
          
          <div className="supply groupChiNhanh">
            <div className="supplyTitle">
              <div className="leftT">
                <h3>Tìm kiếm mã, tên phòng</h3>
              </div>
            </div>
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText placeholder="Tìm kiếm mã - tên phòng..."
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
              <h2>Phòng</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddChiNhanh();
                  }}
                ></Button>{" "}
              </div>
              <div className="button export">
                <Button
                  label="Xuất file"
                  icon="pi pi-upload"
                  onClick={exportToExcel}
                ></Button>
              </div>
              
            </div>
          </div>
        
          <div className="supply_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredChiNhanhs}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaPhong"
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
                <h3>{formMode === "add" ? "Thêm phòng" : "Sửa phòng"}</h3>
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
                        <label>Mã phòng:</label>
                        <InputText
                          type="text"
                          value={selectedChiNhanh?.MaPhong ?? ""}
                          readOnly
                          placeholder="Mã sinh tự động..."
                        />

                      </div>
                     
                      <div className="pro">
                        <label>Tên phòng</label>
                        <InputText
                          placeholder="Tên phòng"
                          type="text"
                          value={selectedChiNhanh?.TenNhaCungCap ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, TenNhaCungCap: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Email</label>
                        <InputText
                          type="text"
                          value={selectedChiNhanh?.Email ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, Email: e.target.value })}
                          id="nhomhang"
                        />
                      </div>
                      <div className="pro">
                        <label>Địa chỉ</label>
                        <InputText
                          type="text"
                          value={selectedChiNhanh?.DiaChi ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, DiaChi: e.target.value })}
                          id="nhomhang"
                        />
                      </div>
                      <div className="pro">
                        <label>Khu vực</label>
                        <InputText
                          type="text"
                          value={selectedChiNhanh?.KhuVuc ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, KhuVuc: e.target.value })}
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
                          value={selectedChiNhanh?.PhuongXa ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, PhuongXa: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Điện thoại</label>
                        <InputText
                          id="giavon"
                          type="text"
                          value={selectedChiNhanh?.SDT ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, SDT: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Mã số thuế</label>
                        <InputText
                          placeholder="0"
                          id="giauudai"
                          type="text"
                          value={selectedChiNhanh?.MaSoThue ?? ""}
                          onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, MaSoThue: e.target.value })}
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
                        placeholder="Ghi chú thông tin phòng"
                        type="text"
                        value={selectedChiNhanh?.GhiChu ?? ""}
                        onChange={(e) => setSelectedChiNhanh({ ...selectedChiNhanh, GhiChu: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </form>
              <div className="buttonChiNhanh">
                <Button
                  label="Lưu"
                  icon="pi pi-save"
                  onClick={handleSaveChiNhanh}
                />
                {/* <Button
                  label="Chỉnh sửa"
                  icon="pi pi-save"
                  onClick={handleUpdateChiNhanh}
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
                  onClick={handleDeleteChiNhanh}
                  disabled={!MaPhong}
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
