"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { Calendar } from "primereact/calendar";
import React, { useState, useEffect, useRef } from "react";
import { InputTextarea } from "primereact/inputtextarea";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import { Avatar } from "primereact/avatar";
import { Tag } from "primereact/tag";
import { useSelector, useDispatch } from "react-redux";
import "@/styles/globals_admin.css"; // Import CSS riêng cho Admin
import { InputText } from "primereact/inputtext";
import { Column } from "primereact/column";
import { InputNumber } from "primereact/inputnumber";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import Link from "next/link";
import { DataTable } from "primereact/datatable";
import { TabMenu } from "primereact/tabmenu";
import { Image } from "primereact/image";
import { Dropdown } from "primereact/dropdown";
import { useMountEffect } from "primereact/hooks";
import { Messages } from "primereact/messages";
import { RadioButton } from "primereact/radiobutton";

// import { Panel } from 'primereact/panel';
import { Toast } from "primereact/toast";
import axios from "axios";
export default function AddInventory() {
  //#region KHAI BÁO
  const createdAt = new Date();
    const toast = useRef(null);
  
  const column = [
    { field: "STT", header: "STT" },
    { field: "MaSanPham", header: "Mã sản phẩm" },
    { field: "TenSanPham", header: "Tên sản phẩm" },
    { field: "SoLuongTonKho", header: "Tồn kho" },
    { field: "SoLuongThucTe", header: "SL thực tế", editable: true },
    { field: "SoLuongLech", header: "SL lệch" },
    { field: "GiaTriLech", header: "Giá trị lệch" },
  ];
  const [dataInventory, setDataInventory] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [data, setData] = useState([]);
    const [isDanhMucVisible, setIsDanhMucVisible] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedDanhMuc, setSelectedDanhMuc] = useState([]); // lưu checkbox
  const [searchTerm, setSearchTerm] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isCategoryVisible, setCategoryVisible] = useState(false);
  const [ingredients, setIngredients] = useState([]);
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const [selectedProducts, setSelectedProducts] = useState([]); 
  const [history, setHistory] = useState([]); 
  const [danhSachSPKiemKho, setdanhSachSPKiemKho] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên

  const tabMenu = [
    { label: "Tất cả", icon: "pi pi-list" },
    { label: "Khớp", icon: "pi pi-check-circle" },
    { label: "Lệch", icon: "pi pi-exclamation-triangle" },
    { label: "Chưa kiểm", icon: "pi pi-hourglass" },
  ];
  const searchContainerRef = useRef(null);
  const [summary, setSummary] = useState({
  tongSLThucTe: 0,
  tongSLThucTeKhop: 0,
  tongLechTang: 0,
  tongLechGiam: 0,
  tongChenhLech: 0,
  tongTienLechTang: 0,
  tongTienLechGiam: 0,
  tongGiaTriChenhLech: 0,
});
  const [dataEmployee, setDataEmployee] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [chiNhanhData, setchiNhanhData] = useState([]);
  const [selectedChiNhanhData, setSelectedChiNhanhData] = useState(null);

  //#endregion
  



  //#region CALL API
  useEffect(() => {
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
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setData(response.data.data || []);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });

    axios
      .get("http://localhost:3000/api/kiemkho")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setDataInventory(response.data.data || []);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });

    axios
      .get("http://localhost:3000/api/danhmucsanpham")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setCategoryData(response.data.data || []);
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
  }, []);

  //#endregion
  const handleDone = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/sanpham');
    const allProducts = Array.isArray(response.data) ? response.data : response.data.data;

    if (!Array.isArray(allProducts)) {
      throw new Error('Dữ liệu trả về không phải là mảng');
    }

    const filtered = allProducts.filter((sp) =>
      selectedDanhMuc.includes(sp.MaDanhMucSanPham)
    );

    setSelectedProducts((prev) => {
      const maSanPhamSet = new Set(prev.map((p) => p.MaSanPham));
      const newItems = filtered
      .filter((sp) => !maSanPhamSet.has(sp.MaSanPham))
      .map((sp) => ({
        ...sp,
        SoLuongThucTe: sp.SoLuongTonKho,
        SoLuongLech: 0,
        GiaTriLech: 0,
      }));

      return [...prev, ...newItems];
    });

    setSelectedDanhMuc([]); // Reset nếu cần
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
  }
};



