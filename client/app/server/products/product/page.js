"use client";
 import { SplitButton } from "primereact/splitbutton";
import { InputNumber } from 'primereact/inputnumber';
import { Editor } from 'primereact/editor';
import { saveAs } from "file-saver";
import { ConfirmDialog } from "primereact/confirmdialog"; // Thêm vào phần JSX
import { confirmDialog } from "primereact/confirmdialog";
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
import { Toast } from "primereact/toast";
import axios from "axios";
import { FileUpload } from "primereact/fileupload";
import { useRouter } from "next/navigation";
export default function Product() {
  //#region KHAI BÁO
    const [isVisible, setIsVisible] = useState(false);
  const [isVisibles, setIsVisibles] = useState(false);
  const [isCategoryVisibles, setCategoryIsVisibles] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaSanPham",
    "TenSanPham",
    "SoLuongTonKho",
    "GiaNhap",
    "GiaBan",
  ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCommission, setSelectedCommission] = useState(null);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
 const [visible, setVisible] = useState(false); // Trạng thái hiển thị menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    category: false,
    inventory: false,
    brand: false,
    status: false,
  });

 
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");
  const itemInventory = [
    "Tất cả",
    "Dưới định mức tồn ít nhất",
    "Vượt định mức tồn nhiều nhất",
    "Còn hàng",
    "Hết hàng",
  ];
  const itemStatus = [
    "Tất cả",
    "Hàng đang kinh doanh",
    "Hàng ngừng kinh doanh",
  ];
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    { label: "Thẻ kho", icon: "pi pi-receipt" },
    { label: "Tồn kho", icon: "pi pi-warehouse" },
  ];
  const [activeAdd, setActiveAdd] = useState(0);
  const tabAdd = [{ label: "Thông tin" }, { label: "Mô tả chi tiết" }];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [formCategoryMode, setCategoryFormMode] = useState(""); // "add" hoặc "edit"
  const [searchTerm, setSearchTerm] = useState("");
   const [MaSanPham, setMaSanPham] = useState("");
  const [TenSanPham, setTenHangHoa] = useState("");
  const [HinhAnhSanPham, setHinhAnh] = useState([]);
  const [GiaNhap, setGiaVon] = useState("");
  const [GiaBan, setGiaBan] = useState("");
  const [GiaUuDaiThuongMai, setGiaUuDai] = useState("");
  const [SoLuongTonKho, setTonKho] = useState("");
  const [TrongLuongSanPham, setTrongLuong] = useState("");
  const [NhanHieuXuatXu, setThuongHieu] = useState("");
  const [MaHoaHong, setHoaHong] = useState("");
  const [MoTaSanPham, setMoTa] = useState("");
  const [GhiChu, setGhiChu] = useState("");
  const [MaDanhMucSanPham, setNhomHang] = useState("");
  const [DinhMucTonItNhat, setTonItNhat] = useState("");
  const [DinhMucTonNhieuNhat, setTonNhieuNhat] = useState("");
  const [DonViSanPham, setDonViSanPham] = useState("");
  const [sanPhamList, setSanPhamList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategoryProduct, setSelectedCategoryProduct] = useState(null);
  //#endregion
  
  const router = useRouter();
  const items = [
    {
      label: "In tem mã",
      icon: "pi pi-barcode",
      command: () => {
        console.log("In tem mã cho:", data);
        // Xử lý in mã ở đây
      },
    },
    {
      label: "Sao chép",
      icon: "pi pi-pencil",
      command: () => {
        setIsVisible(true);
        console.log("Sao chép sản phẩm:", data);
        handleEditProduct(data);
      },
    },
    {
      label: "Ngừng kinh doanh",
      icon: "pi pi-stop",
      command: () => {
        console.log("Ngừng kinh doanh sản phẩm:", data);
        // Xử lý logic dừng kinh doanh ở đây
      },
    },
    {
      label: "Chuyển hàng hóa",
      icon: "pi pi-external-link", // Bạn có thể đổi icon phù hợp hơn
      command: () => {
        console.log("Chuyển hàng hóa:", data);
        // Gọi modal hoặc action tương ứng
      },
    },
    {
      label: "Xuất file",
      icon: "pi pi-file-export",
      command: () => {
        console.log("Xuất file cho sản phẩm:", data);
        // Gọi hàm export
      },
    },
  ];
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/sanpham");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách sản phẩm!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách sản phẩm");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachSanPham.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách sản phẩm:", error);
      alert("Không thể tải danh sách sản phẩm!");
    }
  };

  //////////////////////////// IMPORT SẢN PHẨM ////////////////////////////////////////////////////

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

  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/sanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
        const uniqueBrands = [
          ...new Map(
            response.data.data.map((item) => [item.NhanHieuXuatXu, item])
          ).values(),
        ];
        setBrands(uniqueBrands);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/danhmucsanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setCategoryData(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    axios
      .get("http://localhost:3000/api/danhmucsanpham")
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
  // Hàm xử lý lưu khi thêm danh mục sản phẩm
  const handleSaveCategoryProduct = async () => {
    const MaDanhMucSanPham = selectedCategoryProduct?.MaDanhMucSanPham;
    const TenDanhMucSanPham = selectedCategoryProduct?.TenDanhMucSanPham;

    console.log(
      "📌 Giá trị MaDanhMucSanPham trước khi gửi API:",
      MaDanhMucSanPham
    );
    console.log(
      "📌 Giá trị của TenDanhMucSanPham trước khi gửi:",
      TenDanhMucSanPham
    );

    const productData = {
      MaDanhMucSanPham,
      TenDanhMucSanPham,
    };

    console.log("🛠 Form Mode:", formCategoryMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(productData, null, 2));

    try {
      let response;
      if (formCategoryMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/danhmucsanpham",
          productData
        );
      } else if (formCategoryMode === "edit") {
        if (!MaDanhMucSanPham || MaDanhMucSanPham.trim() === "") {
          console.error(
            "❌ Lỗi: MaDanhMucSanPham không hợp lệ!",
            MaDanhMucSanPham
          );
          return;
        }

        console.log("🔗 Mã danh mục sản phẩm trong URL:", MaDanhMucSanPham);
        response = await axios.put(
          `http://localhost:3000/api/danhmucsanpham/${MaDanhMucSanPham}`,
          productData
        );
      }

      // Kiểm tra response trước khi truy cập vào response.data
      if (response && response.data) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary:
            formCategoryMode === "edit"
              ? "Cập nhật danh mục sản phẩm thành công!"
              : "Thêm danh mục sản phẩm thành công!",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
      } else {
        console.error("❌ Phản hồi từ API không có dữ liệu.", response);
      }
    } catch (error) {
      console.error("❌ Lỗi khi lưu danh mục sản phẩm:", error);

      if (error.response) {
        console.error(
          "📌 Response Data:",
          error.response.data || "Không có dữ liệu"
        );
        console.error("📌 Status Code:", error.response.status);
        console.error("📌 Headers:", error.response.headers);
      } else if (error.request) {
        console.error("📌 Không nhận được phản hồi từ server:", error.request);
      } else {
        console.error("📌 Lỗi khi gửi request:", error.message);
      }
    }
  };

  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaSanPham", header: "Mã sản phẩm" },
    { field: "HinhAnhSanPham", header: "Hình ảnh sản phẩm" },
    { field: "TenSanPham", header: "Tên sản phẩm" },
    { field: "GiaNhap", header: "Giá nhập" },
    { field: "GiaBan", header: "Giá bán" },
    { field: "GiaUuDaiThuongMai", header: "Giá ưu đãi thương mại" },
    { field: "SoLuongTonKho", header: "Số lượng tồn kho" },
    { field: "TrongLuongSanPham", header: "Trọng lượng sản phẩm" },
    { field: "DonViSanPham", header: "Đơn vị sản phẩm" },
    { field: "NhanHieuXuatXu", header: "Thương hiệu" },
    { field: "TenDanhMucSanPham", header: "Tên danh mục sản phẩm" },
    { field: "DinhMucTonItNhat", header: "Mức tồn ít nhất" },
    { field: "DinhMucTonNhieuNhat", header: "Mức tồn nhiều nhất" },
    {field: "TrangThai", header: "Trạng thái"}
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
  //#region SẢN PHẨM
 
  const confirmDeleteProduct = (MaSanPham) => {
    confirmDialog({
      message: `Bạn có chắc chắn muốn xóa sản phẩm có mã "${MaSanPham}" không? \n Toàn bộ thông tin giao dịch liên quan sẽ được lưu lại trong lịch sử thao tác.`,
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
      acceptClassName: "p-button-danger",
      accept: () => handleDeleteProduct(MaSanPham),
      reject: () => {
        toast.current.show({
          severity: "info",
          summary: "Đã hủy",
          detail: "Không có sản phẩm nào bị xóa",
          life: 2000,
        });
      },
    });
  };

  //#region XÓA SẢN PHẨM  
    const handleDeleteProduct = async (MaSanPham) => {
    if (!MaSanPham) {
      alert("Vui lòng chọn sản phẩm trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/sanpham/${MaSanPham}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa sản phẩm thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });

        // Cập nhật danh sách sản phẩm
        setSanPhamList((prevList) =>
          prevList.filter((sp) => sp.MaSanPham !== MaSanPham)
        );
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa sản phẩm:", error);
      alert("Có lỗi xảy ra khi xóa sản phẩm!");
    }
  };
  //#endregion
  
  
  
  //#endregion
  //#region THÊM SẢN PHẨM
// Hàm xử lý lưu khi thêm sản phẩm
console.log("🔍 selectedProduct hiện tại:", selectedProduct);

  const handleSaveProduct = async () => {
    const MaSanPham = selectedProduct?.MaSanPham;
    const TenSanPham = selectedProduct?.TenSanPham;
    const HinhAnhSanPham = selectedProduct?.HinhAnhSanPham;
    const GiaNhap = selectedProduct?.GiaNhap;
    const GiaBan = selectedProduct?.GiaBan;
    const GiaUuDaiThuongMai = selectedProduct?.GiaUuDaiThuongMai;
    const SoLuongTonKho = selectedProduct?.SoLuongTonKho;
    const TrongLuongSanPham = selectedProduct?.TrongLuongSanPham;
    const NhanHieuXuatXu = selectedProduct?.NhanHieuXuatXu;
    const MoTaSanPham = selectedProduct?.MoTaSanPham;
    const MaDanhMucSanPham = selectedProduct?.MaDanhMucSanPham;
    const GhiChu = selectedProduct?.GhiChu;
    const DinhMucTonItNhat = selectedProduct?.DinhMucTonItNhat;
    const DinhMucTonNhieuNhat = selectedProduct?.DinhMucTonNhieuNhat;
    const DonViSanPham = selectedProduct?.DonViSanPham;
    const TrangThai = selectedProduct?.TrangThai;

    const productData = {
      MaSanPham,
      TenSanPham,
      HinhAnhSanPham,
      GiaNhap,
      GiaBan,
      GiaUuDaiThuongMai,
      SoLuongTonKho,
      TrongLuongSanPham,
      NhanHieuXuatXu,
      MoTaSanPham,
      MaDanhMucSanPham,
      GhiChu,
      DinhMucTonItNhat,
      DinhMucTonNhieuNhat,
      DonViSanPham,
      TrangThai
    };

    console.log("🛠 Form Mode:", formMode);
    console.log("📌 Dữ liệu gửi đi:", JSON.stringify(productData, null, 2));

    try {
      let response;
      if (formMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/SanPham",
          productData
        );
      } else if (formMode === "edit") {
        if (!MaSanPham || MaSanPham.trim() === "") {
          console.error("❌ Lỗi: MaSanPham không hợp lệ!", MaSanPham);
          return;
        }

        console.log("🔗 Mã sản phẩm trong URL:", MaSanPham);
        response = await axios.put(
          `http://localhost:3000/api/SanPham/${MaSanPham}`,
          productData
        );
      }

      // 👉 Log rõ response để biết có tồn tại `data` không
      console.log("📦 Raw response object:", response);
      console.log("✅ response.data:", response?.data);

      toast.current.show({
        severity: "success",
        summary:
          formMode === "edit"
            ? "Cập nhật sản phẩm thành công!"
            : "Thêm sản phẩm thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
       fetchProducts();
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu sản phẩm:", error);

      if (error.response) {
        console.error("📌 error.response:", error.response);
        console.error("📌 error.response.data:", error.response.data);
        console.error("📌 Status Code:", error.response.status);
        console.error("📌 Headers:", error.response.headers);
      } else if (error.request) {
        console.error("📌 Không nhận được phản hồi từ server:", error.request);
      } else {
        console.error("📌 Lỗi khi gửi request:", error.message);
      }
    }
  };
 const handleAddProduct = () => {
  setSelectedProduct({
    TenSanPham: '',
    HinhAnhSanPham: '',
    GiaNhap: 0,
    GiaBan: 0,
    GiaUuDaiThuongMai: 0,
    SoLuongTonKho: 0,
    TrongLuongSanPham: 0,
    NhanHieuXuatXu: '',
    MoTaSanPham: '',
    MaDanhMucSanPham: '',
    GhiChu: '',
    DinhMucTonItNhat: 0,
    DinhMucTonNhieuNhat: 0,
    DonViSanPham: '',
    TrangThai: 'Hàng đang kinh doanh'
  }); // 👈 Đây là giá trị khởi tạo rỗng cho sản phẩm mới
  setFormMode("add");
  setIsVisible(true);
  };

  const handleEditProduct = (product) => {
    console.log("Sản phẩm được chọn:", product); // Kiểm tra product có dữ liệu chưa
    setFormMode("edit");
    setSelectedProduct(product);
    setIsVisible(true);
  };
//#endregion
  
//#region QUY ĐỔI TIỀN
  const formatCurrency = (value) => {
      if (value == null) return "";
      const number = Number(value);
      if (isNaN(number)) return value;
      return number.toLocaleString("vi-VN");
    };

//#endregion


   //#endregion
    // Hàm toggle từng section riêng biệt
  const toggleMenu = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section], // Chỉ đổi trạng thái của section được click
    }));
  };
 
  const filteredCategory = categoryData.filter(
    (category) =>
      (category.TenDanhMucSanPham?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      ) ||
      (category.MaDanhMucSanPham?.toLowerCase() || "").includes(
        searchCategoryTerm.toLowerCase()
      )
  );
  
  const handleAddCategoryProduct = () => {
    setCategoryFormMode("add");
    setSelectedCategoryProduct(null);
    setCategoryIsVisibles(true);
  };
 
  //#region CHI TIẾT SẢN PHẨM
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
                  <h3> {data.TenSanPham}</h3>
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
                          <td>Mã sản phẩm: </td>
                          <td>{data.MaSanPham}</td>
                        </tr>
                        <tr>
                          <td>Danh mục sản phẩm: </td>
                          <td>{data.MaDanhMucSanPham}</td>
                        </tr>
                        <tr>
                          <td>Thương hiệu: </td>
                          <td>{data.NhanHieuXuatXu}</td>
                        </tr>
                        <tr>
                          <td>Giá bán: </td>
                          <td>{data.GiaBan}</td>
                        </tr>
                        <tr>
                          <td>Giá vốn: </td>
                          <td>{data.GiaNhap}</td>
                        </tr>
                        <tr>
                          <td>Trọng lượng: </td>
                          <td>
                            {data.TrongLuongSanPham} {data.DonViSanPham}
                          </td>
                        </tr>
                        <tr>
                          <td>Định mức tồn sản phẩm: </td>
                          <td>
                            {data.DinhMucTonItNhat} &gt;{" "}
                            {data.DinhMucTonNhieuNhat}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--notedesc">
                    <div className="desc">
                      <p>Mô tả sản phẩm: {data.MoTaSanPham}</p>
                    </div>
                    <div className="note">
                      <p>Ghi chú: {data.GhiChu}</p>
                    </div>
                  </div>
                </div>
                <div className="cards_information-bottom">
                  <div className="card flex justify-content-center">
                    <Toast ref={toast}></Toast>
                    <SplitButton
                      label={<span>Thao tác</span>}
                      icon="pi pi-prime"
                      model={items}
                      severity="contrast"
                    />
                  </div>
                  <Button
                    className="button update"
                    icon="pi pi-pencil"
                    onClick={() => {
                      setIsVisible(true);
                      console.log("Dữ liệu sản phẩm:", data); // Kiểm tra dữ liệu trước khi truyền vào
                      handleEditProduct(data);
                    }}
                  >
                    Cập nhật
                  </Button>

                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => confirmDeleteProduct(data.MaSanPham)}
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
                <DataTable
                  value={filteredProducts}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaSanPham"
                >
                  <Column expander style={{ width: "3em" }} />
                  <Column field="MaSanPham" header="Chứng từ" sortable />
                  <Column field="TenSanPham" header="Phương thức" />
                  <Column field="GiaNhap" header="Đối tác" />
                  <Column field="GiaBan" header="Thời gian" />
                  <Column field="SoLuongTonKho" header="Giá vốn" />
                  <Column field="TrongLuong" header="Số lượng" />
                  <Column field="ThuongHieu" header="Tồn cuối" />
                </DataTable>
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
                <DataTable
                  value={Array.isArray(data) ? data : []}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaSanPham"
                >
                  <Column expander style={{ width: "3em" }} />
                  <Column field="MaSanPham" header="ChiNhanh" sortable />
                  <Column field="TenSanPham" header="Tồn kho" />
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
  //#endregion
  
  const filteredProducts = enrichedProducts.filter((product) => {
    // 1. Điều kiện tìm kiếm từ khóa tên, mã, danh mục
    const matchesSearchTerm = [
      product.TenSanPham || "",
      product.MaSanPham || "",
      product.TenDanhMucSanPham || "",
      product.MaDanhMucSanPham || "",
    ].some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()));

    // 2. Điều kiện tìm kiếm theo danh mục
    const matchesCategory =
      searchCategoryTerm === "" ||
      (product.TenDanhMucSanPham || "")
        .toLowerCase()
        .includes(searchCategoryTerm.toLowerCase()) ||
      (product.MaDanhMucSanPham || "")
        .toLowerCase()
        .includes(searchCategoryTerm.toLowerCase());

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

    // 4. Điều kiện lọc theo trạng thái sản phẩm
    const matchesStatusFilter = (() => {
      switch (selectedStatus) {
        case "Hàng đang kinh doanh":
          return product.TrangThai === "Hàng đang kinh doanh";
        case "Hàng ngừng kinh doanh":
          return product.TrangThai === "Hàng ngừng kinh doanh";
        default:
          return true;
      }
    })();
    return (
      matchesSearchTerm &&
      matchesCategory &&
      matchesInventoryFilter &&
      matchesStatusFilter
    );
  });

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchProducts();
    }
  };
