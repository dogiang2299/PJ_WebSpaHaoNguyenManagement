"use client";
 import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { InputTextarea } from "primereact/inputtextarea";
import React, { useState, useEffect, useRef } from "react";
import { Calendar } from 'primereact/calendar';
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
export default function Return() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////
 const suaGhiChuPhieuTraHang = async (MaTraHang, ghiChu) => {
    return axios.put(
      `http://localhost:3000/api/trahang/${MaTraHang}/ghichu`,
      {
        GhiChu: ghiChu,
      }
    );
  };
  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/trahang");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách Phiếu trả hàng!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách Phiếu trả hàng");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachHoaDon.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách Phiếu trả hàng:", error);
      alert("Không thể tải danh sách Phiếu trả hàng!");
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
    "MaTraHang",
    "ThoiGianTraDon",
    "MaKhachHang",
    "TongTienHang",
    "GiamGiaTraHang",
    "TongSauGiamGia",
    "DaTraKhach"
  ]);
  const [selectedColumn, setSelectedColumn] = useState([
    "MaChiTietDonTra",
    "MaTraHang",
    "MaSanPham",
    "SoLuongSPKhachTra",
    "DonGia",
    "ThanhTien",
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null); // Lưu thông tin Phiếu trả hàng

  const [expandedRows, setExpandedRows] = useState(null);
  const [customerData, setCustomerData] = useState([]); 
    const [dataNhanVien, setNhanVienData] = useState([]);

  const [commissionData, setCommissionData] = useState([]); 
  const [selectedCommission, setSelectedCommission] = useState(null);
  const [dataChiNhanh, setChiNhanhData] = useState([]);
    const [chiNhanh, setchiNhanh] = useState("Không xác định");
      const [nhanVienTao, setNhanVienTao] = useState("Không xác định");
    
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
    const [dataSanPham, setSanPhamData] = useState([]);
  
  // 🟢 GỌI API LẤY DỮ LIỆU Phiếu trả hàng
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/trahang")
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
        setSanPhamData(response.data.data || []); // Đảm bảo data là array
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
        console.log("Dữ liệu từ API:", response.data); // nhập hàng tra dữ liệu API trả về
        setNhanVienData(response.data.data || []); // Đảm bảo data là array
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
  }, []);


