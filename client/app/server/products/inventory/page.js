"use client";
 import { useRouter } from 'next/navigation';
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { Calendar } from 'primereact/calendar';
import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import "@/styles/globals_admin.css"; // Import CSS riêng cho Admin
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { DataTable } from "primereact/datatable";
import { SplitButton } from "primereact/splitbutton";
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
export default function InventoryInventory() {
  const router = useRouter();
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////
  const items = [
    {
      label: "File tổng quan",
      icon: "pi pi-barcode",
      command: () => {
        exportToExcel();
      },
    },
    {
      label: "File chi tiết",
      icon: "pi pi-pencil",
      command: () => {
        console.log("leuleuu", data);
        
      },
    }
    
  ];

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/danhmuckiemkho");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách phiếu kiểm kho phiếu kiểm kho sản phẩm!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách phiếu kiểm kho phiếu kiểm kho sản phẩm");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachDanhMucSanPham.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách phiếu kiểm kho sản phẩm:", error);
      alert("Không thể tải danh sách phiếu kiểm kho sản phẩm!");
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
  const [dataNhanVien, setNhanVienData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaKiemKho",
    "ThoiGianThucHienKiemKho",
    "TongChenhLech",
    "TongLechTang",
    "TongLechGiam"
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/kiemkho")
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
        setChiNhanhData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setNhanVienData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setSanPhamData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);
 
  // 🟡 DANH SÁCH CÁC CỘT
    const column = [
      { field: "MaKiemKho", header: "Mã phiếu kiểm kho" }, //
      { field: "ThoiGianThucHienKiemKho", header: "Thời gian thực hiện" }, //
      { field: "MaNhanVienThucHien", header: "Tài khoản tạo" },
      { field: "TenChiNhanh", header: "Chi nhánh" },
      { field: "TenSanPham", header: "Tên sản phẩm" },
      { field: "SoLuongThucTe", header: "Số lượng thực tế" },
      { field: "SoLuongLech", header: "Số lượng lệch" },
      { field: "GiaTriLech", header: "Giá trị lệch" },
      { field: "TongThucTe", header: "Tổng thực tế" },
      { field: "TongLechTang", header: "Tổng lệch tăng" },
      { field: "TongLechGiam", header: "Tổng lệch giảm" },
      { field: "TongChenhLech", header: "Tổng chênh lệch" },
      { field: "TrangThaiKiemKho", header: "Trạng thái kiểm kho" },
      { field: "GhiChu", header: "Ghi chú" }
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
  // Khai báo các state cho dữ liệu phiếu kiểm kho sản phẩm
  const [MaKiemKho, setMaKiemKho] = useState("");
  const [ThoiGianThucHienKiemKho, setThoiGianThucHienKiemKho] = useState("");
  const [MaNhanVienThucHien, setMaNhanVienThucHien] = useState("");
  const [MaChiNhanh, setMaChiNhanh] = useState("");
  const [MaSanPham, setMaSanPham] = useState("");
  const [SoLuongThucTe, setSoLuongThucTe] = useState("");
  const [SoLuongLech, setSoLuongLech] = useState("");
  const [GiaTriLech, setGiaTriLech] = useState("");
  const [TongThucTe, setTongThucTe] = useState("");
  const [TongLechTang, setTongLechTang] = useState("");
  const [TongLechGiam, setTongLechGiam] = useState("");
  const [TongChenhLech, setTongChenhLech] = useState("");
  const [TrangThaiKiemKho, setTrangThaiKiemKho] = useState("");
  const [GhiChu, setGhiChu] = useState("");
  const [kiemkhoList, setKiemKhoList] = useState([]);

  // Hàm xóa phiếu kiểm kho sản phẩm
  const handleDeleteInventory = async (MaKiemKho) => {
    if (!MaKiemKho) {
      alert("Vui lòng chọn phiếu kiểm kho sản phẩm trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/kiemkho/${MaKiemKho}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa phiếu kiểm kho sản phẩm thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách phiếu kiểm kho sản phẩm
        setKiemKhoList((prevList) => prevList.filter((sp) => sp.MaKiemKho !== MaKiemKho));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa phiếu kiểm kho sản phẩm:", error);
      alert("Có lỗi xảy ra khi xóa phiếu kiểm kho sản phẩm!");
    }
  };
  

  // Hàm xử lý lưu khi thêm phiếu kiểm kho sản phẩm
  const handleSaveInventory = async () => {
    const MaKiemKho = selectedInventory?.MaKiemKho;
    const ThoiGianThucHienKiemKho = selectedInventory?.ThoiGianThucHienKiemKho;
    const MaNhanVienThucHien = selectedInventory?.MaNhanVienThucHien;
    const MaChiNhanh = selectedInventory?.MaChiNhanh;
    const MaSanPham = selectedInventory?.MaSanPham;
    const SoLuongThucTe = selectedInventory?.SoLuongThucTe;
    const SoLuongLech = selectedInventory?.SoLuongLech;
    const GiaTriLech = selectedInventory?.GiaTriLech;
    const TongThucTe = selectedInventory?.TongThucTe;
    const TongLechTang = selectedInventory?.TongLechTang;
    const TongLechGiam = selectedInventory?.TongLechGiam;
    const TongChenhLech = selectedInventory?.TongChenhLech;
    const TrangThaiKiemKho = selectedInventory?.TrangThaiKiemKho;
    const GhiChu = selectedInventory?.GhiChu;
    console.log("📌 Giá trị MaKiemKho trước khi gửi API:", MaKiemKho);
    console.log("📌 Giá trị ThoiGianThucHienKiemKho trước khi gửi API:", ThoiGianThucHienKiemKho);
    console.log("📌 Giá trị MaNhanVienThucHien trước khi gửi API:", MaNhanVienThucHien);
    console.log("📌 Giá trị MaChiNhanh trước khi gửi API:", MaChiNhanh);
    console.log("📌 Giá trị MaSanPham trước khi gửi API:", MaSanPham);
    console.log("📌 Giá trị SoLuongThucTe trước khi gửi API:", SoLuongThucTe);
    console.log("📌 Giá trị SoLuongLech trước khi gửi API:", SoLuongLech);
    console.log("📌 Giá trị GiaTriLech trước khi gửi API:", GiaTriLech);
    console.log("📌 Giá trị TongThucTe trước khi gửi API:", TongThucTe);
    console.log("📌 Giá trị TongLechTang trước khi gửi API:", TongLechTang);
    console.log("📌 Giá trị TongLechGiam trước khi gửi API:", TongLechGiam);
    console.log("📌 Giá trị TongChenhLech trước khi gửi API:", TongChenhLech);
    console.log("📌 Giá trị TrangThaiKiemKho trước khi gửi API:", TrangThaiKiemKho);
    console.log("📌 Giá trị GhiChu trước khi gửi API:", GhiChu);
    const inventoryData = {
       MaKiemKho,
      ThoiGianThucHienKiemKho,
      MaNhanVienThucHien,
      MaChiNhanh,
      MaSanPham,
      SoLuongThucTe,
      SoLuongLech,
      GiaTriLech,
      TongThucTe,
      TongLechTang,
      TongLechGiam,
      TongChenhLech,
      TrangThaiKiemKho,
      GhiChu
    };
  
    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(inventoryData, null, 2));
  
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/kiemkho", inventoryData);
      } else if (formMode === "edit") {
        if (!MaKiemKho || MaKiemKho.trim() === "") {
          console.error("❌ Lỗi: MaKiemKho không hợp lệ!", MaKiemKho);
          return;
        }
  
        console.log("🔗 Mã phiếu kiểm kho sản phẩm trong URL:", MaKiemKho);
        response = await axios.put(`http://localhost:3000/api/SanPham/${MaKiemKho}`, inventoryData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật phiếu kiểm kho sản phẩm thành công!" : "Thêm phiếu kiểm kho sản phẩm thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu phiếu kiểm kho sản phẩm:", error);
  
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
    status: false,
    time: false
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
  const itemInventory = ["Tất cả", "Phiếu tạm", "Đã cân bằng kho", "Đã hủy"];
  const filterInventory = data.filter(inventory => {
    switch(selectedItem){
      case "Phiếu tạm":
        return data.DinhMucTonItNhat < 5;
      case "Đã cân bằng kho":
        return data.DinhMucTonNhieuNhat > 100;
        case "Đã hủy":
          return data.SoLuongTonKho > 0; // Còn hàng
        default:
          return true;
    }
  })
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
                  
                  <div className="cards_information-middle">
                    <div className="cards_information-middle--information">
                      <table>
                        <tbody>
                          <tr>
                            <td>Mã kiểm kho: </td>
                            <td>{data.MaKiemKho}</td>
                          </tr>
                          <tr>
                            <td>Thời gian kiểm kho: </td>
                            <td>{data.ThoiGianThucHienKiemKho}</td>
                          </tr>
                          <tr>
                            <td>Trạng thái: </td>
                            <td>{data.TrangThaiKiemKho}</td>
                          </tr>
                          <tr>
                            <td>Chi nhánh: </td>
                            <td>{data.TenChiNhanh}</td>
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
                  <div className="cards_information-datatable">
                  <DataTable value={filteredInventorys}  dataKey="MaSanPham" >
                    <Column field="MaSanPham" header="Mã sản phẩm" sortable></Column>
                    <Column field="TenSanPham" header="Tên sản phẩm" ></Column>
                    <Column field="SoLuongTonKho" header="Số lượng tồn kho" ></Column>
                    <Column field="SoLuongThucTe" header="Số lượng thực tế" ></Column>
                    <Column field="SoLuongLech" header="Số lượng lệch" ></Column>
                    <Column field="GiaTriLech" header="Giá trị lệch" ></Column>
                    <Column headerStyle={{ width: '4rem' }}></Column>
                  </DataTable>
                  </div>
                  <div className="cards_information-bottom">
                    <Button className="button printbarcode" icon="pi pi-barcode">
                      {" "}
                      Lưu phiếu
                    </Button>
                    <Button className="button update" icon="pi pi-pencil" onClick={() => {
                      setIsVisible(true);
                      console.log("Dữ liệu sản phẩm:", data); // Kiểm tra dữ liệu trước khi truyền vào
                      handleEditProduct(data);
                    }}>
                      Cập nhật
                    </Button>
                    <Button className="button copy" icon="pi pi-copy">
                      Sao chép
                    </Button>
                    <Button className="button stop" icon="pi pi-stop">
                      Xuất file
                    </Button>
                    <Button
                      className="button delete"
                      icon="pi pi-trash"
                      onClick={() => handleDeleteProduct(data.MaSanPham)}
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
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedInventory, setSelectedInventory] = useState(null); // Lưu thông tin phiếu kiểm kho sản phẩm
    console.log("Mã phiếu kiểm kho sản phẩm trước khi gửi API:", selectedInventory?.MaKiemKho);

  const handleAddInventory = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
    setSelectedInventory(null); // Xóa dữ liệu cũ
    setIsVisible(true); // Mở form
    // Reset tất cả các trường input
    setMaKiemKho("");
  };
  const [dataChiNhanh, setChiNhanhData] = useState([]);
  const [dataSanPham, setSanPhamData] = useState([]);

  const enrichedInventorys = data.map((inventory) => {
    const chinhanh = dataChiNhanh.find(
      (chinhanh) => chinhanh.MaChiNhanh === inventory.MaChiNhanh
    );
    const sanpham = dataSanPham.find(
      (sp) => sp.MaSanPham === inventory.MaSanPham
    );
    return {
      ...inventory,
      TenChiNhanh: chinhanh ? chinhanh.TenChiNhanh : "Không xác định",
      TenSanPham: sanpham ? sanpham.TenSanPham : "Không xác định",
    };
  });
  const handleEditInventory = (inventory) => {
    console.log("Danh mục sản phẩm được chọn:", inventory); // Kiểm tra inventory có dữ liệu chưa
    setFormMode("edit");
    setSelectedInventory(inventory);
    setIsVisible(true);
  };
  const [searchTerm, setSearchTerm] = useState("");
  const filteredInventory = enrichedInventorys.filter((inventory) =>
    [
      inventory.MaSanPham || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (inventory.MaSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) 
    )
  );
  const filteredInventorys = enrichedInventorys.filter((inventory) =>
    [
      inventory.MaKiemKho || "",
      inventory.TenSanPham || "",
      inventory.TenChiNhanh || "",
      inventory.TenNhanVien || "",
      inventory.MaSanPham || "",
      inventory.MaChiNhanh || "",
      inventory.MaNhanVien || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (inventory.MaKiemKho || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (inventory.TenSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
      (inventory.TenChiNhanh || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (inventory.TenNhanVien || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
      (inventory.MaSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (inventory.MaChiNhanh || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (inventory.MaNhanVien || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchInventorys();
    }
  };
  const [filterType, setFilterType] = useState("dropdown");
  const [selectedTime, setSelectedTime] = useState(null);
  const [dates, setDates] = useState(null);
    const groupedTimes = [
        {
            label: 'Theo ngày và tuần',
            items: [
                { label: 'Hôm nay', value: 'Berlin' },
                { label: 'Hôm qua', value: 'Frankfurt' },
                { label: 'Tuần này', value: 'Hamburg' },
                { label: 'Tuần trước', value: 'Munich' },
                { label: '7 ngày qua', value: 'Munich' }
            ]
        },
        {
            label: 'Theo tháng và quý',
            items: [
                { label: 'Tháng này', value: 'Chicago' },
                { label: 'Tháng trước', value: 'Los Angeles' },
                { label: 'Tháng này (âm lịch)', value: 'New York' },
                { label: 'Tháng trước (âm lich)', value: 'San Francisco' },
                { label: '30 ngày qua', value: 'Chicago' },
                { label: 'Quý này', value: 'New York' },
                { label: 'Quý trước', value: 'San Francisco' }
            ]
        },
        {
            label: 'Theo năm',
            items: [
                { label: 'Năm nay', value: 'Kyoto' },
                { label: 'Năm trước', value: 'Osaka' },
                { label: 'Năm nay (âm lịch)', value: 'Tokyo' },
                { label: 'Năm trước (âm lịch)', value: 'Yokohama' },
                { label: 'Toàn thời gian', value: 'Tokyo' },
            ]
        }
    ];


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Inventory">
        <div className="inventory_left">
          <div className="inventory search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã kiểm phiếu, mã - tên hàng"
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
              <div className="rightT">
                <Button
                  icon={visibleSections.status ? "pi pi-chevron-up" : "pi pi-chevron-down"} // Dấu mũi tên lên/xuống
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
                    <RadioButton inputId={item} name="selectedItem" value={item} onChange={(e) => setSelectedItem(e.value)} checked={selectedItem === item} />
                    
                    <label htmlFor={item}>{item}</label>
                  </div>
                ))}
              </div>
            </motion.div>
            )}
              
            </div>
          </div>
          <div className="inventory time">
            <div className="inventoryTitle">
              <div className="leftT">
                <h3>Thời gian</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={visibleSections.time ? "pi pi-chevron-up" : "pi pi-chevron-down"} // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("time")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>

            <div className="menuGroupBrand">
            {visibleSections.time && (
                <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                className="menuGroupCategory" style={{ overflow: "hidden", listStyle: "none", padding: 0 }} >
                 <div style={{ display: "flex",flexDirection: "column",gap:"0.5rem" }}>
                    {/* Radio + Dropdown */}
                    <div  style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <RadioButton
                        inputId="rb1" 
                        value="dropdown"
                        onChange={(e) => setFilterType(e.value)}
                        checked={filterType === "dropdown"}
                      />
                      <Dropdown
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.value)}
                        options={groupedTimes}
                        optionLabel="label"
                        id="rb1"
                        optionGroupLabel="label"
                        optionGroupChildren="items"
                        placeholder="Tháng này"
                        
                      />
                    </div>

                    {/* Radio + Calendar */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <RadioButton
                        inputId="rb2"
                        value="calendar"
                        onChange={(e) => setFilterType(e.value)}
                        checked={filterType === "calendar"}
                      />
                      <Calendar
                        value={dates}
                        onChange={(e) => setDates(e.value)}
                        selectionMode="range"
                        readOnlyInput
                        hideOnRangeSelection
                        placeholder="Từ ngày - Đến ngày"
                        
                      />
                    </div>
                  </div>

                </motion.ul>
            )}
            </div>
          </div>
        </div>
        <div className="inventory_right">
          <div className="inventory_right-header">
            <div className="title-header">
              <h2>Phiếu kiểm kho</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    router.push('http://localhost:3001/server/products/addInventory'); // ví dụ: '/them-moi-kho'
                  }}
                  
                ></Button>{" "}
              </div>
             
              <div className="button export">
                <SplitButton
                  label={<span>Xuất file</span>}
                  icon="pi pi-upload"
                  model={items}
                  severity="contrast"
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
          <div className="inventory_ringht-display">
            <div className="col-12">
              <div className="card">
                <DataTable
                  value={filteredInventorys}
                  paginator
                  rows={5}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaKiemKho"
                  emptyMessage={
                <div className="empty-message-container">
                    <i className="pi pi-inbox empty-icon" style={{ fontSize: '3rem', opacity: 0.5 }}></i>
                    <p>Bạn chưa tạo phiếu kiểm kho nào. Hãy bắt đầu bằng cách nhấn {"Thêm mới!"}</p>
                </div>
            }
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
       
        <Toast ref={toast} />
      </div>
    </motion.div>
  );
}
