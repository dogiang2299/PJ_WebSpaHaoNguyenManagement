"use client"
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { Button } from "primereact/button";
import Map from "./Map";

export default function Footer() {
    return (
      <footer className="footer">
        <div className="footer_cover">
          <div className="footer_">
              <p style={{fontWeight:"bold"}} className="boldSize">THÔNG TIN CÔNG TY</p>
              <div className="detailInformation">
                  <p>
                      SPA TRỊ LIỆU ĐÔNG Y HẢO NGUYỄN <br></br>
                  </p>
                  <p>
                      Số điện thoại: 0333709522 <br></br>
                  </p>
                  <p>
                      Liên hệ nhượng quyền: 0333709522 <br></br>
                  </p>
                  <p>
                      Địa chỉ: Khoái Châu, tỉnh Hưng Yên <br></br>
                  </p>
                  <p>
                      Email: lamchankhang6699522@gmail.com <br></br>
                  </p>
                  <p>
                      Website: https://hoamoctamanspa.vn <br></br>
                  </p>
              </div>
              <div className="internet">
                  <p style={{ fontWeight: "bold" }} className="boldSize">MẠNG XÃ HỘI</p>
                  <div className="social-icons">
                    <a href="#" target="_black" rel="noopener noreferrer">
                        <Button icon="pi pi-facebook" className="social-btn facebook"></Button>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Button icon="pi pi-tiktok" className="social-btn tiktok" />
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Button icon="pi pi-youtube" className="social-btn youtube" />
                    </a>
                  </div>
                </div>
          </div>
          <div className="footer_">
          <p style={{fontWeight:"bold"}} className="boldSize">HỖ TRỢ KHÁCH HÀNG</p>
              <div className="detailInformation">
                  
                  <p>
                      <a href=""> Giới thiệu </a> <br></br>
                  </p>
                  <p>
                      <a href=""> Tin tức </a> <br></br>
                  </p>
                  <p>
                      <a href=""> Liên hệ </a> <br></br>
                  </p>
                  <p>
                      <a href=""> Quy định chung </a> <br></br>
                  </p>
                  <p>
                      <a href=""> Chính sách bảo mật </a> <br></br>
                  </p>
                  <p>
                      <a href=""> XML Sitemap </a> <br></br>
                  </p>
              </div>
          </div>
          <div className="footer_">
          <p style={{fontWeight:"bold"}} className="boldSize">HÊ THỐNG SPA</p>
              <div className="detailInformation">
                  <p>
                      Số điện thoại: 0333709522 <br></br>
                  </p>
                  <p>
                      Liên hệ nhượng quyền: 0333709522 <br></br>
                  </p>
                  <p>
                      Địa chỉ: Khoái Châu, tỉnh Hưng Yên <br></br>
                  </p>
                  <p>
                      Email: lamchankhang6699522@gmail.com <br></br>
                  </p>
                  <p>
                      Website: https://hoamoctamanspa.vn <br></br>
                  </p>
              </div>
          </div>
          
          <div className="footer_">
              <p style={{fontWeight:"bold"}} className="boldSize">FOLLOW US</p> <br></br>
              <img style={{height:"150px", width:"150px"}} src="/475305886_1763415070895096_6386957904177072137_n.jpg"></img>
          </div>
        </div>
      </footer>
    );
  }
  
  