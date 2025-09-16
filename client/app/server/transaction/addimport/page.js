"use client";
 import { saveAs } from "file-saver";
 import { Editor } from 'primereact/editor';

import { motion } from "framer-motion";
import { Calendar } from "primereact/calendar";
import React, { useState, useEffect, useRef } from "react";
 import { useSearchParams } from 'next/navigation';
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
import { useRouter } from 'next/navigation';

// import { Panel } from 'primereact/panel';
import { Toast } from "primereact/toast";
import axios from "axios";
export default function AddImport() {
    const router = useRouter();

    const searchParams = useSearchParams();
    const MaNhapHang = searchParams.get('MaNhapHang');  
  
      const [chiNhanhData, setchiNhanhData] = useState([]);
      const [selectedChiNhanhData, setSelectedChiNhanhData] = useState(null);
  //#region KHAI BÁO BIẾN
  const [summary, setSummary] = useState({
  tongSoLuongNhap: 0,
  tongTienHang: 0,
  giamGia: 0,
  giamGiaPhieuNhap: 0,
  canTraNhaCungCap: 0,
  tienTraNhaCungCap: 0,
  tinhVaoCongNo: 0,
});
const [idPhieu, setIdPhieu] = useState(null); // ban đầu chưa có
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
    const toast = useRef(null);
  const createdAt = new Date();
  const column = [
    { field: "STT", header: "STT" },
    { field: "MaSanPham", header: "Mã sản phẩm" },
    { field: "TenSanPham", header: "Tên sản phẩm" },
    { field: "SoLuongNhap", header: "Số lượng nhập", editable: true },
    { field: "DonGiaNhap", header: "Đơn giá", editable: true },
    { field: "GiamGia", header: "Giảm giá", editable: true },
    { field: "ThanhTien", header: "Thành tiền" },
  ];
  const [formData, setFormData] = useState({ 
    GhiChu: '', 
    TrangThai: 'Phiếu tạm', 
    ThoiGianTaoPhieu: new Date(), // hoặc null ban đầu
    MaNhaCungCap: null,
    MaNguoiTaoPhieu: null,
    MaChiNhanh: null
  });

  console.log("FormData gửi đi:", formData);
  const [ghiChu, setGhiChu] = useState("");

  const [dataImport, setDataImport] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [dataEmployee, setDataEmployee] = useState([]);
  const [data, setData] = useState([]);
  const [dataSupply, setDataSupply] = useState([]);
  const [selectedDanhMuc, setSelectedDanhMuc] = useState([]); // lưu checkbox
 const [searchTerm, setSearchTerm] = useState("");
    const [searchTermSupply, setSearchTermSupply] = useState("");
    const [selectedSupply, setSelectedtSupply] = useState("");
  const [IsProductVisible, setProductVisible] = useState(false);
  
  const [isVisible, setIsVisible] = useState(false);
    const [isVisibleSupply, setIsVisibleSupply] = useState(false);
 const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const [selectedProducts, setSelectedProducts] = useState([]); 
  const [isCategoryVisible, setCategoryVisible] = useState(false);
   

  //#endregion
  
  //#region CALL API VÀ REN DỮ LIỆU
  useEffect(() => {
    if (formData?.MaNhapHang) {
      setIdPhieu(formData.MaNhapHang);
    }
  }, [formData]);
  
    const [loading, setLoading] = useState(false);
    
      useEffect(() => {
      if (!MaNhapHang) return;
  
      const fetchData = async () => {
        
        try {
          // Lấy phiếu nhập hàng
          const resXuatHuy = await axios.get(`http://localhost:3000/api/nhaphang/${MaNhapHang}`);
          const nhaphang = resXuatHuy.data.data;
  
          setSelectedChiNhanhData(nhaphang.MaChiNhanh);
          setFormData({
            GhiChu: nhaphang.GhiChu || '',
            TrangThai: nhaphang.TrangThai || '',
            MaNhapHang: nhaphang.MaNhapHang,
            MaChiNhanh: nhaphang.MaChiNhanh,             
            MaNguoiTaoPhieu: nhaphang.MaNguoiTaoPhieu,    
            MaNhaCungCap: nhaphang.MaNhaCungCap          
          });
  
          // Lấy chi tiết nhập hàng
          const resChiTiet = await axios.get(`http://localhost:3000/api/chitietnhaphang/nhaphang/${MaNhapHang}`);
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
           // ✅ Set tên chi nhánh
    setSelectedChiNhanhData(
      chiNhanhData.find((c) => c.value === nhaphang.MaChiNhanh)
    );

    // ✅ Set tên nhân viên
    setSelectedEmployee(
      dataEmployee.find((e) => e.value === nhaphang.MaNguoiTaoPhieu)
    );

           // ✅ Set nhà cung cấp
          const selectedNCC = dataSupply.find(
  (ncc) => ncc.MaNhaCungCap?.trim().toLowerCase() === nhaphang.MaNhaCungCap?.trim().toLowerCase()
);

          console.log("hihi", selectedNCC);
          console.log("MaNhaCungCap từ phiếu:", nhaphang.MaNhaCungCap);
console.log("Danh sách NCC:", dataSupply);

          if (selectedNCC) {
            setSelectedtSupply(selectedNCC);
            setSearchTermSupply(selectedNCC.TenNhaCungCap);
          }
  
        } catch (err) {
          console.error('Lỗi khi load phiếu nhập hàng:', err);
        }
      };
  
      fetchData();
    }, [MaNhapHang]);   
  
  useEffect(() => {
  updateSummary(selectedProducts);
  }, [selectedProducts]);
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
                value: nv.MaNhanVien, // 💥 dùng MaNhanVien làm value!
              }));
              setDataEmployee(options);

            })
            .catch((error) => {
              console.log("Lỗi khi lấy dữ liệu: ", error);
            });
    axios
      .get("http://localhost:3000/api/nhaphang")
      .then((response) => {
        console.log("Dữ liệu từ API: ", response.data);
        setDataImport(response.data.data || []);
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

  //#endregion
  
  
  
  
  
  //#region NHẬP THEO NHÓM HÀNG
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
        SoLuongNhap: 0,
        GiamGia: 0,
        ThanhTien: 0,
      }));

      return [...prev, ...newItems];
    });

    setSelectedDanhMuc([]); // Reset nếu cần
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
  }
};

  //#endregion





  //#region TÌM KIẾM DỮ LIỆU VÀ BẬT/TẮT BUTTON
 const handleSelectSupply = (item) => {
  setSelectedtSupply(item); // Giữ thông tin NCC được chọn
  setSearchTermSupply(item.TenNhaCungCap); // Gán tên ra input
  setIsVisibleSupply(false); // Ẩn dropdown khi chọn

  // ⬇️ Gán MaNhaCungCap vào formData để khi submit không bị thiếu
  setFormData((prev) => ({
  ...prev,
  MaNhaCungCap: item.MaNhaCungCap 
  }));
};

