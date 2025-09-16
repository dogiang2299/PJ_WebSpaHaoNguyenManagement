"use client";
import Joi, { cache } from "joi";
import React, { useState, useEffect, useRef, useCallback } from "react"; // THÊM useCallback
import { Dropdown } from "primereact/dropdown";
import { useRouter } from "next/navigation";
import { DataTable } from "primereact/datatable";
import { AutoComplete } from "primereact/autocomplete";
import { InputNumber } from "primereact/inputnumber";
import { Column } from "primereact/column";
import { motion, AnimatePresence } from "framer-motion";
import classNames from "classnames";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Tag } from "primereact/tag";
import { InputTextarea } from "primereact/inputtextarea"; // Cho Ghi chú
import { RadioButton } from "primereact/radiobutton";
import { OverlayPanel } from "primereact/overlaypanel";
import { ProgressSpinner } from "primereact/progressspinner";
import { Toast } from "primereact/toast";
import { Dialog } from "primereact/dialog";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Checkbox } from "primereact/checkbox"; // THÊM DÒNG NÀY (cho Dịch vụ)
import axios from "axios";
import moment from "moment";
const API_BASE_URL = "http://localhost:3000/api";
const APPOINTMENT_STATUSES_FILTER = [
  { label: "Chờ xác nhận", value: "Chờ xác nhận" },
  { label: "Chưa tới", value: "Chưa tới" },
  { label: "Đang sử dụng", value: "Đang sử dụng" },
  { label: "Đã hoàn thành", value: "Đã hoàn thành" },
  { label: "Đã hủy", value: "Đã hủy" },
];

export default function App() {
  //#region KHAI BÁO
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [beds, setBeds] = useState([]);
  const [branches, setBranches] = useState([]);
  const [clients, setClients] = useState([]);

  const [isAppointmentFormVisible, setIsAppointmentFormVisible] =
    useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] =
    useState("Chờ xác nhận");
  const [availableBranches, setAvailableBranches] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const toast = useRef(null);
  const op = useRef(null);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [overlayPanelData, setOverlayPanelData] = useState(null);
const [isVisible, setIsVisible] = useState(false); 
 const initialCustomerState = {
    MaKhachHang: null,
    TenKhachHang: "",
    SDT: "",
    Email: "",
    DiaChi: "",
    KhuVuc: "",
    PhuongXa: "",
    MaSoThue: "",
    GhiChu: "",
};
  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const [danhSachDichVuSD, setDanhSachDichVuSD] = useState([]);
const [selectedCustomer, setSelectedCustomer] = useState(initialCustomerState);
const [isVisibleBill, setIsVisibleBill] = useState(false); 
  // Hàm đóng form, reset lại các state
  const handleCloseForm = () => {
    setIsAppointmentFormVisible(false);
    setEditingAppointment(null); // Rất quan trọng: Reset editingAppointment về null khi đóng form
    resetNewAppointmentState();
    setFormErrors({}); // Clear errors
    setSelectedClientForAC(null); // Reset client selection
  };
  const handleAddCustomer = () => {
    setSelectedCustomer(null); // Xóa dữ liệu cũ
    setIsVisible(true); 
  }
  const handleViewInvoice = (invoiceId) => {
    const adminInvoiceUrl = `/cashier/banhang/${invoiceId}`; // Thay đổi theo đúng đường dẫn của bạn
    window.open(adminInvoiceUrl, "_blank"); // Mở trong tab mới
  };
  const [isServiceSelectionDialogVisible, setIsServiceSelectionDialogVisible] =
    useState(false);
  // --- API Service Functions (Có thể tách ra nếu muốn dùng lại) ---
  // Các hàm này không thay đổi, nên không cần useCallback cho chúng
  // Lấy tất cả Lịch hẹn (hàm đã có)
  const getAppointmentsApi = async (params) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/LichHen`, { params });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching appointments:", error);
      return { records: [], totalRecords: 0 };
    }
  };

  // Lấy tất cả Dịch vụ
  const getAllServicesApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/DichVu`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all services:", error);
      return [];
    }
  };

  // Lấy tất cả Nhân viên
  const getAllEmployeesApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/NhanVien`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all employees:", error);
      return [];
    }
  };

  // Lấy tất cả Phòng
  const getAllRoomsApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/Phong`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all rooms:", error);
      return [];
    }
  };

  // Lấy tất cả Giường
  const getAllBedsApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/Giuong`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all beds:", error);
      return [];
    }
  };

  // Lấy tất cả Khách hàng (dùng cho AutoComplete)
  const getAllClientsApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/KhachHang`); // Thay bằng endpoint lấy tất cả khách hàng
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all clients:", error);
      return [];
    }
  };

  const getAllBranchesApi = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/ChiNhanh`); // Thay bằng endpoint lấy tất cả khách hàng
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching all branches:", error);
      return [];
    }
  };
  // Ví dụ về hàm cập nhật lịch hẹn (updateAppointmentApi)
  const updateAppointmentApi = async (id, appointmentData) => {
    const response = await fetch(`http://localhost:3000/api/lichhen/${id}`, {
      method: "PUT", // Hoặc 'PATCH'
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(appointmentData),
    });

    if (!response.ok) {
      // Bắt đầu với một biến để lưu lỗi chi tiết
      let errorMessage = "Lỗi không xác định từ server.";
      let errorDetails = null;

      try {
        // Cố gắng đọc phản hồi như JSON đầu tiên
        // Đây là lần đọc body stream ĐẦU TIÊN và DUY NHẤT
        errorDetails = await response.json();

        console.error("--- DEBUG: Phản hồi lỗi chi tiết từ Backend (JSON) ---");
        console.error(errorDetails);

        // Cố gắng lấy thông báo lỗi tốt nhất từ JSON
        if (errorDetails.message) {
          errorMessage = errorDetails.message;
        } else if (
          errorDetails.errors &&
          Array.isArray(errorDetails.errors) &&
          errorDetails.errors.length > 0
        ) {
          // Nếu backend trả về mảng errors (như Joi.details)
          errorMessage = errorDetails.errors
            .map((err) => err.message || err.path.join(".") + " is invalid")
            .join("; ");
        } else if (
          errorDetails.details &&
          Array.isArray(errorDetails.details) &&
          errorDetails.details.length > 0
        ) {
          // Hoặc nếu backend trả về mảng details
          errorMessage = errorDetails.details
            .map((err) => err.message || err.path.join(".") + " is invalid")
            .join("; ");
        } else {
          // Nếu không có message hay errors/details, dùng toàn bộ JSON làm message
          errorMessage = JSON.stringify(errorDetails);
        }
      } catch (jsonParseError) {
        // Nếu không thể parse JSON (ví dụ, phản hồi là văn bản thuần túy)
        // Lần đọc body stream duy nhất cho trường hợp này
        const textResponse = await response.text();
        console.error("--- DEBUG: Phản hồi lỗi chi tiết từ Backend (TEXT) ---");
        console.error(textResponse);
        errorMessage = `Lỗi từ server (không phải JSON): ${textResponse}`;
      }

      // Luôn throw một Error với thông báo lỗi đã thu thập được
      throw new Error(`Không thể cập nhật lịch hẹn. Chi tiết: ${errorMessage}`);
    }

    return response.json();
  };
  const createAppointmentApi = async (appointmentData) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/LichHen`,
        appointmentData
      ); // Thay bằng endpoint POST lịch hẹn
      return response.data;
    } catch (error) {
      console.error("Error creating appointment:", error);
      throw error;
    }
  };

  const getAppointmentDetailsByAppointmentIdApi = async (appointmentDetail) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/ChiTietLichHen/LichHen/${appointmentDetail}`
      );
      // SỬA THÀNH ĐÂY:
      if (response.data && response.data.data) {
        return response.data.data; // Trả về mảng data bên trong
      }
      return []; // Trả về mảng rỗng nếu không có data
    } catch (error) {
      console.error(
        `Error fetching appointment details for ${appointmentDetail}:`,
        error
      );
      return [];
    }
  };

  // Hàm getClientByIdApi trong AppointmentTable.jsx
  const getClientByIdApi = async (clientId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/KhachHang/${clientId}`);
      // Đảm bảo bạn đã sửa dòng này:
      if (response.data && response.data.data) {
        return response.data.data; // Trả về đối tượng khách hàng bên trong thuộc tính 'data'
      }
      return null; // Trả về null nếu không có data hoặc data.data
    } catch (error) {
      console.warn(`Could not fetch client ${clientId}:`, error.message);
      return null; // Trả về null nếu có lỗi
    }
  };
  // Hàm getClientByIdApi trong AppointmentTable.jsx
  const getAppointmentByIdApi = async (appoinmentId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/LichHen/${appoinmentId}`
      );
      return response.data; // <--- SỬA LẠI THÀNH DÒNG NÀY!
    } catch (error) {
      console.error(`Lỗi khi tải lịch hẹn với ID ${appoinmentId}:`, error);
      throw error; // Ném lỗi để handleEdit có thể bắt và hiển thị thông báo
    }
  };
  const getServiceByIdApi = async (serviceId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/DichVu/${serviceId}`);
      // SỬA DÒNG NÀY:
      if (response.data && response.data.data) {
        return response.data.data; // Trả về đối tượng dịch vụ bên trong thuộc tính 'data'
      }
      return null; // Trả về null nếu không có data hoặc data.data
    } catch (error) {
      console.warn(`Could not fetch service ${serviceId}:`, error.message);
      return null; // Trả về null nếu có lỗi
    }
  };

  const getEmployeeByIdApi = async (employeeId) => {
    // === ĐOẠN BẠN CẦN THÊM LẠI VÀO ĐÂY ===
    if (!employeeId) {
      // Nếu employeeId là null, undefined, hoặc rỗng
      console.warn(
        "getEmployeeByIdApi: employeeId is null/undefined/empty, skipping API call."
      );
      return null; // TRẢ VỀ NULL NGAY LẬP TỨC MÀ KHÔNG GỌI AXIOS
    }
    // =====================================

    try {
      const response = await axios.get(
        `${API_BASE_URL}/NhanVien/${employeeId}`
      );
      // ... phần còn lại của hàm ...
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return null; // Thêm dòng này để trả về null nếu không có data hoặc data.data
    } catch (error) {
      console.warn(`Could not fetch employee ${employeeId}:`, error.message);
      return null;
    }
  };

  const deleteAppointmentApi = async (appointmentId) => {
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/LichHen/${appointmentId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error deleting appointment ${appointmentId}:`, error);
      throw error;
    }
  };
  // Hàm API để lấy thông tin Giường theo ID
  const getBedByIdApi = async (bedId) => {
    if (!bedId) return null; // Trả về null nếu không có ID
    try {
      const response = await axios.get(`${API_BASE_URL}/Giuong/${bedId}`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      console.warn(`Could not fetch bed ${bedId}:`, error.message);
      return null;
    }
  };
  // Hàm API để lấy thông tin Giường theo ID
  const getRoomByIdApi = async (bedId) => {
    if (!bedId) return null; // Trả về null nếu không có ID
    try {
      const response = await axios.get(`${API_BASE_URL}/Phong/${bedId}`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      console.warn(`Could not fetch room ${bedId}:`, error.message);
      return null;
    }
  };
  useEffect(() => {
    const loadMasterData = async () => {
      try {
        // Gọi các API để tải danh sách:
        setClients(await getAllClientsApi());
        setServices(await getAllServicesApi());
        setRooms(await getAllRoomsApi());
        setBeds(await getAllBedsApi());
        setEmployees(await getAllEmployeesApi());
        setBranches(await getAllBranchesApi());
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu master:", error);
        toast.current.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Không thể tải dữ liệu cần thiết.",
          life: 3000,
        });
      }
    };
    loadMasterData();
    fetchAppointments(); // Tải lịch hẹn
  }, []);
  const [totalRecords, setTotalRecords] = useState(0);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: 10,
    page: 0,
    sortField: null,
    sortOrder: null,
    filters: {},
  });
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [displayAppointmentDetailDialog, setDisplayAppointmentDetailDialog] =
    useState(false);
  const [appointmentDetails, setAppointmentDetails] = useState(null);

  // --- CÁC STATE CHO DIALOG "THÊM LỊCH HẸN" ---
  const [isAddAppointmentDialogVisible, setIsAddAppointmentDialogVisible] =
    useState(false);

  // State lưu dữ liệu form lịch hẹn mới - ĐÃ ĐIỀU CHỈNH THEO SCHEMA BACKEND CỦA BẠN
  const [newAppointment, setNewAppointment] = useState({
    MaKhachHang: null, // Dùng để lưu ID khách hàng được chọn (cho internal logic frontend)
    TenKhachHang: "", // Sẽ được điền tự động từ CSDL của khách hàng được chọn
    SDT: "", // Sẽ được điền tự động từ CSDL của khách hàng được chọn
    MaChiNhanh: "CN0001", // Mã chi nhánh mặc định, bạn có thể thay đổi hoặc cho người dùng chọn
    NgayHen: null, // Kiểu Date object
    GioHen: null, // Kiểu Date object (chúng ta sẽ lấy phần giờ/phút khi submit)
    services: [], // Mảng các dịch vụ đã chọn, mỗi object sẽ có thêm ThoiGianBatDau/ThoiGianKetThuc
    TrangThai: "Chờ xác nhận",
    GhiChu: "",
  });
