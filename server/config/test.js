const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost', // hoặc IP máy chủ MySQL
    user: 'root', // tài khoản MySQL
    password: '123456a@', // mật khẩu MySQL
    database: 'SpaTriLieuDongYHaoNguyen', // tên database cần kết nối
    port: 3307, // CẦN THÊM DÒNG NÀY
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Kết nối thất bại:', err.message);
    } else {
        console.log('✅ Kết nối thành công!');
    }
    connection.end(); // Đóng kết nối sau khi kiểm tra
});
