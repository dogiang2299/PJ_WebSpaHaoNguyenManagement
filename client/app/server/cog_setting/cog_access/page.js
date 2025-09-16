"use client";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { Tree } from 'primereact/tree';
import React, { useState, useEffect, useRef } from "react";
import { Dialog } from "primereact/dialog";
import { InputTextarea } from "primereact/inputtextarea";
import { Password } from "primereact/password";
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
export default function Cog_Access() {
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
  const [addIsVisible, setaddIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaNguoiDung",
    "TenDangNhap",
    "SDT",
    "QuyenHan",
  ]);

  const [expandedRows, setExpandedRows] = useState(null);
  const menuRef = useRef(null);
  const [branch, setDataBranch] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null); 
  const permissionTree = [
  {
    label: "Hệ thống",
    key: "hethong",
    children: [
      {
        label: "Thông tin cửa hàng",
        key: "hethong.ttch",
        children: [
          { label: "Sửa", key: "hethong.ttch.sua" }
        ]
      },
      {
        label: "Đặt lịch online",
        key: "hethong.dlol",
        children: [
          { label: "Sửa", key: "hethong.dlol.sua" }
        ]
      },
      {
        label: "Quản lý chi nhánh",
        key: "hethong.qlcn",
        children: [
          { label: "Xem DS", key: "hethong.qlcn.xem" },
          { label: "Thêm", key: "hethong.qlcn.them" },
          { label: "Sửa", key: "hethong.qlcn.sua" },
          { label: "Xóa", key: "hethong.qlcn.xoa" }
        ]
      }
    ]
  },
  {
    label: "Giao dịch",
    key: "giaodich",
    children: [
      {
        label: "Hóa đơn",
        key: "giaodich.hoadon",
        children: [
          { label: "Xem DS", key: "giaodich.hoadon.xem" },
          { label: "Thêm mới", key: "giaodich.hoadon.them" },
          { label: "Sửa", key: "giaodich.hoadon.sua" },
          { label: "Xóa", key: "giaodich.hoadon.xoa" },
          { label: "Xuất file", key: "giaodich.hoadon.export" },
          { label: "Xem tồn kho", key: "giaodich.hoadon.tonkho" },
          { label: "Giảm giá", key: "giaodich.hoadon.giamgia" },
          { label: "Cập nhật người bán", key: "giaodich.hoadon.nguoiban" },
          { label: "In lại", key: "giaodich.hoadon.inlai" }
        ]
      },
      {
        label: "Trả hàng",
        key: "giaodich.trahang",
        children: [
          { label: "Xem DS", key: "giaodich.trahang.xem" },
          { label: "Thêm mới", key: "giaodich.trahang.them" },
          { label: "Sửa", key: "giaodich.trahang.sua" },
          { label: "Xóa", key: "giaodich.trahang.xoa" },
          { label: "Xuất file", key: "giaodich.trahang.export" }
        ]
      },
      {
        label: "Nhập hàng",
        key: "giaodich.nhaphang",
        children: [
          { label: "Xem DS", key: "giaodich.nhaphang.xem" },
          { label: "Thêm mới", key: "giaodich.nhaphang.them" },
          { label: "Sửa", key: "giaodich.nhaphang.sua" },
          { label: "Xóa", key: "giaodich.nhaphang.xoa" },
          { label: "Xuất file", key: "giaodich.nhaphang.export" }
        ]
      },
      {
        label: "Xuất hủy",
        key: "giaodich.xuathuy",
        children: [
          { label: "Xem DS", key: "giaodich.xuathuy.xem" },
          { label: "Thêm mới", key: "giaodich.xuathuy.them" },
          { label: "Sửa", key: "giaodich.xuathuy.sua" },
          { label: "Xóa", key: "giaodich.xuathuy.xoa" }
        ]
      }
    ]
  },
  {
    label: "Vị trí",
    key: "vitri",
    children: [
      {
        label: "Phòng",
        key: "vitri.phong",
        children: [
          { label: "Xem DS", key: "vitri.phong.xem" },
          { label: "Thêm mới", key: "vitri.phong.them" },
          { label: "Cập nhật", key: "vitri.phong.capnhat" },
          { label: "Xóa", key: "vitri.phong.xoa" }
        ]
      },
      {
        label: "Giường",
        key: "vitri.giuong",
        children: [
          { label: "Xem DS", key: "vitri.giuong.xem" },
          { label: "Thêm mới", key: "vitri.giuong.them" },
          { label: "Cập nhật", key: "vitri.giuong.capnhat" },
          { label: "Xóa", key: "vitri.giuong.xoa" }
        ]
      }
    ]
  },
  {
    label: "Nhân viên",
    key: "nhanvien",
    children: [
      {
        label: "Danh sách nhân viên",
        key: "nhanvien.dsnv",
        children: [
          { label: "Xem DS", key: "nhanvien.dsnv.xem" },
          { label: "Thêm", key: "nhanvien.dsnv.them" },
          { label: "Sửa", key: "nhanvien.dsnv.sua" },
          { label: "Xóa", key: "nhanvien.dsnv.xoa" }
        ]
      },
      {
        label: "Lịch làm việc",
        key: "nhanvien.llv",
        children: [
          { label: "Xem DS", key: "nhanvien.llv.xem" },
          { label: "Thêm", key: "nhanvien.llv.them" },
          { label: "Sửa", key: "nhanvien.llv.sua" },
          { label: "Xóa", key: "nhanvien.llv.xoa" }
        ]
      }
    ]
  },
  {
    label: "Hàng hóa",
    key: "hanghoa",
    children: [
      {
        label: "Danh mục sản phẩm",
        key: "hanghoa.dmsp",
        children: [
          { label: "Xem DS", key: "hanghoa.dmsp.xem" },
          { label: "Thêm", key: "hanghoa.dmsp.them" },
          { label: "Sửa", key: "hanghoa.dmsp.sua" },
          { label: "Xóa", key: "hanghoa.dmsp.xoa" }
        ]
      },
      {
        label: "Sản phẩm",
        key: "hanghoa.sanpham",
        children: [
          { label: "Xem DS", key: "hanghoa.sanpham.xem" },
          { label: "Thêm", key: "hanghoa.sanpham.them" },
          { label: "Sửa", key: "hanghoa.sanpham.sua" },
          { label: "Xóa", key: "hanghoa.sanpham.xoa" }
        ]
      },
      {
        label: "Kiểm kho",
        key: "hanghoa.kiemkho",
        children: [
          { label: "Xem DS", key: "hanghoa.kiemkho.xem" },
          { label: "Thêm", key: "hanghoa.kiemkho.them" },
          { label: "Sửa", key: "hanghoa.kiemkho.sua" },
          { label: "Xóa", key: "hanghoa.kiemkho.xoa" },
          { label: "Xuất file", key: "hanghoa.kiemkho.export" },
          { label: "Xem tồn kho", key: "hanghoa.kiemkho.tonkho" }
        ]
      }
    ]
  },
  {
    label: "Đối tác",
    key: "doitac",
    children: [
      {
        label: "Khách hàng",
        key: "doitac.khachhang",
        children: [
          { label: "Xem DS", key: "doitac.khachhang.xem" },
          { label: "Thêm", key: "doitac.khachhang.them" },
          { label: "Sửa", key: "doitac.khachhang.sua" },
          { label: "Xóa", key: "doitac.khachhang.xoa" }
        ]
      },
      {
        label: "Nhà cung cấp",
        key: "doitac.nhacungcap",
        children: [
          { label: "Xem DS", key: "doitac.nhacungcap.xem" },
          { label: "Thêm", key: "doitac.nhacungcap.them" },
          { label: "Sửa", key: "doitac.nhacungcap.sua" },
          { label: "Xóa", key: "doitac.nhacungcap.xoa" }
        ]
      }
    ]
  },
  {
    label: "Dịch vụ",
    key: "dichvu",
    children: [
      { label: "Xem DS", key: "dichvu.xem" },
      { label: "Thêm", key: "dichvu.them" },
      { label: "Sửa", key: "dichvu.sua" },
      { label: "Xóa", key: "dichvu.xoa" },
      { label: "Xuất file", key: "dichvu.export" },
      { label: "Xem tồn kho", key: "dichvu.tonkho" }
    ]
  }
];


  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/nguoidung")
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
        setDataBranch(response.data.data || []); // Đảm bảo data là array
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
  }, []);
  console.log("State data trong component:", data);

  // 🟡 DANH SÁCH CÁC CỘT
  const column = [
    { field: "MaNguoiDung", header: "Mã người dùng" },
    { field: "TenDangNhap", header: "Tên đăng nhập" },
    { field: "Email", header: "Email" },
    { field: "SDT", header: "Số điện thoại" },
    { field: "GhiChu", header: "Ghi chú" },
    { field: "MaChiNhanh", header: "Mã chi nhánh" },
    { field: "QuyenHan", header: "Quyền hạn" },
    { field: "NgayTaoTaiKhoan", header: "Ngày tạo tài khoản" },
    { field: "TrangThai", header: "Trạng thái" },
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
  // Khai báo các state cho dữ liệu tài khoản
  const [MaNguoiDung, setMaDanhMucSanPham] = useState("");
  const [sanPhamList, setSanPhamList] = useState([]);

  // Hàm xóa tài khoản
  const handleDeleteProduct = async (MaNguoiDung) => {
    if (!MaNguoiDung) {
      alert("Vui lòng chọn tài khoản trước khi xóa!");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:3000/api/nguoidung/${MaNguoiDung}`
      );

      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa tài khoản thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });

        // Cập nhật danh sách danh mục
        setSanPhamList((prevList) =>
          prevList.filter((sp) => sp.MaNguoiDung !== MaNguoiDung)
        );
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa tài khoản:", error);
      alert("Có lỗi xảy ra khi xóa tài khoản!");
    }
  };
  const handleChange = (e, name) => {
    const value = e.target ? e.target.value : e;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e, name) => {
    const checked = e.checked;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  // Hàm xử lý lưu khi thêm hoặc cập nhật tài khoản
  const handleSaveAccount = async () => {
    const {
      tenTaiKhoan,
      tenDangNhap,
      matKhau,
      goLaiMatKhau,
      chiNhanh,
      email,
      sdt,
      ghiChu,
      vaiTro,
      xemGiaoDich,
      choXemThongTinChung,
    } = formData;

    const MaNguoiDung = selectedAccount?.MaNguoiDung;

    // Log dữ liệu trước khi gửi
    console.log("📌 MaNguoiDung:", MaNguoiDung);
    console.log("📌 Form mode:", formMode);

    // Kiểm tra bắt buộc
    if (!tenDangNhap || !matKhau) {
      toast.current.show({
        severity: "warn",
        summary: "Thiếu thông tin",
        detail: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu",
        life: 3000,
      });
      return;
    }

    if (matKhau !== goLaiMatKhau) {
      toast.current.show({
        severity: "error",
        summary: "Mật khẩu không khớp",
        detail: "Vui lòng kiểm tra lại mật khẩu",
        life: 3000,
      });
      return;
    }

    const productData = {
      MaNguoiDung,
      TenTaiKhoan: tenTaiKhoan,
      TenDangNhap: tenDangNhap,
      MatKhau: matKhau,
      ChiNhanh: chiNhanh,
      Email: email,
      SoDienThoai: sdt,
      GhiChu: ghiChu,
      VaiTro: vaiTro,
      KhongXemGiaoDich: xemGiaoDich,
      XemThongTinChung: choXemThongTinChung,
    };

    console.log("📤 Dữ liệu gửi đi:", JSON.stringify(productData, null, 2));

    try {
      let response;

      if (formMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/nguoidung",
          productData
        );
      } else if (formMode === "edit") {
        if (!MaNguoiDung || MaNguoiDung.trim() === "") {
          console.error("❌ MaNguoiDung không hợp lệ:", MaNguoiDung);
          return;
        }
        response = await axios.put(
          `http://localhost:3000/api/nguoidung/${MaNguoiDung}`,
          productData
        );
      }

      console.log("✅ Phản hồi API:", response.data);

      toast.current.show({
        severity: "success",
        summary:
          formMode === "edit" ? "Cập nhật thành công" : "Thêm mới thành công",
        detail: "Tài khoản đã được lưu thành công!",
        life: 3000,
      });

      setIsVisible(false); // Đóng dialog sau khi thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu tài khoản:", error);

      toast.current.show({
        severity: "error",
        summary: "Lỗi khi lưu",
        detail:
          error?.response?.data?.message ||
          "Đã có lỗi xảy ra, vui lòng thử lại!",
        life: 3000,
      });
    }
  };

  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" },
    { label: "Phân quyền", icon: "pi pi-info-circle" }
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedAccount, setSelectedAccount] = useState(null); // Lưu thông tin tài khoản
  console.log("Giá trị selectedAccount:", selectedAccount);
  console.log("Mã tài khoản trước khi gửi API:", selectedAccount?.MaNguoiDung);

  const handleAddProduct = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
    setSelectedAccount(null); // Xóa dữ liệu cũ
    setIsVisible(true); // Mở form

    // Reset tất cả các trường input
    setMaDanhMucSanPham("");
    setTenHangHoa("");
  };
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const onCheck = (checkedKeys) => {
    setSelectedPermissions(checkedKeys);
    console.log("Selected permissions:", checkedKeys);
  };
  const handleEditProduct = (product) => {
    console.log("tài khoản được chọn:", product); // Kiểm tra product có dữ liệu chưa
    setFormMode("edit");
    setSelectedAccount(product);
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
                  <h3> {data.TenDangNhap}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Tên đăng nhập: </td>
                          <td>{data.TenDangNhap}</td>
                        </tr>
                        <tr>
                          <td>Số điện thoại: </td>
                          <td>{data.SDT}</td>
                        </tr>
                        <tr>
                          <td>Email: </td>
                          <td>{data.Email}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã nhân viên: </td>
                          <td>{data.MaSanPham}</td>
                        </tr>
                        <tr>
                          <td>Tên nhân viên: </td>
                          <td>{data.MaDanhMucSanPham}</td>
                        </tr>
                        <tr>
                          <td>Trạng thái: </td>
                          <td>{data.TrangThai}</td>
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
                  <Button
                    className="button update"
                    icon="pi pi-pencil"
                    onClick={() => {
                      setIsVisible(true);
                      console.log("Dữ liệu tài khoản:", data); // Kiểm tra dữ liệu trước khi truyền vào
                      handleEditProduct(data);
                    }}
                  >
                    Cập nhật
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteProduct(data.MaNguoiDung)}
                  >
                    Xóa tài khoản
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
              <div className="cards_roles">
                <div className="card_branch">
                  <ul>
                    {branch.map((item) => (
                      <li
                        key={item.MaChiNhanh}
                        className={
                          selectedBranch === item.MaChiNhanh ? "active" : ""
                        }
                        onClick={() => setSelectedBranch(item.MaChiNhanh)}
                        style={{
                          cursor: "pointer",
                          padding: "8px",
                          backgroundColor:
                            selectedBranch === item.MaChiNhanh
                              ? "#d0ebff"
                              : "white",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                          marginBottom: "6px",
                        }}
                      >
                        {item.TenChiNhanh}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card_acces">
                  <div className="card_role">
                    <span>Vai trò</span>
                    <Dropdown
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.value)}
                      options={roles}
                      optionLabel="label"
                      placeholder="Chọn vai trò"
                      className="w-full"
                    />
                  </div>
                  <div className="card_checkRole">
                    <Tree
                      value={permissionTree}
                      selectionMode="checkbox"
                      selectionKeys={selectedPermissions}
                      onSelectionChange={(e) => setSelectedPermissions(e.value)}
                    />
                  </div>
                  <div className="card_button">
                    <Button label="Cập nhật"></Button>
                    <Button label="Bỏ qua"></Button>
                  </div>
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
  const filteredProducts = data.filter(
    (product) =>
      [product.TenDangNhap || "", product.MaNguoiDung || ""].some((field) =>
        field.toLowerCase().includes(searchTerm.toLowerCase())
      ) &&
      (searchCategoryTerm === "" ||
        (product.TenDangNhap || "")
          .toLowerCase()
          .includes(searchCategoryTerm.toLowerCase()) ||
        (product.MaNguoiDung || "")
          .toLowerCase()
          .includes(searchCategoryTerm.toLowerCase()))
  );

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchProducts();
    }
  };

  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    { label: "Quản trị chi nhánh", value: "admin_branch" },
    { label: "Nhân viên", value: "staff" },
  ];
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");
  const itemStatus = ["Tất cả", "Đang hoạt động", "Ngừng hoạt động"];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Bắt đầu mờ + lệch xuống 20px
      animate={{ opacity: 1, y: 0 }} // Hiện lên bình thường
      exit={{ opacity: 0, y: -20 }} // Khi rời trang thì mờ + lệch lên
      transition={{ duration: 0.7 }} // Thời gian hiệu ứng 0.5 giây
    >
      <div className="Category_Product">
        <div className="product_left">
          <div className="product search">
            <h3>Tìm kiếm</h3>
            <InputText
              placeholder="Theo tên đăng nhập, nhân viên"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="product role">
            <h3>Vai trò</h3>
            <Dropdown
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.value)}
              options={roles}
              optionLabel="label"
              placeholder="Chọn vai trò"
              className="w-full md:w-14rem"
            />
          </div>
          <div className="product status">
            <div className="productTitle">
              <div className="leftT">
                <h3>Trạng thái</h3>
              </div>
            </div>

            <div className="menuGroupStatus">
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
            </div>
          </div>
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Tài khoản</h2>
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
                  rowExpansionTemplate={rowExpansionTemplate}
                  dataKey="MaNguoiDung"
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
              <div className="addCate_product">
                <div className="information_title">
                  <div>
                    <h3>
                      {formMode === "add" ? "Thêm tài khoản" : "Sửa tài khoản"}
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
                    <div className="form_parameter">
                      <div className="column">
                        <div className="infor_text">
                          <div className="pro">
                            <label>Mã tài khoản:</label>
                            <InputText
                              type="text"
                              value={selectedAccount?.MaNguoiDung ?? ""}
                              readOnly
                            />
                          </div>
                          <div className="pro">
                            <label>Tên tài khoản</label>
                            <InputText
                              placeholder="Tên tài khoản"
                              id="tenhanghoa"
                              type="text"
                              value={selectedAccount?.TenDangNhap ?? ""}
                              onChange={(e) =>
                                setSelectedAccount({
                                  ...selectedAccount,
                                  TenDangNhap: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  <div className="buttonProduct">
                    <Button
                      label="Lưu"
                      icon="pi pi-save"
                      onClick={handleSaveAccount}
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
                    <Button
                      label="Hủy bỏ"
                      icon="pi pi-save"
                      onClick={handleDeleteProduct}
                      disabled={!MaNguoiDung}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {addIsVisible && (
          <div className="overlays">
            {addIsVisible && (
              <div className="addAccount">
                <Dialog
                  header="Thêm mới tài khoản"
                  visible={visible}
                  style={{ width: "60vw" }}
                  onHide={() => setVisible(false)}
                >
                  <div className="p-fluid p-formgrid p-grid">
                    <div className="p-field p-col-12 p-md-4">
                      <label>Tên tài khoản</label>
                      <InputText
                        value={formData.tenTaiKhoan}
                        onChange={(e) => handleChange(e, "tenTaiKhoan")}
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Tên đăng nhập</label>
                      <InputText
                        value={formData.tenDangNhap}
                        onChange={(e) => handleChange(e, "tenDangNhap")}
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Mật khẩu</label>
                      <Password
                        value={formData.matKhau}
                        onChange={(e) => handleChange(e, "matKhau")}
                        toggleMask
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Gõ lại mật khẩu</label>
                      <Password
                        value={formData.goLaiMatKhau}
                        onChange={(e) => handleChange(e, "goLaiMatKhau")}
                        feedback={false}
                        toggleMask
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Vai trò</label>
                      <Dropdown
                        value={formData.vaiTro}
                        options={vaiTroOptions}
                        onChange={(e) => handleChange(e, "vaiTro")}
                        placeholder="--Chọn vai trò--"
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Chi nhánh</label>
                      <InputText
                        value={formData.chiNhanh}
                        onChange={(e) => handleChange(e, "chiNhanh")}
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Email</label>
                      <InputText
                        value={formData.email}
                        onChange={(e) => handleChange(e, "email")}
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>SĐT</label>
                      <InputText
                        value={formData.sdt}
                        onChange={(e) => handleChange(e, "sdt")}
                      />
                    </div>
                    <div className="p-field p-col-12 p-md-4">
                      <label>Ghi chú</label>
                      <InputTextarea
                        rows={1}
                        autoResize
                        value={formData.ghiChu}
                        onChange={(e) => handleChange(e, "ghiChu")}
                      />
                    </div>

                    <div className="p-field-checkbox p-col-12">
                      <Checkbox
                        inputId="xemGiaoDich"
                        checked={formData.xemGiaoDich}
                        onChange={(e) => handleCheckbox(e, "xemGiaoDich")}
                      />
                      <label htmlFor="xemGiaoDich">
                        Không xem giao dịch, thông tin của nhân viên khác
                      </label>
                    </div>

                    <div className="p-field-checkbox p-col-12">
                      <Checkbox
                        inputId="choXemThongTinChung"
                        checked={formData.choXemThongTinChung}
                        onChange={(e) =>
                          handleCheckbox(e, "choXemThongTinChung")
                        }
                      />
                      <label htmlFor="choXemThongTinChung">
                        Cho phép xem thông tin chung trong các giao dịch
                      </label>
                    </div>
                  </div>

                  <div className="p-dialog-footer">
                    <Button
                      label="Lưu"
                      icon="pi pi-save"
                      className="p-button-success"
                      onClick={handleSaveAccount}
                    />
                    <Button
                      label="Bỏ qua"
                      icon="pi pi-times"
                      className="p-button-secondary"
                      onClick={() => setVisible(false)}
                    />
                  </div>
                </Dialog>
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
