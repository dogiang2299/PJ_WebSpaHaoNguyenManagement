"use client";
import { useRouter } from "next/navigation";
import { InputTextarea } from "primereact/inputtextarea";
import { saveAs } from "file-saver";
import { Dialog } from 'primereact/dialog';
import * as XLSX from "xlsx-js-style";
import { motion } from "framer-motion";
import { Calendar } from "primereact/calendar";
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
export default function Import() {

  //#region KHAI BÁO
  const router = useRouter();
  const [dataNhanVien, setNhanVienData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaNhapHang",
    "ThoiGianTaoPhieu",
    //"TenNhaCungCap",
    "TongSoMatHang",
    "CanTraNCC",
    "TrangThai",
    //"GhiChu",
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const menuRef = useRef(null);
  const [dataSupply, setDataSupply] = useState([]);
  const [chiTietXuatHuyAll, setchiTietXuatHuyAll] = useState([]);
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaNhapHang", header: "Mã phiếu nhập hàng" },
    { field: "ThoiGianTaoPhieu", header: "Thời gian thực hiện" },
    { field: "TenNhaCungCap", header: "Nhà cung cấp" },
    { field: "TongSoMatHang", header: "Tổng số mặt hàng" },
    { field: "CanTraNCC", header: "Cần trả NCC" },
    { field: "TrangThai", header: "Trạng thái" },
    { field: "GhiChu", header: "Ghi chú" },
  ];
  const [visibleSections, setVisibleSections] = useState({
    status: true,
    time: true,
  });
  const [nhanVienTao, setNhanVienTao] = useState("Không xác định");
  const [chiNhanh, setchiNhanh] = useState("Không xác định");

  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const itemInventory = ["Tất cả", "Phiếu tạm", "Hoàn thành"];

  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [{ label: "Thông tin", icon: "pi pi-info-circle" }];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedInventory, setSelectedInventory] = useState(null); // Lưu thông tin phiếu nhập hàng sản phẩm
  console.log(
    "Mã phiếu nhập hàng sản phẩm trước khi gửi API:",
    selectedInventory?.MaNhapHang
  );

  function parseCustomDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return null;

    const [time, date] = dateStr.split(" ");
    const [hour, minute, second] = time.split(":");
    const [day, month, year] = date.split("/");

    return new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}`);
  }
  const [filterType, setFilterType] = useState("dropdown");
  const [selectedTime, setSelectedTime] = useState("today");
  const groupedTimes = [
    {
      label: "Theo ngày và tuần",
      items: [
        { label: "Hôm nay", value: "Hôm nay" },
        { label: "Hôm qua", value: "Hôm qua" },
        { label: "7 ngày qua", value: "7 ngày qua" },
      ],
    },
    {
      label: "Theo tháng và quý",
      items: [
        { label: "Tháng này", value: "Tháng này" },
        { label: "Tháng trước", value: "Tháng trước" },
        { label: "30 ngày qua", value: "30 ngày qua" },
      ],
    },
    {
      label: "Theo năm",
      items: [
        { label: "Năm nay", value: "Năm nay" },
        { label: "Năm trước", value: "Năm trước" },
      ],
    },
  ];
  const [dataChiNhanh, setChiNhanhData] = useState([]);
  const [dataSanPham, setSanPhamData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermProduct, setSearchTermProduct] = useState("");
  const [searchTermSupply, setSearchTermSupply] = useState("");

  const lowerSearchTerm = searchTerm.toLowerCase();
  const lowerProductTerm = searchTermProduct.toLowerCase();
  const lowerSupplyTerm = searchTermSupply.toLowerCase();
  const lowerCategoryTerm = searchCategoryTerm.toLowerCase();
  const msgs = useRef(null);

  //#endregion

  //#region XUẤT FILE
  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/nhaphang");
      const data = response.data.data || [];

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách phiếu nhập hàng!");
        return;
      }

      const exportData = data.map((item) => ({
        "Mã nhập hàng": item.MaNhapHang,
        "Thời gian tạo đơn": item.ThoiGianTaoPhieu,
        "Nhà cung cấp": item.TenChiNhanh,
        "Tổng số mặt hàng": item.TongSoMatHang,
        "Cần trả nhà cung cấp": item.CanTraNCC,
        "Trạng thái": item.TrangThai,
        "Ghi chú": item.GhiChu,
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Phiếu nhập hàng");

      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });

      // 🔥 Thêm ngày giờ hiện tại vào tên file
      const now = new Date();
      const timestamp = now.toISOString().replace(/[:.]/g, "-"); // "2025-05-31T14-30-15"
      const filename = `DanhSachPhieuNhapHang_${timestamp}.xlsx`;

      saveAs(file, filename);
    } catch (error) {
      console.error("Lỗi khi tải danh sách phiếu nhập hàng:", error);
      alert("Không thể tải danh sách phiếu nhập hàng!");
    }
  };

  //#endregion

  //#region MESSENGER THÔNG BÁO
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

  //#endregion

  //#region CALL API
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/nhaphang")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // nhập hàng tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nhacungcap")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // nhập hàng tra dữ liệu API trả về
        setDataSupply(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // nhập hàng tra dữ liệu API trả về
        setChiNhanhData(response.data.data || []); // Đảm bảo data là array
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
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // nhập hàng tra dữ liệu API trả về
        setSanPhamData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);

  //#endregion

  //#region CHỌN CỘT
  const toggleColumn = (field) => {
    setSelectedColumns((prev) =>
      prev.includes(field)
        ? prev.filter((col) => col !== field)
        : [...prev, field]
    );
  };
  //#endregion

  //#region XÓA SẢN PHẨM
  const handleDeleteExport = async (MaNhapHang) => {
    if (!MaNhapHang) {
      alert("Vui lòng chọn phiếu nhập hàng trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/nhaphang/${MaNhapHang}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa phiếu nhập hàng thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa phiếu nhập hàng:", error);
      alert("Có lỗi xảy ra khi xóa phiếu nhập hàng!");
    }
  };
  //#endregion

  const suaGhiChuPhieuNhapHang = async (MaNhapHang, ghiChu) => {
    return axios.put(
      `http://localhost:3000/api/nhaphang/${MaNhapHang}/ghichu`,
      {
        GhiChu: ghiChu,
      }
    );
  };

  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
  const fetchDanhSachPhieuNhap = async () => {
    const res = await axios.get("http://localhost:3000/api/nhaphang");
    setData(res.data.data); // hoặc tên state bạn dùng để render bảng
  };

  //#region HIỂN THỊ CHI TIẾT HÓA ĐƠN
  const RowExpansionTemplate = ({ data, dataNhanVien, onReload }) => {
    const [note, setNote] = useState(() => data.GhiChu || "");
    const [list, setList] = useState([]);

    useEffect(() => {
      setNote(data.GhiChu || "");
    }, [data.MaNhapHang]);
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
      const fileName = `ChiTietHoaDonNhapHang_${data.MaNhapHang}_${dateStr}.xlsx`;

      const worksheet = XLSX.utils.json_to_sheet(
        list.map((item, index) => ({
          STT: index + 1,
          "Mã sản phẩm": item.MaSanPham,
          "Tên sản phẩm": item.TenSanPham,
          "Số lượng hủy": item.SLHuy,
          "Giá nhập": item.GiaNhap,
          "Giá trị hủy": item.GiaTriHuy,
        }))
      );

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "ChiTietNhapHang");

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
            `http://localhost:3000/api/chitietnhaphang/nhaphang/${data.MaNhapHang}`
          );
          const chiTiet = Array.isArray(res.data.data) ? res.data.data : [];

          // Giả sử các dòng chi tiết đều do cùng 1 nhân viên tạo:
          const maNhanVien = chiTiet[0]?.MaNguoiTaoPhieu;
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
    }, [data.MaNhapHang]);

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
                          <td>Mã nhập hàng: </td>
                          <td>{data.MaNhapHang}</td>
                        </tr>
                        <tr>
                          <td>Thời gian nhập hàng:</td>
                          <td>
                            {new Date(data.ThoiGianTaoPhieu).toLocaleString(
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
                          <td>Nhà cung cấp: </td>
                          <td>{data.TenNhaCungCap}</td>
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
                          <td>{nhanVienTao}</td>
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
                              placeholder="Nhập ghi chú..."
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
                    dataKey="MaChiTietNhapHang"
                  >
                    <Column
                      header="STT"
                      body={(rowData, options) => options.rowIndex + 1}
                    />
                    <Column field="MaSanPham" header="Mã hàng hóa" />
                    <Column field="TenSanPham" header="Tên hàng" />
                    <Column
                      field="SoLuongNhap"
                      header="Số lượng"
                      body={(rowData) =>
                        new Intl.NumberFormat("en-US", {
                          minimumFractionDigits: 0,
                        }).format(rowData.SoLuongNhap || 0)
                      }
                    />
                    <Column
                      field="DonGiaNhap"
                      header="Đơn giá"
                      body={(rowData) =>
                        new Intl.NumberFormat("en-US", {
                          minimumFractionDigits: 0,
                        }).format(rowData.DonGiaNhap || 0)
                      }
                    />
                    <Column
                      field="GiamGia"
                      header="Giảm giá"
                      body={(rowData) =>
                        new Intl.NumberFormat("en-US", {
                          minimumFractionDigits: 0,
                        }).format(rowData.GiamGia || 0)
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
                        {filteredInventorys.map((item, index) => {
                          if (index !== 0) return null;

                          const tongSoLuong = filteredInventorys.reduce((sum, i) => sum + Number(i.TongSoLuong || 0), 0);
                          const tongSoMatHang = filteredInventorys.reduce((sum, i) => sum + Number(i.TongSoMatHang || 0), 0);
                          const tongTienHang = filteredInventorys.reduce((sum, i) => sum + Number(i.TongTienHang || 0), 0);
                          const giamGiaPhieuNhap = filteredInventorys.reduce((sum, i) => sum + Number(i.GiamGiaPhieuNhap || 0), 0);
                          const canTraNCC = filteredInventorys.reduce((sum, i) => sum + Number(i.CanTraNCC || 0), 0);
                          const daTraNCC = filteredInventorys.reduce((sum, i) => sum + Number(i.TienDaTra || 0), 0);
                          const tinhVaoCongNo = filteredInventorys.reduce((sum, i) => sum + Number(i.TinhVaoCongNo || 0), 0);
                          return (
                            <React.Fragment key="summary-row">
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Tổng số lượng</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tongSoLuong}</td>
                              </tr>
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Tổng số mặt hàng</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tongSoMatHang}</td>
                              </tr>
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Tổng tiền hàng</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tongTienHang.toLocaleString("en-US")}</td>
                              </tr>
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Giảm giá phiếu nhập</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{giamGiaPhieuNhap.toLocaleString("en-US")}</td>
                              </tr>
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Cần trả NCC</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{canTraNCC.toLocaleString("en-US")}</td>
                              </tr>
                              <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Tiền đã trả NCC</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{daTraNCC.toLocaleString("en-US")}</td>
                              </tr>
                               <tr>
                                <td><strong style={{ fontWeight: 'bold' }}>Tính vào công nợ</strong></td>
                                <td style={{ textAlign: "right", paddingLeft: "20px" }}>{tinhVaoCongNo.toLocaleString("en-US")}</td>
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
                      if (!data.MaNhapHang) {
                        alert("Chưa chọn phiếu nhập hàng!");
                        return;
                      }
                      try {
                        await suaGhiChuPhieuNhapHang(data.MaNhapHang, note);
                        toast.current?.show({
                          severity: "success",
                          summary: "Thành công",
                          detail: "Cập nhật phiếu nhập hàng thành công!",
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
                 

                  {data.TrangThai === "Phiếu tạm" && (
                    <Button
                      label="Mở phiếu"
                      icon="pi pi-folder-open"
                      className="p-button-info"
                      onClick={() => {
                        router.push(
                          `/server/transaction/addimport?MaNhapHang=${data.MaNhapHang}`
                        );
                      }}
                    />
                  )}

                  <Button
                    label="In PDF"
                    icon="pi pi-print"
                    className="p-button-warning"
                    onClick={() => {
                      const printWindow = window.open("", "_blank");
                      const firstItem = list[0];
                      const threeItem = filteredInventorys?.[0] || {};
                      const chiNhanh = dataChiNhanh.find(cn => cn.MaChiNhanh === threeItem.MaChiNhanh);
                      const nhanVien = dataNhanVien.find(nv => nv.MaNhanVien === threeItem.MaNguoiTaoPhieu);


                      const formatNumber = (num) =>
                        Number(num).toLocaleString("en-US");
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
                            <h2>Chi tiết phiếu nhập hàng - ${
                              firstItem.MaNhapHang
                            }</h2>

                            <table>
                              <thead>
                                <tr>
                                  <th>STT</th>
                                  <th>Mã SP</th>
                                  <th>Tên SP</th>
                                  <th>Số lượng nhập</th>
                                  <th>Đơn giá</th>
                                  <th>Giảm giá</th>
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
                                    <td>${formatNumber(item.SoLuongNhap)}</td>
                                    <td>${formatNumber(item.DonGiaNhap)}</td>
                                    <td>${formatNumber(item.GiamGia)}</td>
                                    <td>${formatNumber(
                                      item.ThanhTien
                                    )}</td>                                  
                                  </tr>
                                `
                                  )
                                  .join("")}
                              </tbody>
                            </table>

                            <p>Chi nhánh: ${chiNhanh?.TenChiNhanh || "Không rõ"}</p>
                            <p>Người tạo phiếu: ${nhanVien?.TenNhanVien || "Không rõ"}</p>
                           <p>Tổng số mặt hàng: ${formatNumber(threeItem.TongSoMatHang)}</p>
                          <p>Tổng số lượng hàng: ${formatNumber(threeItem.TongSoLuong)}</p>
                          <p>Tổng tiền hàng: ${formatNumber(threeItem.TongTienHang)}</p>
                          <p>Chiết khấu hóa đơn: ${formatNumber(threeItem.GiamGiaPhieuNhap)}</p>
                          <p>Cần trả nhà cung cấp: ${formatNumber(threeItem.CanTraNCC)}</p>
                          <p>Số tiền đã trả NCC: ${formatNumber(threeItem.TienDaTra)}</p>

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
                      if (!data.MaNhapHang) {
                        toast.current?.show({
                          severity: "warn",
                          summary: "Thiếu thông tin",
                          detail:
                            "Vui lòng chọn phiếu nhập hàng trước khi xóa!",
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
                          `http://localhost:3000/api/nhaphang/${data.MaNhapHang}`
                        );

                        if (response.status === 200) {
                          toast.current?.show({
                            severity: "success",
                            summary: "Thành công",
                            detail: "Xóa phiếu nhập hàng thành công!",
                            life: 3000,
                          });

                          // Reload lại dữ liệu
                          onReload?.();
                        }
                      } catch (error) {
                        console.error("❌ Lỗi khi xóa phiếu nhập hàng:", error);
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

  //#endregion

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

  const getDateRange = (selectedTimeRange) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let from = null;
    let to = null;

    switch (selectedTimeRange) {
      case "Hôm nay":
        from = today;
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Hôm qua":
        from = new Date(today);
        from.setDate(from.getDate() - 1);
        to = new Date(today);
        break;

      case "7 ngày qua":
        from = new Date(today);
        from.setDate(from.getDate() - 6);
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Tháng này":
        from = new Date(now.getFullYear(), now.getMonth(), 1);
        to = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;

      case "Tháng trước":
        from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        to = new Date(now.getFullYear(), now.getMonth(), 1);
        break;

      case "30 ngày qua":
        from = new Date(today);
        from.setDate(from.getDate() - 29);
        to = new Date(today);
        to.setDate(to.getDate() + 1);
        break;

      case "Năm nay":
        from = new Date(now.getFullYear(), 0, 1);
        to = new Date(now.getFullYear() + 1, 0, 1);
        break;

      case "Năm trước":
        from = new Date(now.getFullYear() - 1, 0, 1);
        to = new Date(now.getFullYear(), 0, 1);
        break;

      default:
        return null;
    }

    return { from, to };
  };

  const enrichedInventorys = data.map((inventory) => {
    const chinhanh = dataChiNhanh.find(
      (chinhanh) => chinhanh.MaChiNhanh === inventory.MaChiNhanh
    );
    const nhanvienTaoPhieu = dataNhanVien.find(
      (nv) => nv.MaNhanVien === inventory.MaNhanVien
    );

    const nhaCungCap = dataSupply.find(
      (ncc) => ncc.MaNhaCungCap === inventory.MaNhaCungCap
    );
    const sanpham = dataSanPham.find(
      (sp) => sp.MaSanPham === inventory.MaSanPham
    );
    return {
      ...inventory,
      TenNhanVien: nhanvienTaoPhieu ? nhanvienTaoPhieu.TenNhanVien : "Noo",
      TenChiNhanh: chinhanh ? chinhanh.TenChiNhanh : "Không xác định",
      TenSanPham: sanpham ? sanpham.TenSanPham : "Không xác định",
      TenNhaCungCap: nhaCungCap ? nhaCungCap.TenNhaCungCap : "Không xác định",
    };
  });
  // <- Lấy label để switch-case

  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const filteredInventorys = enrichedInventorys.filter((inventory) => {
    const MaNhapHang = (inventory.MaNhapHang || "").toLowerCase();
    const maSanPham = (inventory.MaSanPham || "").toLowerCase();
    const maNhanVien = (inventory.MaNhanVien || "").toLowerCase();
    const tenSanPham = (inventory.TenSanPham || "").toLowerCase();
    const tenNhanVien = (inventory.TenNhanVien || "").toLowerCase();
    const lowerSearchTerm = (searchTerm || "").toLowerCase();

    const matchesStatusFilter = (() => {
      switch (selectedItem) {
        case "Hoàn thành":
          return inventory.TrangThai === "Hoàn thành";
        case "Phiếu tạm":
          return inventory.TrangThai === "Phiếu tạm";
        default:
          return true;
      }
    })();

    const matchesAnySearchTerm =
      MaNhapHang.includes(lowerSearchTerm) ||
      maSanPham.includes(lowerSearchTerm) ||
      maNhanVien.includes(lowerSearchTerm) ||
      tenSanPham.includes(lowerSearchTerm) ||
      tenNhanVien.includes(lowerSearchTerm);

    const range = getDateRange(selectedTimeRange);
    const matchesTimeRange = (() => {
      if (!range) return true; // Nếu không có bộ lọc thời gian nào được chọn
      const time = new Date(inventory.ThoiGianTaoPhieu);
      return time >= range.from && time < range.to;
    })();

    return matchesAnySearchTerm && matchesStatusFilter && matchesTimeRange;
  });

  const noDataMessage =
    data.length === 0 ? (
      <div className="empty-message-container">
        <i
          className="pi pi-inbox empty-icon"
          style={{ fontSize: "3rem", opacity: 0.5 }}
        ></i>
        <p>
          Không tìm thấy phiếu nhập hàng nào phù hợp. Hãy bắt đầu bằng cách nhấn{" "}
          <strong style={{ fontWeight: 'bold' }}>Thêm mới!</strong>
        </p>
      </div>
    ) : (
      <div className="empty-message-container">
        <i
          className="pi pi-search"
          style={{ fontSize: "2rem", opacity: 0.5 }}
        ></i>
        <p>Không tìm thấy kết quả phù hợp với từ khóa.</p>
      </div>
    );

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
              placeholder="Theo mã phiếu nhập hàng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            <InputText
              placeholder="Theo mã hàng, tên hàng"
              value={searchTermProduct}
              onChange={(e) => setSearchTermProduct(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            <InputText
              placeholder="Theo nhân viên nhập hàng "
              value={searchTermSupply}
              onChange={(e) => setSearchTermSupply(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
          </div>
          <div className="inventory status">
            <div className="inventoryTitle">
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

            <div className="menuGroupInventory">
              {visibleSections.status && (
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
          <div className="inventory time">
            <div className="inventoryTitle">
              <div className="leftT">
                <h3>Thời gian</h3>
              </div>
            </div>

            <div className="menuGroupBrand">
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                className="menuGroupCategory"
                style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {/* Radio + Dropdown */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Dropdown
                      value={selectedTime}
                      onChange={(e) => {
                        setSelectedTime(e.value);
                        setSelectedTimeRange(e.value); // đồng bộ để lọc
                      }}
                      options={groupedTimes}
                      optionLabel="label"
                      optionGroupLabel="label"
                      optionGroupChildren="items"
                      placeholder="Thời gian lọc"
                    />
                  </div>
                </div>
              </motion.ul>
            </div>
          </div>
        </div>
        <div className="inventory_right">
          <div className="inventory_right-header">
            <div className="title-header">
              <h2>Phiếu nhập hàng</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Nhập hàng"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    router.push(
                      "http://localhost:3001/server/transaction/addimport"
                    ); // ví dụ: '/them-moi-kho'
                  }}
                ></Button>{" "}
              </div>

              <div className="button export">
                <Button
                  type="button"
                  onClick={() => {
                    console.log("Click đã hoạt động");
                    exportToExcel();
                  }}
                >
                  Xuất file
                </Button>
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
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={(rowData) => (
                    <RowExpansionTemplate
                      data={rowData}
                      dataNhanVien={dataNhanVien}
                      dataSanPham={dataSanPham}
                      onReload={fetchDanhSachPhieuNhap}
                    />
                  )}
                  dataKey="MaNhapHang"
                  emptyMessage={noDataMessage}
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
                          // Định dạng ngày giờ
                          if (col.field === "ThoiGianTaoPhieu") {
                            return new Date(
                              rowData.ThoiGianTaoPhieu
                            ).toLocaleString("en-US", {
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
                            col.field === "CanTraNCC" ||
                            col.field === "TongSoMatHang"
                          ) {
                            return new Intl.NumberFormat("en-US", {
                              minimumFractionDigits: 0,
                            }).format(rowData[col.field] ?? 0);
                          }

                          // Mặc định
                          return rowData[col.field];
                        }}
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
