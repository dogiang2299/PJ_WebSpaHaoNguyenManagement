import Joi from "joi";
import { argon2d } from "argon2";
class loginNguoiDungRequest {
    constructor(data) {
        this.TenDangNhap = data.TenDangNhap;
        this.MatKhau = data.MatKhau;
        this.Email = data.Email;
    }

    static validate(data) {
        if (typeof data !== "object" || data === null) {
            throw new Error("Dữ liệu truyền vào validate() phải là một object hợp lệ.");
        }

        const schema = Joi.object({
            TenDangNhap: Joi.string().required()
                            .max(100)
                            .required()
                            .messages({
                                "string.empty": "Tên đăng nhập không được để trống.",
                                "string.max": "Tên đăng nhập tối đa 100 ký tự."
                            }),
            
            MatKhau: Joi.string().required()
                .max(100)
                .required()
                .messages({
                    "string.empty": "Mật khẩu không được để trống.",
                    "string.max": "Mật khẩu tối đa 100 ký tự."
                }),

            Email: Joi.string().required()
                .email()
                .max(100)
                .required()
                .messages({
                    "string.email": "Email không hợp lệ.",
                    "string.empty": "Email không được để trống.",
                    "string.max": "Email tối đa 100 ký tự."
                })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default loginNguoiDungRequest;
