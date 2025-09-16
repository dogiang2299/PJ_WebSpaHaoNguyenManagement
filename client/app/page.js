"use client";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";
import { useState } from "react";
import Link from "next/link";
export default function HomePage() {
  const imageSlide = [
    {
      src: "/banner1.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
    {
      src: "/banner2.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
    {
      src: "/banner3.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
    {
      src: "/banner4.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
    {
      src: "/banner5.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
    {
      src: "/banner6.jpg",
      alt: "Dương Sinh Đông Y Thông Kinh Hoạt Lạc",
    },
  ];

  const imageTemplate = (image, index) => {
    return (
      <div key={index} className="p-3">
        <img src={image.src} alt={image.alt} />
      </div>
    );
  };

  
  const headlthSultingData = [
    {
      img: "Hong-quang-than-cuu-ich-800x800.jpg",
      name: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y",
      describe: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y không còn là phương pháp mới được sử dụng khi chữa các bệnh lý liên quan. Tuy nhiên, rất ít người…"
    },
    {
      img: "Cao-gio-mat-an-dien-thanh-3.jpg",
      name: "Phương pháp đông y massage giảm thâm quầng mắt hiệu quả",
      describe: "Phương pháp Massage mắt giảm thâm quầng mắt thực hiện như thế nào để mang lại hiệu quả cao nhất là một vấn đề được rất nhiều chị em ..."
    },
    {
      img: "2-duong-sinh-y-hoc-co-truyen-533x400.jpg",
      name: "Dưỡng sinh Y học cổ truyền – phương pháp chăm sóc sức khỏe chủ động hiệu quả",
      describe: "Theo tổ chức Y tế Thế giới, sức khỏe con người được phân chia thành ba nhóm cấp độ đó là: khoẻ mạnh, trung bình yếu và dễ mắc bệnh…."
    },
    {
      img: "10-bai-tap-va-che-do-an-duong-sinh-613x400.jpg",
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

  const feedbackData = [
    {
      img: "hoa-moc-tam-an-_khach-hang-5.jpg",
      name: "Cô: Lê An",
      review:
        "Tôi cảm thấy hiệu quả của phương pháp Hồng Quang Thần Cứu sau 3 buổi. Hiện tại tôi đã ngủ ngon, không chóng mặt hoa mắt nữa",
    },
    {
      img: "hoa-moc-tam-an-_khach-hang-2.jpg",
      name: "Cô: Chu Hồng",
      review:
        "Tôi cảm thấy dễ chịu phần lưng eo, và cột sống rõ ràng ngay buổi trải nghiệm đầu tiên. Nhân viên rất tâm huyết.",
    },
    {
      img: "hoa-moc-tam-an-_khach-hang-1.jpg",
      name: "Cô: Hải Yến",
      review:
        "Sau 1 liệu trình Hồng Quang Đầu Liệu 10 buổi. Tóc tôi đã dày hơn. Đầu óc minh mẫn và hết chứng mất ngủ. Kỹ thuật viên kiến thức rất sâu",
    },
  ];
  const feedbackTemplate = (feedback) => {
    return (
      <div key={feedback.img} className="feedback">
        <div className="review_avartar">
          <img src={feedback.img} alt={feedback.name} loading="lazy" />
        </div>
        <div className="review_content">
          <p>
            {feedback.name} <br />
            {feedback.review}
          </p>
        </div>
      </div>
    );
  };

  const imageServiceSpaData = [
    {
      bigImg: "massage-chan-tuc-duong-tam-thang-1.jpg",
      alt: "Massage chân – Túc Dưỡng Tâm Thang 5 – Hoa Mộc Tâm An Spa",
      subPic1: "massage-chan-tuc-duong-tam-thang-2.jpg",
      subPic2: "massage-chan-tuc-duong-tam-thang-3.jpg",
      subPic3: "massage-chan-tuc-duong-tam-thang-4.jpg",
      subPic4: "massage-chan-tuc-duong-tam-thang-5.jpg"
    },
    {
      bigImg: "Goi-dau-duong-sinh-hoa-moc-tam-an8.jpg",
      alt: "Massage chân – Túc Dưỡng Tâm Thang 5 – Hoa Mộc Tâm An Spa",
      subPic1: "Goi-dau-duong-sinh-hoa-moc-tam-an9.jpg",
      subPic2: "Goi-dau-duong-sinh-hoa-moc-tam-an11.jpg",
      subPic3: "Goi-dau-duong-sinh-hoa-moc-tam-an13.jpg",
      subPic4: "Goi-dau-duong-sinh-hoa-moc-tam-an8.jpg"
    },
    {
      bigImg: "Cao-gio-mat-an-dien-thanh-1.jpg",
      alt: "Massage chân – Túc Dưỡng Tâm Thang 5 – Hoa Mộc Tâm An Spa",
      subPic1: "Cao-gio-mat-an-dien-thanh-2.jpg",
      subPic2: "Cao-gio-mat-an-dien-thanh-3.jpg",
      subPic3: "Cao-gio-mat-an-dien-thanh-4.jpg",
      subPic4: "Cao-gio-mat-an-dien-thanh-5.jpg"
    },
    {
      bigImg: "Hong-quang-than-cuu-3-Small.jpg",
      alt: "Massage chân – Túc Dưỡng Tâm Thang 5 – Hoa Mộc Tâm An Spa",
      subPic1: "Hong-quang-than-cuu-1-Small.jpg",
      subPic2: "Hong-quang-than-cuu-2-Small.jpg",
      subPic3: "Hong-quang-than-cuu-4-Small.jpg",
      subPic4: "Hong-quang-than-cuu-5-Small.jpg"
    },
    {
      bigImg: "/massage-chan-tuc-duong-tam-thang-1.jpg",
      alt: "Massage chân – Túc Dưỡng Tâm Thang 5 – Hoa Mộc Tâm An Spa",
      subPic1: "/massage-chan-tuc-duong-tam-thang-2.jpg",
      subPic2: "/massage-chan-tuc-duong-tam-thang-3.jpg",
      subPic3: "/massage-chan-tuc-duong-tam-thang-4.jpg",
      subPic4: "/massage-chan-tuc-duong-tam-thang-5.jpg"
    },
  ];

  const imageServiceTemplate = (imageService) => {
    return(
      <div key={imageService.bigImg}>
        <div className="bigPic">
          <img src={imageService.bigImg} alt={imageService.alt} loading="lazy"></img>
        </div>
        <div className="subPics">
          <div className="subPic">
            <img src= {imageService.subPic1} className="subPic1" loading="lazy" ></img>
            <img src= {imageService.subPic2} className="subPic2" loading="lazy"></img>
          </div>
          <div className="subPic">
            <img src= {imageService.subPic3} className="subPic3" loading="lazy"></img>
            <img src= {imageService.subPic4} className="subPic4" loading="lazy"></img>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="bodyHomePage">
      <div className="bodyPanel">
        <div className="w-full relative">
          <Carousel
            value={imageSlide}
            numVisible={1}
            numScroll={1}
            itemTemplate={imageTemplate}
            autoplayInterval={5000}
            circular={true}
            showNavigators
          />
        </div>
      </div>
      <div className="bodyPage">
        <div className="bodyPage_introduction">
          <img src="/vien.png" alt="duongvienanh" />
          <div className="paragram p-overlay">
            <h2>GIỚI THIỆU</h2>
            <p>
              Spa Trị Liệu Đông Y Hảo Nguyễn là một chuỗi Spa chăm sóc sức khỏe
              chủ động bằng phương pháp Dưỡng sinh Đông y. Được thực hiện bởi{" "}
              <br></br>
              đội ngũ chuyên gia, y bác sĩ Đông y giàu kinh nghiệm, tay nghề
              vững vàng.<br></br>
              Tại Spa Trị Liệu Đông Y Hảo Nguyễn, khách hàng sẽ được tư vấn,
              hướng dẫn cách chăm sóc sức khỏe tốt nhất, xây dựng thời gian biểu
              làm việc, sinh hoạt nghỉ ngơi hợp lý. Tham khảo và áp dụng cách
              sống lành mạnh khi bước vào độ tuổi trung niên, cao tuổi. Ví dụ{" "}
              <br></br>
              như chứng đau lưng, đau nhức xương khớp, đau nửa đầu, đau cổ vai
              gáy,… <br></br>
            </p>
          </div>
        </div>
        <div className="bodyPage_treatmentRegimen">
          <div>
            <h2>LIỆU TRÌNH CHĂM SÓC</h2>
          </div>
          <div className="imageTreatments">
            <div className="imageTreatment head">
              <img src="/vungdau.png"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"50px", color:"#A1804D"}}>Vùng Đầu</p>
            </div>
            <div className="imageTreatment face">
              <img src="/massage-vung-mat.jpg"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"50px", color:"#A1804D"}}>Vùng Mặt</p>
            </div>
            <div className="imageTreatment body">
              <img src="/bam-huyet-tri-lieu-lung-1.jpg"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"50px", color:"#A1804D"}}>Cơ Thể</p>
            </div>
          </div>
        </div>
        <div className="bodyPage_improveHeadlth">
          <img src="/vien.png"></img>
          <div className="paragram p-overlay">
            <p>
              CẢI THIỆN SỨC KHỎE CHỈ VỚI <br></br>
              <label className="boldText">100.000 VND</label> <br></br>
              Trải nhiệm chăm sóc chuyên sâu bằng phương pháp đông y dưỡng sinh
              cải thiện sức khỏe cơ thể Xóa tan các hiện tượng căng thẳng đau
              đầu, mất ngủ, đau mỏi vai gáy, đĩa đệm....
            </p>
            
              <div className="experienceNows">
                  <Link href={"/client/calenderOrder"}>TRẢI NGHIỆM NGAY</Link>         
              </div>
            
          </div>
        </div>
        <div className="bodyPage_services">
          <div className="bodyPage_service top">
            <div className="service_contain">
              <img src="/goi-dau-duong-sinh-1.png"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"30px", color:"#A1804D", textTransform:"uppercase"}}>HỒNG QUANG ĐẦU LIỆU</p>
            </div>
            <div className="service_contain">
              <img src="/tam-dan-bai-han-am-1.png"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"30px", color:"#A1804D", textTransform:"uppercase"}}>Tâm Đan Bài Hàn Ẩn</p>
            </div>
          </div>
          <div className="bodyPage_service bottom">
            <div className="service_contain">
              <img src="/An-dien-thanh-Cao-gio-mat.png"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"30px", color:"#A1804D", textTransform:"uppercase"}}>An Diện Thanh</p>
            </div>
            <div className="service_contain">
              <img src="/hoa-xong-nhu-duoc.png"></img>
              <p style={{fontFamily:"UTM-Thư Pháp", fontSize:"30px", color:"#A1804D", textTransform:"uppercase"}}>Hoa Xông Như Dược </p>
            </div>
          </div>
        </div>
        <div className="bodyPage_feedback">
              <img src="/vien.png"></img>
              <div className="feedbacks div-overlay">
                <div className="titleFeedback"><h2>Khách hàng của SPA TRỊ LIỆU ĐÔNG Y HẢO NGUYỄN</h2></div>
                <div className="content_feedback">
                <Carousel 
                  value={feedbackData}
                  itemTemplate={feedbackTemplate}
                  numScroll={1}
                  numVisible={2}
                  circular
                  autoplayInterval={3000}
                  showNavigators={false}>
                  </Carousel>
                </div>
              </div>
        </div>
        <div className="bodyPage_imageSpa">
          <h2>HÌNH ẢNH TẠI SPA</h2>
          <div className="imageSpas">
            <div className="linkImageSpa">
              <ul>
                <li id="tab_tatca"><a href="#tab_tatca"><span>Tất cả</span></a></li>
                <li id="tab_huyenthukinhlac"><a href="#tab_huyenthukinhlac"><span>Hồng Quang Đầu Liệu</span></a></li>
                <li id="tab_andienthanh"><a href="#tab_andienthanh"><span>An Diện Thanh</span></a></li>
                <li id="tab_hongquangthancuu"><a href="#tab_hongquangthancuu"><span>Hồng Quang Thần Cứu</span></a></li>
                <li id="tab_tucduongtamkhang"><a href="#tab_tucduongtamkhang"><span>Túc Dưỡng Tâm Khang</span></a></li> 
              </ul>
            </div>
            <div className="imageSpa">
              
            </div>
          </div>
        
        </div> 
        <div className="bodyPage_healthConsulting">
          <img src="/vien-big.png"></img>
          <div className="paragram">
            <div className="title_healthConsulting">
              <h2>TƯ VẤN SỨC KHỎE</h2>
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
    </div>
  );
  
}
