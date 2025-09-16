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
export default function CategoryProduct() {
  //////////////////////////////////////////////////// XUẤT FILE ////////////////////////////////////////////////////

  const exportToExcel = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/danhmucsanpham");
      const data = response.data.data || []; // Lấy dữ liệu từ API

      console.log("Dữ liệu API:", data); // Kiểm tra dữ liệu API

      if (!Array.isArray(data)) {
        alert("Lỗi: API không trả về danh sách danh mục!");
        return;
      }

      // Chuyển đổi dữ liệu thành sheet Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Danh sách danh mục sản phẩm");

      // Xuất file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const file = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(file, "DanhSachDanhMucSanPham.xlsx");
    } catch (error) {
      console.error("Lỗi khi tải danh sách danh mục:", error);
      alert("Không thể tải danh sách danh mục!");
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

  const [isVisible, setIsVisible] = useState(false);
  const toast = useRef(null);
  const [data, setData] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    "MaDanhMucSanPham",
    "TenDanhMucSanPham"
    ]);
  const [expandedRows, setExpandedRows] = useState(null);
  const [categoryData, setCategoryData] = useState([]); 
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const menuRef = useRef(null);
  // 🟢 GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/danhmucsanpham")
      .then((response) => {
        console.log("Dữ liệu từ API:", response.data); // Kiểm tra dữ liệu API trả về
        setData(response.data.data || []); // Đảm bảo data là array
        
      })
      .catch((error) => {
        console.error("Lỗi khi lấy dữ liệu:", error);
      });
    
  }, []);
  console.log("State data trong component:", data);
  
  // 🟡 DANH SÁCH CÁC CỘT
    const column = [
      { field: "MaDanhMucSanPham", header: "Mã danh mục sản phẩm" },
      { field: "TenDanhMucSanPham", header: "Tên danh mục sản phẩm" },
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
  // Khai báo các state cho dữ liệu danh mục sản phẩm
  const [MaDanhMucSanPham, setMaDanhMucSanPham] = useState("");
  const [TenDanhMucSanPham, setTenHangHoa] = useState("");
  const [sanPhamList, setSanPhamList] = useState([]);

  // Hàm xóa danh mục sản phẩm
  const handleDeleteProduct = async (MaDanhMucSanPham) => {
    if (!MaDanhMucSanPham) {
      alert("Vui lòng chọn danh mục sản phẩm trước khi xóa!");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/danhmucsanpham/${MaDanhMucSanPham}`
      );
  
      if (response.status === 200) {
        console.log("✅ Phản hồi từ API:", response.data);
        toast.current.show({
          severity: "success",
          summary: "Xóa danh mục sản phẩm thành công",
          detail: "Ahihi thành công rồi nhaa",
          life: 3000,
        });
  
        // Cập nhật danh sách danh mục
        setSanPhamList((prevList) => prevList.filter((sp) => sp.MaDanhMucSanPham !== MaDanhMucSanPham));
      }
    } catch (error) {
      console.error("❌ Lỗi khi xóa danh mục sản phẩm:", error);
      alert("Có lỗi xảy ra khi xóa danh mục sản phẩm!");
    }
  };
  
  // Hàm xử lý lưu khi thêm danh mục sản phẩm
  const handleSaveProduct = async () => {
    const MaDanhMucSanPham = selectedProduct?.MaDanhMucSanPham; 
  const TenDanhMucSanPham = selectedProduct?.TenDanhMucSanPham; 

  console.log("📌 Giá trị MaDanhMucSanPham trước khi gửi API:", MaDanhMucSanPham);
  console.log("📌 Giá trị của TenDanhMucSanPham trước khi gửi:", TenDanhMucSanPham);

      const productData = {
        MaDanhMucSanPham,
        TenDanhMucSanPham
      
      };
    
      console.log("🛠 Form Mode:", formMode);
      console.log("📌 Dữ liệu gửi đi:", JSON.stringify(productData, null, 2));
    
    try {
      let response;
      if (formMode === "add") {
        response = await axios.post("http://localhost:3000/api/danhmucsanpham", productData);
      } else if (formMode === "edit") {
        if (!MaDanhMucSanPham || MaDanhMucSanPham.trim() === "") {
          console.error("❌ Lỗi: MaDanhMucSanPham không hợp lệ!", MaDanhMucSanPham);
          return;
        }
  
        console.log("🔗 Mã danh mục sản phẩm trong URL:", MaDanhMucSanPham);
        response = await axios.put(`http://localhost:3000/api/danhmucsanpham/${MaDanhMucSanPham}`, productData);
      }
  
      console.log("✅ Phản hồi từ API:", response.data);
      toast.current.show({
        severity: "success",
        summary: formMode === "edit" ? "Cập nhật danh mục sản phẩm thành công!" : "Thêm danh mục sản phẩm thành công!",
        detail: "Ahihi thành công rồi nhaa",
        life: 3000,
      });
  
      setIsVisible(false); // Đóng form sau khi lưu thành công
    } catch (error) {
      console.error("❌ Lỗi khi lưu danh mục sản phẩm:", error);
  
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
  
  
  const [searchCategoryTerm, setSearchCategoryTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định chọn tab đầu tiên
  const tabMenu = [
    { label: "Thông tin", icon: "pi pi-info-circle" }
  ];
  const [formMode, setFormMode] = useState(""); // "add" hoặc "edit"
  const [selectedProduct, setSelectedProduct] = useState(null); // Lưu thông tin danh mục sản phẩm
  console.log("Giá trị selectedProduct:", selectedProduct);
  console.log("Mã danh mục sản phẩm trước khi gửi API:", selectedProduct?.MaDanhMucSanPham);

  const handleAddProduct = () => {
    setFormMode("add"); // Chuyển sang chế độ thêm
  setSelectedProduct(null); // Xóa dữ liệu cũ
  setIsVisible(true); // Mở form

  // Reset tất cả các trường input
  setMaDanhMucSanPham("");
  setTenHangHoa("");
  
  };
  
  const handleEditProduct = (product) => {
    console.log("Danh mục sản phẩm được chọn:", product); // Kiểm tra product có dữ liệu chưa
    setFormMode("edit");
    setSelectedProduct(product);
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
                  <h3> {data.TenDanhMucSanPham}</h3>
                </div>
                <div className="cards_information-middle">
                  <div className="cards_information-middle--information">
                    <table>
                      <tbody>
                        <tr>
                          <td>Mã danh mục sản phẩm: </td>
                          <td>{data.MaDanhMucSanPham}</td>
                        </tr>
                        <tr>
                          <td>Tên danh mục sản phẩm: </td>
                          <td>{data.TenDanhMucSanPham}</td>
                        </tr>
                        
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="cards_information-bottom">
                  <Button className="button update" icon="pi pi-pencil" onClick={() => {
                    setIsVisible(true);
                    console.log("Dữ liệu danh mục sản phẩm:", data); // Kiểm tra dữ liệu trước khi truyền vào
                    handleEditProduct(data);
                  }}>
                    Cập nhật
                  </Button>
                  <Button
                    className="button delete"
                    icon="pi pi-trash"
                    onClick={() => handleDeleteProduct(data.MaDanhMucSanPham)}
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
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = data.filter((product) =>
    [
      product.TenDanhMucSanPham || "",
      product.MaDanhMucSanPham || "",
    ].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (searchCategoryTerm === "" || 
      (product.TenDanhMucSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase()) || 
      (product.MaDanhMucSanPham || "").toLowerCase().includes(searchCategoryTerm.toLowerCase())
    )
  );
  
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchProducts();
    }
  };
  
  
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
            <h3>Tìm kiếm danh mục sản phẩm</h3>
            <InputText
              placeholder="Theo mã, tên danh mục sản phẩm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
        <div className="product_right">
          <div className="product_right-header">
            <div className="title-header">
              <h2>Danh mục sản phẩm</h2>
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
              
            </div>
          </div>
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
                  dataKey="MaDanhMucSanPham"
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
                <h3>{formMode === "add" ? "Thêm danh mục sản phẩm" : "Sửa danh mục sản phẩm"}</h3>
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
                        <label>Mã danh mục sản phẩm:</label>
                        <InputText
                          type="text"
                          value={selectedProduct?.MaDanhMucSanPham ?? ""}
                          readOnly
                        />

                      </div>
                      <div className="pro">
                        <label>Tên danh mục sản phẩm</label>
                        <InputText
                          placeholder="Tên danh mục sản phẩm"
                          id="tenhanghoa"
                          type="text"
                          value={selectedProduct?.TenDanhMucSanPham ?? ""}
                          onChange={(e) => setSelectedProduct({ ...selectedProduct, TenDanhMucSanPham: e.target.value })}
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
                <Button
                  label="Hủy bỏ"
                  icon="pi pi-save"
                  onClick={handleDeleteProduct}
                  disabled={!MaDanhMucSanPham}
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
