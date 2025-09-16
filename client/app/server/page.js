"use client";
import Link from "next/link";
import { Avatar } from "primereact/avatar";
import React, { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Menubar } from "primereact/menubar";
import { Dropdown } from "primereact/dropdown";
import { Chart } from "primereact/chart";
// Hàm con hiển thị lịch hẹn
const LichHen = ({ lichHenList }) => {
  const hasLich = lichHenList && lichHenList.length > 0;

  return (
<div className="lich-hen-wrapper">
      <div className="lich-hen-header">
        <div className="notification-title">
          LỊCH HẸN CHƯA TỚI {hasLich ? `(${lichHenList.length})` : ''}
        </div>
         <a href="#" className="xem-chi-tiet">Chi tiết</a>
      </div>

      {hasLich ? (
        <div className="lich-hen-list">
          {lichHenList.map((lich, index) => (
            <div key={index} className="lich-item">
              <div className="lich-item-left">
                <p className="khach-hang">{lich.khachHang}</p>
                <p className="dich-vu">{lich.dichVu}</p>
                <p className="trang-thai">{lich.trangThai}</p>
              </div>
              <div className="gio">{lich.gio}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="lich-hen-empty">
          <div className="icon">📅</div>
          <p>Hôm nay chưa có lịch hẹn nào.</p>
          <a href="#" className="them-lich-hen">Thêm lịch hẹn</a>
        </div>
      )}
    </div>  );
};
export default function AdminPage() {
  const [chartData, setChartData] = useState(null);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState({ moi: 0, cu: 0, le: 0 });
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [incomeExpenseChartData, setIncomeExpenseChartData] = useState({});
  const [incomeExpenseChartOptions, setIncomeExpenseChartOptions] = useState(
    {}
  );
  /////////////////////////////////////////////////////// KHÁCH MỚI - LẺ - CŨ ///////////////////////////////////////////////////////

  //#region KHÁCH MỚI - LẺ CŨ
  useEffect(() => {
    // Giả lập API fetch (bạn thay thế đoạn này bằng fetch thật)
    const fetchData = async () => {
      // Dữ liệu mẫu
      const mockData = {
        moi: 3,
        cu: 5,
        le: 2,
      };
      const tong = mockData.moi + mockData.cu + mockData.le;
      setCounts(mockData);
      setTotal(tong);
      setChartData({
        labels: ["Khách mới", "Khách cũ", "Khách lẻ"],
        datasets: [
          {
            data: [mockData.moi, mockData.cu, mockData.le],
            backgroundColor: ["#7B5A25", "#7d6038", "#a1804d"], // xanh lá, xanh dương, vàng
            hoverBackgroundColor: ["#7B5A25", "#7d6038", "#FFD54F"],
          },
        ],
      });
    };

    fetchData();
  }, []);
  //#endregion

  /////////////////////////////////////////////////////// THU - CHI ///////////////////////////////////////////////////////
  const [barData, setBarData] = useState({});
  const [barOptions, setBarOptions] = useState({});

  // 🔁 Giả lập API
  useEffect(() => {
    // Gọi API hoặc viết logic tính toán ở đây
    const fakeAPIIncome = 160000000;
    const fakeAPIExpense = 46000000;

    setTotalIncome(fakeAPIIncome);
    setTotalExpense(fakeAPIExpense);
  }, []);

  // 🎨 Cập nhật dữ liệu biểu đồ
  useEffect(() => {
    setBarData({
      labels: ["Thu", "Chi"],
      datasets: [
        {
          label: "VNĐ",
          backgroundColor: ["#A1804D", "#7A5C32"], // xanh lá, đỏ
          data: [totalIncome, totalExpense],
          barThickness: 50,
        },
      ],
    });

    setBarOptions({
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 50000, // chỉnh bước nếu cần
          },
          grid: {
            display: true,
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    });
  }, [totalIncome, totalExpense]);

  //#region THEO LƯỢNG KHÁCH
  const viewModeOptions = {
    today: ["hour"],
    yesterday: ["hour"],
    last7days: ["hour", "day", "weekday"],
    thisMonth: ["hour", "day", "weekday"],
    lastMonth: ["hour", "day", "weekday"],
  };
  const timeOptions = [
    { label: "Hôm nay", value: "today" },
    { label: "Hôm qua", value: "yesterday" },
    { label: "7 ngày qua", value: "last7days" },
    { label: "Tháng này", value: "thisMonth" },
    { label: "Tháng trước", value: "lastMonth" },
  ];
  const getViewModeLabel = (mode) => {
    switch (mode) {
      case "hour":
        return "Theo giờ";
      case "day":
        return "Theo ngày";
      case "weekday":
        return "Theo thứ";
      default:
        return "";
    }
  };

  const [timeRange, setTimeRange] = useState("today");
  const [viewMode, setViewMode] = useState("hour");
  const [barChartData, setBarChartData] = useState({});
  const [barChartOptions, setBarChartOptions] = useState({});

  useEffect(() => {
    const now = new Date();

    const dummyDataGenerator = (length, max) =>
      Array(length)
        .fill(0)
        .map(() => Math.floor(Math.random() * max));

    let labels = [];
    let data = [];

    if (viewMode === "hour") {
      labels = Array.from({ length: 24 }, (_, i) => `${i}:00`);
      data = dummyDataGenerator(24, 20);
    } else if (viewMode === "day") {
      if (timeRange === "last7days") {
        labels = Array.from({ length: 7 }, (_, i) => {
          const d = new Date();
          d.setDate(now.getDate() - (6 - i));
          return d.toLocaleDateString();
        });
        data = dummyDataGenerator(7, 40);
      } else if (timeRange === "thisMonth" || timeRange === "lastMonth") {
        const daysInMonth = new Date(
          now.getFullYear(),
          timeRange === "thisMonth" ? now.getMonth() + 1 : now.getMonth(),
          0
        ).getDate();

        labels = Array.from({ length: daysInMonth }, (_, i) => `Ngày ${i + 1}`);
        data = dummyDataGenerator(daysInMonth, 50);
      }
    } else if (viewMode === "weekday") {
      labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
      data = dummyDataGenerator(7, 35);
    }

    setBarChartData({
      labels,
      datasets: [
        {
          label: `Lượt khách (${
            viewMode === "hour"
              ? "theo giờ"
              : viewMode === "day"
              ? "theo ngày"
              : "theo thứ"
          })`,
          data,
          backgroundColor: "#A1804D",
        },
      ],
    });

    setBarChartOptions({
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
      },
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    });
  }, [timeRange, viewMode]);

  //#endregion
  //#region DOANH THU THUẦN

  const validRevenueModes = {
    today: ["hour"],
    yesterday: ["hour"],
    last7days: ["hour", "day", "weekday"],
    thisMonth: ["hour", "day", "weekday"],
    lastMonth: ["hour", "day", "weekday"],
  };

  const [revenueTimeRange, setRevenueTimeRange] = useState("today");
  const [revenueViewMode, setRevenueViewMode] = useState("hour");
  const [revenueData, setRevenueData] = useState({});
  const [revenueOptions, setRevenueOptions] = useState({});

  useEffect(() => {
    // Đảm bảo mode hiện tại hợp lệ với timeRange
    if (!validRevenueModes[revenueTimeRange].includes(revenueViewMode)) {
      setRevenueViewMode(validRevenueModes[revenueTimeRange][0]);
    }
  }, [revenueTimeRange]);

  useEffect(() => {
    const today = new Date();
    let labels = [];
    let invoiceData = [];
    let returnData = [];

    const random = (min, max) =>
      Math.floor(Math.random() * (max - min + 1)) + min;

    if (revenueViewMode === "hour") {
      labels = Array.from({ length: 24 }, (_, i) => `${i}:00`);
      invoiceData = Array.from({ length: 24 }, () => random(100, 500));
      returnData = Array.from({ length: 24 }, () =>
        random(0, 1) ? -random(50, 150) : 0
      );
    } else if (revenueViewMode === "day") {
      let totalDays = 0;
      if (revenueTimeRange === "last7days") totalDays = 7;
      if (revenueTimeRange === "thisMonth") totalDays = today.getDate();
      if (revenueTimeRange === "lastMonth") {
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        totalDays = lastMonth.getDate();
      }

      labels = Array.from({ length: totalDays }, (_, i) => `Ngày ${i + 1}`);
      invoiceData = Array.from({ length: totalDays }, () => random(1000, 3000));
      returnData = Array.from({ length: totalDays }, () =>
        random(0, 1) ? -random(300, 1000) : 0
      );
    } else if (revenueViewMode === "weekday") {
      labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
      invoiceData = Array.from({ length: 7 }, () => random(1000, 4000));
      returnData = Array.from({ length: 7 }, () =>
        random(0, 1) ? -random(200, 800) : 0
      );
    }

    setRevenueData({
      labels,
      datasets: [
        {
          label: "Hóa đơn",
          data: invoiceData,
          backgroundColor: "#A1804D",
        },
        {
          label: "Trả hàng",
          data: returnData,
          backgroundColor: "#7A5C32",
        },
      ],
    });

    setRevenueOptions({
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
        tooltip: {
          callbacks: {
            label: function (ctx) {
              const val = ctx.raw;
              return `${ctx.dataset.label}: ${val < 0 ? "-" : ""}${Math.abs(
                val
              ).toLocaleString("vi-VN")} đ`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function (value) {
              return value.toLocaleString("vi-VN") + " đ";
            },
          },
        },
      },
    });
  }, [revenueTimeRange, revenueViewMode]);

  const getRevenueViewModeLabel = (mode) => {
    switch (mode) {
      case "hour":
        return "Theo giờ";
      case "day":
        return "Theo ngày";
      case "weekday":
        return "Theo thứ";
      default:
        return "";
    }
  };

  //#endregion
  




//#endregion
  //#region CÁC HOẠT ĐỘNG GẦN ĐÂY
  const activities = [
    {
        user: "trinhlagiatrinhtun",
        value: "1,800,000",
        time: "vài giây trước",
    },
    {
        user: "Mai Hương",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "Hoàng Long",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "trinhlagiatrinhtun",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "trinhlagiatrinhtun",
        value: "1,800,000",
        time: "vài giây trước",
    },
    {
        user: "Mai Hương",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "Hoàng Long",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "trinhlagiatrinhtun",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "trinhlagiatrinhtun",
        value: "1,800,000",
        time: "vài giây trước",
    },
    {
        user: "Mai Hương",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "Hoàng Long",
        value: "0",
        time: "vài giây trước",
    },
    {
        user: "trinhlagiatrinhtun",
        value: "0",
        time: "vài giây trước",
    },
];
//#endregion 


//#region LỊCH HẸN
// Biến dữ liệu lịch hẹn khai báo tại đây
  const lichHenList = [
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Duỗi tóc nữ ngắn',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Chấm chân tóc',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Duỗi tóc nữ ngắn',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Chấm chân tóc',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Duỗi tóc nữ ngắn',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Chấm chân tóc',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Duỗi tóc nữ ngắn',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
    {
      khachHang: 'Khách lẻ',
      dichVu: 'Chấm chân tóc',
      trangThai: 'Chưa xếp nhân viên',
      gio: '22:50',
    },
  ];
//#endregion 
const [topTimeRange, setTopTimeRange] = useState("today");
const [topType, setTopType] = useState("product"); // 'product' hoặc 'service'
const [topStatMode, setTopStatMode] = useState("quantity"); // 'quantity' hoặc 'revenue'

const [topData, setTopData] = useState({});
const [topOptions, setTopOptions] = useState({});


useEffect(() => {
  const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const names = topType === "product"
    ? ["Áo", "Quần", "Giày", "Mũ", "Váy", "Túi", "Kính", "Đồng hồ", "Thắt lưng", "Áo khoác"]
    : ["Cắt tóc", "Gội đầu", "Massage", "Spa", "Nail", "Trang điểm", "Xăm nghệ thuật", "Tẩy da", "Tư vấn", "Chăm sóc da"];

  const values = names.map(() =>
    topStatMode === "quantity"
      ? random(10, 100) // số lượng
      : random(500000, 5000000) // doanh thu
  );

  setTopData({
    labels: names,
    datasets: [
      {
        label: topStatMode === "quantity" ? "Số lượng bán" : "Doanh thu",
        data: values,
        backgroundColor: "#A1804D",
      },
    ],
  });

  setTopOptions({
    indexAxis: "y", // biểu đồ cột ngang
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const val = ctx.raw;
            return topStatMode === "quantity"
              ? `${val} lượt`
              : `${val.toLocaleString("vi-VN")} đ`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return topStatMode === "quantity"
              ? `${value}`
              : value.toLocaleString("vi-VN") + " đ";
          },
        },
      },
    },
  });
}, [topTimeRange, topType, topStatMode]);

