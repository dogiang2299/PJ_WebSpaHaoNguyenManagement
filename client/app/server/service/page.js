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
export default function Service() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/dichvu");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách dịch vụ!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách dịch vụ");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachDichVu.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách dịch vụ:", error);
      alert("Không thể tải danh sách dịch vụ!");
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
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaDichVu",
    "TenDichVu",
    "HinhAnhDichVu",
    "DonGiaDichVu",
    "ThoiGianThucHien",
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/dichvu")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/danhmucdichvu")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCategoryData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
   
  }, []);
  console.log("State data trong component:", data);
  // BẢNG KHÓA NGOẠI
  const enrichedServices = data.map((service) => {
    const category = categoryData.find(
      (cat) => cat.MaDanhMucDichVu === service.MaDanhMucDichVu
    );
  
    return {
      ...service,
      TenDanhMucDichVu: category ? category.TenDanhMucDichVu : "Không xác định",
    };
  });
  
  


  // 🟡 DANH SÁCH CÁC CỘT
    const column = [
      { field: "MaDichVu", header: "Mã dịch vụ" },
      { field: "HinhAnhDichVu", header: "Hình ảnh dịch vụ" },
      { field: "VideoDichVu", header: "Tên danh mục dịch vụ" },
      { field: "TenDichVu", header: "Tên dịch vụ" },
      { field: "ThoiGianThucHien", header: "Thời gian thực hiện" },
      { field: "DonGiaDichVu", header: "Đơn giá dịch vụ" },
      { field: "TenDanhMucDichVu", header: "Tên danh mục dịch vụ" },
      { field: "MoTaDichVu", header: "Mô tả dịch vụ" },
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
  // Khai báo các state cho dữ liệu dịch vụ
  const [MaDichVu, setMaDichVu] = useState("");
  const [TenDichVu, setTenDichVu] = useState("");
  const [MaDanhMucDichVu, setMaDanhMucDichVu] = useState("");
  const [DonGiaDichVu, setDonGiaDichVu] = useState(0);
  const [ThoiGianThucHien, setThoiGianThucHien] = useState(0);
  const [HinhAnhDichVu, setHinhAnhDichVu] = useState("");
  const [VideoDichVu, setVideoDichVu] = useState("");
  const [MoTaDichVu, setMoTaDichVu] = useState("");
  const [GhiChu, setGhiChu] = useState("");
  const [dichVuList, setDichVuList] = useState([]);

  // Hàm xóa dịch vụ
  const handleDeleteService = async (MaDichVu) => {
    if (!MaDichVu) {
      alert("Vui lòng chọn dịch vụ trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/dichvu/${MaDichVu}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa dịch vụ thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách dịch vụ
        setDichVuList((prevList) => prevList.filter((sp) => sp.MaDichVu !== MaDichVu));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa dịch vụ:", error);
      alert("Có lỗi xảy ra khi xóa dịch vụ!");
    }
  };
  // Hàm xử lý lưu khi thêm dịch vụ
  const handleSaveService = async () => {
    const MaDichVu = selectedService?.MaDichVu;
  const TenDichVu = selectedService?.TenDichVu;
  const HinhAnhDichVu = selectedService?.HinhAnhDichVu;
  const MaDanhMucDichVu = selectedService?.MaDanhMucDichVu;
  const DonGiaDichVu = selectedService?.DonGiaDichVu;
  const ThoiGianThucHien = selectedService?.ThoiGianThucHien;
  const VideoDichVu = selectedService?.VideoDichVu;
  const MoTaDichVu = selectedService?.MoTaDichVu;
  const GhiChu = selectedService?.GhiChu;
  console.log("📌 Giá trị MaDichVu trước khi gửi API:", MaDichVu);
  console.log("📌 Giá trị TenDichVu trước khi gửi API:", TenDichVu);
  console.log("📌 Giá trị HinhAnhDichVu trước khi gửi API:", HinhAnhDichVu);
  console.log("📌 Giá trị MaDanhMucDichVu trước khi gửi API:", MaDanhMucDichVu);
  console.log("📌 Giá trị DonGiaDichVu trước khi gửi API:", DonGiaDichVu);
  console.log("📌 Giá trị ThoiGianThucHien trước khi gửi API:", ThoiGianThucHien);

  console.log("📌 Giá trị VideoDichVu trước khi gửi API:", VideoDichVu);
  console.log("📌 Giá trị MoTaDichVu trước khi gửi API:", MoTaDichVu);
  console.log("📌 Giá trị GhiChu trước khi gửi API:", GhiChu);
    const serviceData = {
      MaDichVu,
      TenDichVu,
      HinhAnhDichVu,
      MaDanhMucDichVu,
      DonGiaDichVu,
      ThoiGianThucHien,
      VideoDichVu,
      MoTaDichVu,
      GhiChu
    };
  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(serviceData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/DichVu", serviceData);
      } else if (formMode === "edit") {
        if (!MaDichVu || MaDichVu.trim() === "") {
          console.error("❌ Lỗi: MaDichVu không hợp lệ!", MaDichVu);
          return;
        }
  
        console.log("🔗 Mã dịch vụ trong URL:", MaDichVu);
        response = await axios.put(`http://localhost:3000/api/DichVu/${MaDichVu}`, serviceData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật dịch vụ thành công!" : "Thêm dịch vụ thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu dịch vụ:", error);
  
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
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedService, setSelectedService] = useState(null); // Lưu thông tin dịch vụ
  console.log("Giá trị selectedService:", selectedService);
  console.log("Mã dịch vụ trước khi gửi API:", selectedService?.MaDichVu);

  const handleAddService = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
  setSelectedService(null); // Xóa dữ liệu cũ
  setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaDichVu("");
  setTenDichVu("");
  setHinhAnhDichVu("");
  setMaDanhMucDichVu("");
  setDonGiaDichVu("");
  setThoiGianThucHien("");
  setVideoDichVu("");
  setMoTaDichVu("");
  setGhiChu("");
  };
  
  const handleEditService = (service) => {
    console.log("Dịch vụ được chọn:", service); // Kiểm tra service có dữ liệu chưa
    setFormMode("edit");
    setSelectedService(service);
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
                  <h3> {data.TenDichVu}</h3>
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
                          <td>Mã dịch vụ: </td>
                          <td>{data.MaDichVu}</td>
                        </tr>
                        <tr>
                          <td>Tên dịch vụ: </td>
                          <td>{data.TenDichVu}</td>
                        </tr>
                        <tr>
                          <td>Thời gian thực hiện dịch vụ: </td>
                          <td>{data.ThoiGianThucHien}</td>
                        </tr>
                        <tr>
                          <td>Đơn giá dịch vụ: </td>
                          <td>{data.DonGiaDichVu}</td>
                        </tr>
                       
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--notedesc">
                    <div className="desc">
                      <p>Mô tả dịch vụ: {data.MoTaDichVu}</p>
                    </div>
                    <div className="note">
                      <p>Ghi chú: {data.GhiChu}</p>
                    </div>
                  </div>
                </div>
                <div className="cards_information-bottom">
                  
                  <Button className="button update" icon="pi pi-pencil" onClick={() => {
                    setIsVisible(true);
                    console.log("Dữ liệu dịch vụ:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditService(data);
                  }}>
                    Cập nhật
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteService(data.MaDichVu)}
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
  const filteredServices = enrichedServices.filter((service) =>
    [
      service.TenDichVu || "",
      service.MaDichVu || "",
      service.TenDanhMucDichVu || "",  // Lọc theo tên danh mục
      service.MaDanhMucDichVu || ""
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (service.TenDanhMucDichVu || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (service.MaDanhMucDichVu || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchServices();
    }
  };
  
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Service">
        <div className="service_left">
          <div className="service search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã, tên dịch vụ"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="service groupService">
            <div className="serviceTitle">
              <div className="leftT">
                <h3>Danh mục dịch vụ</h3>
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
                    <li key={item.MaDanhMucDichVu} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", padding: "8px", borderBottom: "1px solid #ccc", }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} >
                      <a href="#" style={{ display: "flex", alignItems: "center", width: "100%", }} >
                        <div style={{ display: "flex", alignItems: "center", flexGrow: 1, }} className="leftCate" >
                          <div><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368" style={{ marginRight: "8px" }} >
                            <path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z" />
                          </svg>
                          </div>
                          <div><span>{item.TenDanhMucDichVu}</span></div>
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
        <div className="service_right">
          <div className="service_right-header">
            <div className="title-header">
              <h2>Dịch vụ</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddService();
                  }}
                ></Button>{" "}
              </div>
              <div className="button import">
                <Button label="Import" icon="pi pi-download"></Button>
              </div>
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
          <div className="service_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredServices}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaDichVu"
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
            <div className="addP_service">
            <div className="information_title">
              <div>
                <h3>{formMode === "add" ? "Thêm dịch vụ" : "Sửa dịch vụ"}</h3>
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
            <div className="information_service">
              <form className="formInfor">
                <div className="form_parameter">
                  <h5>Thông tin thông số</h5>
                  <div className="column">
                    <div className="infor_text">
                      <div className="pro">
                        <label>Mã dịch vụ:</label>
                        <InputText
                          type="text"
                          value={selectedService?.MaDichVu ?? ""}
                          readOnly
                          placeholder="Mã dịch vụ được tạo tự động..."
                        />

                      </div>
                      <div className="pro">
                        <label>Hình ảnh dịch vụ</label>
                        <InputText
                          placeholder="Hình ảnh dịch vụ"
                          id="HinhAnhDichVu"
                          value={selectedService?.HinhAnhDichVu ?? ""}
                          onChange={(e) => setSelectedService({ ...selectedService, HinhAnhDichVu: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Tên dịch vụ</label>
                        <InputText
                          placeholder="Tên dịch vụ"
                          id="tendichvu"
                          type="text"
                          value={selectedService?.TenDichVu ?? ""}
                          onChange={(e) => setSelectedService({ ...selectedService, TenDichVu: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Mã danh mục dịch vụ</label>
                        <InputText
                          placeholder="Nhập mã danh mục dịch vụ"
                          id="danhmucdicvu"
                          type="text"
                          value={selectedService?.MaDanhMucDichVu ?? ""}
                          onChange={(e) => setSelectedService({ ...selectedService, MaDanhMucDichVu: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>Đơn giá dịch vụ</label>
                        <InputText
                          type="number"
                          value={selectedService?.DonGiaDichVu ?? ""}
                          onChange={(e) => setSelectedService({ ...selectedService, DonGiaDichVu: e.target.value })}
                          placeholder="Nhập đơn giá dịch vụ"
                          id="dongia"
                        />
                      </div>
                      <div className="pro">
                        <label>Thời gian thực hiện dịch vụ</label>
                        <InputText
                          type="number"
                          value={selectedService?.ThoiGianThucHien ?? ""}
                          onChange={(e) => setSelectedService({ ...selectedService, ThoiGianThucHien: e.target.value })}
                          placeholder="Nhập thời gian thực hiện"
                          id="thoigian"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form_desc">
                  <h5>Thông tin chi tiết</h5>
                  <div className="columns">
                    <div className="panelMoTa">
                      <label>Mô tả dịch vụ</label>
                      <textarea
                        placeholder="Mô tả thông tin dịch vụ"
                        type="text"
                        value={selectedService?.MoTaDichVu ?? ""}
                        onChange={(e) => setSelectedService({ ...selectedService, MoTaDichVu: e.target.value })}
                    />
                    </div>
                    <div className="panelGhiChu">
                      <label>Ghi chú</label>
                      <textarea
                        placeholder="Ghi chú thông tin dịch vụ"
                        type="text"
                        value={selectedService?.GhiChu ?? ""}
                        onChange={(e) => setSelectedService({ ...selectedService, GhiChu: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </form>
              <div className="buttonService">
                <Button
                  label="Lưu"
                  icon="pi pi-save"
                  onClick={handleSaveService}
                />
                {/* <Button
                  label="Chỉnh sửa"
                  icon="pi pi-save"
                  onClick={handleUpdateService}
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
                  onClick={handleDeleteService}
                  disabled={!MaDichVu}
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
