// async function asyncHandler(fun) {
    
// }
const asyncHandler = (fun) => {
    return async(req, res, next)=> {
        try {
            await fun(req,res,next)
        } catch (error) {
            console.error("🔥 ERROR:", error);  
            return res.status(500).json({
                message: 'Internal Server Error hí hí lỗi nhé',
                error: process.env.NODE_ENV === 'development' ? error : undefined
// Nếu ứng dụng đang chạy ở chế độ phát triển (development), thì trả về error để hiển thị lỗi đầy đủ.
// Nếu chạy ở môi trường khác (ví dụ production), thì ẩn lỗi bằng cách gán undefined để tránh lộ thông tin nhạy cảm.
            })
        }
    }
}
export default asyncHandler;