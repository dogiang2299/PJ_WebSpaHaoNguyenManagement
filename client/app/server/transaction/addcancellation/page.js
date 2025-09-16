"use client";
 import { saveAs } from "file-saver";
 import { Editor } from 'primereact/editor';
 import { useRouter } from 'next/navigation';
 import { useSearchParams } from 'next/navigation';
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
export default function AddCancellation() {
  

  const searchParams = useSearchParams();
  const MaXuatHuy = searchParams.get('MaXuatHuy');  
  const [xuatHuy, setXuatHuy] = useState(null);
  const [chiTietXuatHuy, setChiTietXuatHuy] = useState([]);
const [createdAt, setCreatedAt] = useState(new Date());
  const [categoryData, setCategoryData] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [dataEmployee, setDataEmployee] = useState([]);
  const [data, setData] = useState([]);
    const [chiNhanhData, setchiNhanhData] = useState([]);
    const [selectedChiNhanhData, setSelectedChiNhanhData] = useState(null);
  const [dataSupply, setDataSupply] = useState([]);
  // LẤY API SẢN PHẨM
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
      .get("http://localhost:3000/api/nhacungcap")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setDataSupply(response.data.data || []);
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
      .get("http://localhost:3000/api/danhmucsanpham")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setCategoryData(response.data.data || []);
      })
      .catch((error) => {
        console.log("Lỗi khi lấy dữ liệu: ", error);
      });
  }, []);
  const [isDanhMucVisible, setIsDanhMucVisible] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedDanhMuc, setSelectedDanhMuc] = useState([]); // lưu checkbox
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
        DonGiaNhap: sp.GiaNhap,
        SLHuy: 0,
        GiamGia: 0,
        GiaTriHuy: 0,
      }));

      return [...prev, ...newItems];
    });

    setSelectedDanhMuc([]); // Reset nếu cần
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
  }
};

  // State cho từ khóa tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
    const [searchTermSupply, setSearchTermSupply] = useState("");
    const [selectedSupply, setSelectedtSupply] = useState("");
  
  const [isVisible, setIsVisible] = useState(false);
    const [isVisibleSupply, setIsVisibleSupply] = useState(false);

  // State để theo dõi việc hiển thị/ẩn div
  const [isCategoryVisible, setCategoryVisible] = useState(false);
  const closeForm = () => {
    setCategoryVisible(false); // Đóng form khi click vào dấu X
  };
  // Hàm để toggle trạng thái hiển thị/ẩn div
  const toggleCategoryVisibility = () => {
    setCategoryVisible(!isCategoryVisible); // Chuyển đổi giữa true/false
  };
  // Lọc dữ liệu dựa trên từ khóa tìm kiếm
  const filteredData = data.filter(
    (item) =>
      item.TenSanPham &&
      item.TenSanPham.toLowerCase().includes(searchTerm.toLowerCase()) // Kiểm tra TenSanPham
  );
  // Lọc dữ liệu dựa trên từ khóa tìm kiếm
  const filteredSupplyData = dataSupply.filter(
    (item) =>
      item.TenNhaCungCap &&
      item.TenNhaCungCap.toLowerCase().includes(searchTermSupply.toLowerCase()) // Kiểm tra TenSanPham
  );
  // Hàm xử lý khi người dùng thay đổi tìm kiếm
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setIsVisible(e.target.value.length > 0); // Chỉ hiển thị danh sách khi có từ khóa tìm kiếm
  };
 const handleSearchChangeSupply = (e) => {
    setSearchTermSupply(e.target.value);
    setIsVisibleSupply(e.target.value.length > 0); // Chỉ hiển thị danh sách khi có từ khóa tìm kiếm
  };
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const [selectedProducts, setSelectedProducts] = useState([]); // ✅ Đúng
 const handleRemove = (index) => {
    setSelectedProducts((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };
  const [history, setHistory] = useState([]); // ✅ phải là mảng
useEffect(() => {
  updateSummary(selectedProducts);
}, [selectedProducts]);

const updateSummary = (products) => {
  let tongSoLuongHuy = 0;
  let tongTienHang = 0;

  products.forEach(item => {
    const slHuy = Number(item.SLHuy) || 0;
    const donGia = Number(item.GiaNhap) || 0;

    const giaTriHuy = (slHuy * donGia);

    tongSoLuongHuy += slHuy;
    tongTienHang += giaTriHuy;
  });

  setSummary({
    tongSoLuongHuy,
    tongTienHang,
  });
};

const renderSoLuongHuy = (rowData, options) => {
  const handleChange = (value) => {
    const updated = [...selectedProducts];
    const index = options?.rowIndex;
    if (index === undefined || !updated[index]) return;

    updated[index].SLHuy = Number(value) || 0;
    const dg = Number(updated[index].GiaNhap) || 0;
    updated[index].GiaTriHuy = updated[index].SLHuy * dg;

    setSelectedProducts(updated);
  };

  return (
    <InputNumber
      value={rowData.SLHuy}
      onValueChange={(e) => handleChange(e.value)}
      mode="decimal"
                      locale="en-US"
                      useGrouping={true}
    />
  );
};


const handleItemClick = (item) => {
  const exists = selectedProducts.some(
    (sp) => sp.MaSanPham === item.MaSanPham
  );
  if (!exists) {
    const DonGiaNhap = item.GiaNhap || 0;
    const SLHuy = 0;
    const GiaTriHuy = 0;

    const withDefaults = {
      ...item,
      DonGiaNhap,
      SLHuy,
      GiaTriHuy,
    };

    setSelectedProducts([...selectedProducts, withDefaults]);
  }
};

const [ghiChu, setGhiChu] = useState("");
const [isHoanThanh, setIsHoanThanh] = useState(false);
const [idPhieu, setIdPhieu] = useState(null); // ban đầu chưa có
  const getEmptyMessage = () => {
  if (selectedProducts.length === 0) {
    return (
      <div className="empty-message-container">
        <i className="pi pi-inbox empty-icon" style={{ fontSize: '3rem', opacity: 0.5 }}></i>
        <p>Danh sách Xuất hủy hiện đang trống. Hãy tìm hoặc thêm sản phẩm để bắt đầu.</p>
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
// Tạo ref để gán cho container
const searchContainerRef = useRef(null);
const searchSupplyContainerRef = useRef(null);
// Trong useEffect: ẩn dropdown nếu click ra ngoài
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
// Trong useEffect: ẩn dropdown nếu click ra ngoài
useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      searchSupplyContainerRef.current &&
      !searchSupplyContainerRef.current.contains(event.target)
    ) {
      setIsVisibleSupply(false); // Ẩn dropdown
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);
const [summary, setSummary] = useState({
  tongSoLuongHuy: 0,
  tongTienHang: 0,
  giamGia: 0,
  canTraNhaCungCap: 0,
  tienTraNhaCungCap: 0,
  tinhVaoCongNo: 0,
});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeAdd, setActiveAdd] = useState(0);
  const tabAdd = [{ label: "Thông tin" }, { label: "Mô tả chi tiết" }];
   const handleClearForm = () => {
    document.querySelectorAll(".pro").forEach((input) => {
      if (input.type === "checkbox") {
        input.checked = false; // Bỏ chọn checkbox
      } else {
        input.value = ""; // Xóa nội dung input
      }
    });
  };

  const router = useRouter();
  const [formData, setFormData] = useState({ 
  GhiChu: '', 
  TrangThai: 'Phiếu tạm', 
  TongGiaTriHuy: 0, 
  ThoiGianXuatHuy: new Date() // hoặc null ban đầu
});

   useEffect(() => {
  if (formData?.MaXuatHuy) {
    setIdPhieu(formData.MaXuatHuy);
  }
}, [formData]);
  const [loading, setLoading] = useState(false);
useEffect(() => {
    if (!MaXuatHuy) return;

    const fetchData = async () => {
      try {
        // Lấy phiếu xuất hủy
        const resXuatHuy = await axios.get(`http://localhost:3000/api/xuathuy/${MaXuatHuy}`);
        const xuatHuy = resXuatHuy.data.data;

        setSelectedChiNhanhData(xuatHuy.MaChiNhanh);
        setFormData({
          GhiChu: xuatHuy.GhiChu || '',
          TrangThai: xuatHuy.TrangThai || '',
          TongGiaTriHuy: xuatHuy.TongGiaTriHuy || 0,
          MaXuatHuy: xuatHuy.MaXuatHuy
        });

        // Lấy chi tiết xuất hủy
        const resChiTiet = await axios.get(`http://localhost:3000/api/chitietxuathuy/xuathuy/${MaXuatHuy}`);
        const chiTietList = resChiTiet.data.data;

        const resSanPham = await axios.get('http://localhost:3000/api/sanpham');
        const sanPhamList = resSanPham.data.data || [];


        // Map thêm tên sản phẩm & giá nhập
        const mergedList = chiTietList.map((item) => {
          const matchedSP = sanPhamList.find(sp => sp.MaSanPham === item.MaSanPham);
          return {
            ...item,
            TenSanPham: matchedSP?.TenSanPham || 'Không rõ',
            GiaNhap: matchedSP?.GiaNhap || 0
          };
        });
         setSelectedProducts(mergedList);
        if (chiTietList.length > 0) {
          setSelectedEmployee(chiTietList[0].MaNhanVien); // Nếu tất cả cùng nhân viên
        }

      } catch (err) {
        console.error('Lỗi khi load phiếu xuất hủy:', err);
      }
    };

    fetchData();
  }, [MaXuatHuy]);   
  console.log("idPhieu khi lưu:", idPhieu);

  const toast = useRef(null);
const handleSavePhieu = async (trangThai = "Phiếu tạm") => {
  const isEditing = !!idPhieu; // có idPhieu nghĩa là đang sửa

  const payload = {
    ...formData,
    ThoiGianXuatHuy: createdAt?.toISOString(),
    MaChiNhanh: selectedChiNhanhData,
    TongGiaTriHuy: summary.tongTienHang,
    GhiChu: ghiChu,
    TrangThai: trangThai, // "Phiếu tạm", "Hoàn thành", v.v.
    ChiTiet: selectedProducts.map((sp) => {
      const base = {
        MaNhanVien: selectedEmployee,
        MaSanPham: sp.MaSanPham,
        SLHuy: sp.SLHuy,
        GiaTriHuy: sp.GiaTriHuy,
      };
      // Nếu đang sửa thì gửi thêm MaChiTietXuatHuy để backend biết update
      return isEditing ? { ...base, MaChiTietXuatHuy: sp.MaChiTietXuatHuy } : base;
    }),
  };
console.log("DEBUG | idPhieu:", idPhieu, "| isEditing:", isEditing);

  try {
    if (isEditing) {
  await axios.put(`http://localhost:3000/api/xuathuy/${idPhieu}`, payload);
  toast.current.show({
    severity: "success",
    summary: "Thành công",
    detail: trangThai === "Phiếu tạm" ? "Cập nhật phiếu tạm thành công" : "Đã hoàn thành phiếu",
    life: 3000,
  });
}
 else {
      // 👇 Gửi POST để tạo mới phiếu
      const res = await axios.post("http://localhost:3000/api/xuathuy", payload);
      const newId = res.data?.MaXuatHuy || res.data?.id;
      if (newId) setIdPhieu(newId); // lưu lại id để lần sau biết là đang sửa
      toast.current.show({
        severity: "success",
        summary: "Thành công",
        detail: trangThai === "Phiếu tạm" ? "Tạo phiếu tạm thành công" : "Tạo phiếu hoàn thành thành công",
        life: 3000,
      });
      router.push("/server/transaction/export")
    }
  } catch (err) {
    console.error("Lỗi khi lưu phiếu:", err);
    toast.current.show({
      severity: "error",
      summary: "Lỗi",
      detail: "Lưu phiếu thất bại",
      life: 3000,
    });
  }
};
  if (loading) return <div>Đang tải dữ liệu phiếu...</div>;
  return (
    <div className="AddInventory">
      <div className="wrapperLeft">
        <div className="wrLeftTop">
          <div className="leftTopLeft">
            <Link href="/server/transaction/export">
              <Button icon="pi pi-arrow-left" className="return"></Button>
            </Link>

            <h2>{MaXuatHuy ? "Cập nhật" : "Thêm mới"}</h2>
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
                    <li className="nosee">Không tìm thấy kết quả nào phù hợp</li>
                  )}
                </ul>
              )}

              <Button
                icon="pi pi-list"
                className="groupSearchCate"
                onClick={toggleCategoryVisibility}
              ></Button>
            </div>
            <Dropdown
              value={selectedChiNhanhData}
              options={chiNhanhData} // array: [{ label, value }]
              optionLabel="label"
              optionValue="value"
              onChange={(e) => setSelectedChiNhanhData(e.value)}
              placeholder="Tại chi nhánh"
            />

          </div>
        </div>
        <div className="wrLeftMiddle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
          >
            <div className="dataTable">
              <div className="display" style={{ marginTop: "1rem" }}>
                <DataTable
                  value={selectedProducts}
                  emptyMessage={getEmptyMessage()}
                  scrollable
                  className="no-wrap-header"
                  dataKey="MaSanPham"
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
                  <Column body={formData.MaSanPham} field="MaSanPham" header="Mã sản phẩm" />
                  <Column field="TenSanPham" header="Tên sản phẩm" />
                  <Column
                    field="SLHuy"
                    header="Số lượng hủy"
                    body={renderSoLuongHuy}
                  />

                  <Column
                    field="GiaNhap"
                    header="Giá vốn"
                  />
                 
                  <Column
                    field="GiaTriHuy"
                    header="Giá trị hủy"
                    body={(rowData) =>
                      new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 0,
                      }).format(rowData.GiaTriHuy || 0)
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
            <div className="form-header  form-header--compact">
                <div className="user-info">
                    <Avatar icon="pi pi-user" shape="circle" size="small" />
                    <Dropdown
  value={selectedEmployee}
  options={dataEmployee} // array: [{ label, value }]
  optionLabel="label"
  optionValue="value"
  onChange={(e) => setSelectedEmployee(e.value)}
  placeholder="Chưa xác định"
