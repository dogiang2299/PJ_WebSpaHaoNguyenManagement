"use client";
import { useRouter } from "next/navigation";
import { InputTextarea } from "primereact/inputtextarea";
import { saveAs } from "file-saver";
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
export default function Export() {
  //#region KHAI BÁO
  const router = useRouter();
  const [dataNhanVien, setNhanVienData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);

  const [selectedColumns, setSelectedColumns] = useState([
    "MaXuatHuy",
    "ThoiGianTaoPhieu",
    "TenChiNhanh",
    "TongGiaTriHuy",
    "GhiChu",
    "TrangThai",
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const menuRef = useRef(null);
  const [dataSupply, setDataSupply] = useState([]);
  const [chiTietXuatHuyAll, setchiTietXuatHuyAll] = useState([]);
  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaXuatHuy", header: "Mã phiếu xuất hủy" },
    { field: "ThoiGianXuatHuy", header: "Thời gian thực hiện" },
    { field: "TenChiNhanh", header: "Chi nhánh" },
    { field: "TongGiaTriHuy", header: "Tổng giá trị hủy" },
    { field: "GhiChu", header: "Ghi chú" },
    { field: "TrangThai", header: "Trạng thái" },
  ];
  const [MaXuatHuy, setMaKiemKho] = useState("");
  const [kiemkhoList, setKiemKhoList] = useState([]);
  const [visible, setVisible] = useState(false); // Trạng thái hiển thị menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    status: true,
    time: true,
  });
  const [nhanVienTao, setNhanVienTao] = useState("Không xác định");
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const itemInventory = ["Tất cả", "Phiếu tạm", "Hoàn thành"];

  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [{ label: "Thông tin", icon: "pi pi-info-circle" }];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedInventory, setSelectedInventory] = useState(null); // Lưu thông tin phiếu xuất hủy sản phẩm
  console.log(
    "Mã phiếu xuất hủy sản phẩm trước khi gửi API:",
    selectedInventory?.MaXuatHuy
  );

  const [dataChiNhanh, setChiNhanhData] = useState([]);
  const [dataSanPham, setSanPhamData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermProduct, setSearchTermProduct] = useState("");
  const [searchTermSupply, setSearchTermSupply] = useState("");

  const lowerSearchTerm = searchTerm.toLowerCase();
  const lowerProductTerm = searchTermProduct.toLowerCase();
  const lowerSupplyTerm = searchTermSupply.toLowerCase();
  const lowerCategoryTerm = searchCategoryTerm.toLowerCase();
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

  //#endregion
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/xuathuy");
      const data = response.data.data || [];

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách phiếu xuất hủy!");
        return;
      }

      const exportData = data.map((item) => ({
        "Mã xuất hủy": item.MaXuatHuy,
        "Thời gian tạo đơn": item.ThoiGianXuatHuy,
        "Chi nhánh": item.TenChiNhanh,
        "Tổng giá trị hủy": item.TongGiaTriHuy,
        "Ghi chú": item.GhiChu,
        "Trạng thái": item.TrangThai,
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Phiếu xuất huỷ");

      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });

      // 🔥 Thêm ngày giờ hiện tại vào tên file
      const now = new Date();
      const timestamp = now.toISOString().replace(/[:.]/g, "-"); // "2025-05-31T14-30-15"
      const filename = `DanhSachPhieuXuatHuy_${timestamp}.xlsx`;

      saveAs(file, filename);
    } catch (error) {
      console.error("Lỗi khi tải danh sách phiếu xuất hủy:", error);
      alert("Không thể tải danh sách phiếu xuất hủy!");
    }
  };
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  //////////////////////////// KHI THOÁT KHỎI FORM THÊM THÌ DỮ LIỆU TRONG INPUT SẼ BỊ Hủy bỏ ////////////////////////////////////////////////////
  const msgs = useRef(null);
  const handleClearForm = () => {
    document.querySelectorAll(".pro").forEach((input) => {
      if (input.type === "checkbox") {
        input.checked = false; // Bỏ chọn checkbox
      } else {
        input.value = ""; // Hủy bỏ nội dung input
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

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/xuathuy")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // xuất hủy tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // xuất hủy tra dữ liệu API trả về
        setDataSupply(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/chinhanh")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // xuất hủy tra dữ liệu API trả về
        setChiNhanhData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/nhanvien")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // xuất hủy tra dữ liệu API trả về
        setNhanVienData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // xuất hủy tra dữ liệu API trả về
        setSanPhamData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);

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
  // Khai báo các state cho dữ liệu phiếu xuất hủy sản phẩm

  //#region XÓA SẢN PHẨM
  const handleDeleteExport = async (MaXuatHuy) => {
    if (!MaXuatHuy) {
      alert("Vui lòng chọn phiếu xuất hủy trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/xuathuy/${MaXuatHuy}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa phiếu xuất hủy thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa phiếu xuất hủy:", error);
      alert("Có lỗi xảy ra khi xóa phiếu xuất hủy!");
    }
  };
  //#endregion

  const suaGhiChuPhieuXuatHuy = async (maXuatHuy, ghiChu) => {
    return axios.put(`http://localhost:3000/api/xuathuy/${maXuatHuy}/ghichu`, {
      GhiChu: ghiChu,
    });
  };

  // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
  const fetchDanhSachPhieuXuatHuy = async () => {
    const res = await axios.get("http://localhost:3000/api/xuathuy");
    setData(res.data.data); // hoặc tên state bạn dùng để render bảng
  };

  const RowExpansionTemplate = ({ data, dataNhanVien, onReload }) => {
    const [note, setNote] = useState(() => data.GhiChu || "");
    const [list, setList] = useState([]);

    useEffect(() => {
      setNote(data.GhiChu || "");
    }, [data.MaXuatHuy]);
    const exportChiTietHoaDon = () => {
      if (!list || list.length === 0) {
        alert("Không có dữ liệu để xuất.");
        return;
      }
      // Column để hiển thị trạng thái xóa

      const today = new Date();
      const dateStr = today
        .toLocaleDateString("vi-VN")
        .split("/")
        .reverse()
        .join(""); // 31052025
      const fileName = `ChiTietHoaDon_${data.MaXuatHuy}_${dateStr}.xlsx`;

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
      XLSX.utils.book_append_sheet(workbook, worksheet, "ChiTietXuatHuy");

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
            `http://localhost:3000/api/chitietxuathuy/XuatHuy/${data.MaXuatHuy}`
          );
          const chiTiet = Array.isArray(res.data.data) ? res.data.data : [];

          // Giả sử các dòng chi tiết đều do cùng 1 nhân viên tạo:
          const maNhanVien = chiTiet[0]?.MaNhanVien;

          // Kiểm tra dataNhanVien có hợp lệ không rồi tìm
          const nhanvienTaoPhieu = Array.isArray(dataNhanVien)
            ? dataNhanVien.find((nv) => nv.MaNhanVien === maNhanVien)
            : null;

          const enriched = chiTiet.map((item) => {
            const sp = dataSanPham.find(
              (sp) => sp.MaSanPham === item.MaSanPham
            );
            return {
              ...item,
              TenNhanVien: nhanvienTaoPhieu
                ? nhanvienTaoPhieu.TenNhanVien
                : "Không xác định",
              TenSanPham: sp ? sp.TenSanPham : "Không xác định",
              GiaNhap: sp ? sp.GiaNhap : "Không rõ",
            };
          });

          setList(enriched);
          setNhanVienTao(nhanvienTaoPhieu?.TenNhanVien || "Không xác định");
        } catch (err) {
          console.error("Lỗi khi gọi API chi tiết xuất hủy:", err);
        }
      };
      fetchData();
    }, [data.MaXuatHuy]);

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
                          <td>Mã xuất hủy: </td>
                          <td>{data.MaXuatHuy}</td>
                        </tr>
                        <tr>
                          <td>Thời gian xuất hủy:</td>
                          <td>
                            {new Date(data.ThoiGianXuatHuy).toLocaleString(
                              "vi-VN",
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
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Chi nhánh: </td>
                          <td>{data.TenChiNhanh}</td>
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
                    dataKey="MaChiTietXuatHuy"
                  >
                    <Column
                      header="STT"
                      body={(rowData, options) => options.rowIndex + 1}
                      style={{ width: "4em", textAlign: "center" }}
                      tabIndex={0}
                    />
                    <Column field="MaSanPham" header="Mã sản phẩm" sortable />
                    <Column field="TenSanPham" header="Tên sản phẩm" />
                    <Column
                      field="SLHuy"
                      header="Số lượng hủy"
                      body={(rowData) =>
                        new Intl.NumberFormat("en-US", {
                          minimumFractionDigits: 0,
                        }).format(rowData.SLHuy || 0)
                      }
                    />
                    <Column
                      field="GiaNhap"
                      header="Giá nhập"
                      body={(rowData) =>
                        new Intl.NumberFormat("en-US", {
                          minimumFractionDigits: 0,
                        }).format(rowData.GiaNhap || 0)
                      }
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

                <div className="cards_information-bottom">
                  <Button
                    label="Lưu"
                    type="button"
                    icon="pi pi-save"
                    className="p-button-success"
                    onClick={async () => {
                      if (!data.MaXuatHuy) {
                        alert("Chưa chọn phiếu xuất hủy!");
                        return;
                      }
                      try {
                        await suaGhiChuPhieuXuatHuy(data.MaXuatHuy, note);
                        toast.current?.show({
                          severity: "success",
                          summary: "Thành công",
                          detail: "Cập nhật phiếu xuất hủy thành công!",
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
                          `/server/transaction/addcancellation?MaXuatHuy=${data.MaXuatHuy}`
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
                              <h2>Chi tiết phiếu xuất hủy - ${
                                data.MaXuatHuy
                              }</h2>
                              <table>
                                <thead>
                                  <tr>
                                    <th>STT</th>
                                    <th>Mã SP</th>
                                    <th>Tên SP</th>
                                    <th>Số lượng hủy</th>
                                    <th>Giá nhập</th>
                                    <th>Giá trị hủy</th>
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
                                      <td>${item.SLHuy}</td>
                                      <td>${item.GiaNhap}</td>
                                      <td>${item.GiaTriHuy}</td>
                                    </tr>
                                  `
                                    )
                                    .join("")}
                                </tbody>
                              </table>
                              <p>Chi nhánh: ${data.TenChiNhanh}</p>
                              <p>Người tạo: ${nhanVienTao}</p>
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
                      if (!data.MaXuatHuy) {
                        toast.current?.show({
                          severity: "warn",
                          summary: "Thiếu thông tin",
                          detail: "Vui lòng chọn phiếu xuất hủy trước khi xóa!",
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
                          `http://localhost:3000/api/xuathuy/${data.MaXuatHuy}`
                        );

                        if (response.status === 200) {
                          toast.current?.show({
                            severity: "success",
                            summary: "Thành công",
                            detail: "Xóa phiếu xuất hủy thành công!",
                            life: 3000,
                          });

                          // Reload lại dữ liệu
                          onReload?.();
                        }
                      } catch (error) {
                        console.error("❌ Lỗi khi xóa phiếu xuất hủy:", error);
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
    const sanpham = dataSanPham.find(
      (sp) => sp.MaSanPham === inventory.MaSanPham
    );
    return {
      ...inventory,
      TenNhanVien: nhanvienTaoPhieu ? nhanvienTaoPhieu.TenNhanVien : "Noo",
      TenChiNhanh: chinhanh ? chinhanh.TenChiNhanh : "Không xác định",
      TenSanPham: sanpham ? sanpham.TenSanPham : "Không xác định",
    };
  });
  // <- Lấy label để switch-case

  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const filteredInventorys = enrichedInventorys.filter((inventory) => {
    const maXuatHuy = (inventory.MaXuatHuy || "").toLowerCase();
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
      maXuatHuy.includes(lowerSearchTerm) ||
      maSanPham.includes(lowerSearchTerm) ||
      maNhanVien.includes(lowerSearchTerm) ||
      tenSanPham.includes(lowerSearchTerm) ||
      tenNhanVien.includes(lowerSearchTerm);

    const range = getDateRange(selectedTimeRange);
    const matchesTimeRange = (() => {
      if (!range) return true; // Nếu không có bộ lọc thời gian nào được chọn
      const time = new Date(inventory.ThoiGianXuatHuy);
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
          Không tìm thấy phiếu xuất hủy nào phù hợp. Hãy bắt đầu bằng cách nhấn{" "}
          <strong>Thêm mới!</strong>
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
              placeholder="Theo mã phiếu xuất hủy"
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
              placeholder="Theo nhân viên xuất hủy "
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
              <h2>Phiếu xuất hủy</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    router.push(
                      "http://localhost:3001/server/transaction/addcancellation"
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
                      onReload={fetchDanhSachPhieuXuatHuy}
                    />
                  )}
                  dataKey="MaXuatHuy"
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
                          if (col.field === "ThoiGianXuatHuy") {
                            const date = new Date(rowData.ThoiGianXuatHuy);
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