const fetchProducts = async () => {
    try {
        const response = await axios.get("http://localhost:3000/api/SanPham"); // Hoặc API endpoint phù hợp
        setData(response.data.data); // Giả sử API trả về { data: [...], message: "" }
        console.log("✅ Dữ liệu sản phẩm đã được tải lại.");
    } catch (error) {
        console.error("❌ Lỗi khi tải danh sách sản phẩm:", error);
        toast.current.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Không thể tải danh sách sản phẩm.",
            life: 3000,
        });
    }
};
useEffect(() => {
    fetchProducts();
}, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Product">
        <div className="product_left">
          <div className="product search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo mã, tên hàng"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="product groupProduct">
            <div className="productTitle">
              <div className="leftT">
                <h3>Danh mục sản phẩm</h3>
              </div>
              <div className="rightT">
                <Button
                  icon="pi pi-plus"
                  onClick={() => {
                    setCategoryIsVisibles(true);
                    handleAddCategoryProduct();
                  }}
                ></Button>
                <Button
                  icon={
                    visibleSections.category
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
                  onClick={() => toggleMenu("category")}
                  className="p-button-rounded p-button-info"
                />
              </div>
            </div>
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText
                placeholder="Tìm kiếm danh mục..."
                value={searchCategoryTerm}
                onChange={(e) => setSearchCategoryTerm(e.target.value)}
              />
            </div>
            <div className="menuGroupCategory">
              {/* Menu với animation */}
              {visibleSections.category && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }} // Thời gian chuyển động
                  className="menuGroupCategory"
                  style={{ overflow: "hidden", listStyle: "none", padding: 0 }}
                >
                  {filteredCategory.map((item, index) => (
                    <li
                      key={item.MaDanhMucSanPham}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        position: "relative",
                        padding: "8px",
                        borderBottom: "1px solid #ccc",
                      }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <a
                        href="#"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          width: "100%",
                        }}
                        onClick={(e) => {
                          e.preventDefault(); // Để không bị nhảy trang
                          setSearchCategoryTerm(item.TenDanhMucSanPham); // hoặc item.MaDanhMucSanPham nếu thích lọc theo mã
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            flexGrow: 1,
                          }}
                          className="leftCate"
                        >
                          <div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="24px"
                              viewBox="0 -960 960 960"
                              width="24px"
                              fill="#5f6368"
                              style={{ marginRight: "8px" }}
                            >
                              <path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z" />
                            </svg>
                          </div>
                          <div>
                            <span>{item.TenDanhMucSanPham}</span>
                          </div>
                        </div>
                        {/* <div className="rightCate">
                          {hoveredIndex === index && (
                            <Button
                              icon="pi pi-pencil"
                              style={{
                                padding: "5px",
                                position: "absolute",
                                right: "10px",
                                top: "50%",
                                transform: "translateY(-50%)",
                              }}
                              onClick={() => {
                                setCategoryIsVisibles(true);
                                console.log("Dữ liệu sản phẩm:", data); // Kiểm tra dữ liệu trước khi truyền vào
                                handleEditCategoryProduct(data);
                              }}
                            />
                          )}
                        </div> */}
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>
          </div>
          <div className="product inventory">
            <div className="productTitle">
              <div className="leftT">
                <h3>Tồn kho</h3>
              </div>
              <div className="rightT">
                <Button
                  icon={
                    visibleSections.inventory
                      ? "pi pi-chevron-up"
                      : "pi pi-chevron-down"
                  } // Dấu mũi tên lên/xuống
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

          <div className="product status">
            <div className="productTitle">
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

            <div className="menuGroupStatus">
              {visibleSections.status && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <div className="itemStatus">
                    {itemStatus.map((item, index) => (
                      <div key={index} className="radio-item">
                        <RadioButton
                          inputId={item}
                          name="selectedStatus"
                          value={item}
                          onChange={(e) => setSelectedStatus(e.value)}
                          checked={selectedStatus === item}
                        />
                        <label htmlFor={item}>{item}</label>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Sản phẩm</h2>
            </div>
            <div className="button-header">
              <div className="button add">
                {" "}
                <Button
                  label="Thêm mới"
                  icon="pi pi-plus"
                  onClick={() => {
                    setIsVisible(true);
                    handleAddProduct();
                  }}
                ></Button>{" "}
              </div>
              <div className="button export">
                <Button
                  label="Xuất file"
                  icon="pi pi-download"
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
                  emptyMessage="Không có dữ liệu sản phẩm để hiển thị"
                  value={filteredProducts}
                  paginator
                  rows={10}
                  expandedRows={expandedRows}
                  onRowToggle={(e) => setExpandedRows(e.data)}
                  responsiveLayout="scroll"
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaSanPham"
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
                          if (
                            col.field === "GiaNhap" ||
                            col.field === "GiaBan" ||
                            col.field === "GiaUuDaiThuongMai" ||
                            col.field === "SoLuongTonKho" ||
                            col.field === "DinhMucTonItNhat" ||
                            col.field === "DinhMucTonNhieuNhat"
                          ) {
                            return formatCurrency(rowData[col.field]);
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
        {isVisible && (
          <div className="overlay">
            {isVisible && (
              <div className="addP_product">
                <div className="information_title">
                  <div>
                    <h3>
                      {formMode === "add" ? "Thêm sản phẩm" : "Sửa sản phẩm"}
                    </h3>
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
                <div className="information_product">
                  <form className="formInfor">
                    <TabMenu
                      model={tabAdd}
                      activeIndex={activeAdd}
                      onTabChange={(e) => setActiveAdd(e.index)}
                    />
                    {activeAdd === 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="form_parameter">
                          <div className="column">
                            <div className="infor_text">
                              <div className="pro">
                                <label>
                                  Mã sản phẩm{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                  type="text"
                                  value={selectedProduct?.MaSanPham ?? ""}
                                  readOnly
                                  placeholder="Mã sản phẩm được viết tự động"
                                />
                              </div>
                              <div className="pro">
                                <label>
                                  Tên sản phẩm{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                value={selectedProduct?.TenSanPham || ''}
                                onChange={(e) => setSelectedProduct(prev => ({
                                  ...prev,
                                  TenSanPham: e.target.value
                                }))}
                              />

                              </div>
                              <div className="pro">
                                <label>
                                  Nhóm sản phẩm{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <div className="section_flex">
                                <Dropdown
                                  required
                                  value={selectedProduct?.MaDanhMucSanPham}
                                  onChange={(e) =>
                                    setSelectedProduct((prev) => ({
                                      ...prev,
                                      MaDanhMucSanPham: e.value,
                                    }))
                                  }
                                  options={categoryData}
                                  optionValue="MaDanhMucSanPham"
                                  optionLabel="TenDanhMucSanPham"
                                  placeholder="Chọn danh mục sản phẩm"
                                />
                                </div>
                                
                              </div>
                              <div className="pro">
                                <label>Thương hiệu</label>
                                <InputText
                                  type="text"
                                  value={selectedProduct?.NhanHieuXuatXu ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      NhanHieuXuatXu: e.target.value,
                                    })
                                  }
                                  placeholder="Nhập thương hiệu"
                                  id="thuonghieu"
                                />
                              </div>
                            </div>
                            <div className="infor_number">
                              <div className="pro">
                                <label>
                                  Giá bán{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                  required
                                  placeholder="0"
                                  id="giaban"
                                  type="text"
                                  value={selectedProduct?.GiaBan ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      GiaBan: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>
                                  Giá vốn{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                  required
                                  placeholder="0"
                                  id="giavon"
                                  type="text"
                                  value={selectedProduct?.GiaNhap ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      GiaNhap: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>Giá ưu đãi thương mại</label>
                                <InputText
                                  placeholder="0"
                                  id="giauudai"
                                  type="text"
                                  value={
                                    selectedProduct?.GiaUuDaiThuongMai ?? ""
                                  }
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      GiaUuDaiThuongMai: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>
                                  Tồn kho{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                  required
                                  placeholder="0"
                                  id="tonkho"
                                  type="text"
                                  value={selectedProduct?.SoLuongTonKho ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      SoLuongTonKho: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>
                                  Trọng lượng{" "}
                                  <i className="pi pi-info-circle custom-info-icon"></i>
                                </label>
                                <InputText
                                  required
                                  placeholder="0"
                                  id="trongluong"
                                  type="text"
                                  value={
                                    selectedProduct?.TrongLuongSanPham ?? ""
                                  }
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      TrongLuongSanPham: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>Đơn vị sản phẩm</label>
                                <InputText
                                  placeholder="Vơi đơn vị sản phẩm như kg, g"
                                  id="donvisanpham"
                                  type="text"
                                  value={selectedProduct?.DonViSanPham ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      DonViSanPham: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="pro">
                                <label>Hình ảnh sản phẩm</label>
                                <InputText
                                  placeholder="HASP"
                                  id="MaBarCode"
                                  type="text"
                                  value={selectedProduct?.HinhAnhSanPham ?? ""}
                                  onChange={(e) =>
                                    setSelectedProduct({
                                      ...selectedProduct,
                                      HinhAnhSanPham: e.target.value,
                                    })
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {activeAdd === 1 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="form_desc">
                          <div className="columns">
                            <div className="section">
                              <label className="section-title">
                                Định mức tồn
                              </label>
                              <div className="stock-row">
                                <div className="stock-field">
                                  <label>
                                    Định mức ít nhất{" "}
                                    <i className="pi pi-info-circle custom-info-icon"></i>
                                  </label>
                                  <InputText
                                    required
                                    placeholder="0"
                                    id="tonitnhat"
                                    type="text"
                                    value={
                                      selectedProduct?.DinhMucTonItNhat ?? ""
                                    }
                                    onChange={(e) =>
                                      setSelectedProduct({
                                        ...selectedProduct,
                                        DinhMucTonItNhat: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="stock-field">
                                  <label>
                                    Định mức nhiều nhất{" "}
                                    <i className="pi pi-info-circle custom-info-icon"></i>
                                  </label>
                                  <InputText
                                    required
                                    placeholder="999,999,999"
                                    type="text"
                                    id="tonnhieunnhat"
                                    value={
                                      selectedProduct?.DinhMucTonNhieuNhat ?? ""
                                    }
                                    onChange={(e) =>
                                      setSelectedProduct({
                                        ...selectedProduct,
                                        DinhMucTonNhieuNhat: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                            
                              {/* Mô tả */}
                              <div className="section">
                                <label className="section-title">Mô tả</label>
                                <Editor
                                  style={{ height: "150px" }}
                                  value={selectedProduct?.MoTaSanPham || ''}
                                  onChange={(e) => setSelectedProduct(prev => ({
                                    ...prev,
                                    MoTaSanPham: e.target.value
                                  }))}
                                />
                              </div>
                            
                            <div className="section">
                              <label className="section-title">Ghi chú</label>
                              <Editor
                                placeholder="Ghi chú thông tin sản phẩm"
                                style={{ height: "150px" }}
                                value={selectedProduct?.GhiChu || ''}
                                onChange={(e) => setSelectedProduct(prev => ({
                                  ...prev,
                                  GhiChu: e.target.value
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </form>
                  <div className="buttonProduct">
                    <Button
                      label="Lưu"
                      icon="pi pi-save"
                      onClick={handleSaveProduct}
                    />
                    <Button
                      label="Bỏ qua"
                      icon="pi pi-ban"
                      className="grayyButton"
                      onClick={() => {
                        setIsVisible(false);
                        handleClearForm();
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {isCategoryVisibles && (
          <div className="overlays">
            {isCategoryVisibles && (
              <div className="addCategory_Product">
                <h3>Thêm danh mục sản phẩm</h3>
                <div className="groupAddCate">
                  <div className="pro">
                    <label>Mã danh mục sản phẩm:</label>
                    <InputText
                      type="text"
                      value={selectedCategoryProduct?.MaDanhMucSanPham ?? ""}
                      readOnly
                    />
                  </div>
                  <div className="cat">
                    <label>Tên danh mục sản phẩm</label>
                    <InputText
                      type="text"
                      value={selectedCategoryProduct?.TenDanhMucSanPham ?? ""}
                      onChange={(e) =>
                        setSelectedCategoryProduct({
                          ...selectedCategoryProduct,
                          TenDanhMucSanPham: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="buttonCategory">
                  <Button
                    icon="pi pi-save"
                    onClick={() => {
                      handleSaveCategoryProduct();
                    }}
                  >
                    Lưu
                  </Button>
                  <Button
                    icon="pi pi-ban"
                    onClick={() => {
                      setCategoryIsVisibles(false);
                      handleClearForm();
                    }}
                  >
                    Bỏ qua
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
        {/* Thêm Toast component */}
        <Toast ref={toast} />
        <ConfirmDialog />
      </div>
    </motion.div>
  );
}
