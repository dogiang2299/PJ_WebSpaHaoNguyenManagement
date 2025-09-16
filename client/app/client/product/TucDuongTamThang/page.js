"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
export default function TucDuongTamThang() {
  const [data, setData] = useState(null);
      useEffect(() => {
          fetch("/json/tucDuongTamThang.json")
              .then((response) => response.json())
              .then((json) => setData(json))
              .catch((error) => console.log("Error fetch data: ", error));
      }, []);
  
      if (!data) return <p>Đang tải...</p>;
    
      const headlthSultingData = [
        {
          img: "/Hong-quang-than-cuu-ich-800x800.jpg",
          name: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y",
          describe: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y không còn là phương pháp mới được sử dụng khi chữa các bệnh lý liên quan. Tuy nhiên, rất ít người…"
        },
        {
          img: "/Cao-gio-mat-an-dien-thanh-3.jpg",
          name: "Phương pháp đông y massage giảm thâm quầng mắt hiệu quả",
          describe: "Phương pháp Massage mắt giảm thâm quầng mắt thực hiện như thế nào để mang lại hiệu quả cao nhất là một vấn đề được rất nhiều chị em ..."
        },
        {
          img: "/2-duong-sinh-y-hoc-co-truyen-533x400.jpg",
          name: "Dưỡng sinh Y học cổ truyền – phương pháp chăm sóc sức khỏe chủ động hiệu quả",
          describe: "Theo tổ chức Y tế Thế giới, sức khỏe con người được phân chia thành ba nhóm cấp độ đó là: khoẻ mạnh, trung bình yếu và dễ mắc bệnh…."
        },
        {
          img: "/10-bai-tap-va-che-do-an-duong-sinh-613x400.jpg",
          name: "Bài tập & chế độ ăn dưỡng sinh cho người cao tuổi cần chú ý để có sức khỏe tốt",
          describe: "Khi bước vào độ tuổi càng cao thì các bộ phận trong cơ thể sẽ bị lão hóa càng nhanh. Do đó, những người càng lớn tuổi thì nguy cơ…"
        }
      ]
    
      const healthSultingTemplate = (headlth) => {
        return (
          <div key={headlth.img} className="card_Health" >
            <a href="#">
              <div className="img_crd"><img src={headlth.img} alt={headlth.name} loading="lazy"></img></div>
              <div className="infor_crd">
                <div className="title_crd"><h2>{headlth.name}</h2></div>
                <div className="describe_crd"><p>{headlth.describe}</p></div>
              </div>
            </a>
          </div>
        )
      }
    
    return (
      <div className="TucDuongTamThang">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> An Diện Thanh</p>
        </div>
        <div className="bodyTucDuongTamThang">
          <div className="bodyTop">
            <div className="titleTucDuongTamThang">
              <h2>Túc Dưỡng Tâm Thang</h2>
            </div>
            <div className="imgDescribe">
              <div className="imgTucDuongTamThang"><img src="/massage-chan-tuc-duong-tam-thang-5.jpg" style={{width:"100%"}}></img></div>
              <div className="register_service">
                <div className="register">
                  <form action={"#"} className="registerInformation">
                    <h4>Đăng ký trải nghiệm: 100.000đ</h4>
                    <p>Bạn để lại họ tên và số điện thoại chúng tôi sẽ liên hệ trong vòng 24h tới</p>
                    <div className="inf">
                      <div className="inf_">
                        <span>Họ và tên</span>
                        <InputText placeholder="Nhập họ và tên" className="nameCustomer" id="nameCustomer"></InputText>
                      </div>
                      <div className="inf_">
                        <span>Số điện thoại</span>
                        <InputText placeholder="Nhập số điện thoại" className="phoneCustomer" id="phoneCustomer"></InputText>
                      </div>
                    </div>
                    <Button className="p-button">Đăng ký</Button>
                  </form>
                </div>
                <div className="promotion_">
                  <div className="titlePromtion">Khuyến mãi cực sốc</div>
                  <ul>
                    <li>Trải nghiệm Bấm huyệt dưỡng sinh 100.000đ</li>
                    <li>Massage chân túc dưỡng tâm thang 100.000đ</li>
                    <li>Trải nghiệm liệu trình cơ thể 100.000đ</li>
                    <li>Miễn phí 01 bạn bè trải nghiệm</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="bodyBottom">
            <h2>Túc Dưỡng Tâm Thang – Massage chân 24 bước chuẩn Đông Y Trung Hoa</h2>
            <div className="concept">
              <h3>Túc Dưỡng Tâm Thang – Tìm hiểu cơ bản về Massage Foot chuẩn Đông Y</h3>
              <h4>Túc Dưỡng Tâm Thang là gì?</h4>
              {data.khainiem.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
              ))} 
            </div>
            <img src="https://hoamoctamanspa.vn/wp-content/uploads/2022/08/Tuc-Duong-tam-thang-1.jpg" className="imgCenter" alt="úc Dưỡng Tâm Thang – Phương pháp Masage chân chuẩn Trung Hoa"></img>
            <div className="reason">
                <strong>Tại sao phải đặt tên như vậy?</strong>
                {data.lydodatten.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
              ))}
            </div>
            <div className="different">
              <strong>Khác biệt của Túc Dưỡng Tâm Thang so với Massage Foot thông thường</strong>
              {data.khacbiet.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
              ))}
            </div>
            <div className="reasonChoose">
              <strong>TẠI SAO CHỌN TÚC DƯỠNG TÂM THANG?</strong> <br></br>
              <strong>Lợi ích của Túc Dưỡng Tâm Thang?</strong>
              {data.loiich.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
              ))}
            </div>
            <img src="/Tuc-Duong-tam-thang-1.jpg" className="imgCenter"></img>
            <div className="stepByStep">
              <strong>QUY TRÌNH CHĂM SÓC 24 BƯỚC CHI TIẾT</strong> <br></br>
              {data.quytrinh24buoc.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
              ))}
            </div>
            <img src="/massage-chan-tuc-duong-tam-thang-3.jpg" className="imgCenter"></img>
            
            <div className="bodyPage_healthConsulting">
                      <img src="/vien-big.png"></img>
                      <div className="paragram">
                        <div className="title_healthConsulting">
                          <h2>BÀI VIẾT MỚI</h2>
                        </div>
                        <div className="containHealthConsulting">
                          <Carousel
                            value={headlthSultingData}
                            itemTemplate={healthSultingTemplate}
                            numScroll={1}
                            numVisible={3}
                            circular
                            autoplayInterval={0}
                            showIndicators
                          ></Carousel>
                        </div>
                      </div>
            </div>
          </div>
          <div className="informationSpa">
            {data.thongtinSpa.map((paragraph, index) => (
                <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#A1804D", fontWeight:"500"}}>{paragraph}</p>
              ))}
            </div>
        </div>
      </div>
    );
  }
  