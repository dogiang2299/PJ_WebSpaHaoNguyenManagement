"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
export default function HoaXongNhuDuoc() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("/json/hoaXongNhuDuoc.json")
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => console.log("Error fetch data: ", error));
  }, []);

  if (!data) return <p>Đang tải...</p>;

  const headlthSultingData = [
    {
      img: "/Hong-quang-than-cuu-ich-800x800.jpg",
      name: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y",
      describe:
        "Dưỡng sinh tỳ vị theo nguyên tắc Đông y không còn là phương pháp mới được sử dụng khi chữa các bệnh lý liên quan. Tuy nhiên, rất ít người…",
    },
    {
      img: "/Cao-gio-mat-an-dien-thanh-3.jpg",
      name: "Phương pháp đông y massage giảm thâm quầng mắt hiệu quả",
      describe:
        "Phương pháp Massage mắt giảm thâm quầng mắt thực hiện như thế nào để mang lại hiệu quả cao nhất là một vấn đề được rất nhiều chị em ...",
    },
    {
      img: "/2-duong-sinh-y-hoc-co-truyen-533x400.jpg",
      name: "Dưỡng sinh Y học cổ truyền – phương pháp chăm sóc sức khỏe chủ động hiệu quả",
      describe:
        "Theo tổ chức Y tế Thế giới, sức khỏe con người được phân chia thành ba nhóm cấp độ đó là: khoẻ mạnh, trung bình yếu và dễ mắc bệnh….",
    },
    {
      img: "/10-bai-tap-va-che-do-an-duong-sinh-613x400.jpg",
      name: "Bài tập & chế độ ăn dưỡng sinh cho người cao tuổi cần chú ý để có sức khỏe tốt",
      describe:
        "Khi bước vào độ tuổi càng cao thì các bộ phận trong cơ thể sẽ bị lão hóa càng nhanh. Do đó, những người càng lớn tuổi thì nguy cơ…",
    },
  ];

  const healthSultingTemplate = (headlth) => {
    return (
      <div key={headlth.img} className="card_Health">
        <a href="#">
          <div className="img_crd">
            <img src={headlth.img} alt={headlth.name} loading="lazy"></img>
          </div>
          <div className="infor_crd">
            <div className="title_crd">
              <h2>{headlth.name}</h2>
            </div>
            <div className="describe_crd">
              <p>{headlth.describe}</p>
            </div>
          </div>
        </a>
      </div>
    );
  };

  return (
    <div className="HoaXongNhuDuoc">
      <div className="contactHeader">
        <p>
          <Button
            label="Trang chủ"
            icon="pi pi-angle-right"
            iconPos="right"
            onClick={() => router.push("/")}
            style={{
              backgroundColor: "transparent",
              padding: "0",
              fontWeight: "400",
              color: "#7B5A25",
            }}
          />{" "}
          Hoa Xông Như Dược
        </p>
      </div>
      <div className="bodyHoaXongNhuDuoc">
        <div className="bodyTop">
          <div className="titleHoaXongNhuDuoc">
            <h2>Hoa Xông Như Dược</h2>
          </div>
          <div className="imgDescribe">
            <div className="imgHoaXongNhuDuoc">
              <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hoa-xong-nhu-duoc.jpg"
                style={{ width: "100%" }}
              ></img>
            </div>
            <div className="register_service">
              <div className="register">
                <form action={"#"} className="registerInformation">
                  <h4>Đăng ký trải nghiệm: 100.000đ</h4>
                  <p>
                    Bạn để lại họ tên và số điện thoại chúng tôi sẽ liên hệ
                    trong vòng 24h tới
                  </p>
                  <div className="inf">
                    <div className="inf_">
                      <span>Họ và tên</span>
                      <InputText
                        placeholder="Nhập họ và tên"
                        className="nameCustomer"
                        id="nameCustomer"
                      ></InputText>
                    </div>
                    <div className="inf_">
                      <span>Số điện thoại</span>
                      <InputText
                        placeholder="Nhập số điện thoại"
                        className="phoneCustomer"
                        id="phoneCustomer"
                      ></InputText>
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
            <h2>Hoa Xông Như Dược hỗ trợ bài trừ phong tê thấp, viêm khớp dạng thấp hiệu quả</h2>
            <div className="hoaxongnhuduoc mota">
              {data.mota.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  <i>{paragraph}</i>
                </p>
              ))}
            </div>
            <div className="hoaxongnhuduoc noidau">
              <strong>1. Nỗi đau khó nói của nhiều người phong tê thấp? </strong>
              {data.noidau.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="hoaxongnhuduoc khainiem">
              <strong>2. “Hoa Xông Như Dược” là gì?</strong>
              <div className="imgCenter"> <img
                src="/hoa-xong-nhu-duoc.png"
                alt="Hoa xông như dươc là gì?" style={{width:"60%"}} ></img></div>
              
              {data.khainiem.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  {paragraph}
                </p>
              ))}
              
            </div>
            <div className="hoaxongnhuduoc ainensudung">
              <strong>3. Ai nên sử dụng Hoa Xông Như Dược?</strong>
              {data.ainensudung.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="hoaxongnhuduoc cototkhong">
              <strong>5. Hoa Xông Như Dược có tốt không?</strong>
              {data.cototkhong.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="hoaxongnhuduoc baogiaLieutrinh">
              <strong>6.  Liệu trình Hoa Xông Như Dược giá bao nhiêu?</strong>
              {data && Array.isArray(data.lieutrinh) ? (
                data.lieutrinh.map((paragraph, index) => (
                  <p
                    key={index}
                    style={{
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#444444",
                    }}
                  >
                    {paragraph}
                  </p>
                ))
              ) : (
                <p>Đang tải...</p> // Hiển thị loading nếu chưa có dữ liệu
              )}
            </div>
            <div className="hoaxongnhuduoc bodyPage_improveHeadlth">
              <img src="/vien.png"></img>
              <div className="paragram p-overlay">
                <p>
                  CẢI THIỆN SỨC KHỎE CHỈ VỚI <br></br>
                  <label className="boldText">100.000 VND</label> <br></br>
                  Trải nhiệm chăm sóc chuyên sâu bằng phương pháp đông y dưỡng
                  sinh cải thiện sức khỏe cơ thể Xóa tan các hiện tượng căng thẳng
                  đau đầu, mất ngủ, đau mỏi vai gáy, đĩa đệm....
                </p>
                <form action={"#"}>
                  <div className="experienceNows">
                    <div className="experienceNow name">
                      <InputText
                        style={{ fontSize: "14px" }}
                        className="HoTenKhachHang"
                        placeholder="Họ và tên"
                      />
                    </div>
                    <div className="experienceNow phoneNumber">
                      <InputText
                        style={{ fontSize: "14px" }}
                        className="SoDienThoai"
                        placeholder="Số điện thoại"
                      />
                    </div>
                    <div className="experienceNow btn">
                      <Button className="custom-button">TRẢI NGHIỆM NGAY</Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="hoaxongnhuduoc nhacnho">
              {data.nhacnho.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "15px",
                    color: "#444444",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="hoaxongnhuduoc bodyPage_healthConsulting">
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
            <p
              key={index}
              style={{
                marginBottom: "10px",
                fontSize: "15px",
                color: "#A1804D",
                fontWeight: "500",
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
