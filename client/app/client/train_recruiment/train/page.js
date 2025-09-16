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
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2023/03/tuyen-dung-ky-thuat-vien-duong-sinh-dong-y-1-1.jpg",
            title: "Tuyển dụng kỹ thuật viên dưỡng sinh đông y hỗ trợ đào tạo dạy nghề",
            describe: "Kỹ thuật viên dưỡng sinh đông y là một nghề nghiệp có thu nhập cao và ổn định ở thời điểm hiện tại. Chính vì vậy, có rất nhiều bạn trẻ có mong muốn trở thành kỹ thuật viên dưỡng sinh đông y thay vì theo học các ngành ở cao đẳng và đại học. Vậy kỹ thuật viên đông y là gì? Và cơ sở nào tuyển dụng kỹ thuật viên dưỡng sinh đông y có hỗ trợ đào tạo nghề? Cùng chúng tôi tìm hiểu những vấn đề này qua bài viết dưới đây nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2023/03/marketing-cho-spa-duong-sinh-dong-y-3.jpg",
            title: "Marketing cho spa dưỡng sinh đông y – Các kênh cần triển khai",
            describe: "Để thu hút khách hàng tìm đến với spa dưỡng sinh đông y, bạn không những phải xây dựng cơ sở vật chất, trang thiết bị hiện đại và có một đội ngũ nhân viên chắc tay nghề. Mà bạn cũng cần phải có những chiến lược kinh doanh cụ thể, khoa học. Dù là ở ngành nghề gì thì kinh doanh luôn là “chiến trường” ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2023/03/co-nen-hoc-goi-dau-duong-sinh-khong-02.jpg",
            title:"Có nên học gội đầu dưỡng sinh không? Học ở đâu đúng chuẩn và uy tín",
            describe: "Gội đầu dưỡng sinh là phương pháp gội đầu không chỉ cải thiện được độ mượt mà, chắc khỏe của mái tóc. Mà nó còn mang đến sự sảng khoái và giúp bạn duy trì một đầu óc luôn thoải mái để làm việc tốt hơn",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2023/03/khoa-dao-tao-massage-co-vai-gay-1.jpg",
            title: "Khóa đào tạo Massage cổ vai gáy dưỡng sinh đông y đúng chuẩn",
            describe: "Vùng cổ vai gáy có vai trò rất quan trọng trên cơ thể. Vì vậy đau mỏi vùng cổ vai gáy không chỉ làm ảnh hưởng đến chất lượng cuộc sống mà nó còn đe dọa trực tiếp đến sức khỏe của mỗi người. Cho nên càng ngày càng có nhiều khóa học về massage điều trị đau mỏi vùng cổ vai gáy ra đời để giúp mọi người có thể bảo vệ sức khỏe tốt hơn. ",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2023/03/chi-phi-mo-spa-goi-dau-duong-sinh-2.jpg",
            title: "Mở spa gội đầu dưỡng sinh chi phí như thế nào?",
            describe: "Chăm sóc sức khỏe và sắc đẹp luôn là vấn đề mà mọi người, mọi nhà rất quan tâm và luôn đặt lên hàng đầu. Cho nên, xu hướng mở các cửa hàng, các trung tâm để chăm sóc sức khỏe và sắc đẹp cho khách hàng xuất hiện ngày càng nhiều. T",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/08/duong-sinh-dong-y-2.jpg",
            title: "Học kỹ thuật viên dưỡng sinh đông y – Nghề hot được nhiều bạn trẻ lựa chọn",
            describe: "Học dưỡng sinh đông y là khóa học đào tạo chuyên viên trị liệu chuyên nghiệp. Từ đó kỹ thuật viên dễ dàng nắm rõ kiến thức và kỹ thuật massage dưỡng sinh như thông kinh lạc các vùng chân, lưng, cổ vai, mông, hông… ",
            date: "17/2/2024",
            url:"/"
        },
        {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/12/khoa-dao-tao-co-vai-gay.jpg",
          title: "Khóa học massage điều trị đau mỏi cổ vai gáy",
          describe: "Đau mỏi cổ vai gáy là hiện tượng xảy ra rất phổ biến ở độ tuổi ngoài 30. Điều này không chỉ làm ảnh hưởng đến chất lượng cuộc sống mà còn đe dọa trực tiếp đến sức khỏe của mỗi người. Vì vậy ngày càng có nhiều khóa học massage điều trị đau mỏi cổ vai gáy giúp mọi người có thể bảo vệ sức khỏe tốt hơn.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/07/dao-tao-lieu-phap-xong-hoi-duong-sinh-3.jpg",
          title: "Khóa đào tạo liệu pháp xông hơi dưỡng sinh chuyên nghiệp",
          describe: "Hiện nay, dịch vụ dưỡng sinh tại spa đang là dịch vụ HOT được khách hàng lựa chọn sử dụng nhiều. Chính vì thế, nhiều trung tâm spa khai giảng khóa học đào tạo liệu pháp xông hơi dưỡng sinh chuyên nghiệp nhằm đáp ứng nhân sự trong đó có Hoa Mộc Tâm An spa. Hãy cùng tìm hiểu điểm đặc biệt của khóa học tại đây nhé! ",
          date: "17/2/2024",
          url:"/"
      },
      {
          img : "https://hoamoctamanspa.vn/wp-content/uploads/2021/07/dao-tao-spa-cham-soc-da-mat-4.jpg",
          title:"Trung tâm Spa đào tạo dưỡng sinh vùng mặt Hoa Mộc Tâm An",
          describe: "Nếu bạn yêu thích nghề spa đặc biệt là dịch vụ dưỡng sinh đông y? Bạn muốn học tập và lập nghiệp bằng nghề Spa. Hãy đến với Khóa học đào tạo spa chăm sóc da mặt là một trong những khóa học quan trọng tại Hoa Mộc Tâm An spa. Chúng tôi cam kết sẽ mang đến cho bạn sự tự tin trong tay nghề và đồng hành cùng bạn hiện thực hóa ước mơ. Để hiểu rõ về khóa học hãy tham khảo bài viết sau đây.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/04/dao-tao-goi-dau-duong-sinh-3.jpg",
          title: "Khóa đào tạo gội đầu dưỡng sinh siêu hấp dẫn tại Hoa Mộc Tâm Spa",
          describe: "Hiện nay, gội đầu dưỡng sinh đang là một nghề khá “hot” nhận được sự quan tâm lớn của các bạn trẻ có đam mê với ngành Spa Thẩm Mỹ,, Chăm Sóc Da Đầu. ",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/04/dao-tao-dong-y-duong-sinh-6.png",
          title: "Khóa đào tạo spa dưỡng sinh đông y hỗ trợ việc làm sau tốt nghiệp",
          describe: "Hiện nay nhu cầu chăm sóc sức khỏe và làm đẹp ngày càng lớn do đó cơ hội việc làm cho nghề spa cũng được mở rộng. Chính vì thế các khóa học đào tạo spa dưỡng sinh đang là sự lựa chọn hàng đầu của các học viên.",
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
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Đào tạo</p>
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
                <h3> Đào tạo</h3>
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
  