//#endregion

  //#endregion
  return (
    <div className="AdminPage">
      <div className="adminPageLeft">
        <div className="left one">
          <div
            className="customer_today"
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "500px",
            }}
          >
            <div
              className="custome title"
              style={{ fontSize: "14px", fontWeight: "bold" }}
            >
              KHÁCH HÀNG HÔM NAY
            </div>
            <div
              className="custome number"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "1rem",
              }}
            >
              <i className="pi pi-user" style={{ fontSize: "24px" }}></i>
              <div
                className="count"
                style={{ fontSize: "24px", fontWeight: "bold" }}
              >
                {total}
              </div>
              <div>lượt khách</div>
            </div>

            <div
              className="custome detailNumber"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "0.5rem",
              }}
            >
              <div
                className="displayNumber"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div className="customer new">
                  <div
                    className="dotspan"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span
                      className="dot"
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        backgroundColor: "#4CAF50",
                      }}
                    ></span>
                    <span>Khách mới</span>
                  </div>
                  <div className="detailNumber">{counts.moi} lượt</div>
                </div>
                <div className="customer old">
                  <div
                    className="dotspan"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span
                      className="dot"
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        backgroundColor: "#2196F3",
                      }}
                    ></span>
                    <span>Khách cũ quay lại</span>
                  </div>
                  <div className="detailNumber">{counts.cu} lượt</div>
                </div>
                <div className="customer retail">
                  <div
                    className="dotspan"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span
                      className="dot"
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        backgroundColor: "#FFC107",
                      }}
                    ></span>
                    <span>Khách lẻ</span>
                  </div>
                  <div className="detailNumber">{counts.le} lượt</div>
                </div>
              </div>

              <div className="displayChart" style={{ width: "120px" }}>
                {chartData && (
                  <Chart
                    type="pie"
                    data={chartData}
                    options={{ plugins: { legend: { display: false } } }}
                  />
                )}
              </div>
            </div>
          </div>{" "}
          <div className="incomes-expences_today">
            <div className="incomes-expence title">
              THU - CHI HÔM NAY
              <a href="#">Chi tiết</a>
            </div>

            <div className="incomes-expence number">
              <div className="pi pi-dollar"></div>
              <div className="count">{totalIncome - totalExpense}</div>
              <div>VND</div>
            </div>

            <div className="incomes-expence detailNumber">
              <div className="displayNumber">
                <div className="in_ex incomes">
                  <div className="dotspan">
                    <span
                      className="dot"
                      style={{ background: "#2ecc71" }}
                    ></span>
                    <span>Tổng thu</span>
                  </div>
                  <div className="detailNumber">
                    {totalIncome.toLocaleString()} VND
                  </div>
                </div>
                <div className="in_ex expence">
                  <div className="dotspan">
                    <span
                      className="dot"
                      style={{ background: "#e74c3c" }}
                    ></span>
                    <span>Tổng chi</span>
                  </div>
                  <div className="detailNumber">
                    {totalExpense.toLocaleString()} VND
                  </div>
                </div>
              </div>

              <div
                className="displayChart"
                style={{ width: "200px", height: "200px" }}
              >
                <Chart type="bar" data={barData} options={barOptions} />
              </div>
            </div>
          </div>
        </div>
        <div className="banner">
          <img src="/biabanner.png"></img>
        </div>
        <div className="left two">
          <div className="two_header">
            <h3>
              Lượng khách (
              {viewMode === "hour"
                ? "theo giờ"
                : viewMode === "day"
                ? "theo ngày"
                : "theo thứ"}
              )
            </h3>

            <div style={{ display: "flex", gap: "10px" }}>
              <Dropdown
                value={timeRange}
                options={timeOptions}
                onChange={(e) => setTimeRange(e.value)}
                placeholder="Chọn thời gian"
                className="droptime"
              />
              <Dropdown
                value={viewMode}
                options={viewModeOptions[timeRange].map((mode) => ({
                  label: getViewModeLabel(mode),
                  value: mode,
                }))}
                onChange={(e) => setViewMode(e.value)}
                placeholder="Chọn kiểu hiển thị"
              />
            </div>
          </div>

          <div
            style={{ width: "100%", height: "400px", marginTop: "20px" }}
            className="timeCus"
          >
            <Chart type="bar" data={barChartData} options={barChartOptions} />
          </div>
        </div>
        <div className="left four">
          <div className="four_header">
            <h3>
              Doanh thu thuần ({getRevenueViewModeLabel(revenueViewMode)})
            </h3>
            <div style={{ display: "flex", gap: "10px" }}>
              <Dropdown
                value={revenueTimeRange}
                options={timeOptions}
                onChange={(e) => setRevenueTimeRange(e.value)}
                className="droptime"
              />

              <Dropdown
                value={revenueViewMode}
                options={validRevenueModes[revenueTimeRange].map((mode) => ({
                  label: getRevenueViewModeLabel(mode),
                  value: mode,
                }))}
                onChange={(e) => setRevenueViewMode(e.value)}
                className="dropviewmode"
              />
            </div>
          </div>

          <div
            style={{ width: "100%", height: "400px", marginTop: "20px" }}
            className="timeCus"
          >
            <Chart type="bar" data={revenueData} options={revenueOptions} />
          </div>
        </div>

        <div className="left five">
          <div className="five_header">
            <div style={{ display: "flex",alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
    <h3>
      Top 10 bán chạy (
      {topType === "product" ? "Sản phẩm" : "Dịch vụ"} -{" "}
      {topStatMode === "quantity" ? "Số lượng" : "Doanh thu"})
    </h3>

    <Dropdown
      value={topStatMode}
      options={[
        { label: "Số lượng", value: "quantity" },
        { label: "Doanh thu", value: "revenue" },
      ]}
      onChange={(e) => setTopStatMode(e.value)}
      className="dropviewmode"
    />
  </div>

  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
    <Dropdown
      value={topTimeRange}
      options={timeOptions}
      onChange={(e) => setTopTimeRange(e.value)}
      className="droptime"
    />
   
    <Dropdown
      value={topType}
      options={[
        { label: "Sản phẩm", value: "product" },
        { label: "Dịch vụ", value: "service" },
      ]}
      onChange={(e) => setTopType(e.value)}
      className="dropviewmode"
    />
  </div>
          </div>

          <div
            style={{ width: "100%", height: "400px", marginTop: "20px" }}
            className="timeCus"
          >
            <Chart type="bar" data={topData} options={topOptions} />
          </div>
        </div>
      </div>
      <div className="adminPageRight">
        <div className="notification-box">
            <div className="notification-title">THÔNG BÁO</div>
            <div className="notification-item">
                <Avatar label="👤" shape="circle" className="icon orange" />
                <span>
                    Có <a className="blue-link">0 khách hàng</a> đang còn <a className="blue-link">nợ</a>
                </span>
            </div>

            <div className="notification-item">
                <Avatar label="❗" shape="circle" className="icon red" />
                <span>
                    Có <a className="blue-link">12 hàng hóa vượt</a> định mức tồn
                </span>
            </div>
        </div>
        <div className="schedule-box">
          <div className="p-6">
          <LichHen lichHenList={lichHenList} />
    </div>
        </div>
<div className="activity-box">
            <div className="activity-title">CÁC HOẠT ĐỘNG GẦN ĐÂY</div>
            <div className="activity-scroll">
                {activities.map((activity, idx) => (
                    <div className="activity-item" key={idx}>
                        <div className="activity-icon">
                            <span className="arrow-icon">⟳</span>
                            {idx !== activities.length - 1 && <div className="line"></div>}
                        </div>
                        <div className="activity-content">
                            <span>
                                <a href={`/account/${activity.user}`} className="blue-link">
                                    {activity.user}
                                </a>{" "}
                                vừa{" "}
                                <a href="/nhap-hang" className="blue-link">
                                    nhập hàng
                                </a>{" "}
                                với giá trị <strong>{activity.value}</strong>
                            </span>
                            <div className="activity-time">{activity.time}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
              </div>
    </div>
  );
}