const resetNewAppointmentState = () => {
    setNewAppointment(prev => ({
        ...prev, // Giữ lại các thuộc tính khác nếu có (ít khả năng trong trường hợp này)
        MaKhachHang: null,
        TenKhachHang: "",
        SDT: "",
        MaChiNhanh: "CN0001", // Hoặc giá trị mặc định nào đó bạn muốn
        NgayHen: null,
        GioHen: null,
        services: [],
        TrangThai: "Chờ xác nhận", // Hoặc giá trị mặc định nào đó bạn muốn
        GhiChu: "",
    }));
};
  // States cho các danh sách dropdown/checkbox từ API
  const [availableServices, setAvailableServices] = useState([]);
  const [availableEmployees, setAvailableEmployees] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [availableBeds, setAvailableBeds] = useState([]);
  const [availableClients, setAvailableClients] = useState([]); // Danh sách tất cả khách hàng
  const [selectedServicesForForm, setSelectedServicesForForm] = useState([]); // Dịch vụ đã chọn trên checkbox list
  console.log("availableServices state:", availableServices);
  // States cho AutoComplete khách hàng
  const [filteredClients, setFilteredClients] = useState([]); // Danh sách khách hàng đã lọc cho AutoComplete
  const [selectedClientForAC, setSelectedClientForAC] = useState(null); // Đối tượng khách hàng được chọn trong AutoComplete

  // State để lưu lỗi validation phía client
  const [formErrors, setFormErrors] = useState({});
  const handleAddNewAppointment = () => {
    setEditingAppointment(null); // Đảm bảo là chế độ thêm mới
    resetAddAppointmentForm(); // Giữ hàm reset form của bạn
    setIsAppointmentFormVisible(true); // Mở Dialog
  };
  
 const handleClearForm = () => {
        setSelectedCustomer(initialCustomerState);
    };
  const appointmentStatusOptions = [
    { label: "Chờ xác nhận", value: "Chờ xác nhận" },
    { label: "Chưa tới", value: "Chưa tới" },
    { label: "Đang sử dụng", value: "Đang sử dụng" },
    { label: "Đã hoàn thành", value: "Đã hoàn thành" },
    { label: "Đã hủy", value: "Đã hủy" },
  ];
  //#endregion

  //#region HIỂN THỊ DANH SÁCH LỊCH HẸN
  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const formattedDate = moment(selectedDate).format("YYYY-MM-DD");

      const params = {
        trangThai: selectedStatusFilter,
        NgayHen: formattedDate,
      };
      const rawAppointments = await getAppointmentsApi(params);

      const processedAppointments = await Promise.all(
        rawAppointments.map(async (app) => {
          const client = await getClientByIdApi(app.MaKhachHang);

          let clientDisplay = `Không rõ (${app.MaKhachHang})`;
          if (client) {
            const clientSdt = client.SDT || "N/A";
            const clientName = client.TenKhachHang || "Khách hàng";
            clientDisplay = `(${clientName} - ${clientSdt})`;
          }
          const details = await getAppointmentDetailsByAppointmentIdApi(
            app.MaLichHen
          );
          let services = [];
          let employees = [];
          let serviceDetailsForOverlay = [];

          if (details && details.length > 0) {
            await Promise.all(
              details.map(async (detail) => {
                const service = await getServiceByIdApi(detail.MaDichVu);
                // THÊM CÁC CONSOLE.LOG NÀY ĐỂ DEBUG
                console.log("--- Processing Detail ---");
                console.log("detail.MaPhong:", detail.MaPhong);
                console.log("detail.MaGiuong:", detail.MaGiuong);
                console.log("Dữ liệu chi tiết dịch vụ (detail):", detail);

                console.log("detail.MaPhong:", detail.MaPhong);
                console.log("detail.MaGiuong:", detail.MaGiuong);
                console.log("detail.MaNhanVien:", detail.MaNhanVien);
                const room = await getRoomByIdApi(detail.MaPhong);
                const bed = await getBedByIdApi(detail.MaGiuong);
                const employee = await getEmployeeByIdApi(detail.MaNhanVien);
                console.log("Fetched room object:", room);
                console.log("Fetched bed object:", bed);
                if (service) {
                  services.push(service.TenDichVu);
                  serviceDetailsForOverlay.push({
                    TenDichVu: service.TenDichVu,
                    MaDichVu: detail.MaDichVu,
                    ThoiGianBatDau: detail.ThoiGianBatDau,
                    ThoiGianKetThuc: detail.ThoiGianKetThuc,
                    MaPhong: detail.MaPhong,
                    MaGiuong: detail.MaGiuong,
                    TenPhong: room ? room.TenPhong : "Chưa được sắp xếp",
                    TenGiuong: bed ? bed.TenGiuong : "Chưa được sắp xếp",
                    TenNhanVien: employee
                      ? employee.TenNhanVien
                      : "Chưa được sắp xếp",
                  });
                }

                if (detail.MaNhanVien) {
                  const employee = await getEmployeeByIdApi(detail.MaNhanVien);
                  if (employee) employees.push(employee.TenNhanVien);
                }
              })
            );
          }

          // Kiểm tra nếu có GhiChu và nó không rỗng để thêm vào servicesDisplay
          let finalServicesDisplay = services.join(", ");
          if (app.GhiChu && app.GhiChu.trim() !== "") {
            finalServicesDisplay += `<br/>${app.GhiChu}`;
          }

          return {
            ...app,
            clientDisplay: clientDisplay,
            servicesDisplay: finalServicesDisplay,
            employeesDisplay: employees.join(", "),
            rawServiceDetails: serviceDetailsForOverlay,
          };
        })
      );
      setAppointments(processedAppointments);
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải dữ liệu lịch hẹn.",
        life: 3000,
      });
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, [selectedStatusFilter, selectedDate]); // Dependency array cho useCallback
  useEffect(() => {
    fetchAppointments();
  }, [lazyParams, fetchAppointments]);
  // useEffect để gọi hàm fetchAppointments
  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]); // Chỉ phụ thuộc vào fetchAppointments (đã được memoize)
  // --- End Data Fetching Logic ---

  // --- Column Templates ---
  const timeBodyTemplate = (rowData) => {
    if (!rowData.NgayHen || !rowData.GioHen) return "";
    const dateTimeString = `${rowData.NgayHen}T${rowData.GioHen}`;
    return moment(dateTimeString).format("DD/MM/YYYY HH:mm");
  };

  const clientBodyTemplate = (rowData) => {
    return rowData.clientDisplay;
  };

  const serviceBodyTemplate = (rowData) => {
    return (
      <div
        dangerouslySetInnerHTML={{ __html: rowData.servicesDisplay }}
        onMouseEnter={(e) => showServiceDetails(e, rowData.rawServiceDetails)}
        onMouseLeave={() => op.current.hide()}
      />
    );
  };

  const statusBodyTemplate = (rowData) => {
    const getSeverity = (status) => {
      return null; // Hoặc return '';
    };
    return (
      <Tag
        value={rowData.TrangThai}
        severity={getSeverity(rowData.TrangThai)}
      />
    );
  };
const handleProceedToPayment = (appointmentData) => {
    const allAppointmentItems = appointmentData.rawServiceDetails || []; // <<< THAY TÊN THUỘC TÍNH TẠI ĐÂY

    if (allAppointmentItems.length === 0) {
        console.error("❌ Lịch hẹn này không có chi tiết dịch vụ/sản phẩm nào!");
        toast.current.show({
            severity: "warn",
            summary: "Không có gì để thanh toán",
            detail: "Lịch hẹn này không có dịch vụ hoặc sản phẩm nào được lên lịch.",
            life: 3000,
        });
        return;
    }

    // Chuẩn bị dữ liệu cho hóa đơn
    const invoiceDataFromAppointment = {
        MaLichHen: appointmentData.MaLichHen,
        MaKhachHang: appointmentData.MaKhachHang,
        MaChiNhanh: appointmentData.MaChiNhanh,
        MaNguoiTaoPhieu: null, // Vẫn để null để trang hóa đơn chọn hoặc gán từ state nhân viên đang đăng nhập
        GhiChu: `Thanh toán từ lịch hẹn: ${appointmentData.MaLichHen} - ${appointmentData.GhiChu || ''}`,
        
        items: allAppointmentItems.map(item => ({
            // Dữ liệu từ rawServiceDetails
            MaChiTietLichHen: item.MaChiTietLichHen || null, // Nếu có trong rawServiceDetails
            MaDichVu: item.MaDichVu || null,
            MaSanPham: item.MaSanPham || null, // Nếu rawServiceDetails có cả sản phẩm
            SoLuong: item.SoLuong || 1, 
            GiaGoc: item.DonGiaDichVu || item.DonGiaSanPham || item.Gia || 0, // Cần kiểm tra lại tên trường giá chính xác trong item của rawServiceDetails
            Ten: item.TenDichVu || item.TenSanPham || "Không rõ tên", 
            // Thêm các trường khác nếu bạn muốn truyền từ rawServiceDetails
            // MaNhanVien: item.MaNhanVien,
            // MaPhong: item.MaPhong,
            // MaGiuong: item.MaGiuong,
            // ThoiGianBatDau: item.ThoiGianBatDau,
            // ThoiGianKetThuc: item.ThoiGianKetThuc
        })),
    };

    // ... phần còn lại của hàm (lưu vào localStorage và chuyển hướng)
    localStorage.setItem("invoiceDataFromAppointment", JSON.stringify(invoiceDataFromAppointment));
    console.log("Dữ liệu lịch hẹn đã lưu vào localStorage:", invoiceDataFromAppointment);

    router.push(`/cashier/banhang?source=appointment&appointmentId=${appointmentData.MaLichHen}`);
};
const paymentBodyTemplate = (rowData) => {
    const MaHoaDon = rowData.MaHoaDon;
    const TrangThaiLichHen = rowData.TrangThai;

    if (MaHoaDon) {
      return (
        <Button
          label="Đã thanh toán"
          icon="pi pi-receipt"
          className="p-button-success p-button-sm p-button-outlined"
          onClick={() => handleViewInvoice(MaHoaDon)}
        />
      );
    } else if (TrangThaiLichHen === "Đã hoàn thành") {
      return (
        <Button
          label="Thanh toán"
          className="p-button-success p-button-sm"
          onClick={() => {
                        console.log("Dữ liệu rowData thực tế khi click Thanh toán:", rowData); // DÒNG QUAN TRỌNG ĐỂ DEBUG
                        handleProceedToPayment(rowData);
                    }}
        />
      );
    } else {
      return (
        <Tag value={TrangThaiLichHen || "Chưa hoàn thành"} severity="warning" />
      );
    }
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <div className="action-buttons">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-text p-button-plain"
          onClick={() => handleEdit(rowData)}
          tooltip="Sửa"
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-text p-button-plain p-button-danger"
          onClick={() => confirmDelete(rowData)}
          tooltip="Hủy bỏ"
        />
      </div>
    );
  };
  const handlePayment = (rowData) => {
    toast.current.show({
      severity: "info",
      summary: "Thanh toán",
      detail: `Xử lý thanh toán cho lịch hẹn ${rowData.MaLichHen}`,
      life: 3000,
    });
  };
  