useEffect(() => {
  if (selectedProduct?.MaTraHang) {
    axios.get(`http://localhost:3000/api/ChiTietDonTra/trahang/${selectedProduct.MaTraHang}`)
      .then((response) => {
        console.log("✅ Dữ liệu chi tiết Phiếu trả hàng:", response.data.data);
        setDataDetail(response.data.data);
      })
      .catch((error) => {
        console.error("❌ Lỗi khi gọi API chi tiết Phiếu trả hàng:", error);
      });
  } else {
    setDataDetail([]);
  }
}, [selectedProduct]);  
  
  

  
  console.log("State data trong component:", data);
  // BẢNG KHÓA NGOẠI
  const enrichedProducts = data.map((product) => {
    const category = customerData.find(
      (cat) => cat.MaKhachHang === product.MaKhachHang
    );
    
    return {
      ...product,
      TenKhachHang: category ? category.TenKhachHang : "Khách lẻ",
    };

  });

  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaTraHang", header: "Mã phiếu trả hàng" },
    { field: "ThoiGianTraDon", header: "Thời gian trả đơn" },
    { field: "MaChiNhanh", header: "Mã chi nhánh" },
    { field: "MaNhanVien", header: "Mã nhân viên" },
    { field: "MaKhachHang", header: "Mã khách hàng" },
    { field: "TongTienHang", header: "Tổng tiền sau giảm giá" },
    { field: "GiamGiaTraHang", header: "Giảm giá trả hàng" },
    { field: "TongSauGiamGia", header: "Tổng sau giảm giá" },
    { field: "PhiTraHang", header: "Phí trả hàng" },
    { field: "CanTraKhach", header: "Cần trả khách" },
    { field: "DaTraKhach", header: "Đã trả khách" },
    { field: "GhiChu", header: "Ghi chú" },
    { field: "TrangThai", header: "Trạng thái" }

  ];
  const columns = [
  { field: "MaSanPham", header: "Mã sản phẩm"},
  { field: "TenSanPham", header: "Tên sản phẩm"},
  { field: "SoLuongSPKhachTra", header: "Số lượng SP khách trả"},
  { field: "DonGia", header: "Đơn giá"},
  { field: "ThanhTien", header: "Thành tiền" },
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
  // Khai báo các state cho dữ liệu Phiếu trả hàng

  const [ThoiGianTraDon, setThoiGianTaoDon] = useState("");
  const [MaKhachHang, setMaKhachHang] = useState("");
  const [TienHangBanDau, setTienHangBanDau] = useState("");
  const [GiamGia, setGiamGia] = useState("");
  const [TongTienSauGiamGia, setTongTienSauGiamGia] = useState("");
  const [SoTienKhachDaThanhToan, setSoTienKhachDaThanhToan] = useState("");
  const [MaChiNhanh, setMaChiNhanh] = useState("");
  const [MaNhanVien, setMaNguoiTaoPhieu] = useState("");
  const [PhuongThucThanhToan, setPhuongThucThanhToan] = useState("");
  
  const [hoaDonList, setHoaDonList] = useState([]);

  // Hàm xóa Phiếu trả hàng
  const handleDeleteProduct = async (MaTraHang) => {
    if (!MaTraHang) {
      alert("Vui lòng chọn Phiếu trả hàng trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/trahang/${MaTraHang}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa Phiếu trả hàng thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách Phiếu trả hàng
        setHoaDonList((prevList) => prevList.filter((sp) => sp.MaTraHang !== MaTraHang));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa Phiếu trả hàng:", error);
      alert("Có lỗi xảy ra khi xóa Phiếu trả hàng!");
    }
  };

  const [visible, setVisible] = useState(false); // Trạng thái hiển thị menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    category: false,
    inventory: false,
    search: false, 
    brand: false,
    status: false
  });
    const [searchTermProduct, setSearchTermProduct] = useState("");
  
  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section] // Chỉ đổi trạng thái của section được click
    }));
  };
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState ("Tất cả");

  const itemStatus = ["Tất cả", "Hàng đang kinh doanh", "Hàng ngừng kinh doanh"];
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    // { label: "Thẻ kho", icon: "pi pi-receipt" },
    // { label: "Tồn kho", icon: "pi pi-warehouse" },  
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  console.log("Giá trị selectedProduct:", selectedProduct);
console.log("MaTraHang trước khi gửi API:", selectedProduct?.MaTraHang);
  const fetchDanhSachPhieuTra = async () => {
    const res = await axios.get("http://localhost:3000/api/trahang");
    setData(res.data.data); // hoặc tên state bạn dùng để render bảng
  };

  const RowExpansionTemplate = ({ data, dataNhanVien, onReload }) => {
        const [note, setNote] = useState(() => data.GhiChu || "");
        const [list, setList] = useState([]);
     useEffect(() => {
          setNote(data.GhiChu || "");
        }, [data.MaTraHang]);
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
          const fileName = `ChiTietHoaDonTraHang_${data.MaTraHang}_${dateStr}.xlsx`;
    
          const worksheet = XLSX.utils.json_to_sheet(
            list.map((item, index) => ({
              STT: index + 1,
              "Mã sản phẩm": item.MaSanPham,
              "Tên sản phẩm": item.TenSanPham,
              "Số lượng sản phẩm khách trả": item.SoLuongSPKhachTra,
              "Đơn giá": item.DonGia,
              "Thành tiền": item.ThanhTien,
            }))
          );
    
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, "ChiTietTraHang");
    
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
            const fetchData = async () => {
              try {
                const res = await axios.get(
                  `http://localhost:3000/api/chitietdontra/trahang/${data.MaTraHang}`
                );
                const chiTiet = Array.isArray(res.data.data) ? res.data.data : [];
      
                // Giả sử các dòng chi tiết đều do cùng 1 nhân viên tạo:
                const maNhanVien = chiTiet[0]?.MaNhanVien;
                const nhanvienTaoPhieu = Array.isArray(dataNhanVien)
                  ? dataNhanVien.find(
                      (nv) => String(nv.MaNhanVien) === String(maNhanVien)
                    )
                  : null;
      
                const maChiNhanh = chiTiet[0]?.MaChiNhanh;
                // Kiểm tra dataNhanVien có hợp lệ không rồi tìm
      
                const chiNhanh = Array.isArray(dataChiNhanh)
                  ? dataChiNhanh.find((nv) => nv.MaChiNhanh === maChiNhanh)
                  : null;
                const enriched = chiTiet.map((item) => {
                  const sp = dataSanPham.find(
                    (sp) => sp.MaSanPham === item.MaSanPham
                  );
                  return {
                    ...item,
                    TenChiNhanh: chiNhanh ? chiNhanh.TenChiNhanh : "Không xác định",
                    TenNhanVien: nhanvienTaoPhieu
                      ? nhanvienTaoPhieu.TenNhanVien
                      : "Không xác định",
                    TenSanPham: sp ? sp.TenSanPham : "Không xác định",
                    GiaNhap: sp ? sp.GiaNhap : "Không rõ",
                  };
                });
      
                setList(enriched);
                setNhanVienTao(nhanvienTaoPhieu?.TenNhanVien || "Không xác định");
                setchiNhanh(chiNhanh?.TenChiNhanh || "Không xác định");
              } catch (err) {
                console.error("Lỗi khi gọi API chi tiết nhập hàng:", err);
              }
            };
            fetchData();
          }, [data.MaTraHang]);
      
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
                                    <td>Mã trả hàng: </td>
                                    <td>{data.MaTraHang}</td>
                                  </tr>
                                  <tr>
                                    <td>Thời gian trả hàng:</td>
                                    <td>
                                      {new Date(data.ThoiGianTraDon).toLocaleString(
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
                                    <td>Trạng thái: </td>
                                    <td>{data.TrangThai}</td>
                                  </tr>
                                  <tr>
                                    <td>Khách hàng: </td>
                                    <td>{data.MaKhachHang || "Khách lẻ"}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div className="cards_information-middle--information">
                              <table>
                                <tbody>
                                  <tr>
                                    <td>Chi nhánh: </td>
                                    <td>{chiNhanh}</td>
                                  </tr>
                                  <tr>
                                    <td>Nhân viên tạo phiếu:</td>
                                    <td>{data.MaNhanVien}</td>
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
                                        placeholder="trả ghi chú..."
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
                              dataKey="MaChiTietDonTra"
                            >
                              <Column
                                header="STT"
                                body={(rowData, options) => options.rowIndex + 1}
                              />
                              <Column field="MaSanPham" header="Mã hàng hóa" />
                              <Column field="TenSanPham" header="Tên hàng" />
                              <Column
                                field="SoLuongSPKhachTra"
                                header="Số lượng SP khách trả"
                                body={(rowData) =>
                                  new Intl.NumberFormat("en-US", {
                                    minimumFractionDigits: 0,
                                  }).format(rowData.SoLuongSPKhachTra || 0)
                                }
                              />
                              <Column
                                field="DonGia"
                                header="Đơn giá"
                                body={(rowData) =>
                                  new Intl.NumberFormat("en-US", {
                                    minimumFractionDigits: 0,
                                  }).format(rowData.DonGia || 0)
                                }
                              />
                             
                              <Column
                                field="ThanhTien"
                                header="Thành tiền"
                                body={(rowData) =>
                                  new Intl.NumberFormat("en-US", {
                                    minimumFractionDigits: 0,
                                  }).format(rowData.ThanhTien || 0)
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
                                  {filteredProducts.map((item, index) => {
                                    if (index !== 0) return null;
          
                                    const tongSoMatHang = list.length;
                                    const tongTienHang = filteredProducts.reduce((sum, i) => sum + Number(i.TongTienHang || 0), 0);
                                    const GiamGiaTraHang = filteredProducts.reduce((sum, i) => sum + Number(i.GiamGiaTraHang || 0), 0);
                                    const canTraKhach = filteredProducts.reduce((sum, i) => sum + Number(i.CanTraKhach || 0), 0);
                                    const daTraKhach = filteredProducts.reduce((sum, i) => sum + Number(i.DaTraKhach || 0), 0);
          
                                    return (
                                      <React.Fragment key="summary-row">
                                       
                                        <tr>
                                          <td><strong style={{ fontWeight: 'bold' }}>Tổng số mặt hàng</strong></td>
                                          <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tongSoMatHang}</td>
                                        </tr>
                                        <tr>
                                          <td><strong style={{ fontWeight: 'bold' }}>Tổng tiền hàng</strong></td>
                                          <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tongTienHang.toLocaleString("en-US")}</td>
                                        </tr>
                                        <tr>
                                          <td><strong style={{ fontWeight: 'bold' }}>Giảm giá phiếu trả</strong></td>
                                          <td style={{ textAlign: "right", paddingLeft: "20px" }}>{GiamGiaTraHang.toLocaleString("en-US")}</td>
                                        </tr>
                                        <tr>
                                          <td><strong style={{ fontWeight: 'bold' }}>Cần trả khách hàng</strong></td>
                                          <td style={{ textAlign: "right", paddingLeft: "20px" }}>{canTraKhach.toLocaleString("en-US")}</td>
                                        </tr>
                                        <tr>
                                          <td><strong style={{ fontWeight: 'bold' }}>Tiền đã trả khách</strong></td>
                                          <td style={{ textAlign: "right", paddingLeft: "20px" }}>{daTraKhach.toLocaleString("en-US")}</td>
                                        </tr>
                                      </React.Fragment>
                                    );
                                  })}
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
                                if (!data.MaTraHang) {
                                  alert("Chưa chọn phiếu trả hàng!");
                                  return;
                                }
                                try {
                                  await suaGhiChuPhieuTraHang(data.MaTraHang, note);
                                  toast.current?.show({
                                    severity: "success",
                                    summary: "Thành công",
                                    detail: "Cập nhật phiếu trả hàng thành công!",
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
                                const firstItem = list?.[0] || {};
                                const threeItem = filteredProducts?.[0] || {};
                                const chiNhanh = dataChiNhanh.find(cn => cn.MaChiNhanh === threeItem.MaChiNhanh);
                                const nhanVien = dataNhanVien.find(nv => nv.MaNhanVien === threeItem.MaNhanVien);

                                const formatNumber = (num) =>
                                  isNaN(Number(num)) ? "0" : Number(num).toLocaleString("en-US");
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
                                      <h2>Chi tiết phiếu trả hàng - ${
                                        firstItem.MaTraHang
                                      }</h2>
          
                                      <table>
                                        <thead>
                                          <tr>
                                            <th>STT</th>
                                            <th>Mã SP</th>
                                            <th>Tên SP</th>
                                            <th>Số lượng trả</th>
                                            <th>Đơn giá</th>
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
                                              <td>${formatNumber(item.SoLuongSPKhachTra)}</td>
                                              <td>${formatNumber(item.DonGia)}</td>
                                              <td>${formatNumber(item.ThanhTien)}</td>
                                                                                
                                            </tr>
                                          `
                                            )
                                            .join("")}
                                        </tbody>
                                      </table>
          
                                      <p>Chi nhánh: ${chiNhanh?.TenChiNhanh || "Không rõ"}</p>
                                      <p>Người tạo: ${nhanVien?.TenNhanVien || "Không rõ"}</p>
                                      <p>Tổng tiền hàng: ${formatNumber(threeItem.TongTienHang)}</p>
                                      <p>Giảm giá trả hàng: ${formatNumber(threeItem.GiamGiaTraHang)}</p>
                                      <p>Cần trả khách: ${formatNumber(threeItem.CanTraKhach)}</p>

                                     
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
                                if (!data.MaTraHang) {
                                  toast.current?.show({
                                    severity: "warn",
                                    summary: "Thiếu thông tin",
                                    detail:
                                      "Vui lòng chọn phiếu trả hàng trước khi xóa!",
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
                                    `http://localhost:3000/api/nhaphang/${data.MaTraHang}`
                                  );
          
                                  if (response.status === 200) {
                                    toast.current?.show({
                                      severity: "success",
                                      summary: "Thành công",
                                      detail: "Xóa phiếu trả hàng thành công!",
                                      life: 3000,
                                    });
          
                                    // Reload lại dữ liệu
                                    onReload?.();
                                  }
                                } catch (error) {
                                  console.error("❌ Lỗi khi xóa phiếu trả hàng:", error);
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
  const [searchBill, setSearchBill] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = enrichedProducts.filter((product) => {
    // 1. Điều kiện tìm kiếm từ khóa tên, mã, danh mục
    const matchesSearchTerm = [
      product.TenSanPham || "",
      product.MaTraHang || "",
      product.TenDanhMucSanPham || "",
      product.MaDanhMucSanPham || ""
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    );
  
    // 2. Điều kiện tìm kiếm theo danh mục
    const matchesCategory = 
      searchCategoryTerm === "" ||
      (product.TenDanhMucSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) ||
      (product.MaDanhMucSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase());
  
    // 3. Điều kiện lọc theo tồn kho (radio button)
    const matchesInventoryFilter = (() => {
      switch (selectedItem) {
        case "Dưới định mức tồn ít nhất":
          return product.DinhMucTonItNhat < 5;
        case "Vượt định mức tồn nhiều nhất":
          return product.DinhMucTonNhieuNhat > 100;
        case "Còn hàng":
          return product.SoLuongTonKho > 0;
        case "Hết hàng":
          return product.SoLuongTonKho === 0;
        default:
          return true; // "Tất cả" hoặc không chọn
      }
    })();
    
    // 4. Điều kiện lọc theo trạng thái Phiếu trả hàng
    const matchesStatusFilter = (() => {
      switch(selectedStatus){
        case "Hàng đang kinh doanh":
          return product.TrangThai === "Hàng đang kinh doanh";
        case "Hàng ngừng kinh doanh":
          return product.TrangThai === "Hàng ngừng kinh doanh";
        default:
          return true;
      }
    })();
    // // 4. Điều kiện lọc theo brand Phiếu trả hàng
    // const matchesBrand = NhanHieuXuatXu ? product.ThuongHieu === NhanHieuXuatXu : true;

    // 6. Trả về true nếu tất cả điều kiện đều đúng
    return matchesSearchTerm && matchesCategory && matchesInventoryFilter && matchesStatusFilter;
  });
  
  const itemInventory = ["Tất cả", "Đã trả", "Đã hủy"];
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
      <div className="Product">
        <div className="inventory_left">
          <div className="inventory inventoryTitle">
            <div className="leftT">
                <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Tìm mã phiếu trả hàng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            <InputText
              placeholder="Tìm mã hàng, tên hàng"
              value={searchTermProduct}
              onChange={(e) => setSearchTermProduct(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            <InputText
              placeholder="Tìm mã hóa đơn"
              // value={searchTermSupply}
              // onChange={(e) => setSearchTermSupply(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            </div>
          <div className="rightT">
            <Button
              icon={visibleSections.search ? "pi pi-chevron-up" : "pi pi-chevron-down"}
              onClick={() => toggleMenu("search")}
              className="p-button-rounded p-button-info"
            />
            
            {visibleSections.search && (
              <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
            <div className="input-search-area">
                              <InputText
                                placeholder="Tìm mã phiếu trả hàng"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                              />
                              <InputText
                                placeholder="Tìm mã hàng, tên hàng"
                                value={searchTermProduct}
                                onChange={(e) => setSearchTermProduct(e.target.value)}
                              />
                              <InputText
                                placeholder="Tìm mã hóa đơn"
                                // value={searchTermSupply}
                                // onChange={(e) => setSearchTermSupply(e.target.value)}
                              />
                            </div>
            </motion.div>
                
              )}
            
            
          </div>
           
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
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Phiếu trả hàng</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    window.location.href = 'http://localhost:3001/cashier/banhang?mode=return';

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
                    value={filteredProducts}
                    paginator
                    rows={10}
                    expandedRows={expandedRows}
                    onRowToggle={(e) => setExpandedRows(e.data)}
                    responsiveLayout="scroll"
                     rowExpansionTemplate={(rowData) => (
                    <RowExpansionTemplate
                      data={rowData}
                      dataNhanVien={dataNhanVien}
                      dataSanPham={dataSanPham}
                      onReload={fetchDanhSachPhieuTra}
                    />
                  )}
                    selection={selectedProduct} // 👈 THÊM
                    onSelectionChange={(e) => {
                      console.log("✅ Bạn đã chọn Phiếu trả hàng:", e.value);
                      setSelectedProduct(e.value); // 👈 BẮT BUỘC
                    }}
                    selectionMode="single" // 👈 THÊM
                    dataKey="MaTraHang"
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
                          if (col.field === "ThoiGianTraDon") {
                            const date = new Date(rowData.ThoiGianTraDon);
                            return date.toLocaleString("vi-VN", {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                              hour12: false,
                              timeZone: "Asia/Ho_Chi_Minh",
                            });
                          }
                                                    // Định dạng số
                          if (
                            col.field === "TongTienHang" ||
                            col.field === "GiamGiaTraHang" ||
                            col.field === "TongSauGiamGia" ||
                            col.field === "PhiTraHang" ||
                            col.field === "DaTraKhach" ||
                            col.field === "CanTraKhach"
                          ) {
                            return new Intl.NumberFormat("en-US", {
                              minimumFractionDigits: 0,
                            }).format(rowData[col.field] ?? 0);
                          }

                          return rowData[col.field];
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
