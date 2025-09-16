"use client";
import { useRouter } from "next/navigation";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { Calendar } from "primereact/calendar";
import React, { useState, useEffect, useRef } from "react";
import { InputTextarea } from "primereact/inputtextarea";
import { InputNumber } from "primereact/inputnumber";

import { useSelector, useDispatch } from "react-redux";
import "@/styles/globals_admin.css"; // Import CSS riêng cho Admin
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { DataTable } from "primereact/datatable";
import { SplitButton } from "primereact/splitbutton";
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
export default function Cog_Schedule_Online() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="Cog_Schedule_Information">
      <h2>Thông tin cửa hàng</h2>
        <div class="form-grid">
        <div class="form-left">
            <div class="logo-box">
                <img src="/logo.png" alt="KiotViet logo" />
                <p><Button>Chọn ảnh đại diện</Button></p>
            </div>

            <div class="note">Lưu ý: Ảnh không vượt quá 5MB</div>
        </div>
        <div class="form-right">
            <div class="form-groups">
            <label for="expire">Hạn sử dụng</label>
            <InputText type="datetime-local" id="expire" value="2025-05-26T23:59"></InputText>
            </div>
            <div class="form-groups">
            <label for="store-name">Tên cửa hàng</label>
            <InputText id="store-name" type="text" class="p-inputtext" value="tundo" />
            </div>
            <div class="form-groups">
            <label for="phone">Điện thoại</label>
            <InputText id="phone" type="text" class="p-inputtext" value="+84987898778" />
            </div>
            <div class="form-groups">
            <label for="currency">Tiền tệ</label>
            <select id="currency" disabled>
                <option>Vietnamese dong</option>
            </select>
            </div>
            <div class="form-groups">
            <label for="address">Địa chỉ</label>
            <InputText id="address" type="text" class="p-inputtext" />
            </div>
            <div class="form-groups">
            <label for="area">Khu vực</label>
            <InputText id="area" type="text" class="p-inputtext" />
            </div>
            <div class="form-groups">
            <label for="province">Tỉnh/TP - Quận/...</label>
            <select id="province">
                <option selected>Chọn Tỉnh/TP - Quận/...</option>
            </select>
            </div>
            <div class="form-groups">
            <label for="ward">Phường/Xã</label>
            <select id="ward">
                <option selected>Chọn Phường/Xã</option>
            </select>
            </div>
            <div class="form-actions">
            <Button style="background: #00c853; color: white; padding: 10px 20px; border: none; border-radius: 4px;">
                <i class="pi pi-save"></i> Lưu
            </Button>
            </div>
        </div>
        </div>
    </div>
  );
}
