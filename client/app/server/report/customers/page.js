"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { Chart } from 'primereact/chart';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { addLocale } from 'primereact/api';
import axios from 'axios'; // Import axios


const HomePage = () => { // Đã bỏ : React.FC để phù hợp hơn với JS
  const [displayType, setDisplayType] = useState('report'); // 'chart' | 'report'
  const [reportType, setReportType] = useState('sales'); // 'sales' | 'profit' | 'debt' | 'customerSales'
  const [timeRange, setTimeRange] = useState('thisWeek');
  const [customStartDate, setCustomStartDate] = useState(null); // Date | null
  const [customEndDate, setCustomEndDate] = useState(null); // Date | null
  const [reportData, setReportData] = useState([]); // ReportData[]
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // string | null

  // Ref cho Toast nếu bạn muốn dùng PrimeReact Toast Notifications
  // const toast = useRef(null);

  // Thêm PrimeReact locale cho tiếng Việt
  useEffect(() => {
    addLocale('vi', {
        firstDayOfWeek: 1,
        dayNames: ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'],
        dayNamesShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        dayNamesMin: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        monthNames: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
        monthNamesShort: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        today: 'Hôm nay',
        clear: 'Xóa',
        weekHeader: 'Tuần'
    });
  }, []);


  const timeRangeOptions = [
    { label: 'Tuần này', value: 'thisWeek' },
    { label: 'Tháng này', value: 'thisMonth' },
    { label: 'Năm nay', value: 'thisYear' },
    { label: 'Lựa chọn khác', value: 'custom' },
  ];

  // 🟢 GỌI API LẤY DỮ LIỆU BÁO CÁO (Áp dụng phong cách axios của bạn)
  const fetchReportData = async () => {
    setLoading(true);
    setError(null); // Clear previous errors
    try {
      const payload = { reportType, displayType, timeRange };

      if (timeRange === 'custom') {
        if (!customStartDate || !customEndDate) {
          setError('Vui lòng chọn đầy đủ ngày bắt đầu và kết thúc cho khoảng thời gian tùy chỉnh.');
          setReportData([]); // Clear data if custom dates are not set
          setLoading(false);
          return;
        }
        // Chuyển Date object thành ISO string để gửi lên backend
        payload.customStartDate = customStartDate.toISOString();
        payload.customEndDate = customEndDate.toISOString();
      }

      const response = await axios.post('http://localhost:3000/api/report', payload);
      
      // Kiểm tra cấu trúc data của bạn: response.data.data
      if (response.data && Array.isArray(response.data)) {
        console.log("Dữ liệu từ API:", response.data);
        setReportData(response.data); // Backend trả về trực tiếp array, không có .data lồng nữa
      } else {
        console.warn("API response.data is not an array:", response.data);
        setReportData([]);
      }
      
    } catch (err) {
      console.error('Lỗi khi lấy dữ liệu báo cáo:', err);
      // Kiểm tra lỗi từ Axios
      if (axios.isAxiosError(err) && err.response) {
        setError(`Không thể tải dữ liệu báo cáo: ${err.response.data.message || err.message}`);
      } else {
        setError(`Không thể tải dữ liệu báo cáo: ${err.message || 'Lỗi không xác định'}`);
      }
      setReportData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Chỉ fetch khi custom dates được chọn nếu timeRange là 'custom'
    if (timeRange === 'custom' && (!customStartDate || !customEndDate)) {
      setReportData([]); // Clear old data
      setError(null); // Clear errors from previous fetches if any
      return; // Do not fetch if custom dates are incomplete
    }
    fetchReportData();
  }, [reportType, timeRange, displayType, customStartDate, customEndDate]);


  const renderReportTable = () => {
    if (loading) {
      return <p>Đang tải dữ liệu...</p>;
    }
    if (error) {
      return <p className="error-message">{error}</p>;
    }
    if (reportData.length === 0) {
      return <p>Không có dữ liệu để hiển thị cho loại báo cáo và thời gian đã chọn.</p>;
    }

    let headers = [];
    let rows = [];

    if (reportType === 'sales') {
      headers = ['Mã KH', 'Tên Khách hàng', 'Tổng tiền hàng', 'Tổng Giảm giá', 'Doanh thu thuần'];
      rows = reportData.map((row, rowIndex) => (
        <tr key={rowIndex}>
          <td>{row.MaKhachHang}</td>
          <td>{row.TenKhachHang}</td>
          <td>{row.TongTienHang?.toLocaleString('vi-VN')}</td>
          <td>{row.TongGiamGia?.toLocaleString('vi-VN')}</td>
          <td>{row.DoanhThuThuan?.toLocaleString('vi-VN')}</td>
        </tr>
      ));
    } else if (reportType === 'profit') {
      headers = ['Mã KH', 'Tên Khách hàng', 'Tổng tiền hàng', 'Giảm giá', 'Doanh thu', 'Giá trị trả', 'Doanh thu thuần', 'Tổng giá vốn', 'Lợi nhuận gộp'];
      rows = reportData.map((row, rowIndex) => (
        <tr key={rowIndex}>
          <td>{row.MaKhachHang}</td>
          <td>{row.TenKhachHang}</td>
          <td>{row.TongTienHang?.toLocaleString('vi-VN')}</td>
          <td>{row.GiamGia?.toLocaleString('vi-VN')}</td>
          <td>{row.DoanhThu?.toLocaleString('vi-VN')}</td>
          <td>{row.GiaTriTra?.toLocaleString('vi-VN')}</td>
          <td>{row.DoanhThuThuan?.toLocaleString('vi-VN')}</td>
          <td>{row.TongGiaVon?.toLocaleString('vi-VN')}</td>
          <td>{row.LoiNhuanGop?.toLocaleString('vi-VN')}</td>
        </tr>
      ));
    } else if (reportType === 'debt') {
      headers = ['Mã KH', 'Tên Khách hàng', 'Nợ đầu kỳ', 'Ghi nợ', 'Ghi có', 'Nợ cuối kỳ'];
      rows = reportData.map((row, rowIndex) => (
        <tr key={rowIndex}>
          <td>{row.MaKhachHang}</td>
          <td>{row.TenKhachHang}</td>
          <td style={{ color: (row.NoDauKy || 0) > 0 ? 'red' : 'inherit' }}>
            {(row.NoDauKy || 0).toLocaleString('vi-VN')}
          </td>
          <td style={{ color: (row.GhiNo || 0) > 0 ? 'red' : 'inherit' }}>
            {(row.GhiNo || 0).toLocaleString('vi-VN')}
          </td>
          <td style={{ color: (row.GhiCo || 0) > 0 ? 'green' : 'inherit' }}>
            {(row.GhiCo || 0).toLocaleString('vi-VN')}
          </td>
          <td style={{ fontWeight: 'bold', color: (row.NoCuoiKyHienTai || 0) > 0 ? 'red' : 'green' }}>
            {(row.NoCuoiKyHienTai || 0).toLocaleString('vi-VN')}
          </td>
        </tr>
      ));
    } else if (reportType === 'customerSales') {
      headers = ['Mã KH', 'Tên Khách hàng', 'Mã SP', 'Tên Sản phẩm', 'Số lượng SP', 'Mã DV', 'Tên Dịch vụ', 'Số lượng DV'];
      rows = reportData.map((row, rowIndex) => (
        <tr key={rowIndex}>
          <td>{row.MaKhachHang}</td>
          <td>{row.TenKhachHang}</td>
          <td>{row.MaSanPham || 'N/A'}</td>
          <td>{row.TenSanPham || 'N/A'}</td>
          <td>{row.SoLuongMuaSP || 0}</td>
          <td>{row.MaDichVu || 'N/A'}</td>
          <td>{row.TenDichVu || 'N/A'}</td>
          <td>{row.SoLuongSuDungDV || 0}</td>
        </tr>
      ));
    }

    return (
      <div className="report-table-container">
        <table>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows}
          </tbody>
        </table>
      </div>
    );
  };

  const renderChart = () => {
    if (loading) {
      return <p>Đang tải dữ liệu...</p>;
    }
    if (error) {
      return <p className="error-message">{error}</p>;
    }
    if (reportData.length === 0) {
      return <p>Không có dữ liệu biểu đồ để hiển thị.</p>;
    }

    const labels = reportData.map(d => d.TenKhachHang);
    let dataValues = [];
    let chartLabel = '';

    if (reportType === 'sales') {
        dataValues = reportData.map(d => d.TongTienHang || 0);
        chartLabel = 'Tổng tiền hàng';
    } else if (reportType === 'profit') {
        dataValues = reportData.map(d => d.LoiNhuanGop || 0);
        chartLabel = 'Lợi nhuận gộp';
    } else if (reportType === 'debt') {
        dataValues = reportData.map(d => d.NoCuoiKyHienTai || 0);
        chartLabel = 'Nợ cuối kỳ';
    }
    // Đối với customerSales, biểu đồ sẽ phức tạp hơn vì có cả SP và DV,
    // nên tôi sẽ bỏ qua biểu đồ trực tiếp và yêu cầu xem bảng.
    if (reportType === 'customerSales') {
        return <p>Biểu đồ cho Khách hàng hiện không được hỗ trợ trực tiếp. Vui lòng xem bảng báo cáo.</p>
    }

    const chartData = {
      labels: labels,
      datasets: [
        {
          label: chartLabel,
          backgroundColor: '#42A5F5', // PrimeReact blue
          data: dataValues,
        },
      ],
    };

    const chartOptions = {
      indexAxis: 'y', // For horizontal bar chart, useful for many labels
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          labels: {
            fontColor: '#495057'
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#495057',
            callback: function(value) { // Format tiền VNĐ
              return value.toLocaleString('vi-VN');
            }
          },
          grid: {
            color: '#ebedef'
          }
        },
        y: {
          ticks: {
            color: '#495057'
          },
          grid: {
            color: '#ebedef'
          }
        }
      }
    };

    return (
      <div style={{ width: '100%', height: '400px' }}>
        <Chart type="bar" data={chartData} options={chartOptions} />
      </div>
    );
  };


  return (
    <div className="container">
      <aside className="sidebar">
        <h2>Báo cáo khách hàng</h2>

        <div className="section">
          <h3>Kiểu hiển thị</h3>
          <div className="p-field-radiobutton">
            <RadioButton inputId="displayType1" name="displayType" value="chart" onChange={(e) => setDisplayType(e.value)} checked={displayType === 'chart'} />
            <label htmlFor="displayType1">Biểu đồ</label>
          </div>
          <div className="p-field-radiobutton">
            <RadioButton inputId="displayType2" name="displayType" value="report" onChange={(e) => setDisplayType(e.value)} checked={displayType === 'report'} />
            <label htmlFor="displayType2">Báo cáo</label>
          </div>
        </div>

        <div className="section">
          <h3>Mối quan tâm</h3>
          <div className="p-field-radiobutton">
            <RadioButton inputId="reportType1" name="reportType" value="sales" onChange={(e) => setReportType(e.value)} checked={reportType === 'sales'} />
            <label htmlFor="reportType1">Bán hàng</label>
          </div>
          <div className="p-field-radiobutton">
            <RadioButton inputId="reportType2" name="reportType" value="profit" onChange={(e) => setReportType(e.value)} checked={reportType === 'profit'} />
            <label htmlFor="reportType2">Lợi nhuận</label>
          </div>
          <div className="p-field-radiobutton">
            <RadioButton inputId="reportType3" name="reportType" value="debt" onChange={(e) => setReportType(e.value)} checked={reportType === 'debt'} />
            <label htmlFor="reportType3">Công nợ</label>
          </div>
          <div className="p-field-radiobutton">
            <RadioButton inputId="reportType4" name="reportType" value="customerSales" onChange={(e) => setReportType(e.value)} checked={reportType === 'customerSales'} />
            <label htmlFor="reportType4">Hàng bán theo khách</label>
          </div>
        </div>

        <div className="section">
          <h3>Thời gian</h3>
          <Dropdown
            value={timeRange}
            options={timeRangeOptions}
            onChange={(e) => {
              setTimeRange(e.value);
              // Khi thay đổi sang custom, reset ngày để buộc người dùng chọn lại
              if (e.value !== 'custom') {
                setCustomStartDate(null);
                setCustomEndDate(null);
              }
            }}
            placeholder="Chọn thời gian"
            className="w-full"
          />
          {timeRange === 'custom' && (
            <div className="custom-date-selection">
              <label htmlFor="startDate">Từ ngày:</label>
              <Calendar id="startDate" value={customStartDate} onChange={(e) => setCustomStartDate(e.value)} dateFormat="dd/mm/yy" locale="vi" showIcon />
              <label htmlFor="endDate">Đến ngày:</label>
              <Calendar id="endDate" value={customEndDate} onChange={(e) => setCustomEndDate(e.value)} dateFormat="dd/mm/yy" locale="vi" showIcon />
            </div>
          )}
        </div>

        {reportType === 'debt' && displayType === 'report' && (
          <div className="section export-button-container">
            {/* Bạn có thể thêm logic xuất excel ở đây nếu muốn */}
            <Button label="Xuất tất cả" icon="pi pi-download" className="p-button-success" />
          </div>
        )}
      </aside>

      <main className="main-content">
        <h1>Báo cáo {
          reportType === 'sales' ? 'Top 10 khách hàng mua nhiều nhất' :
          reportType === 'profit' ? 'lợi nhuận theo khách hàng' :
          reportType === 'debt' ? 'công nợ theo khách hàng' :
          'hàng bán theo khách hàng'
        }</h1>
        <p className="report-info">Ngày lập: {new Date().toLocaleDateString('vi-VN')} {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
        <p className="report-info">
          Thời gian báo cáo: Từ {
            timeRange === 'custom' && customStartDate ? customStartDate.toLocaleDateString('vi-VN') :
            timeRange === 'thisWeek' ? 'đầu tuần này' :
            timeRange === 'thisMonth' ? 'đầu tháng này' :
            timeRange === 'thisYear' ? 'đầu năm nay' : 'Không xác định'
          } đến {
            timeRange === 'custom' && customEndDate ? customEndDate.toLocaleDateString('vi-VN') : 'hiện tại'
          }
        </p>
        <p className="report-info">Chi nhánh: Chi nhánh trung tâm</p>

        <div className="report-display-area">
          {displayType === 'chart' ? renderChart() : renderReportTable()}
        </div>
      </main>
    </div>
  );
};

export default HomePage;