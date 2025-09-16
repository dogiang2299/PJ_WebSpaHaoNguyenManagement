"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { Paginator } from 'primereact/paginator';
import React, { useEffect, useState } from "react";
import Link from "next/link";
export default function Train() {
    const pressSayUsData = [
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/05/tuyen-ky-thuat-vien-goi-dau-duong-sinh-4.jpg",
            title: "Tuyển dụng kỹ thuật viên gội đầu dưỡng sinh – Kỹ thuật viên dưỡng sinh Đông Y",
            describe: "Dưỡng sinh Đông Y có lịch sử phát triển lâu đời và phổ biến trên thế giới. Đây là phương pháp chăm sóc sức khỏe, làm đẹp an toàn và hiệu quả rất được ưa chuộng hiện nay. Trước nhu cầu của khách hàng và phát triển hệ thống, Hoa Mộc Tâm An Spa tiếp tục chiêu mộ, tuyển dụng kỹ thuật viên gội đầu dưỡng sinh, dưỡng sinh Đông Y.",
            date: "17/2/2024",
            url:"/"
        }
    ];

    const [first, setFirst] = useState(0);    
    const rows = 5; // số bài viết trên mỗi trang
    const totalRecords = pressSayUsData.length;
    // Lấy dang sách bài viết
    const currentPageData = pressSayUsData.slice(first, first + rows);


    const newFeedData = [
        {
            img: "/huyet-bach-hoi-tac-dong-len-suc-khoe-nhu-the-nao-5.jpg",
            desTitle: "Huyệt Bách Hội tác động lên sức khỏe như thế nào?",
            desDate: "17/1/2024",
            url: "/"
        },
        {
            img: "/Hong-quang-than-cuu-4-Small-600x400.jpg",
            desTitle: "Lý do bạn có tay nghề giỏi nhưng mở spa riêng lại không thành công",
            desDate: "17/11/2024",
            url: "/"
        },
        {
            img: "/than-yeu-do-sinh-hoat-567x400.jpg",
            desTitle: "Thải độc thận theo phương pháp dưỡng sinh đông y – Tăng cường chức năng sinh lý",
            desDate: "1/2/2024",
            url: "/"
        },
        {
            img: "/vi-tri-va-cong-dung-cua-huyet-than-du-5-509x400.jpg",
            desTitle: "Tìm hiểu vị trí và công dụng của Huyệt Thận Du",
            desDate: "09/12/2024",
            url: "/"
        },
        {
            img: "/huyet-kien-tinh-1.jpg",
            desTitle: "Tác dụng của huyệt Kiên Tỉnh, bạn đã biết chưa?",
            desDate: "30/10/2024",
            url: "/"
        },
        {
            img: "/huyet-khi-hai-3.jpg",
            desTitle: "Tìm hiểu huyệt Khí Hải trong điều trị bệnh lý bằng Đông Y",
            desDate: "25/05/2024",
            url: "/"
        },
        {
            img: "/3-huyet-nhan-trung-600x400.jpg",
            desTitle: "Huyệt Nhân Trung: Xác định vị trí, cách bấm huyệt và hiệu quả mang lại",
            desDate: "30/01/2024",
            url: "/"
        },
        {
            img: "/4-huyet-quan-nguyen-613x400.jpg",
            desTitle: "Huyệt Quan Nguyên – Nằm lòng huyệt đạo khai phá sức khỏe",
            desDate: "29/7/2024",
            url: "/"
        },
        {
            img: "/11-ung-dung-huyet-hop-coc-chua-bach-benh-trong-dong-y-tri-lieu-665x400.jpg",
            desTitle: "Ứng dụng huyệt Hợp Cốc chữa bách bệnh trong Đông Y trị liệu",
            desDate: "07/5/2024",
            url: "/"
        },
        {
            img: "/2-lieu-trinh-tam-thong-dai-su-co-gi-dac-biet-764x400.jpg",
            desTitle: "Liệu trình Tam Thông Đại Sư có gì mà lại “đặc biệt” đến vậy?",
            desDate: "27/05/2024",
            url: "/"
        },
        {
            img: "/tam-thong-dai-su-1-768x473.jpg",
            desTitle: "Tam thông đại sư là gì mà lại HOT trong ngành dưỡng sinh đông y?",
            desDate: "17/1/2024",
            url: "/"
        },
        {
            img: "/nguoi-gia-tan-huong-cuoc-song-khong-co-don-5-768x511.jpg",
            desTitle: "Người già tận hưởng cuộc sống: Không cô đơn trong chính ngôi nhà của mình",
            desDate: "17/10/2024",
            url: "/"
        },
        {
            img: "/1KHACH-HANG.jpg",
            desTitle: "Những điều bạn cần làm để sống hạnh phúc tuổi già và những lời khuyên bổ ích",
            desDate: "27/1/2024",
            url: "/"
        },
        {
            img: "/hoamoc1.jpg",
            desTitle: "Khơi dậy niềm vui sống ở người cao tuổi: Bắt đầu từ thay đổi nhận thức để có cuộc sống tốt hơn",
            desDate: "03/12/2024",
            url: "/"
        },
        {
            img: "/ky-nang-giao-tiep-voi-nguoi-gia-600x400.jpg",
            desTitle: "Tìm hiểu các phương pháp giúp người già “chống chọi” với bệnh tâm thần",
            desDate: "19/8/2024",
            url: "/"
        }
    ];
    const truncateText = (text, maxWords) => {
        const words = text.split(" ");
        if (words.length > maxWords) {
            return words.slice(0, maxWords).join(" ") + "...";
        }
        return text;
    };

    const newFeedTemplate = (pressSay) => {
        return(
            <div className="newfeed">
                <a href={pressSay.url}>
                    <div className="newfeed_"><img src={pressSay.img}></img></div>
                    <div className="newfeed_">
                        <span className="desTitle"> {truncateText(pressSay.desTitle, 15)}</span> 
                        <span className="desDate">{pressSay.desDate}</span>
                    </div>
                </a>
            </div>
        )
    };

    const [data, setData] = useState(null);
    useEffect(() => {
        fetch("/json/question.json")
            .then((response) => response.json())
            .then((json) => setData(json))
            .catch((error) => console.log("Error fetch data: ", error));
    }, []);

    if (!data) return <p>Đang tải...</p>;

   
    const pressSayTemplate = (pressSayUs) => {
        return(
            <div className="pressSayUs_">
                <a href={pressSayUs.url}>
                    <div className="pressSayUs__img"><img src={pressSayUs.img}></img></div>
                    <div className="pressSayUs__inf">
                        <span className="pressTitle"> {pressSayUs.title}</span> <br></br>
                        <span className="pressDescribe"> {truncateText(pressSayUs.describe, 36)}</span>
                        <div className="btn">
                            <span className="desDate">{pressSayUs.date}</span>
                            <Button label="Xem thêm"></Button>
                        </div>
                        
                    </div>
                </a>
            </div>
            
        )
    }

    return (
      <div className="Train">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Tuyển dụng</p>
        </div>
        <div className="bodyTrain">
            <div className="pressSayLeft"> 
                <div className="title"><p>Bài viết mới</p></div>
                <div className="newfeeds">
                {newFeedData.map((item, index) => (
                    <React.Fragment key={index}>
                        {newFeedTemplate(item)}
                    </React.Fragment>
                    ))}
                </div>
            </div>
            <div className="train">
                <h3> Tuyển dụng</h3>
                 <div className="Train_Bottom">
                    {currentPageData.map((item, index) => (
                        <React.Fragment key={index}>
                            {pressSayTemplate(item)}
                        </React.Fragment>
                    ))}
                </div>
                <Paginator 
                    first={first} 
                    rows={rows} 
                    totalRecords={totalRecords} 
                    onPageChange={(e) => setFirst(e.first)}
            />            
            </div>
        </div>
      </div>
    );
  }
  