//#region ẨN FORM
  const closeForm = () => {
    setCategoryVisible(false); // Đóng form khi click vào dấu X
  };
  // Hàm để toggle trạng thái hiển thị/ẩn div
  const toggleCategoryVisibility = () => {
    setCategoryVisible(!isCategoryVisible); // Chuyển đổi giữa true/false
  };
//#endregion
  




  //#region LỌC DỮ LIỆU TRONG TABLE
  const filteredData = data.filter(
    (item) =>
      item.TenSanPham &&
      item.TenSanPham.toLowerCase().includes(searchTerm.toLowerCase()) // Kiểm tra TenSanPham
  );
  // Hàm xử lý khi người dùng thay đổi tìm kiếm
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setIsVisible(e.target.value.length > 0); // Chỉ hiển thị danh sách khi có từ khóa tìm kiếm
  };
  //#endregion
  

  


//#region LỊCH SỬ KIỂM KHO - THAO TÁC
const addToHistory = (item, thaoTac) => {
  setHistory((prev) => [
    {
      timestamp: new Date().toLocaleString(),
      maSanPham: item.MaSanPham,
      tenSanPham: item.TenSanPham,
      thaoTac: thaoTac,
    },
    ...prev,
  ]);
};

//#endregion




  //#region MESS DATA KHI PHIẾU KK TRỐNG
    const getEmptyMessage = () => {
  if (selectedProducts.length === 0) {
    return (
      <div className="empty-message-container">
        <i className="pi pi-inbox empty-icon" style={{ fontSize: '3rem', opacity: 0.5 }}></i>
        <p>Danh sách kiểm kho hiện đang trống. Hãy tìm và thêm sản phẩm để bắt đầu.</p>
      </div>
    );
  } else {
    return (
      <div className="empty-message-container">
        <i className="pi pi-inbox empty-icon" style={{ fontSize: '2.5rem', opacity: 0.5 }}></i>
        <p>Không tìm thấy kết quả nào phù hợp.</p>
      </div>
    );
  }
};

  //#endregion




