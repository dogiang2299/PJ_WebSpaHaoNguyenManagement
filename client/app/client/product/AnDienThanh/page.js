"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
export default function AnDienThanh() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("/json/anDienThanh.json")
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
    <div className="AnDienThanh">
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
          An Diện Thanh
        </p>
      </div>
      <div className="bodyAnDienThanh">
        <div className="bodyTop">
          <div className="titleAnDienThanh">
            <h2> An Diện Thanh</h2>
          </div>
          <div className="imgDescribe">
            <div className="imgAnDienThanh">
              <img
                src="/massage-chan-tuc-duong-tam-thang-5.jpg"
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
            <h2>An Diên Thanh – Cạo Gió Mặt</h2>
            <h2>Phương pháp đánh thức làn da trắng sáng!</h2>
            <div className="andienthanh hienay">
              {data.hiennay.map((paragraph, index) => (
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
            <div className="andienthanh bodyPage_improveHeadlth">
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
            <div className="andienthanh caoGio">
              <strong>1. Cạo gió mặt bài trừ độc tố trên da hiệu quả</strong>
              {data.caogio.map((paragraph, index) => (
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
                      <div className="imgCenter">
                        <img
                          src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/cao-gio-mat-2.jpg"
                          alt="Độc tố trên da cần được đào thải" style={{marginBottom:"30px"}}
                        ></img>
                      </div>
              {data.bancosbiet.map((paragraph, index) => (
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
            <div className="andienthanh khainiem">
              <strong>2. “An Diện Thanh” là gì?</strong>
              <div className="imgCenter"> <img
                src="/Cao-gio-mat-an-dien-thanh-4.jpg"
                alt="An Diện Thanh là gì?" ></img></div>
              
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
              <div className="imgCenter"> <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/cao-gio-mat-4.jpg"
                alt="Đá ngọc thạch sử dụng cạo gió mặt" 
              ></img></div>
              
              {data.trongquatrinh.map((paragraph, index) => (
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
            <div className="andienthanh ainensudung">
              <strong>3. Ai nên sử dụng liệu trình An Diên Thanh?</strong>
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
              <div className="imgCenter"> <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/cao-gio-mat-3.jpg"
                
              ></img></div>
              
            </div>
            <div className="andienthanh hieuqua">
                <strong>
                  4. Hiệu quả bất ngờ khi thực hiện liệu pháp An Diện Thanh
                </strong>
                <div className="subHieuQua"> 
                  <div className="hieuQua">
                    <h4>4.1 Đào thải độc tố và tăng trao đổi chất</h4>
                    {data && Array.isArray(data.daothai) ? (
                      data.daothai.map((paragraph, index) => (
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
                  <div className="hieuQua">
                    <h4>4.2 Điều huyết, hành khí, giãn gân, hoạt lạc</h4>
                    {data.dieukhi.map((paragraph, index) => (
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
                  <div className="hieuQua">
                    <h4>4.3 Cải thiện tình trạng lão hóa, chảy xệ, thâm nám</h4>
                    {data && Array.isArray(data.laohoa) ? (
                      data.laohoa.map((paragraph, index) => (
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
                  <div className="hieuQua">
                    <h4>4.4 Thư cân thông lạc</h4>
                    {data && Array.isArray(data.thonglac) ? (
                      data.thonglac.map((paragraph, index) => (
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
                  <div className="hieuQua">
                    <h4>4.5 Tăng cường chức năng các cơ quan nội tạng</h4>
                    {data && Array.isArray(data.noitang) ? (
                      data.noitang.map((paragraph, index) => (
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
                  <div className="hieuQua">
                    <h4>4.6 Hỗ trợ điều chỉnh đau đầu, mất ngủ, đặc biệt là xoang</h4>
                    {data && Array.isArray(data.hotro) ? (
                      data.hotro.map((paragraph, index) => (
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
              </div>
              
            </div>
            <div className="andienthanh loailieutrinh">
                <strong>
                5. Chi tiết liệu trình An Diên Thanh
                </strong>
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
                    <div className="imgCenter"> <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/cao-gio-mat-5.jpg"
                
              ></img></div>
                <p>
                  Có 2 loại liệu trình đó là: <br></br>
                  <strong>Liệu trình cơ bản</strong> <br></br>
                  Liệu trình cơ bản bao gồm 10 buổi và sử dụng bộ sản phẩm cơ bản.{" "}
                  <br></br>
                  <strong>Liệu trình nâng cao</strong> <br></br>
                  Đối với liệu trình nâng cao, bạn sẽ được trải nghiệm trong vòng 3
                  tháng. Đặc biệt, bộ sản phẩm của gói nâng cao sẽ có những sản phẩm
                  cao cấp riêng biệt.
                </p>
                
            </div>
            <div className="andienthanh baogiaLieutrinh">
              <strong>6. Báo giá liệu trình An Diện Thanh</strong>
              {data && Array.isArray(data.baogia) ? (
                data.baogia.map((paragraph, index) => (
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
            <div className="andienthanh bodyPage_healthConsulting">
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
