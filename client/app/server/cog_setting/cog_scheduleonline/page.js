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
    <div className="Cog_Schedule_Online">
      <h2>Đặt lịch online</h2>
      <div className="buttonDetail">
        <div className="leftDetail">
          <div className="iconLink">
            <img
              src="https://cdn.pixabay.com/photo/2022/01/11/21/48/link-6931554_1280.png"
              width={"30px"}
            ></img>
          </div>
          <div className="infoDetail">
            <p>Khách hàng tạo lịch hẹn và gửi thông tin về màn hình thu ngân</p>
            <p>
              Link đặt lịch online: <a href="#"></a>
            </p>
          </div>
        </div>

        <div className="rightDetail">
          <div className="buttonDetail">
            <Button
              onClick={() => {
                setIsVisible(true);
              }}
            >
              Chi tiết
            </Button>
          </div>
        </div>
      </div>
      <div className="imgMar">
        <img src="/Dai Tap, Khoai Chau, Hung Yen.png"></img>
      </div>

      {isVisible && (
        <div className="overlay">
          {isVisible && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
            >
              <div className="Detail">
                <div className="information_title">
                  <div>
                    <h3>Thiết lập trang đặt lịch</h3>
                  </div>
                  <div>
                    <Button
                      icon="pi pi-times text-xl"
                      onClick={() => {
                        setIsVisible(false);
                      }}
                    ></Button>
                  </div>
                </div>{" "}
                <div className="content">
                  <div className="linkSche">
                    <p>Link đặt lịch</p>
                    <span>
                      <a href="http://localhost:3001/client/calenderOrder">
                        http://localhost:3001/client/calenderOrder
                      </a>
                    </span>
                  </div>
                  <div className="timereceive">
                    <div className="form-section">
                      <h4 className="section-title">Thời gian nhận khách</h4>
                      <div className="form-group">
                        <label className="form-label">
                          <Checkbox inputId="homeService" />
                          <label
                            htmlFor="homeService"
                            style={{ marginLeft: "8px" }}
                          >
                            Nhận làm tại nhà
                          </label>
                        </label>
                      </div>

                      <div className="form-group time-range">
                        <label className="form-label">
                          Khung giờ nhận khách
                        </label>
                        <div className="form-time-inputs">
                          <InputText
                            type="time"
                            value="09:00"
                            className="form-input"
                          />
                          <span className="form-time-divider">đến</span>
                          <InputText
                            type="time"
                            value="21:00"
                            className="form-input"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Mỗi khung giờ hẹn</label>
                        <Dropdown
                          value="60 phút"
                          options={["30 phút", "60 phút", "90 phút"]}
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">
                          Tối đa mỗi khung giờ
                        </label>
                        <InputText placeholder="0" className="form-input" />
                      </div>

                      <div className="form-group">
                        <label className="form-label">
                          Ngày không nhận khách
                        </label>
                        <InputText
                          placeholder="Nhập ngày không nhận khách"
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="but">
                    <Button> Thiết lập trang đặt lịch</Button>
                    <Button> Khôi phục về mặc định</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