//#region CLICK RA NGOÀI
useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target)
    ) {
      setIsVisible(false); // Ẩn dropdown
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

//#endregion





//#region TÍNH TOÁN 
const handleRemove = (index) => {
    setSelectedProducts((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };
useEffect(() => {
  updateSummary(selectedProducts);
}, [selectedProducts]);
const onThucTeChange = (maSanPham, newValue) => {
  const updated = selectedProducts.map((item) => {
    if (item.MaSanPham !== maSanPham) return item;

    const oldValue = item.SoLuongThucTe;

    if (newValue === null) {
      addToHistory(item, `Xóa số lượng thực tế (trước đó là ${oldValue ?? "null"})`);
      return {
        ...item,
        SoLuongThucTe: null,
        SoLuongLech: null,
        GiaTriLech: null,
      };
    } else {
      const soLuongLech = newValue - item.SoLuongTonKho;
      const giaTriLech = soLuongLech * item.GiaNhap;

      if (oldValue !== newValue) {
        addToHistory(item, `Cập nhật số lượng thực tế từ ${oldValue ?? "null"} → ${newValue}`);
      }

      return {
        ...item,
        SoLuongThucTe: newValue,
        SoLuongLech: soLuongLech,
        GiaTriLech: giaTriLech,
      };
    }
  });

  setSelectedProducts(updated);
  updateSummary(updated);
};
const renderEditableThucTe = (rowData) => {
  return (
    <InputNumber
      value={rowData.SoLuongThucTe}
      onValueChange={(e) =>
        onThucTeChange(rowData.MaSanPham, e.value)
      }
      mode="decimal"
      useGrouping={true}
      locale="en-US"
      allowEmpty
    />
  );
};
const handleItemClick = (item) => {
  const exists = selectedProducts.some(
    (sp) => sp.MaSanPham === item.MaSanPham
  );
  if (!exists) {
    const soLuongThucTe = item.SoLuongTonKho;
    const soLuongLech = 0;
    const giaTriLech = 0;

    const withDefaults = {
      ...item,
      SoLuongThucTe: soLuongThucTe,
      SoLuongLech: soLuongLech,
      GiaTriLech: giaTriLech,
    };

    setSelectedProducts([...selectedProducts, withDefaults]);
  }
};

useEffect(() => {
  const filtered = getFilteredProducts(); // lấy theo tab hiện tại

  let tongSLThucTe = 0;
  let tongSLThucTeKhop = 0;

  let tongLechTang = 0;
  let tongTienLechTang = 0;

  let tongLechGiam = 0;
  let tongTienLechGiam = 0;

  filtered.forEach(item => {
const slTon = Number(item.SoLuongTonKho) || 0;
const slThuc = Number(item.SoLuongThucTe) || 0;
const giaNhap = Number(item.GiaNhap) || 0;
const slLech = Number(slThuc - slTon) ;
    tongSLThucTeKhop += slThuc;
    tongSLThucTe += slThuc;

    if (activeIndex === 2) {
      if (slLech > 0) {
        tongLechTang += slLech;
        tongTienLechTang += slLech * giaNhap;
      }
      if (slLech < 0) {
        tongLechGiam += slLech;
        tongTienLechGiam += slLech * giaNhap;
      }
    }
  });

  const tongChenhLech = tongLechTang + tongLechGiam;
  const tongGiaTriChenhLech = tongTienLechTang + tongTienLechGiam;

  setSummary({
    tongSLThucTe,
    tongSLThucTeKhop,
    tongLechTang,
    tongLechGiam,
    tongChenhLech,
    tongTienLechTang,
    tongTienLechGiam,
    tongGiaTriChenhLech
  });
}, [activeIndex, data]);
const updateSummary = (products) => {
  let tongSLThucTeKhop = 0;
  let tongSLThucTe = 0;
  let tongLechTang = 0;
  let tongLechGiam = 0;
  let tongTienLechTang = 0;
  let tongTienLechGiam = 0;

  products.forEach(item => {
const slThuc = Number(item.SoLuongThucTe) || 0;
const slLech = Number(item.SoLuongLech) || 0;
const giaNhap = Number(item.GiaNhap) || 0;

    tongSLThucTe += slThuc;
      tongSLThucTeKhop  += slThuc;
    if (activeIndex === 2) {
      if (slLech > 0) {
        tongLechTang += slLech;
        tongTienLechTang += slLech * giaNhap;
      }
      if (slLech < 0) {
        tongLechGiam += slLech;
        tongTienLechGiam += slLech * giaNhap;
      }
    }
  });

  setSummary({
    tongSLThucTeKhop,
    tongSLThucTe,
    tongLechTang,
    tongLechGiam,
    tongChenhLech: tongLechTang + tongLechGiam,
    tongTienLechTang,
    tongTienLechGiam,
    tongGiaTriChenhLech: tongTienLechTang + tongTienLechGiam,
  });
};
const getFilteredProducts = () => {
  if (activeIndex === 1) {
    // Tab Khớp
    return selectedProducts.filter(
      (item) =>
        item.SoLuongThucTe !== null &&
        item.SoLuongThucTe !== undefined &&
        Number(item.SoLuongThucTe) === Number(item.SoLuongTonKho)
    );
  }

  if (activeIndex === 2) {
    // Tab Lệch
    return selectedProducts.filter(
      (item) =>
        item.SoLuongThucTe !== null &&
        item.SoLuongThucTe !== undefined &&
        Number(item.SoLuongThucTe) !== Number(item.SoLuongTonKho)
    );
  }

  if (activeIndex === 3) {
    // Tab Chưa kiểm
    return selectedProducts.filter(
      (item) =>
        item.SoLuongThucTe === null ||
        item.SoLuongThucTe === undefined
    );
  }

  return selectedProducts; // Tất cả
};
//#endregion

//#region THÊM PHIẾU 
  const handleSaveAll = async () => {
    // tạo hóa đơn kiểm kho
    const hoadon = {
      ThoiGianThucHienKiemKho: createdAt,
      NgayCanBangKho: createdAt,
      MaNhanVien: selectedEmployee || null,
      MaChiNhanh: selectedChiNhanhData || null,
      TongChenhLech: 0,
      SoLuongLechTang: 0,
      SoLuongLechGiam: 0,
      GhiChu: null,
      TrangThaiKiemKho: "Phiếu tạm" || null
    }
    // chi tiết hóa đơn
    
    const chiTietHoaDon = {
      MaKiemKho: null,
      MaSanPham: setData || null,
      SoLuongThucTe: 0
    }
  };
  
//#endregion


  return (
    <div className="AddInventory">
      <div className="wrapperLeft">
        <div className="wrLeftTop">
          <div className="leftTopLeft">
            <Link href="/server/products/inventory">
              <Button icon="pi pi-arrow-left" className="return"></Button>
            </Link>

            <h2>Kiểm kho</h2>
            <div className="p-inputgroup" ref={searchContainerRef}>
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
                  {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                      <li
                        key={item.MaSanPham}
                        className="searchInventoryProduct"
                        onClick={() => handleItemClick(item)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inf">
                          <div className="infLeft">
                            <img src="/1.png" width={"20px"}></img>
                          </div>
                          <div className="infRight">
                            <div className="infRight1">
                              <strong>{item.TenSanPham}</strong>
                            </div>
                            <div className="infRight2">
                              <span>Mã sản phẩm: {item.MaSanPham}</span>
                              <span>Giá tiền: {item.GiaNhap}</span>
                            </div>
                            <div className="infRight3">
                              <span>Tồn kho: {item.SoLuongTonKho}</span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li>Không tìm thấy sản phẩm nào</li>
                  )}
                </ul>
              )}

              <Button
                icon="pi pi-list"
                className="groupSearchCate"
                onClick={toggleCategoryVisibility}
              ></Button>
            </div>
          </div>
        </div>
        <div className="wrLeftMiddle">
          <TabMenu
            model={tabMenu}
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
          >
            <div className="dataTable">
              <div className="display" style={{ marginTop: "1rem" }}>
                <DataTable
                  value={getFilteredProducts()}
                  emptyMessage={getEmptyMessage()}
                  scrollable
                  className="no-wrap-header"
                >
                  {/* Các cột: xóa, STT, mã sản phẩm, tên, tồn kho, thực tế, lệch, giá trị lệch */}
                  <Column
                    header=""
                    body={(rowData, options) => (
                      <Button
                        icon="pi pi-trash"
                        className="p-button-danger p-button-sm"
                        onClick={() => handleRemove(options.rowIndex)}
                      />
                    )}
                    style={{ width: "80px", textAlign: "center" }}
                  />
                  <Column
                    header="STT"
                    body={(rowData, options) => options.rowIndex + 1}
                    style={{ width: "60px", textAlign: "center" }}
                  />
                  <Column field="MaSanPham" header="Mã sản phẩm" />
                  <Column field="TenSanPham" header="Tên sản phẩm" />
                  <Column
                    field="SoLuongTonKho"
                    header="Số lượng tồn kho"
                    body={(rowData) =>
                      new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 0,
                      }).format(rowData.SoLuongTonKho)
                    }
                  />
                  <Column
                    field="SoLuongThucTe"
                    header="Số lượng thực tế"
                    body={renderEditableThucTe}
                  />
                  <Column field="SoLuongLech" header="Số lượng lệch" />
                  <Column
                    field="GiaTriLech"
                    header="Giá trị lệch"
                    body={(rowData) =>
                      new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 0,
                      }).format(rowData.GiaTriLech)
                    }
                  />
                </DataTable>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="wrapperRight">
        <div className="wrpRightTop">
          <Card className="form-card">
            <div className="form-header">
              <div className="user-info">
                <Avatar icon="pi pi-user" shape="circle" size="small" />
                <span className="username">tuntun</span>
              </div>
              <Calendar
                value={createdAt}
                showTime
                hourFormat="24"
                disabled
                readOnlyInput
              />
            </div>

            <div className="form-row">
              <div className="form-groups">
                <label className="form-label">Mã kiểm kho</label>
                <InputText
                  value="Mã phiếu tự động"
                  disabled
                  className="form-input"
                />
              </div>
              <div className="form-groups dropdown">
                <Dropdown
                  value={selectedEmployee} // <-- MÃ nhân viên (value)
                  options={dataEmployee} // <-- Array [{ label, value }]
                  optionLabel="label" // <-- Dùng label để hiển thị
                  optionValue="value" // <-- Dùng value để lưu
                  onChange={(e) => setSelectedEmployee(e.value)}
                  placeholder="NV thực hiện"
                />
                <Dropdown
                  value={selectedChiNhanhData}
                  options={chiNhanhData}
                  optionLabel="label"
                  optionValue="value"
                  onChange={(e) => setSelectedChiNhanhData(e.value)}
                  placeholder="Tại chi nhánh"
                />
              </div>
              <div className="form-groups">
                <label className="form-label">Trạng thái</label>
                <InputText value="Phiếu tạm" disabled className="form-input" />
              </div>
            </div>

            {activeIndex === 0 && (
              <div className="form-groups">
                <label className="form-label">Tổng SL thực tế</label>
                <label className="form-label">
                  {!isNaN(Number(summary.tongSLThucTe))
                    ? Number(summary.tongSLThucTe).toLocaleString()
                    : "0"}
                </label>
              </div>
            )}
            {activeIndex === 1 && (
              <div className="form-groups">
                <label className="form-label">Tổng SL thực tế</label>
                <label className="form-label">
                  {!isNaN(Number(summary.tongSLThucTe))
                    ? Number(summary.tongSLThucTe).toLocaleString()
                    : "0"}
                </label>
              </div>
            )}
            {activeIndex === 2 && (
              <>
                <div className="form-groups">
                  <label className="form-label">
                    Tổng lệch tăng ({summary.tongLechTang?.toLocaleString()})
                  </label>
                  <label className="form-label">
                    {Number(summary.tongTienLechTang ?? 0).toLocaleString()}
                  </label>
                </div>
                <div className="form-groups">
                  <label className="form-label">
                    Tổng lệch giảm ({summary.tongLechGiam.toLocaleString()}){" "}
                  </label>
                  <label className="form-label">
                    {Number(summary.tongTienLechGiam ?? 0).toLocaleString()}
                  </label>
                </div>
                <div className="form-groups">
                  <label className="form-label">
                    Tổng chênh lệch ({summary.tongChenhLech.toLocaleString()})
                  </label>
                  <label className="form-label">
                    {Number(summary.tongGiaTriChenhLech ?? 0).toLocaleString()}
                  </label>
                </div>
              </>
            )}
            {activeIndex === 3 && (
              <div className="form-groups">
                <label className="form-label">Tổng SL thực tế</label>
                <label className="form-label">
                  {Number(summary.tongSLThucTe ?? 0).toLocaleString()}
                </label>
              </div>
            )}

            <div className="formgroup">
              <label className="form-label">Ghi chú</label>
              <InputTextarea
                rows={3}
                className="form-input"
                placeholder="Ghi chú"
              />
            </div>
          </Card>
          <div className="wrpRightMiddle">
            <h4>Kiểm gần đây</h4>
            <div className="stockHistory">
              {Array.isArray(history) && history.length > 0 ? (
                <ul>
                  {history.map((entry, index) => (
                    <li key={index}>
                      [{entry.timestamp}] {entry.tenSanPham} ({entry.maSanPham}
                      ): {entry.thaoTac}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Chưa có lịch sử kiểm kho</p>
              )}
            </div>
          </div>

          <div className="wrpRightBottom">
            <Button icon="pi pi-copy" className="temporySave">
              Lưu tạm
            </Button>
            <Button icon="pi pi-check" className="done">
              Hoàn thành
            </Button>
          </div>
        </div>
      </div>
      {isCategoryVisible && (
        <div className="overlayss">
          {isCategoryVisible && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <div className="chooseCategorySearch">
                <div className="form_header">
                  <h3>Chọn nhóm hàng</h3>
                  <Button
                    icon="pi pi-times"
                    className="close-icon"
                    onClick={closeForm}
                  />
                </div>
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
                  </span>
                  <InputText placeholder="Tìm kiếm nhóm hàng" />
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3">
                  {categoryData.map((dm) => (
                    <div key={dm.MaDanhMucSanPham} className="checkLabel">
                      <Checkbox
                        inputId={`dm-${dm.MaDanhMucSanPham}`}
                        value={dm.MaDanhMucSanPham}
                        onChange={(e) => {
                          const value = e.value;
                          const checked = selectedDanhMuc.includes(value);
                          setSelectedDanhMuc((prev) =>
                            checked
                              ? prev.filter((v) => v !== value)
                              : [...prev, value]
                          );
                        }}
                        checked={selectedDanhMuc.includes(dm.MaDanhMucSanPham)}
                      />
                      <label>{dm.TenDanhMucSanPham}</label>
                    </div>
                  ))}
                </div>
                <div className="popupDanhMuc">
                  <Button onClick={handleDone}>Xong</Button>
                  <Button className="close-icon" onClick={closeForm}>
                    Bỏ qua
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
      <Toast ref={toast} />
    </div>
  );
}
