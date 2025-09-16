"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import Link from "next/link";
export default function HongQuangThanCuuCo() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("/json/hongQuangThanCuuCo.json")
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => console.log("Error fetch data: ", error));
  }, []);

  if (!data) return <p>Đang tải...</p>;

  const productData = [
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-nguc-Small.jpg",
      name:"Hồng Quang Thần Cứu Ngực"
    },
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-mong-Small.jpg",
      name:"Hồng Quang Thần Cứu Mông"
    },
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-ich-Small.jpg",
      name:"Hồng Quang Thần Cứu Ích"
    },
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-LY-Small.jpg",
      name:"Hồng Quang Thần Cứu Lý"
    },
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-thanh-Small.jpg",
      name:"Hồng Quang Thần Cứu Thanh"
    },
    {
      url:"/",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-co-Small.jpg",
      name:"Hồng Quang Thần Cứu Cố"
    },
    {
      url:"/product/HongQuangThanCuu/HongQuangThanCuuThong",
      img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quang-than-cuu-thong-1.jpg",
      name:"Hồng Quang Thần Cứu Thông"
    }
  ]
  const productDataTemplate = (product) => {
    return(
      <div className="productData">
        <Link href={product.url}>
          <div className="img_prd"><img src={product.img}></img></div>
          <div className="name_prt"><p>{product.name}</p></div>
        </Link>
      </div>
    )
  }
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
    <div className="HongQuangThanCuuCo">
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
          Hồng Quang Thần Cứu Cố
        </p>
      </div>
      <div className="bodyHongQuangThanCuuCo">
        <div className="bodyTop">
          <div className="titleHongQuangThanCuuCo">
            <h2>Hồng Quang Thần Cứu Cố</h2>
          </div>
          <div className="imgDescribe">
            <div className="imgHongQuangThanCuuCo">
              <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/Hong-quang-than-cuu-LY-Small.jpg"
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
            <h2>Hồng quang thần cứu cố – giải pháp hiệu quả cho tình trạng đau mỏi lưng</h2>
            <div className="hongquangthancuuco mota">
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
            <div className="hongquangthancuuco lungeo">
              <strong>Vùng lưng eo thường xuyên đau mỏi</strong>
              {data.lungeo.map((paragraph, index) => (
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
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quan-than-cuu-co-1.jpg"
                alt="An Diện Thanh là gì?" ></img></div>
            </div>
            <div className="hongquangthancuuco khainiem">
            <strong>“Hồng Quang Thần Cứu Cố” là gì?</strong>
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
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quan-than-cuu-co.jpg"
                alt="An Diện Thanh là gì?" ></img></div>
            </div>
            <div className="hongquangthancuuco ainensudung">
            <strong>Ai nên sử dụng Hồng Quang Thần Cứu Cố? </strong>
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
              {data && Array.isArray(data.hieuqua) ? (
                data.hieuqua.map((paragraph, index) => (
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
            <div className="hongquangthancuuco hieuqua">
              <strong>Hiệu quả sau khi sử dụng liệu trình</strong>
              {data && Array.isArray(data.hieuqua) ? (
                data.hieuqua.map((paragraph, index) => (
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
            <div className="hongquangthancuuco chiTietLieuTrinh">
              <strong>5. Chi tiết liệu trình Hồng Quang Thần Cứu Cố</strong>
              
              <p><i>5.1 Liệu trình cơ bản</i></p>
                {/* <div className="imgCenter">
                 <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quan-than-cuu-co-2.jpg"
                alt="An Diện Thanh là gì?" ></img>
                </div> */}
              {data && Array.isArray(data.lieutrinhcoban) ? (
                data.lieutrinhcoban.map((paragraph, index) => (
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
              <p><i>5.2 Liệu trình nâng cao</i></p>
              <div className="imgCenter">
                 <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quan-than-cuu-co-3.jpg"
                alt="An Diện Thanh là gì?" ></img>
                 <img
                src="https://hoamoctamanspa.vn/wp-content/uploads/2020/10/hong-quan-than-cuu-co-4.jpg"
                alt="An Diện Thanh là gì?" ></img>
                </div>
              {data && Array.isArray(data.nangcao) ? (
                data.nangcao.map((paragraph, index) => (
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
            
            <div className="hongquangthancuuco baogia">
              <strong>Báo giá liệu trình Hồng Quang Thần Cứu Cố</strong>
            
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
            <div className="hongquangthancuuco bodyPage_improveHeadlth">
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
            <div className="hongquangthancuuco cacSPLienQuan">
              <h2>SẢN PHẨM LIÊN QUAN</h2>
              <div className="containProduct">
                <Carousel
                  value={productData}
                  itemTemplate={productDataTemplate}
                  numScroll={1}
                  numVisible={4}
                  circular
                  autoplayInterval={0}
                  showIndicators={true}
                  showNavigators
                ></Carousel>
              </div>
            </div>

            <div className="hongquangthancuuco bodyPage_healthConsulting">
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
                    autoplayInterval={4000}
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