/>



                </div>
                <Calendar
                  value={createdAt}
                  onChange={(e) => setCreatedAt(e.value)}
                  showTime
                  hourFormat="24"
                  readOnlyInput
                />

            </div>
            <div className="form-row">
                <div className="form-groups cancel">
                    <label className="form-label">Mã xuất hủy</label>
                    <InputText value={formData?.MaXuatHuy || "Mã phiếu tự động"} readOnly className="form-input" />
                </div>

                <div className="form-groups cancel">
                    <label className="form-label">Trạng thái</label>
                    <InputText value={formData?.TrangThai} readOnly className="form-input" />
                </div>
                 <>
                  
                <div className="form-groups">
                  <label className="form-label">Tổng giá trị hủy ({summary.tongSoLuongHuy?.toLocaleString()})</label>
                  <label className="form-label">
                      {summary.tongTienHang.toLocaleString()}
                    </label>
                </div>
                <div className="form-groups note">
                <label className="form-label">Ghi chú</label>
                <InputTextarea
                value={formData.GhiChu || ''}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, GhiChu: e.target.value }))
                }
                rows={3}
              />

              </div>

              </>
            </div>
        </Card>   
        <div className="wrpRightBottom">
  <Button
    onClick={() => {
      if (!selectedChiNhanhData || !selectedEmployee) {
        toast.current?.show({
          severity: 'warn',
          summary: 'Thiếu thông tin',
          detail: 'Vui lòng chọn chi nhánh và nhân viên!',
          life: 3000,
        });
        return;
      }
      handleSavePhieu("Phiếu tạm");
    }}
  >
    Lưu tạm
  </Button>

  <Button
    onClick={() => {
      if (!selectedChiNhanhData || !selectedEmployee) {
        toast.current?.show({
          severity: 'warn',
          summary: 'Thiếu thông tin',
          detail: 'Vui lòng chọn chi nhánh và nhân viên!',
          life: 3000,
        });
        return;
      }
      handleSavePhieu("Hoàn thành");
    }}
  >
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
                          checked ? prev.filter((v) => v !== value) : [...prev, value]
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
                    <Button
                    className="close-icon"
                    onClick={closeForm}
                  >Bỏ qua</Button> 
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