const handleSaveCustomer = async () => {
    // 1. VALIDATE DỮ LIỆU NGAY TẠI CLIENT-SIDE
    // Việc này giúp bắt lỗi nhanh hơn trước khi gửi request lên server
    if (!selectedCustomer.TenKhachHang || selectedCustomer.TenKhachHang.trim() === "") {
        toast.current?.show({ severity: "error", summary: "Lỗi", detail: "Tên khách hàng không được để trống!", life: 3000 });
        return; // Dừng hàm nếu validation thất bại
    }
    if (!selectedCustomer.SDT || selectedCustomer.SDT.trim() === "") {
        toast.current?.show({ severity: "error", summary: "Lỗi", detail: "Số điện thoại không được để trống!", life: 3000 });
        return;
    }
    // Thêm validation format số điện thoại (ví dụ: 10 hoặc 11 chữ số)
    if (!/^\d{10,11}$/.test(selectedCustomer.SDT)) {
        toast.current?.show({ severity: "warn", summary: "Cảnh báo", detail: "Số điện thoại không hợp lệ (phải đủ 10 hoặc 11 chữ số)!", life: 3000 });
        return;
    }
    // Thêm các validation khác cho các trường bắt buộc nếu cần...

    // 2. CHUẨN BỊ DỮ LIỆU GỬI ĐI (PAYLOAD)
    // Trực tiếp sử dụng selectedCustomer và đảm bảo các trường undefined/null
    // được xử lý thành chuỗi rỗng hoặc null tùy thuộc vào yêu cầu API backend.
    // Loại bỏ MaKhachHang vì nó được sinh tự động khi thêm mới.
    const payload = {
        TenKhachHang: selectedCustomer.TenKhachHang || "",
        SDT: selectedCustomer.SDT || "",
        NgaySinh: selectedCustomer.NgaySinh || null, // Ví dụ: nếu backend mong đợi null cho ngày không có
        DiaChi: selectedCustomer.DiaChi || "",
        KhuVuc: selectedCustomer.KhuVuc || "",
        PhuongXa: selectedCustomer.PhuongXa || "",
        MaSoThue: selectedCustomer.MaSoThue || "",
        GioiTinh: selectedCustomer.GioiTinh || "",
        NguonKhach: selectedCustomer.NguonKhach || "",
        Email: selectedCustomer.Email || "",
        Facebook: selectedCustomer.Facebook || "",
        QuocTich: selectedCustomer.QuocTich || "",
        SoCMND: selectedCustomer.SoCMND || "",
        NhanVienPhuTrach: selectedCustomer.NhanVienPhuTrach || null,
        NhanVienLienHe: selectedCustomer.NhanVienLienHe || null,
        MaGioiThieu: selectedCustomer.MaGioiThieu || null,
        TienSuBenhLyDangMac: selectedCustomer.TienSuBenhLyDangMac || "",
        TienSuMangThaiHoacDiUngThuoc: selectedCustomer.TienSuMangThaiHoacDiUngThuoc || "",
        NhuCauHienTai: selectedCustomer.NhuCauHienTai || "",
        KhaNangTuVanHuongToi: selectedCustomer.KhaNangTuVanHuongToi || "",
        NgayTaoKhachHang: selectedCustomer.NgayTaoKhachHang || null, // Hoặc Date.now() nếu bạn muốn client tạo
        DichVuQuanTam: selectedCustomer.DichVuQuanTam || null,
        TenChuTheNganHang: selectedCustomer.TenChuTheNganHang || "",
        TenNganHang: selectedCustomer.TenNganHang || "",
        SoTaiKhoan: selectedCustomer.SoTaiKhoan || "",
    };

    // 3. LOGGING (CHỈ TRONG MÔI TRƯỜNG PHÁT TRIỂN)
    if (process.env.NODE_ENV === 'development') {
        console.log("📌 Dữ liệu gửi đi (Thêm khách hàng):", JSON.stringify(payload, null, 2));
    }

    // 4. GỌI API ĐỂ THÊM KHÁCH HÀNG
    try {
        // Luôn sử dụng POST request để thêm mới
        const response = await axios.post("http://localhost:3000/api/KhachHang", payload);

        if (process.env.NODE_ENV === 'development') {
            console.log("✅ Phản hồi từ API (Thêm khách hàng):", response.data);
        }

        // 5. HIỂN THỊ THÔNG BÁO THÀNH CÔNG VÀ RESET FORM
        toast.current.show({
            severity: "success",
            summary: "Thêm khách hàng thành công!",
            detail: "Ahihi thành công rồi nhaa", // Giữ nguyên theo yêu cầu của bạn :)
            life: 3000,
        });

        setIsVisible(false); // Đóng dialog
        handleClearForm();   // Reset form về trạng thái ban đầu

        // Tùy chọn: Gọi một hàm để làm mới danh sách khách hàng ở component cha nếu cần
        // if (onCustomerAdded) onCustomerAdded();

    } catch (error) {
        // 6. XỬ LÝ LỖI VÀ HIỂN THỊ TOAST THÂN THIỆN
        // Log lỗi chi tiết chỉ trong môi trường phát triển
        if (process.env.NODE_ENV === 'development') {
            console.error("❌ Lỗi khi thêm khách hàng (DEBUG INFO):", error);
            if (error.response) {
                console.error("📌 Response Data:", error.response.data || "Không có dữ liệu");
                console.error("📌 Status Code:", error.response.status);
                // console.error("📌 Headers:", error.response.headers);
            } else if (error.request) {
                console.error("📌 Không nhận được phản hồi từ server:", error.request);
            } else {
                console.error("📌 Lỗi khi gửi request:", error.message);
            }
        }

        // Chuẩn bị thông báo lỗi thân thiện cho người dùng
        let detailMessage = "Thêm khách hàng không thành công! Vui lòng thử lại.";

        // Ưu tiên lấy thông báo lỗi từ backend nếu có
        if (error.response && error.response.data && error.response.data.message) {
            detailMessage = error.response.data.message; // Ví dụ: "Số điện thoại này đã tồn tại..."
        } else if (error.message && error.message.includes("Network Error")) {
            detailMessage = "Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.";
        }
        // Thêm các điều kiện khác để xử lý lỗi cụ thể từ Axios hoặc API nếu cần
        // else if (error.message) {
        //     detailMessage = error.message; // Fallback cho lỗi Axios chung
        // }

        toast.current.show({
            severity: "error",
            summary: "Lỗi",
            detail: detailMessage, // Hiển thị thông báo chi tiết/thân thiện
            life: 5000, // Hiển thị lâu hơn để người dùng kịp đọc
        });
    }
};   
   const handleCloseAdd = () => {
        setIsVisible(false);
        setIsAppointmentFormVisible(false); 
        setEditingAppointment(null);
        handleClearForm();
    };
