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
export default function Bed() {
  //#region KHAI BÁO 
      const [selectedItem, setSelectedItem] = useState( "Tất cả");
    const itemInventory = ["Tất cả","Đang hoạt động", "Ngừng hoạt động", "Trống", "Đã đặt trước"];
  const [isVisible, setIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [dataRoom, setDataRoom] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaGiuong",
    "TenGiuong",
    "TrangThai",
    "MaPhong"
  ]);
    const [searchTerm, setSearchTerm] = useState("");

  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
    const [MaGiuong, setMaGiuong] = useState("");
  const [TenGiuong, setTenGiuong] = useState("");
  const [NhaCungCapList, setNhaCungCapList] = useState([]);

  //#endregion



  
  //#region CALL API
    useEffect(() => {
    setDataRoom([]);
    axios
      .get("http://localhost:3000/api/giuong")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
      axios
      .get("http://localhost:3000/api/phong")
      .then((response) => {
        console.log("Dữ liệu nhập hàng từ API:", response.data);
        setDataRoom(response.data.data || []);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);

  //#endregion
  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/giuong");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách giường spa!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách giường spa");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachGiuong.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách giường spa:", error);
      alert("Không thể tải danh sách giường spa!");
    }
  };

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

  
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  const enrichedData = data.map((giuong) => {
  const phong = dataRoom.find((p) => p.MaPhong === giuong.MaPhong);
  return {
    ...giuong,
    TenPhong: phong ? phong.TenPhong : "Không xác định",
    MaPhong: phong ? phong.MaPhong : "Không xác định",
  };
});
  const filteredBeds = enrichedData.filter((item) => {
  const combined = `
    ${item.MaGiuong}
    ${item.TenGiuong}
    ${item.MaPhong}
    ${item.TenPhong}
  `.toLowerCase();

  const matchesStatusFilter = (() => {
    switch (selectedItem) {
      case "Đang hoạt động":
        return item.TrangThai === "Đang hoạt động";
      case "Trống":
        return item.TrangThai === "Trống";
      case "Đã đặt trước":
        return item.TrangThai === "Đã đặt trước";
      case "Ngừng hoạt động":
        return item.TrangThai === "Ngừng hoạt động";
      default:
        return true;
    }
  })();
  return combined.includes(searchTerm.toLowerCase()) && matchesStatusFilter;
});
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaGiuong", header: "Mã giường spa" },
    { field: "TenGiuong", header: "Tên giường spa" },
    { field: "TrangThai", header: "Trạng thái" },
    { field: "TenPhong", header: "Mã phòng" },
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
  // Khai báo các state cho dữ liệu giường spa


  // Hàm xóa giường spa
  const handleDeleteBed = async (MaGiuong) => {
    if (!MaGiuong) {
      alert("Vui lòng chọn giường spa trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/giuong/${MaGiuong}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa giường spa thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách giường spa
        setNhaCungCapList((prevList) => prevList.filter((sp) => sp.MaGiuong !== MaGiuong));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa giường spa:", error);
      alert("Có lỗi xảy ra khi xóa giường spa!");
    }
  };
  
  // Hàm xử lý lưu khi thêm giường spa
  const handleSaveSupply = async () => {
    const MaGiuong = selectedSupply?.MaGiuong || "";
    const TenGiuong = selectedSupply?.TenGiuong || "";
    const TrangThai = selectedSupply?.TrangThai || "";
    const MaPhong = selectedSupply?.MaPhong || "";

console.log("📌 Giá trị MaGiuong trước khi gửi API:", MaGiuong);
console.log("📌 Giá trị TenGiuong trước khi gửi API:", TenGiuong);
console.log("📌 Giá trị TrangThai trước khi gửi API:", TrangThai);
console.log("📌 Giá trị MaPhong trước khi gửi API:", MaPhong);

    const supplyData = {
        TenGiuong,
        TrangThai,
        MaPhong,
    };
  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(supplyData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/giuong", supplyData);
      } else if (formMode === "edit") {
        if (!MaGiuong || MaGiuong.trim() === "") {
          console.error("❌ Lỗi: MaGiuong không hợp lệ!", MaGiuong);
          return;
        }
  
        console.log("🔗 Mã giường spa trong URL:", MaGiuong);
        response = await axios.put(`http://localhost:3000/api/giuong/${MaGiuong}`, supplyData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật giường spa thành công!" : "Thêm giường spa thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu giường spa:", error);
  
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
    status: false,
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
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedSupply, setSelectedSupply] = useState(null); // Lưu thông tin giường spa
  const handleAddBed = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
  setSelectedSupply(null); // Xóa dữ liệu cũ
  setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaGiuong("");
  setTenGiuong("");
  setTrangThai("");
  setMaPhong("");  
  };
  
  const handleEditBed = (bed) => {
    console.log("giường spa được chọn:", bed); // Kiểm tra bed có dữ liệu chưa
    setFormMode("edit");
    setSelectedSupply(bed);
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
                  <h3> {data.TenGiuong}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã giường spa: </td>
                          <td>{data.MaGiuong}</td>
                        </tr>
                        <tr>
                          <td>Tên giường spa: </td>
                          <td>{data.TenGiuong}</td>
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
                          <td>MaPhong: </td>
                          <td>
                            {data.MaPhong}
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
                    console.log("Dữ liệu giường spa:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditBed(data);
                  }}>
                    Cập nhật
                  </Button>
                  
                  <Button className="button stop" icon="pi pi-stop">
                    Ngừng hoạt động
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteBed(data.MaGiuong)}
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
      <div className="Bed">
        <div className="supply_left">
          <div className="supply search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã, tên của giường - phòng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
                    <div className="inventory status">
                      <div className="inventoryTitle">
                        <div className="leftT">
                          <h3>Trạng thái</h3>
                        </div>
                       
                      </div>
          
                      <div className="menuGroupInventory">
                        <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      >
                        <div className="itemInven">
                          {itemInventory.map((item, index) => (
                            <div key={index} className="radio-item">
                              <RadioButton inputId={item} name="selectedItem" value={item} onChange={(e) => setSelectedItem(e.value)} checked={selectedItem === item} />
                              
                              <label htmlFor={item}>{item}</label>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                     
                        
                      </div>
                    </div>
          
        </div>
        <div className="supply_right">
          <div className="supply_right-header">
            <div className="title-header">
              <h2>Giường</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddBed();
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
          <div className="supply_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredBeds}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaGiuong"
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
                <h3>{formMode === "add" ? "Thêm giường spa" : "Sửa giường spa"}</h3>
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
                        <label>Mã giường spa:</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.MaGiuong ?? ""}
                          readOnly
                          placeholder="Mã sinh tự động..."
                        />

                      </div>
                     
                      <div className="pro">
                        <label>Tên giường spa</label>
                        <InputText
                          placeholder="Tên giường spa"
                          type="text"
                          value={selectedSupply?.TenGiuong ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, TenGiuong: e.target.value })}
                        />
                      </div>
                      <div className="pro">
                        <label>MaPhong</label>
                        <InputText
                          type="text"
                          value={selectedSupply?.MaPhong ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, MaPhong: e.target.value })}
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
                          value={selectedSupply?.TrangThai ?? ""}
                          onChange={(e) => setSelectedSupply({ ...selectedSupply, TrangThai: e.target.value })}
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
                        placeholder="Ghi chú thông tin giường spa"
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
                  onClick={handleDeleteBed}
                  disabled={!MaGiuong}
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