const closeForm = () => {
    setCategoryVisible(false); // Đóng form khi click vào dấu X
  };
  const toggleProductVisible = () => {
    setProductVisible(!IsProductVisible);
  }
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
 
 const handleRemove = (index) => {
    setSelectedProducts((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };
  //#endregion
 
  

//#region THỰC HIỆN TÍNH TOÁN
const updateSummary = (
  products,
  giamGiaPhieuNhapInput = 0,
  tienMatTraInput = null,
  isTienMatTraTuNhap = false
) => {
  // 1️⃣ Tính tổng số lượng & tổng tiền hàng sau giảm giá từng dòng
  let tongSoLuongNhap = 0;
  let tongTienHang = 0;

  products.forEach((item) => {
    const slNhap   = Number(item.SoLuongNhap) || 0;
    const donGia   = Number(item.DonGiaNhap) || 0;
    const giamGia  = Number(item.GiamGia)    || 0;   // giảm giá cho từng sản phẩm
    const thanhTien = slNhap * donGia - giamGia;

    tongSoLuongNhap += slNhap;
    tongTienHang    += thanhTien;
  });

  // 2️⃣ Giảm giá toàn phiếu
  const giamGiaPhieuNhap = Number(giamGiaPhieuNhapInput) || 0;

  // 3️⃣ Tiền cần phải trả NCC sau khi trừ giảm giá toàn phiếu
  const canTraNhaCungCap = Math.max(tongTienHang - giamGiaPhieuNhap, 0);

  // 4️⃣ Tiền thực trả NCC (nếu người dùng không nhập thì mặc định = cần trả)
  const tienTraNhaCungCap = isTienMatTraTuNhap
    ? (Number(tienMatTraInput) || 0)
    : canTraNhaCungCap;

  /* 5️⃣ Tính vào công nợ
     ÂM  : còn thiếu → nợ NCC
     DƯƠNG: trả thừa → NCC nợ lại (hoặc sẽ dùng trừ đơn sau)
  */
  const tinhVaoCongNo = tienTraNhaCungCap - canTraNhaCungCap;

  // 6️⃣ Cập nhật state
  setSummary({
    tongSoLuongNhap,
    tongTienHang,
    giamGiaPhieuNhap,
    canTraNhaCungCap,
    tienTraNhaCungCap,
    tinhVaoCongNo,
  });
};

const renderSoLuongNhap = (rowData, options) => {
  const handleChange = (value) => {
    const updated = [...selectedProducts];
    const index = options?.rowIndex;
    if (index === undefined || !updated[index]) return;

    updated[index].SoLuongNhap = Number(value) || 0;
    const dg = Number(updated[index].DonGiaNhap) || 0;
    const gg = Number(updated[index].GiamGia) || 0;
    updated[index].ThanhTien = updated[index].SoLuongNhap * dg - gg;

    setSelectedProducts(updated);
  };

  return (
    <InputNumber
      value={rowData.SoLuongNhap}
      onValueChange={(e) => handleChange(e.value)}
      mode="decimal"
                      locale="en-US"
                      useGrouping={true}
    />
  );
};

const renderDonGiaNhap = (rowData, options) => {
  const handleChange = (value) => {
    const updated = [...selectedProducts];
    const index = options?.rowIndex;
    if (index === undefined || !updated[index]) return;

    updated[index].DonGiaNhap = Number(value) || 0;
    const sl = Number(updated[index].SoLuongNhap) || 0;
    const gg = Number(updated[index].GiamGia) || 0;
    updated[index].ThanhTien = sl * updated[index].DonGiaNhap - gg;

    setSelectedProducts(updated);
  };

  return (
    <InputNumber
      value={rowData.DonGiaNhap}
      onValueChange={(e) => handleChange(e.value)}
      mode="decimal"
      locale="en-US"
      useGrouping={true}
    />
  );
};

const renderGiamGia = (rowData, options) => {
  const handleChange = (value) => {
    const updated = [...selectedProducts];
    const index = options?.rowIndex;
    if (index === undefined || !updated[index]) return;

    updated[index].GiamGia = Number(value) || 0;
    const sl = Number(updated[index].SoLuongNhap) || 0;
    const dg = Number(updated[index].DonGiaNhap) || 0;
    updated[index].ThanhTien = sl * dg - updated[index].GiamGia;

    setSelectedProducts(updated);
  };

  return (
    <InputNumber
      value={rowData.GiamGia}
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
    const SoLuongNhap = 0;
    const GiamGia = 0;
    const ThanhTien = 0;

    const withDefaults = {
      ...item,
      DonGiaNhap,
      SoLuongNhap,
      GiamGia,
      ThanhTien,
    };

    setSelectedProducts([...selectedProducts, withDefaults]);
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
console.log("chiNhanhData:", chiNhanhData);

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
//#endregion


  const getEmptyMessage = () => {
  if (selectedProducts.length === 0) {
    return (
      <div className="empty-message-container">
        <i className="pi pi-inbox empty-icon" style={{ fontSize: '3rem', opacity: 0.5 }}></i>
        <p>Danh sách nhập kho hiện đang trống. Hãy tìm hoặc thêm sản phẩm để bắt đầu.</p>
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


//#region LƯU PHIẾU

const handleSavePhieu = async (trangThai = "Phiếu tạm") => {
  const isEditing = !!idPhieu;
 console.log("✅ formData.MaNguoiTaoPhieu:", formData.MaNguoiTaoPhieu);
console.log("✅ formData.MaChiNhanh:", formData.MaChiNhanh);
console.log("✅ selectedSupply:", selectedSupply);
console.log("✅ summary:", summary);
  // ==== HEADER PAYLOAD ====
  const payload = {
    ...formData,
    MaNhapHang: isEditing ? idPhieu : undefined,
    ThoiGianTaoPhieu: createdAt?.toISOString() || new Date().toISOString(),//
    MaNhaCungCap: selectedSupply?.MaNhaCungCap || null,//
    TongSoMatHang: summary?.tongSoLuongNhap ?? 0,//
    TongSoLuong: summary?.tongSoLuongNhap ?? 0,//
    TongTienHang: summary?.tongTienHang ?? 0,//
    GiamGiaPhieuNhap: summary?.giamGiaPhieuNhap ?? 0,//
    CanTraNCC: summary?.canTraNhaCungCap ?? 0,//
    TienDaTra: summary?.tienTraNhaCungCap ?? 0,//
    TinhVaoCongNo: summary?.tinhVaoCongNo ?? 0,//
    GhiChu: ghiChu || "",//
    TrangThai: trangThai,//
    MaNguoiTaoPhieu:
  typeof formData.MaNguoiTaoPhieu === "string"
    ? formData.MaNguoiTaoPhieu
    : formData.MaNguoiTaoPhieu?.MaNhanVien || "",

   MaChiNhanh:
  typeof formData.MaChiNhanh === "string"
    ? formData.MaChiNhanh
    : formData.MaChiNhanh?.MaChiNhanh || "",


    ChiTiet: selectedProducts.map((sp) => {
      const chiTietItem = {
        MaSanPham: sp.MaSanPham,
        SoLuongNhap: sp.SoLuongNhap ?? 0,
        DonGiaNhap: sp.DonGiaNhap ?? 0,
        GiamGia: sp.GiamGia ?? 0,
        ThanhTien: sp.ThanhTien ?? 0,
      };

      // Nếu là sửa phiếu ⇒ gửi thêm mã chi tiết
      return isEditing
        ? { ...chiTietItem, MaChiTietNhapHang: sp.MaChiTietNhapHang }
        : chiTietItem;
    }),
    
  };
console.log("Dữ liệu gửi điiiiiiiiiiiiiiiiiiiiiiiiiiiiii:", payload);

  try {
    if (isEditing) {
      // Cập nhật phiếu đã có
      await axios.put(`http://localhost:3000/api/nhaphang/${idPhieu}`, payload);

      toast.current.show({
        severity: "success",
        summary: "Thành công",
        detail:
          trangThai === "Phiếu tạm"
            ? "Cập nhật phiếu tạm thành công"
            : "Đã cập nhật phiếu nhập thành công",
        life: 3000,
      });
      router.push("/server/transaction/importgoods");
    } else {
      // Tạo phiếu mới
      const res = await axios.post("http://localhost:3000/api/nhaphang", payload);
      const newId = res.data?.MaNhapHang || res.data?.id;

      if (newId) setIdPhieu(newId);

      toast.current.show({
        severity: "success",
        summary: "Thành công",
        detail:
          trangThai === "Phiếu tạm"
            ? "Tạo phiếu tạm thành công"
            : "Tạo phiếu nhập hoàn thành thành công",
        life: 3000,
      });

      router.push("/server/transaction/importgoods");
    }
  } catch (err) {
    console.error("❌ Lỗi khi lưu phiếu nhập:", err);

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      "Đã xảy ra lỗi không xác định.";

    toast.current.show({
      severity: "error",
      summary: "Lỗi",
      detail: message,
      life: 4000,
    });
  }
};
  

//#endregion
//#region LƯU SẢN PHẨM
const handleSaveProduct = async () => {
  if (!selectedProduct) return;

  const {
    MaSanPham,
    TenSanPham,
    HinhAnhSanPham,
    GiaNhap,
    GiaBan,
    GiaUuDaiThuongMai,
    SoLuongTonKho,
    TrongLuongSanPham,
    NhanHieuXuatXu,
    MaHoaHong,
    MoTaSanPham,
    MaDanhMucSanPham,
    GhiChu,
    DinhMucTonItNhat,
    DinhMucTonNhieuNhat,
    DonViSanPham,
  } = selectedProduct;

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
    MaHoaHong,
    MoTaSanPham,
    MaDanhMucSanPham,
    GhiChu,
    DinhMucTonItNhat,
    DinhMucTonNhieuNhat,
    DonViSanPham,
  };

  try {
    const response = await axios.post("http://localhost:3000/api/SanPham", productData);

    console.log("✅ Thêm sản phẩm thành công:", response.data);

    toast.current.show({
      severity: "success",
      summary: "Thêm sản phẩm thành công!",
      detail: "Ahihi thành công rồi nhaa",
      life: 3000,
    });

    setIsVisible(false); // Đóng form
  } catch (error) {
    console.error("❌ Lỗi khi thêm sản phẩm:", error);

    if (error.response) {
      console.error("📌 Response Data:", error.response.data || "Không có dữ liệu");
      console.error("📌 Status Code:", error.response.status);
    } else if (error.request) {
      console.error("📌 Không nhận được phản hồi từ server:", error.request);
    } else {
      console.error("📌 Lỗi khi gửi request:", error.message);
    }
  }
};

//#endregion

  return (
    <div className="AddInventory">
      <div className="wrapperLeft">
        <div className="wrLeftTop">
          <div className="leftTopLeft">
            <Link href="/server/transaction/importgoods">
              <Button icon="pi pi-arrow-left" className="return"></Button>
            </Link>

            <h2>{MaNhapHang ? "Cập nhật" : "Thêm mới"}</h2>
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
              <Button icon="pi pi-plus" className="addProduct" onClick={toggleProductVisible}></Button>
            </div>
           <Dropdown
  value={formData.MaChiNhanh?.MaChiNhanh || formData.MaChiNhanh} // 👈 xử lý cả khi là object hoặc string
  options={chiNhanhData}
  optionLabel="label"
  optionValue="value"
  onChange={(e) =>
    setFormData((prev) => ({ ...prev, MaChiNhanh: e.value }))
  }
  placeholder="Tại chi nhánh"
/>


             {/* <Dropdown
                      value={formData.MaNhanVien}
                      options={dataEmployee}
                      optionLabel="label"
                      optionValue="value"
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, MaNhanVien: e.value }))
                      }
                      placeholder="Chưa xác định"
                    /> */}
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
                    field="SoLuongNhap"
                    header="Số lượng nhập"
                    body={renderSoLuongNhap}
                  />
                  <Column
                    field="DonGia"
                    header="Đơn giá"
                    body={renderDonGiaNhap}
                  />
                  <Column
                    field="GiamGia"
                    header="Giảm giá"
                    body={renderGiamGia}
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
  value={formData.MaNguoiTaoPhieu?.MaNhanVien || formData.MaNguoiTaoPhieu}
  options={dataEmployee}
  optionLabel="label"
  optionValue="value"
  onChange={(e) =>
    setFormData((prev) => ({ ...prev, MaNguoiTaoPhieu: e.value }))
  }
  placeholder="Chưa xác định"
/>




       
                </div>
                <Calendar value={createdAt} showTime hourFormat="24" disabled readOnlyInput />
            </div>
            <div className="form-group search">
              <div className="p-inputgroup" ref={searchSupplyContainerRef}>
              <span className="p-inputgroup-addon">
                <i className="pi pi-search"></i> {/* Icon tìm kiếm */}
              </span>
              <InputText
                placeholder="Tìm nhà cung cấp"
                value={searchTermSupply} // Liên kết state searchTerm với giá trị của input
                onChange={handleSearchChangeSupply} // Gọi hàm handleSearchChange khi người dùng thay đổi giá trị
              />
              {isVisibleSupply && (
                <ul>
                  {filteredSupplyData.length > 0 ? (
                    filteredSupplyData.map((item) => (
                      <li
                        key={item.MaNhaCungCap}
                        className="searchInventoryProduct"
                        onClick={() => handleSelectSupply(item)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inf">
                          <div className="infLeft">
                            <img src="https://i.pinimg.com/736x/26/82/28/26822802738954de1412b87beb6d5798.jpg" width={"20px"}></img>
                          </div>
                          <div className="infRight">
                            <div className="infRight1">
                              <strong>{item.TenNhaCungCap}</strong>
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

                <Button icon="pi pi-plus" className="addProduct" onClick={toggleProductVisible}></Button>
            </div>

            </div>
            <div className="form-row">
                <div className="form-groups">
                    <label className="form-label">Mã nhập kho</label>
                    <InputText value={formData?.MaNhapHang || "Mã phiếu tự động"} readOnly  className="form-input" />
                </div>

                <div className="form-groups">
                    <label className="form-label">Trạng thái</label>
                    <InputText value={formData?.TrangThai} readOnly  className="form-input" />
                </div>
                 <>
                  
                <div className="form-groups">
                  <label className="form-label">Tổng tiền hàng ({summary.tongSoLuongNhap?.toLocaleString()})</label>
                  <label className="form-label">
                      {summary.tongTienHang.toLocaleString()}
                    </label>
                </div>
                <div className="form-groups">
                  <label className="form-label">Giảm giá phiếu nhập </label>
                   <label className="form-label">
                    <InputNumber
                      className="giamgia"
                      value={summary.giamGiaPhieuNhap}
                      onValueChange={(e) => {
                        const giamGiaPhieuNhap = e.value || 0;
                        updateSummary(selectedProducts, giamGiaPhieuNhap, summary.tienTraNhaCungCap, true);
                      }}
                      mode="decimal"
                      locale="en-US"
                      useGrouping={true}
                    />
                  </label>
                </div>
                
                <div className="form-groups">
                  <label className="form-label"><b>Cần trả nhà cung cấp</b></label>
                  <label className="form-label">
                      {summary.canTraNhaCungCap.toLocaleString()}
                    </label>
                </div>
                 <div className="form-groups">
                  <label className="form-label">Tiền trả nhà cung cấp</label>
                  <label className="form-label">
                    <InputNumber
                        className="tranhacungcap"
                        value={summary.tienTraNhaCungCap}
                        onValueChange={(e) => {
                          const val = e.value|| 0;
                          updateSummary(selectedProducts, summary.giamGiaPhieuNhap, val, true);
                        }}
                     mode="decimal"
                      locale="en-US"
                      useGrouping={true}
                      />
                                        
                  </label>
                </div>
                <div className="form-groups ">
                  <label className="form-label">Tính vào công nợ</label>
                  <label className="form-label">
                    {summary.tinhVaoCongNo.toLocaleString()}
                  </label>
                </div>
                <div className="form-groups formgroup" >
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
                // if (!selectedChiNhanhData || !selectedEmployee) {
                //   toast.current?.show({
                //     severity: 'warn',
                //     summary: 'Thiếu thông tin',
                //     detail: 'Vui lòng chọn chi nhánh, nhân viên!',
                //     life: 3000,
                //   });
                //   return;
                // }
                handleSavePhieu("Phiếu tạm");
              }}
            >
              Lưu tạm
            </Button>
          
            <Button
              onClick={() => {
                // if (!selectedChiNhanhData || !selectedEmployee) {
                //   toast.current?.show({
                //     severity: 'warn',
                //     summary: 'Thiếu thông tin',
                //     detail: 'Vui lòng chọn chi nhánh, nhân viên!',
                //     life: 3000,
                //   });
                //   return;
                // }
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
      {IsProductVisible && (
        <div className="overlay">
          {IsProductVisible && (
            <div className="addP_product">
              <div className="information_title">
                <div>
                  <h3>
                    Thêm sản phẩm
                  </h3>
                </div>
                <div>
                  <Button
                    icon="pi pi-times text-xl"
                    onClick={() => {
                      setProductVisible(false);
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
                                placeholder="Tên sản phẩm"
                                id="tenhanghoa"
                                type="text"
                                required
                                value={selectedProduct?.TenSanPham ?? ""}
                                onChange={(e) =>
                                  setSelectedProduct({
                                    ...selectedProduct,
                                    TenSanPham: e.target.value,
                                  })
                                }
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
                                <Button icon="pi pi-plus"></Button>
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
                                value={selectedProduct?.MoTaSanPham ?? ""}
                                onChange={(e) =>
                                  setSelectedProduct({
                                    ...selectedProduct,
                                    MoTaSanPham: e.target.value,
                                  })
                                }
                              />
                            </div>
                          
                          <div className="section">
                            <label className="section-title">Ghi chú</label>
                            <Editor
                              placeholder="Ghi chú thông tin sản phẩm"
                              style={{ height: "150px" }}
                              value={selectedProduct?.GhiChu ?? ""}
                              onChange={(e) =>
                                setSelectedProduct({
                                  ...selectedProduct,
                                  GhiChu: e.target.value,
                                })
                              }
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
      <Toast ref={toast} />
    </div>
  );
}