const handleEdit = async (rowData) => {
    try {
        console.log("DEBUG handleEdit: rowData.MaLichHen =", rowData.MaLichHen);
        // BƯỚC 1: Gọi API để lấy dữ liệu lịch hẹn chi tiết
        const apiResponse = await getAppointmentByIdApi(rowData.MaLichHen);
        
        // <<< SỬA ĐIỂM NÀY: Lấy dữ liệu lịch hẹn thực sự từ thuộc tính 'data' của response
        const appointmentToEdit = apiResponse.data; 

        console.log(
            "DEBUG: Dữ liệu lịch hẹn tải về (appointmentToEdit - sau khi truy cập .data):", // Thêm debug log
            appointmentToEdit
        );

        // BƯỚC 2: Kiểm tra dữ liệu lịch hẹn có hợp lệ không
        if (!appointmentToEdit || !appointmentToEdit.MaLichHen) {
            console.error("DEBUG: Dữ liệu appointmentToEdit không hợp lệ:", appointmentToEdit);
            throw new Error("Không thể tải dữ liệu lịch hẹn hợp lệ.");
        }

        // Set editingAppointment ngay khi có dữ liệu gốc từ API
        setEditingAppointment(appointmentToEdit);

        // BƯỚC 3: Xử lý thông tin khách hàng cho Autocomplete
        if (appointmentToEdit.clientInfo) {
            setSelectedClientForAC({
                MaKhachHang: appointmentToEdit.clientInfo.MaKhachHang,
                TenKhachHang: appointmentToEdit.clientInfo.TenKhachHang,
                SDT: appointmentToEdit.clientInfo.SDT,
            });
        } else {
            setSelectedClientForAC(null);
            console.warn(
                "Lịch hẹn không có thông tin khách hàng chi tiết (clientInfo)."
            );
        }

        // BƯỚC 4: Mapping chi tiết dịch vụ (rawServiceDetails)
        const mappedServices = (appointmentToEdit.rawServiceDetails || []).map(
            (detail) => {
                console.log(
                    "Frontend DEBUG (handleEdit): Chi tiết dịch vụ gốc từ API:",
                    detail
                );

                // Chuyển đổi thời gian bắt đầu/kết thúc sang Date object
                // Giả định backend trả về "HH:mm" hoặc "HH:mm:ss"
                const ThoiGianBatDauDate = detail.ThoiGianBatDau 
                    ? moment(detail.ThoiGianBatDau, "HH:mm:ss").toDate() 
                    : null;
                const ThoiGianKetThucDate = detail.ThoiGianKetThuc
                    ? moment(detail.ThoiGianKetThuc, "HH:mm:ss").toDate() 
                    : null;

                const mappedDetail = {
                    MaChiTiet: detail.MaChiTiet, 
                    MaDichVu: detail.MaDichVu,
                    TenDichVu: detail.DichVuInfo?.TenDichVu || "",
                    SoLuong: detail.SoLuong || 1,
                    MaNhanVien: detail.MaNhanVien || "",
                    TenNhanVien: detail.NhanVienInfo?.TenNhanVien || "Chưa được sắp xếp",
                    MaPhong: detail.MaPhong || null,
                    TenPhong: detail.PhongInfo?.TenPhong || "Chưa được sắp xếp",
                    MaGiuong: detail.MaGiuong || null,
                    TenGiuong: detail.GiuongInfo?.TenGiuong || "Chưa được sắp xếp",
                    ThoiGianBatDau: ThoiGianBatDauDate, 
                    ThoiGianKetThuc: ThoiGianKetThucDate, 
                    ThoiGianThucHien: detail.DichVuInfo?.ThoiGianThucHien || 0,
                    GiaDichVu: detail.DichVuInfo?.DonGiaDichVu || 0,
                };
                console.log(
                    "Frontend DEBUG (handleEdit): Chi tiết dịch vụ đã map:",
                    mappedDetail
                );
                return mappedDetail;
            }
        );

        // BƯỚC 5: Cập nhật state newAppointment với dữ liệu tải về
        setNewAppointment((prev) => {
            const newState = {
                ...prev, 
                MaLichHen: appointmentToEdit.MaLichHen,
                NgayHen: appointmentToEdit.NgayHen
                    ? moment(appointmentToEdit.NgayHen, "YYYY-MM-DD").toDate() 
                    : null,
                GioHen:
                    appointmentToEdit.NgayHen && appointmentToEdit.GioHen
                        ? moment(
                              `${appointmentToEdit.NgayHen} ${appointmentToEdit.GioHen}`,
                              "YYYY-MM-DD HH:mm:ss" 
                          ).toDate()
                        : null,
                MaChiNhanh: appointmentToEdit.MaChiNhanh || "",
                GhiChu: appointmentToEdit.GhiChu || "",
                TrangThai: appointmentToEdit.TrangThai || "Chờ xử lý",
                MaKhachHang: appointmentToEdit.MaKhachHang || "", 
                TenKhachHang: appointmentToEdit.clientInfo?.TenKhachHang || "",
                SDT: appointmentToEdit.clientInfo?.SDT || "",
                services: mappedServices, 
            };
            console.log(
                "Frontend DEBUG (handleEdit): newAppointment state SAU KHI SET:",
                newState
            );
            return newState;
        });

        // BƯỚC 6: Hiển thị form và reset lỗi
        setFormErrors({});
        setIsAppointmentFormVisible(true);
    } catch (error) {
        console.error("Lỗi khi tải dữ liệu lịch hẹn để chỉnh sửa:", error);
        toast.current.show({
            severity: "error",
            summary: "Lỗi",
            detail: `Không thể tải dữ liệu lịch hẹn. Chi tiết: ${
                error.response?.data?.message || error.message
            }`,
            life: 5000,
        });
        setIsAppointmentFormVisible(false);
    }
};
  const confirmDelete = (rowData) => {
    confirmDialog({
      message: `Bạn có chắc chắn muốn hủy bỏ lịch hẹn "${rowData.MaLichHen}" không?`,
      header: "Xác nhận hủy bỏ",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Hủy bỏ",
      rejectLabel: "Bỏ qua",
      acceptClassName: "p-button-danger",
      accept: () => handleDelete(rowData),
      reject: () => {
        /* Do nothing */
      },
    });
  };

  const handleDelete = async (rowData) => {
    try {
      await deleteAppointmentApi(rowData.MaLichHen);
      toast.current.show({
        severity: "success",
        summary: "Thành công",
        detail: `Đã hủy bỏ lịch hẹn ${rowData.MaLichHen}`,
        life: 3000,
      });
      fetchAppointments(); // Tải lại dữ liệu sau khi hủy bỏ
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể hủy bỏ lịch hẹn.",
        life: 3000,
      });
    }
  };

  const showServiceDetails = (event, details) => {
    setOverlayPanelData(details);
    op.current.toggle(event);
  };

  const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    setGlobalFilterValue(value);
  };
  const [searchTerm, setSearchTerm] = useState("");
  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchAppointments();
    }
  };
  
  // --- Header cho DataTable ---
  const renderHeader = () => {
    return (
      <div className="appointment-table-header-grid">
        <div className="appointment-search-filter">
          <div className="product search">
            <InputText
              placeholder="Theo mã lịch hẹn"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          
          <div className="date-picker-group">
            <Button
              label="Hôm nay"
              className="p-button-outlined p-button-sm"
              onClick={() => setSelectedDate(new Date())}
            />
            <Calendar
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.value)}
              dateFormat="dd/mm/yy"
              showIcon
              className="p-calendar-sm"
            />
            <Button
              icon="pi pi-angle-left"
              className="p-button-text p-button-sm"
              onClick={() =>
                setSelectedDate((prev) =>
                  moment(prev).subtract(1, "days").toDate()
                )
              }
            />
            <Button
              icon="pi pi-angle-right"
              className="p-button-text p-button-sm"
              onClick={() =>
                setSelectedDate((prev) => moment(prev).add(1, "days").toDate())
              }
            />
            
          </div>
        </div>
        <div className="appointment-status-filters">
          {APPOINTMENT_STATUSES_FILTER.map((status) => (
            <Button
              key={status.value}
              label={status.label}
              className={`p-button-sm status-filter-button ${
                selectedStatusFilter === status.value
                  ? "p-button-primary"
                  : "p-button-secondary p-button-outlined"
              }`}
              onClick={() => setSelectedStatusFilter(status.value)}
            />
          ))}
          <Button
            label="Chưa thanh toán"
            className={`p-button-sm status-filter-button ${
              selectedStatusFilter === "Chưa thanh toán"
                ? "p-button-primary"
                : "p-button-secondary p-button-outlined"
            }`}
            onClick={() => setSelectedStatusFilter("Chưa thanh toán")}
          />
          <Button
            label="Đã thanh toán"
            className={`p-button-sm status-filter-button ${
              selectedStatusFilter === "Đã thanh toán"
                ? "p-button-primary"
                : "p-button-secondary p-button-outlined"
            }`}
            onClick={() => setSelectedStatusFilter("Đã thanh toán")}
          />
        </div>
      </div>
    );
  };

  // --- Footer cho DataTable ---
  const renderFooter = () => {
    return (
      <div className="appointment-table-footer">
        <span>Tổng số {appointments.length} lịch làm dịch vụ</span>
      </div>
    );
  };
  //#endregion

  //#region CÁC HÀM XỬ LÝ

  ///#REGION USE EFFECT ĐỂ TẢI CÁC DANH SÁCH CHO FORM (Dịch vụ, Nhân viên, Phòng, Giường, Khách hàng)
  useEffect(() => {
    const loadFormData = async () => {
      setLoading(true);
      try {
        // Sử dụng Promise.all để tải đồng thời tất cả dữ liệu
        const [services, employees, rooms, beds, clients, branches] =
          await Promise.all([
            getAllServicesApi(),
            getAllEmployeesApi(),
            getAllRoomsApi(),
            getAllBedsApi(),
            getAllClientsApi(), // Tải danh sách khách hàng
            getAllBranchesApi(),
          ]);

        setAvailableServices(services);
        setAvailableEmployees(employees);
        setAvailableRooms(rooms);
        setAvailableBeds(beds);
        setAvailableClients(clients); // Lưu danh sách khách hàng vào state
        setAvailableBranches(branches);
      } catch (error) {
        toast.current.show({
          severity: "error",
          summary: "Lỗi",
          detail: `Không thể tải dữ liệu cần thiết cho form. Chi tiết: ${
            error.message || error.toString()
          }`,
          life: 5000, // Tăng thời gian hiển thị lỗi để bạn có đủ thời gian đọc
        });
      } finally {
        setLoading(false);
      }
    };
    loadFormData();
  }, []);
  //#ENDREGION
  // ---  ---
  // Chỉ chạy một lần khi component mount
  //#region Hàm xử lý thay đổi các trường InputText, Dropdown, RadioButton
  const onNewAppointmentInputChange = (e, name) => {
    const val = (e.target && e.target.value) || e.value || null; // e.value cho Dropdown
    setNewAppointment((prev) => ({
      ...prev,
      [name]: val,
    }));
    setFormErrors((prev) => ({ ...prev, [name]: undefined })); // hủy bỏ lỗi khi người dùng bắt đầu nhập
  };

  //#endregion
  // Hàm xử lý tìm kiếm khách hàng cho AutoComplete
  const searchClient = (event) => {
    let query = event.query.toLowerCase();
    // Lọc khách hàng dựa trên Tên hoặc SĐT
    let _filteredClients = availableClients.filter(
      (client) =>
        client.TenKhachHang.toLowerCase().includes(query) ||
        (client.SDT && client.SDT.includes(query))
    );
    setFilteredClients(_filteredClients);
  };
  // Hàm xử lý chọn/bỏ chọn dịch vụ từ Checkbox list
  const onServiceCheckboxChange = (e) => {
    let _selectedServicesOnList = [...selectedServicesForForm]; // Dùng để hiển thị trạng thái checkbox
    let _newAppointmentServices = [...newAppointment.services]; // Dùng để lưu dữ liệu dịch vụ của phiếu hẹn

    if (e.checked) {
      _selectedServicesOnList.push(e.value); // Thêm vào danh sách đã chọn trên UI
      _newAppointmentServices.push({
        MaDichVu: e.value.MaDichVu,
        TenDichVu: e.value.TenDichVu,
        ThoiGianThucHien: e.value.ThoiGianThucHien, // Thời lượng dịch vụ (tính bằng phút)
        SoLuong: 1, // Mặc định số lượng là 1
        MaNhanVien: "",
        MaPhong: "",
        MaGiuong: "",
        ThoiGianBatDau: null, // Sẽ được tính toán sau
        ThoiGianKetThuc: null, // Sẽ được tính toán sau
      });
    } else {
      // Lọc bỏ dịch vụ khỏi cả hai danh sách
      _selectedServicesOnList = _selectedServicesOnList.filter(
        (service) => service.MaDichVu !== e.value.MaDichVu
      );
      _newAppointmentServices = _newAppointmentServices.filter(
        (service) => service.MaDichVu !== e.value.MaDichVu
      );
    }
    setSelectedServicesForForm(_selectedServicesOnList);
    setNewAppointment((prev) => ({
      ...prev,
      services: _newAppointmentServices,
    }));
    // hủy bỏ lỗi ChiTiet nếu có sau khi chọn/bỏ chọn
    setFormErrors((prev) => ({ ...prev, ChiTiet: undefined }));
  };

  // Hàm xử lý thay đổi thông tin của từng dịch vụ đã chọn (số lượng, nhân viên, phòng, giường)
  const onSelectedServiceDetailChange = (index, field, value) => {
    let _services = [...newAppointment.services];
    if (field === "remove") {
      // Nếu là lệnh hủy bỏ dịch vụ
      _services.splice(index, 1);
      // Đồng thời bỏ chọn checkbox tương ứng trong dialog chọn dịch vụ
      setSelectedServicesForForm((prev) =>
        prev.filter(
          (s) => s.MaDichVu !== newAppointment.services[index].MaDichVu
        )
      );
    } else {
      _services[index][field] = value;
    }
    setNewAppointment((prev) => ({ ...prev, services: _services }));
    // hủy bỏ lỗi validation cho trường cụ thể đó
    setFormErrors((prev) => ({
      ...prev,
      [`service_${index}_${field}`]: undefined,
    }));
  };
  const handleSubmit = async () => {
    const isValid = validateForm(); // Giữ nguyên hàm validateForm của bạn
    if (!isValid) {
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Vui lòng điền đầy đủ các thông tin bắt buộc.",
        life: 3000,
      });
      return;
    }

    try {
      // Định dạng Ngày và Giờ
      const formattedGioHen = newAppointment.GioHen
        ? moment(newAppointment.GioHen).format("HH:mm")
        : null;
      const formattedNgayHen = newAppointment.NgayHen
        ? moment(newAppointment.NgayHen).format("YYYY-MM-DD")
        : null;

      // Chuẩn bị ChiTiet cho backend
      const chiTietToSubmit = newAppointment.services.map((service) => ({
        // QUAN TRỌNG: Đảm bảo service.MaChiTiet có giá trị khi chỉnh sửa.
        // Nếu là chi tiết mới thêm ở frontend, MaChiTiet sẽ là undefined hoặc null, đó là điều mong muốn.
        MaChiTiet: service.MaChiTiet, // Backend sẽ dùng cái này để phân loại update/create
        MaDichVu: service.MaDichVu,
        MaNhanVien: service.MaNhanVien || null, // Đảm bảo gửi null nếu không có giá trị
        MaPhong: service.MaPhong || null, // Đảm bảo gửi null nếu không có giá trị
        MaGiuong: service.MaGiuong || null, // Đảm bảo gửi null nếu không có giá trị
        ThoiGianBatDau: service.ThoiGianBatDau || null, // Cần kiểm tra định dạng nếu là Date object
        ThoiGianKetThuc: service.ThoiGianKetThuc || null, // Cần kiểm tra định dạng nếu là Date object
        SoLuong: service.SoLuong ? parseInt(service.SoLuong, 10) : null, // Đảm bảo là số, hoặc null
      }));

      console.log(
        "Frontend DEBUG (handleSubmit): chiTietToSubmit (danh sách chi tiết sẽ gửi):",
        chiTietToSubmit
      );

      const dataToSubmit = {
        // MaKhachHang LÀ BẮT BUỘC cho cập nhật lịch hẹn theo backend mới
        MaKhachHang: newAppointment.MaKhachHang,
        TenKhachHang: newAppointment.TenKhachHang,
        SDT: newAppointment.SDT,
        MaChiNhanh: newAppointment.MaChiNhanh,
        NgayHen: formattedNgayHen,
        GioHen: formattedGioHen,
        TrangThai: newAppointment.TrangThai,
        GhiChu: newAppointment.GhiChu,
        ChiTiet: chiTietToSubmit, // Mảng ChiTiet đã được chuẩn bị
      };

      console.log(
        "Frontend DEBUG (handleSubmit): dataToSubmit (toàn bộ payload gửi API):",
        dataToSubmit
      );

      let response;
      if (editingAppointment) {
        // Khi cập nhật, chúng ta cần MaLichHen của lịch hẹn đang chỉnh sửa
        // editingAppointment phải là đối tượng lịch hẹn đầy đủ từ state
        if (!editingAppointment.MaLichHen) {
          toast.current.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Không tìm thấy mã lịch hẹn để cập nhật.",
            life: 3000,
          });
          return;
        }
        response = await updateAppointmentApi(
          editingAppointment.MaLichHen,
          dataToSubmit
        );
        toast.current.show({
          severity: "success",
          summary: "Thành công",
          detail: "Cập nhật lịch hẹn thành công!",
          life: 3000,
        });
      } else {
        response = await createAppointmentApi(dataToSubmit);
        toast.current.show({
          severity: "success",
          summary: "Thành công",
          detail: "Thêm lịch hẹn thành công!",
          life: 3000,
        });
      }

      fetchAppointments(); // Làm mới danh sách lịch hẹn
      handleCloseAdd(); // Đóng form
    } catch (error) {
      console.error("Lỗi khi gửi form:", error);
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: `Không thể ${
          editingAppointment ? "Cập nhật" : "Đặt"
        } lịch hẹn. Chi tiết: ${
          error.response?.data?.message || error.message
        }`,
        life: 5000,
      });
    }
  };

  //#region USE EFFECT ĐỂ TÍNH TOÁN VÀ CẬP NHẬT THỜI GIAN BẮT ĐẦU/KẾT THÚC CHO TỪNG DỊCH VỤ CON
  // Hàm này sẽ tự động chạy mỗi khi NgayHen, GioHen hoặc mảng services thay đổi
  useEffect(() => {
    // Chỉ tính toán nếu có đủ NgayHen, GioHen và ít nhất 1 dịch vụ
    if (
      !newAppointment.NgayHen ||
      !newAppointment.GioHen ||
      newAppointment.services.length === 0
    ) {
      return;
    }

    // Tạo một đối tượng moment từ NgayHen và GioHen của lịch hẹn chính
    let currentCumulativeTime = moment(newAppointment.NgayHen)
      .hour(moment(newAppointment.GioHen).hour())
      .minute(moment(newAppointment.GioHen).minute())
      .second(0); // Bắt đầu từ giờ hẹn chính của phiếu

    let _servicesWithTimes = newAppointment.services.map((service) => {
      // Thời gian bắt đầu của DỊCH VỤ NÀY là thời gian lũy kế hiện tại
      const serviceStartTime = currentCumulativeTime.clone();

      // Tính thời gian kết thúc của DỊCH VỤ NÀY
      const serviceEndTime = serviceStartTime
        .clone()
        .add(service.ThoiGianThucHien * service.SoLuong, "minutes");

      // Cập nhật thời gian lũy kế cho DỊCH VỤ TIẾP THEO
      currentCumulativeTime = serviceEndTime.clone();

      return {
        ...service,
        ThoiGianBatDau: serviceStartTime.format("HH:mm"), // Định dạng HH:mm
        ThoiGianKetThuc: serviceEndTime.format("HH:mm"), // Định dạng HH:mm
      };
    });

    // Chỉ cập nhật state nếu có sự thay đổi để tránh loop vô hạn và re-render không cần thiết
    // So sánh bằng JSON.stringify để kiểm tra sâu sự thay đổi của mảng đối tượng
    if (
      JSON.stringify(_servicesWithTimes) !==
      JSON.stringify(newAppointment.services)
    ) {
      setNewAppointment((prev) => ({
        ...prev,
        services: _servicesWithTimes,
      }));
    }
  }, [newAppointment.NgayHen, newAppointment.GioHen, newAppointment.services]); // Dependencies của useEffect

  //#endregion
  // ---  ---

  //#region HÀM XỬ LÝ KHI SUBMIT FORM THÊM LỊCH HẸN MỚI
  const handleSubmitNewAppointment = async () => {
    // 1. Client-side Validation sử dụng Joi (phiên bản schema của backend bạn đã cung cấp)
    const appointmentSchema = Joi.object({
      // Các trường chính của lịch hẹn
      TenKhachHang: Joi.string().max(100).required().messages({
        "string.empty": "Họ và tên không được để trống",
        "string.max": "Họ và tên không vượt quá 100 ký tự",
        "any.required": "Họ và tên là bắt buộc",
      }),
      SDT: Joi.string()
        .pattern(/^[0-9]{10,11}$/)
        .required()
        .messages({
          "string.pattern.base": "Số điện thoại không hợp lệ",
          "any.required": "Số điện thoại là bắt buộc",
        }),
      MaChiNhanh: Joi.string().length(6).required().messages({
        "string.length": "Mã chi nhánh phải gồm 6 ký tự",
        "any.required": "Mã chi nhánh là bắt buộc",
      }),
      NgayHen: Joi.date().required().messages({
        "date.base": "Ngày hẹn không hợp lệ",
        "any.required": "Ngày hẹn là bắt buộc",
      }),
      GioHen: Joi.string().required().messages({
        // Giờ hẹn là string "HH:mm"
        "string.empty": "Giờ hẹn là bắt buộc",
      }),
      TrangThai: Joi.string()
        .valid(
          "Chờ xác nhận",
          "Chưa tới",
          "Đang sử dụng",
          "Đã hoàn thành",
          "Đã hủy"
        )
        .required()
        .messages({
          // Thêm các trạng thái từ option
          "any.only": "Trạng thái không hợp lệ",
          "any.required": "Trạng thái là bắt buộc",
        }),
      GhiChu: Joi.string().max(255).allow(null, "").messages({
        "string.max": "Ghi chú không vượt quá 255 ký tự",
      }),
      // Chi tiết dịch vụ (mảng)
      ChiTiet: Joi.array()
        .items(
          Joi.object({
            MaDichVu: Joi.string().length(6).required().messages({
              "any.required": "Mã dịch vụ là bắt buộc",
              "string.length": "Mã dịch vụ phải gồm 6 ký tự",
            }),
            MaNhanVien: Joi.string().length(6).allow(null, "").messages({
              // Có thể null hoặc rỗng
              "string.length": "Mã nhân viên phải gồm 6 ký tự",
            }),
            MaPhong: Joi.string().length(6).allow(null, "").messages({
              "string.length": "Mã phòng phải gồm 6 ký tự",
            }),
            MaGiuong: Joi.string().length(6).allow(null, "").messages({
              "string.length": "Mã giường phải gồm 6 ký tự",
            }),
            ThoiGianBatDau: Joi.string()
              .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
              .optional()
              .messages({
                "string.pattern.base":
                  "Thời gian bắt đầu dịch vụ không hợp lệ (HH:mm)",
              }),
            ThoiGianKetThuc: Joi.string()
              .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
              .optional()
              .messages({
                "string.pattern.base":
                  "Thời gian kết thúc dịch vụ không hợp lệ (HH:mm)",
              }),
          })
        )
        .min(1) // Phải chọn ít nhất 1 dịch vụ
        .required()
        .messages({
          "array.min": "Phải chọn ít nhất 1 dịch vụ",
          "any.required": "Chi tiết dịch vụ là bắt buộc",
        }),
    });

    // Chuẩn bị dữ liệu để chạy validation (định dạng khớp Joi)
    const dataForValidation = {
      TenKhachHang: newAppointment.TenKhachHang,
      SDT: newAppointment.SDT,
      MaChiNhanh: newAppointment.MaChiNhanh,
      NgayHen: newAppointment.NgayHen
        ? moment(newAppointment.NgayHen).toDate()
        : null, // Joi.date() cần Date object
      GioHen: newAppointment.GioHen
        ? moment(newAppointment.GioHen).format("HH:mm")
        : "", // Joi string HH:mm
      TrangThai: newAppointment.TrangThai,
      GhiChu: newAppointment.GhiChu,
      ChiTiet: newAppointment.services.map((s) => ({
        MaDichVu: s.MaDichVu,
        MaNhanVien: s.MaNhanVien,
        MaPhong: s.MaPhong,
        MaGiuong: s.MaGiuong,
        ThoiGianBatDau: s.ThoiGianBatDau,
        ThoiGianKetThuc: s.ThoiGianKetThuc,
      })),
    };

    const { error } = appointmentSchema.validate(dataForValidation, {
      abortEarly: false,
    });

    if (error) {
      console.error("Validation errors:", error.details);
      const errors = {};
      error.details.forEach((err) => {
        let fieldName = err.path[0];
        // Xử lý lỗi cho các trường trong mảng ChiTiet
        if (err.path[0] === "ChiTiet" && err.path.length > 2) {
          fieldName = `service_${err.path[1]}_${err.path[2]}`; // Tạo key riêng biệt ví dụ: service_0_MaNhanVien
        }
        f;
        errors[fieldName] = err.message;
      });
      setFormErrors(errors);
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Vui lòng kiểm tra lại thông tin.",
        life: 3000,
      });
      return; // Dừng hàm nếu có lỗi validation
    }
    setFormErrors({}); // hủy bỏ tất cả lỗi nếu validation thành công

    // 2. Chuẩn bị dữ liệu gửi đi (payload) - ĐẢM BẢO CHÍNH XÁC SCHEMA BACKEND
    const appointmentDataToSend = {
      TenKhachHang: newAppointment.TenKhachHang,
      SDT: newAppointment.SDT,
      MaChiNhanh: newAppointment.MaChiNhanh,
      NgayHen: moment(newAppointment.NgayHen).format("YYYY-MM-DD"), // Định dạng YYYY-MM-DD cho Ngày hẹn
      GioHen: moment(newAppointment.GioHen).format("HH:mm"), // Định dạng HH:mm cho Giờ hẹn
      TrangThai: newAppointment.TrangThai,
      GhiChu: newAppointment.GhiChu,
      ChiTiet: newAppointment.services.map((s) => ({
        MaDichVu: s.MaDichVu,
        MaNhanVien: s.MaNhanVien,
        MaPhong: s.MaPhong,
        MaGiuong: s.MaGiuong,
        ThoiGianBatDau: s.ThoiGianBatDau, // Đã được tính toán và định dạng HH:mm trong useEffect
        ThoiGianKetThuc: s.ThoiGianKetThuc, // Đã được tính toán và định dạng HH:mm trong useEffect
        // KHÔNG GỬI SoLuong VÌ BACKEND SCHEMA KHÔNG CÓ
      })),
    };

    // 3. Gửi dữ liệu qua API
    try {
      console.log("Dữ liệu gửi đi:", appointmentDataToSend); // In ra console để kiểm tra payload
      await createAppointmentApi(appointmentDataToSend);
      toast.current.show({
        severity: "success",
        summary: "Thành công",
        detail: "Lịch hẹn đã được thêm mới.",
        life: 3000,
      });
      setIsAddAppointmentDialogVisible(false); // Đóng dialog
      resetAddAppointmentForm(); // Reset form về trạng thái ban đầu
      fetchAppointments(); // Tải lại dữ liệu bảng lịch hẹn
    } catch (error) {
      console.error("Lỗi khi tạo lịch hẹn:", error.response?.data || error);
      const errorMessage =
        error.response?.data?.message ||
        "Không thể thêm lịch hẹn. Vui lòng thử lại.";
      toast.current.show({
        severity: "error",
        summary: "Lỗi",
        detail: errorMessage,
        life: 5000,
      });
    }
  };

  //#endregion

  //#region HÀM RESET FORM KHI ĐÓNG DIALOG
  const resetAddAppointmentForm = () => {
    setNewAppointment({
      MaKhachHang: null,
      TenKhachHang: "",
      SDT: "",
      MaChiNhanh: "CN0001",
      NgayHen: null,
      GioHen: null,
      services: [],
      TrangThai: "Chờ xác nhận",
      GhiChu: "",
    });
    setSelectedServicesForForm([]); // Reset danh sách dịch vụ đã chọn trong dialog con
    setSelectedClientForAC(null); // Reset AutoComplete khách hàng
    setFilteredClients([]); // Clear danh sách gợi ý
    setFormErrors({}); // hủy bỏ tất cả lỗi validation
  };

  //#endregion
  // ---  ---

  //#region FOOTER CỦA DIALOG THÊM LỊCH HẸN
  // Ví dụ về addAppointmentDialogFooter của bạn (điều chỉnh cho phù hợp)

  const addAppointmentDialogFooter = (
    <>
      <Button
        label="Hủy"
        icon="pi pi-times"
        className="p-button-text"
        onClick={handleCloseForm} // Gọi hàm đóng form đã sửa
      />
      <Button
        label={editingAppointment ? "Cập nhật" : "Đặt lịch"} // <--- Label tùy theo chế độ
        icon="pi pi-check"
        onClick={handleSubmit} // <--- Gọi hàm handleSubmit
      />
    </>
  );
  //#endregion
  // ---  ---

  // --- HELPER HIỂN THỊ LỖI VALIDATION ---
  const getFormErrorMessage = (name) => {
    return formErrors[name] ? (
      <small className="p-error">{formErrors[name]}</small>
    ) : null;
  };
  //#endregion

  //#region CHỈNH SỬA LỊCH HẸN
  // HÀM QUẢN LÝ THAY ĐỔI TRONG MẢNG DETAILS

  // Cập nhật hàm validateForm để kiểm tra các chi tiết dịch vụ
  // MỚI (đúng)
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    // Thay thế 'appointment' bằng 'newAppointment'
    if (!newAppointment.MaKhachHang) {
      // <--- Sửa thành newAppointment
      newErrors.MaKhachHang = "Vui lòng chọn khách hàng.";
      isValid = false;
    }
    // Kiểm tra các trường khác, Đảm bảo sử dụng 'newAppointment'
    if (!newAppointment.NgayHen) {
      newErrors.NgayHen = "Vui lòng chọn ngày hẹn.";
      isValid = false;
    }
    if (!newAppointment.GioHen) {
      // Hoặc GioBatDau tùy theo cách bạn đặt tên
      newErrors.GioHen = "Vui lòng chọn giờ hẹn.";
      isValid = false;
    }
    if (!newAppointment.MaChiNhanh) {
      newErrors.MaChiNhanh = "Vui lòng chọn chi nhánh.";
      isValid = false;
    }
    // Kiểm tra mảng dịch vụ
    if (!newAppointment.services || newAppointment.services.length === 0) {
      newErrors.ChiTiet = "Vui lòng chọn ít nhất một dịch vụ.";
      isValid = false;
    } else {
      // Kiểm tra từng chi tiết dịch vụ
      newAppointment.services.forEach((service, index) => {
        if (!service.MaDichVu) {
          newErrors[`service_${index}_MaDichVu`] = "Vui lòng chọn dịch vụ.";
          isValid = false;
        }
        // if (!service.MaNhanVien) { // <--- Kiểm tra MaNhanVien
        //     newErrors[`service_${index}_MaNhanVien`] = "Vui lòng chọn nhân viên.";
        //     isValid = false;
        // }
        // Thêm các kiểm tra khác cho MaPhong, MaGiuong nếu cần
      });
    }

    setFormErrors(newErrors);
    return isValid;
  };
  // Hàm trợ giúp để cập nhật chi tiết dịch vụ trong state
  const handleServiceChange = (index, field, value) => {
    const updatedServices = [...newAppointment.services];
    // Đặt lại giá trị của giường nếu phòng thay đổi để tránh lỗi logic
    if (field === "MaPhong") {
      updatedServices[index] = {
        ...updatedServices[index],
        [field]: value,
        MaGiuong: null,
      };
    } else {
      updatedServices[index] = { ...updatedServices[index], [field]: value };
    }
    setNewAppointment((prev) => ({
      ...prev,
      services: updatedServices,
    }));
  };
  // Hàm onClientSelect của bạn
  const onClientSelect = (e) => {
    // e.value ở đây là đối tượng khách hàng đã chọn từ gợi ý
    setNewAppointment((prev) => ({
      ...prev,
      MaKhachHang: e.value.MaKhachHang,
      TenKhachHang: e.value.TenKhachHang,
      SDT: e.value.SDT,
    }));
    // Đảm bảo bạn cũng set selectedClientForAC để hiển thị đúng trong input
    setSelectedClientForAC(e.value); // <--- Đảm bảo dòng này có ở đây!
    setFormErrors((prev) => ({ ...prev, MaKhachHang: undefined })); // Xóa lỗi nếu có
  };

  //#endregion
 
 
  return (
    <div className="appointment-table-container">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="appointment-header-top">
       
        <div style={{ display: "flex", gap: "10px" }}>
          <Button
            label="Thêm lịch"
            icon="pi pi-plus"
            className="p-button-success"
            onClick={() => {
              setIsAppointmentFormVisible(true);
            }}
          />
         
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner-container">
          <ProgressSpinner />
          <p>Đang tải dữ liệu lịch hẹn...</p>
        </div>
      ) : (
        <DataTable
          value={appointments}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          dataKey="MaLichHen"
          globalFilter={globalFilterValue}
          header={renderHeader()}
          footer={renderFooter()}
          emptyMessage="Không có lịch hẹn nào."
          className="p-datatable-sm"
        >
          <Column field="MaLichHen" header="Mã lịch hẹn" sortable />
          <Column
            field="NgayHen"
            header="Bắt đầu lúc"
            body={timeBodyTemplate}
            sortable
          />
          <Column
            header="Giường"
            body={(rowData) => {
              // Đảm bảo rowData.services tồn tại và có ít nhất một phần tử
              // Sau đó truy cập TenGiuong trực tiếp từ phần tử dịch vụ
              if (
                rowData.rawServiceDetails &&
                rowData.rawServiceDetails.length > 0
              ) {
                return (
                  rowData.rawServiceDetails[0].TenGiuong || "Chưa được sắp xếp"
                ); // Dùng 'Chưa có' thay vì 'N/A' cho thân thiện
              }
              return "Chưa được sắp xếp";
            }}
          />
          <Column
            header="Phòng"
            body={(rowData) => {
              if (
                rowData.rawServiceDetails &&
                rowData.rawServiceDetails.length > 0
              ) {
                return (
                  rowData.rawServiceDetails[0].TenPhong || "Chưa được sắp xếp"
                );
              }
              return "Chưa được sắp xếp";
            }}
          />
          <Column
            field="MaKhachHang"
            header="Khách hàng"
            body={clientBodyTemplate || "Khách lẻ"}
            sortable
          />
          <Column
            field="servicesDisplay"
            header="Dịch vụ"
            body={serviceBodyTemplate}
          />
          <Column
            field="TenNhanVien"
            header="Nhân viên thực hiện"
            body={(rowData) => {
              if (
                rowData.rawServiceDetails &&
                rowData.rawServiceDetails.length > 0
              ) {
                return (
                  rowData.rawServiceDetails[0].TenNhanVien ||
                  "Chưa được sắp xếp"
                );
              }
              return "Chưa được sắp xếp";
            }}
          />
          <Column
            field="TrangThai"
            header="Trạng thái"
            body={statusBodyTemplate}
            sortable
          />
          <Column header="Thanh toán" body={paymentBodyTemplate} />
          <Column
            body={actionBodyTemplate}
            headerStyle={{ width: "8em", textAlign: "center" }}
            bodyStyle={{ textAlign: "center", overflow: "visible" }}
          />
        </DataTable>
      )}

      <OverlayPanel ref={op}>
        {overlayPanelData && (
          <div className="service-details-overlay">
            <h4>Chi tiết Dịch vụ</h4>
            {overlayPanelData.map((item, index) => (
              <div key={index} className="service-detail-item">
                <strong>{item.TenDichVu}</strong> ({item.MaDichVu})<br />
                <small>
                  Thời gian: {item.ThoiGianBatDau} - {item.ThoiGianKetThuc}
                </small>
                <br />
                <small>
                  Phòng: {item.TenPhong || "N/A"}, Giường:{" "}
                  {item.TenGiuong || "N/A"}
                </small>
              </div>
            ))}
          </div>
        )}
      </OverlayPanel>
      <div className="datatable-wrapper">
        {/* <DataTable
                    value={appointments}
                    lazy
                    filterDisplay="row"
                    dataKey="MaLichHen"
                    paginator
                    rows={lazyParams.rows}
                    totalRecords={totalRecords}
                    onPage={e => setLazyParams({ ...e, page: e.page })}
                    onSort={e => setLazyParams({ ...e, sortField: e.sortField, sortOrder: e.sortOrder })}
                    onFilter={e => setLazyParams({ ...e, filters: e.filters })}
                    loading={loading}
                    selectionMode="single"
                    selection={selectedAppointment}
                    onSelectionChange={e => setSelectedAppointment(e.value)}
                >
                    <Column field="MaLichHen" header="Mã Lịch Hẹn" sortable filter filterPlaceholder="Tìm Mã LH" />
                    <Column field="TenKhachHang" header="Khách Hàng" sortable filter filterPlaceholder="Tìm Khách" />
                    <Column field="SDT" header="SĐT" sortable filter filterPlaceholder="Tìm SĐT" />
                    <Column field="NgayHen" header="Ngày Hẹn" sortable dataType="date" filter filterPlaceholder="dd/mm/yyyy" />
                    <Column field="GioHen" header="Giờ Hẹn" sortable />
                    <Column field="TrangThai" header="Trạng Thái" body={(rowData) => <span className={`appointment-tag status-${rowData.TrangThai.replace(/\s/g, '').toLowerCase()}`}>{rowData.TrangThai}</span>} sortable filter filterPlaceholder="Tìm Trạng Thái" />
                    <Column header="Hành Động" body={(rowData) => (
                        <Button
                            icon="pi pi-ellipsis-h"
                            className="p-button-rounded p-button-text"
                            onClick={(e) => {
                            }}
                        />
                    )} />
                </DataTable> */}

        {/* <AnimatePresence>
          {loading && (
            <motion.div
              key="loading-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="loading-overlay"
            >
              <ProgressSpinner />
              <p>Đang tải dữ liệu...</p>
            </motion.div>
          )}
        </AnimatePresence> */}
      </div>

      {/* --- DIALOG THÊM LỊCH HẸN MỚI --- */}
      <Dialog
        header={editingAppointment ? "Cập nhật lịch hẹn" : "Đặt lịch"} // <--- Thay đổi header tùy chế độ
        visible={isAppointmentFormVisible} // <--- Thay đổi state visible
        onHide={handleCloseForm} // Đảm bảo reset form khi đóng
        style={{ width: "55vw" }}
        modal
        className="add-appointment-dialog"
        footer={addAppointmentDialogFooter} // Bạn sẽ cần điều chỉnh footer này để gọi handleSubmit
      >
        <div className="add-appointment-form-content">
          {/* 1. Chọn Khách hàng (sử dụng AutoComplete) */}
          <div className="field-group drop">
            <div>
              
                <label htmlFor="clientAutoComplete">
                Chọn khách hàng: <span className="required-asterisk">*</span>
              </label>
              <div className="addCus">
              <AutoComplete
                id="clientAutoComplete"
                value={selectedClientForAC} // Đối tượng khách hàng đang được hiển thị trong AutoComplete
                suggestions={filteredClients} // Danh sách gợi ý
                completeMethod={searchClient} // Hàm tìm kiếm gợi ý
                field="TenKhachHang" // Trường nào của object client sẽ được hiển thị
                onChange={(e) => setSelectedClientForAC(e.value)} // Cập nhật giá trị AutoComplete khi gõ
                onSelect={onClientSelect} // Xử lý khi chọn một suggestion
                dropdown // Hiển thị nút mũi tên thả xuống
                forceSelection // Buộc người dùng phải chọn từ danh sách có sẵn
                placeholder="Tìm theo tên hoặc SĐT khách hàng"
                className={classNames("p-inputtext-sm", {
                  "p-invalid": formErrors.TenKhachHang || formErrors.SDT,
                })}
              />
              <Button className="addKhach" icon="pi pi-plus"  
                    onClick={() => {
                    setIsVisible(true);
                    handleAddCustomer();
                  }}></Button>
              </div>
              
              {/* Hiển thị thông tin khách hàng đã chọn dưới dạng text */}
              {(newAppointment.TenKhachHang || newAppointment.SDT) && (
                <div className="selected-client-info p-mt-2">
                  <p style={{ marginBottom: "10px" }}>
                    <strong>Tên:</strong> {newAppointment.TenKhachHang}
                  </p>
                  <p>
                    <strong>SĐT:</strong> {newAppointment.SDT}
                  </p>
                </div>
              )}
              {/* Hiển thị lỗi validation cho TenKhachHang hoặc SDT */}
              {getFormErrorMessage("TenKhachHang") ||
                getFormErrorMessage("SDT")}
            </div>
            <div>
              <label htmlFor="branchDropdown">
                Chọn chi nhánh: <span className="required-asterisk">*</span>
              </label>
              <Dropdown
                id="branch"
                value={newAppointment.MaChiNhanh}
                options={availableBranches} // Danh sách tất cả chi nhánh
                optionLabel="TenChiNhanh" // Hiển thị tên chi nhánh
                optionValue="MaChiNhanh" // Giá trị thực tế là Mã chi nhánh
                placeholder="Chọn chi nhánh"
                onChange={(e) =>
                  setNewAppointment({ ...newAppointment, MaChiNhanh: e.value })
                }
                className={classNames({ "p-invalid": formErrors.MaChiNhanh })}
              />
              {getFormErrorMessage("MaChiNhanh")}
            </div>
          </div>

          <div className="field-group date-time-pickers">
            <div>
              {" "}
              {/* Grouping label and calendar for NgayHen */}
              <label htmlFor="NgayHen">
                Ngày hẹn: <span className="required-asterisk">*</span>
              </label>
              <Calendar
                id="NgayHen"
                value={newAppointment.NgayHen}
                onChange={(e) => onNewAppointmentInputChange(e, "NgayHen")}
                dateFormat="dd/mm/yy"
                showIcon
                className={classNames("p-inputtext-sm", {
                  "p-invalid": formErrors.NgayHen,
                })}
              />
              {getFormErrorMessage("NgayHen")}
            </div>

            <div>
              {" "}
              {/* Grouping label and calendar for GioHen */}
              <label htmlFor="GioHen">
                Giờ hẹn: <span className="required-asterisk">*</span>
              </label>
              <Calendar
                id="GioHen"
                value={newAppointment.GioHen} // <--- newAppointment.GioHen phải là đối tượng Date
                onChange={(e) => onNewAppointmentInputChange(e, "GioHen")}
                timeOnly
                hourFormat="24"
                showIcon
                className={classNames("p-inputtext-sm", {
                  "p-invalid": formErrors.GioHen,
                })}
              />
              {getFormErrorMessage("GioHen")}
            </div>
          </div>

          {/* Dòng phân cách */}
          <hr className="form-divider" />

          {/* DỊCH VỤ ĐÃ CHỌN - HIỂN THỊ ĐỘNG */}
          {newAppointment.services.length > 0 && (
            <div className="selected-services-list">
              {newAppointment.services.map((service, index) => (
                <div key={service.MaDichVu} className="selected-service-item">
                  <div className="service-header">
                    <span className="service-index">{index + 1}.</span>
                    <strong>
                      {`${service.TenDichVu} (`}
                      {/* Kiểm tra nếu ThoiGianThucHien tồn tại, thì dùng parseInt, ngược lại hiển thị 'Chưa xác định' */}
                      {service.ThoiGianThucHien
                        ? `${parseInt(service.ThoiGianThucHien)} Phút`
                        : "Chưa xác định"}
                      {`)`}
                    </strong>{" "}
                    <Button
                      icon="pi pi-trash"
                      className="p-button-danger p-button-text p-button-sm delete-service-btn"
                      onClick={() =>
                        onSelectedServiceDetailChange(index, "remove", null)
                      }
                    />
                  </div>
                  <div className="service-controls">
                    {/* Điều khiển số lượng */}
                    <div className="SoLuong-control">
                      <Button
                        icon="pi pi-minus"
                        className="p-button-outlined p-button-sm"
                        onClick={() =>
                          onSelectedServiceDetailChange(
                            index,
                            "SoLuong",
                            Math.max(1, service.SoLuong - 1)
                          )
                        }
                      />
                      <InputNumber
                        value={service.SoLuong}
                        onValueChange={(e) =>
                          onSelectedServiceDetailChange(
                            index,
                            "SoLuong",
                            e.value
                          )
                        }
                        showButtons={false}
                        min={1}
                        max={99}
                        className="p-inputnumber-sm SoLuong-input"
                      />
                      <Button
                        icon="pi pi-plus"
                        className="p-button-outlined p-button-sm"
                        onClick={() =>
                          onSelectedServiceDetailChange(
                            index,
                            "SoLuong",
                            service.SoLuong + 1
                          )
                        }
                      />
                    </div>
                    {/* Hiển thị thời gian bắt đầu - kết thúc của dịch vụ này */}
                    <span className="calculated-time">
                      {service.ThoiGianBatDau && `${service.ThoiGianBatDau}`}
                      {service.ThoiGianKetThuc &&
                        ` - ${service.ThoiGianKetThuc}`}
                    </span>
                    {/* Dropdown chọn Nhân viên */}
                    <div className="p-col-12 p-md-4">
                      <Dropdown
                        id={`employee-${index}`}
                        value={service.MaNhanVien}
                        options={employees} // Danh sách tất cả nhân viên
                        optionLabel="TenNhanVien" // Hiển thị tên nhân viên
                        optionValue="MaNhanVien" // Giá trị thực tế là Mã nhân viên
                        placeholder="Chọn nhân viên"
                        onChange={(e) =>
                          handleServiceChange(index, "MaNhanVien", e.value)
                        }
                        className={classNames("p-inputtext-sm", {
                          "p-invalid":
                            formErrors[`service_${index}_MaNhanVien`],
                        })}
                        // Có thể thêm disabled={!service.MaDichVu} nếu muốn nhân viên phụ thuộc dịch vụ
                      />
                      {getFormErrorMessage(`service_${index}_MaNhanVien`)}
                    </div>
                    <Dropdown
                      id={`room-${index}`}
                      value={service.MaPhong}
                      // Lọc chỉ hiển thị các phòng có TrangThai là "Trống"
                      options={availableRooms.filter(
                        (room) => room.TrangThai === "Trống"
                      )}
                      optionLabel="TenPhong" // Hiển thị tên phòng
                      optionValue="MaPhong" // Giá trị thực tế là Mã phòng
                      placeholder="Chọn phòng"
                      onChange={(e) =>
                        handleServiceChange(index, "MaPhong", e.value)
                      }
                      className={classNames("p-inputtext-sm", {
                        "p-invalid": formErrors[`service_${index}_MaPhong`],
                      })}
                    />
                    {getFormErrorMessage(`service_${index}_MaPhong`)}
                    {/* Dropdown chọn Giường (lọc theo phòng đã chọn) */}
                    <Dropdown
                      id={`bed-${index}`}
                      value={service.MaGiuong}
                      // Lọc giường theo MaPhong đã chọn và TrangThai là "Trống"
                      options={availableBeds.filter(
                        (bed) =>
                          bed.MaPhong === service.MaPhong &&
                          bed.TrangThai === "Trống"
                      )}
                      optionLabel="TenGiuong" // Hiển thị tên giường
                      optionValue="MaGiuong" // Giá trị thực tế là Mã giường
                      placeholder="Chọn giường"
                      onChange={(e) =>
                        handleServiceChange(index, "MaGiuong", e.value)
                      }
                      className={classNames("p-inputtext-sm", {
                        "p-invalid": formErrors[`service_${index}_MaGiuong`],
                      })}
                      disabled={!service.MaPhong} // Vô hiệu hóa nếu chưa chọn phòng
                    />
                    {/* {getFormErrorMessage(`service_${index}_MaGiuong`)} */}
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* Hiển thị lỗi nếu chưa chọn dịch vụ nào */}
          {getFormErrorMessage("ChiTiet")}

          {/* Nút "Chọn dịch vụ" */}
          <div className="add-service-section">
            <Button
              label="Chọn dịch vụ"
              icon="pi pi-plus-circle"
              className="p-button-text p-button-secondary p-button-lg"
              onClick={() => setIsServiceSelectionDialogVisible(true)} // Mở dialog chọn dịch vụ
            />
          </div>

          <hr className="form-divider" />
          <div className="field-group">
            <label>
              Trạng thái: <span className="required-asterisk">*</span>
            </label>
            <div className="p-field-radiobutton-group">
              {appointmentStatusOptions.map((option) => (
                <div key={option.value} className="p-field-radiobutton">
                  <RadioButton
                    inputId={option.value}
                    name="TrangThai"
                    value={option.value}
                    onChange={(e) =>
                      onNewAppointmentInputChange(e, "TrangThai")
                    }
                    checked={newAppointment.TrangThai === option.value}
                  />
                  <label htmlFor={option.value}>{option.label}</label>
                </div>
              ))}
            </div>
            {getFormErrorMessage("TrangThai")}
          </div>

          <div className="field-group">
            <label htmlFor="GhiChu">Ghi chú:</label>
            <InputTextarea
              id="GhiChu"
              value={newAppointment.GhiChu}
              onChange={(e) => onNewAppointmentInputChange(e, "GhiChu")}
              rows={3}
              className={classNames("p-inputtext-sm", {
                "p-invalid": formErrors.GhiChu,
              })}
            />
            {getFormErrorMessage("GhiChu")}
          </div>
        </div>
      </Dialog>

      {/* --- DIALOG CHỌN DỊCH VỤ (khi bấm nút "Chọn dịch vụ") --- */}
      <Dialog
        header="Chọn Dịch Vụ"
        visible={isServiceSelectionDialogVisible}
        style={{ width: "40vw" }}
        onHide={() => setIsServiceSelectionDialogVisible(false)}
        modal
        className="service-selection-dialog"
        footer={
          <div>
            <Button
              label="Xác nhận"
              icon="pi pi-check"
              onClick={() => setIsServiceSelectionDialogVisible(false)}
            />
          </div>
        }
      >
        <div className="service-list-checkboxes">
          {availableServices.map((service) => (
            <div key={service.MaDichVu} className="p-field-checkbox">
              <Checkbox
                inputId={`service_select_${service.MaDichVu}`}
                name="selectedServices"
                value={service}
                onChange={onServiceCheckboxChange}
                checked={selectedServicesForForm.some(
                  (s) => s.MaDichVu === service.MaDichVu
                )}
              />
              <label htmlFor={`service_select_${service.MaDichVu}`}>
                {/* DÒNG NÀY ĐÃ ĐƯỢC SỬA */}
                {`${service.TenDichVu} (`}
                {/* Kiểm tra nếu ThoiGianThucHien tồn tại và là số, thì dùng parseInt, ngược lại hiển thị 'Chưa xác định' */}
                {service.ThoiGianThucHien
                  ? `${parseInt(service.ThoiGianThucHien)} Phút`
                  : "Chưa xác định"}
                {`)`}
              </label>
            </div>
          ))}
        </div>
      </Dialog>
      {isVisible && (
          <div className="overlay">
              {isVisible && ( // Có thể bỏ một trong hai điều kiện isVisible này nếu isVisible đã bao bọc
                  <div className="addP_supply">
                      <div className="information_title">
                          <div>
                              {/* Luôn hiển thị "Thêm khách hàng" */}
                              <h3>Thêm khách hàng</h3> 
                          </div>
                          <div>
                              <Button
                                  icon="pi pi-times text-xl"
                                  onClick={() => {
                                      setIsVisible(false);
                                      handleClearForm(); // Đóng form và reset dữ liệu
                                  }}
                              ></Button>
                          </div>
                      </div>
                      <div className="information_supply">
                          <form className="formInfor">
                              <div className="form_parameter">
                                  <h5>Thông tin thông số</h5>
                                  <div className="column">
                                      <div className="infor_text">
                                          <div className="pro">
                                              <label>Mã khách hàng:</label>
                                              <InputText
                                                  type="text"
                                                  // Luôn hiển thị rỗng cho form thêm mới
                                                  value={selectedCustomer?.MaKhachHang ?? ""} 
                                                  readOnly
                                                  placeholder="Mã sinh tự động..."
                                              />
                                          </div>

                                          <div className="pro">
                                              <label>Tên khách hàng</label>
                                              <InputText
                                                  placeholder="Tên khách hàng"
                                                  type="text"
                                                  value={selectedCustomer?.TenKhachHang ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, TenKhachHang: e.target.value })}
                                              />
                                          </div>
                                          <div className="pro">
                                              <label>Email</label>
                                              <InputText
                                                  type="text"
                                                  value={selectedCustomer?.Email ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, Email: e.target.value })}
                                                  id="email" // Thay đổi id nếu trùng lặp
                                              />
                                          </div>
                                          <div className="pro">
                                              <label>Địa chỉ</label>
                                              <InputText
                                                  type="text"
                                                  value={selectedCustomer?.DiaChi ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, DiaChi: e.target.value })}
                                                  id="diachi" // Thay đổi id nếu trùng lặp
                                              />
                                          </div>
                                          <div className="pro">
                                              <label>Khu vực</label>
                                              <InputText
                                                  type="text"
                                                  value={selectedCustomer?.KhuVuc ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, KhuVuc: e.target.value })}
                                                  id="khuvuc" // Thay đổi id nếu trùng lặp
                                              />
                                          </div>
                                      </div>
                                      <div className="infor_number">
                                          <div className="pro">
                                              <label>Phường Xã</label>
                                              <InputText
                                                  id="phuongxa" // Thay đổi id nếu trùng lặp
                                                  type="text"
                                                  value={selectedCustomer?.PhuongXa ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, PhuongXa: e.target.value })}
                                              />
                                          </div>
                                          <div className="pro">
                                              <label>Điện thoại</label>
                                              <InputText
                                                  id="sdt" // Thay đổi id nếu trùng lặp
                                                  type="text"
                                                  value={selectedCustomer?.SDT ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, SDT: e.target.value })}
                                              />
                                          </div>
                                          <div className="pro">
                                              <label>Mã số thuế</label>
                                              <InputText
                                                  placeholder="0"
                                                  id="masothue" // Thay đổi id nếu trùng lặp
                                                  type="text"
                                                  value={selectedCustomer?.MaSoThue ?? ""}
                                                  onChange={(e) => setSelectedCustomer({ ...selectedCustomer, MaSoThue: e.target.value })}
                                              />
                                          </div>

                                      </div>
                                  </div>
                              </div>
                              <div className="form_desc">
                                  <h5>Thông tin chi tiết</h5>
                                  <div className="columns">
                                      <div className="panelGhiChu">
                                          <label>Ghi chú</label>
                                          <textarea
                                              placeholder="Ghi chú thông tin khách hàng"
                                              value={selectedCustomer?.GhiChu ?? ""}
                                              onChange={(e) => setSelectedCustomer({ ...selectedCustomer, GhiChu: e.target.value })}
                                          />
                                      </div>
                                  </div>
                              </div>
                          </form>
                          <div className="buttonCustomer">
                              <Button
                                  label="Lưu"
                                  icon="pi pi-save"
                                  onClick={handleSaveCustomer} // Hàm này sẽ xử lý logic thêm khách hàng
                              />
                              {/* Bỏ các nút "Chỉnh sửa" và "Hủy bỏ" (delete) */}
                              {/* <Button
                                  label="Chỉnh sửa"
                                  icon="pi pi-save"
                                  onClick={handleUpdateCustomer}
                              /> */}
                              <Button
                                  label="Bỏ qua"
                                  icon="pi pi-ban"
                                  className="grayyButton"
                                  onClick={() => {
                                      setIsVisible(false);
                                      handleClearForm(); // Đóng form và reset dữ liệu
                                  }}
                              />
                              {/* <Button
                                  label="Hủy bỏ"
                                  icon="pi pi-save"
                                  onClick={handleDeleteCustomer}
                                  disabled={!MaKhachHang}
                              /> */}
                          </div>
                      </div>
                  </div>
              )}
          </div>
      )}      

      {/* --- DIALOG XEM CHI TIẾT LỊCH HẸN (đã có từ trước) --- */}
      <Dialog
        header="Chi tiết lịch hẹn"
        visible={displayAppointmentDetailDialog}
        style={{ width: "50vw" }}
        onHide={() => setDisplayAppointmentDetailDialog(false)}
        modal
      >
        {appointmentDetails ? (
          <div>
            <p>
              <strong>Mã lịch hẹn:</strong> {appointmentDetails.MaLichHen}
            </p>
            <p>
              <strong>Khách hàng:</strong> {appointmentDetails.TenKhachHang}
            </p>
            <p>
              <strong>SĐT:</strong> {appointmentDetails.SDT}
            </p>
            <p>
              <strong>Ngày hẹn:</strong>{" "}
              {moment(appointmentDetails.NgayHen).format("DD/MM/YYYY")}
            </p>
            <p>
              <strong>Giờ hẹn:</strong> {appointmentDetails.GioHen}
            </p>
            <p>
              <strong>Trạng thái:</strong> {appointmentDetails.TrangThai}
            </p>
            <p>
              <strong>Ghi chú:</strong> {appointmentDetails.GhiChu}
            </p>
            <h4>Chi tiết dịch vụ:</h4>
            <ul>
              {appointmentDetails.ChiTiet.map((detail, index) => (
                <li key={index}>
                  {detail.TenDichVu} - NV: {detail.TenNhanVien} - Phòng:{" "}
                  {detail.TenPhong} - Giường: {detail.TenGiuong} (
                  {detail.ThoiGianBatDau} - {detail.ThoiGianKetThuc})
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ProgressSpinner
            style={{ width: "50px", height: "50px" }}
            strokeWidth="8"
            animationDuration=".5s"
          />
        )}
      </Dialog>
    </div>
  );
}
