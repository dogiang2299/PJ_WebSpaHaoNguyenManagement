"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { Paginator } from 'primereact/paginator';
import React, { useEffect, useState } from "react";
import Link from "next/link";
export default function ThucDonKhoeManh() {
    const pressSayUsData = [
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/11/thuc-an-giao-mua_2.jpg",
            title: "Chế độ ăn uống – sinh hoạt “Dưỡng sinh” khi vào đông",
            describe: "Khi vào mùa đông, bạn nên chú ý đến việc ăn uống. Bởi lẽ trong điều kiện tiết trời lạnh giá thì giữ ấm cơ thể là điều cần thiết, các hoạt động của phủ tạng phải có những thay đổi sao cho phù hợp với mục đích gia tăng nhiệt bên trong, nhằm giảm thiểu tối đa sự tỏa nhiệt ra bên ngoài. Chế độ ăn uống – sinh hoạt “Dưỡng sinh” khi vào đông? Hãy cùng chúng tôi tìm hiểu từ các chuyên gia.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/12/dinh-duong-cho-nguoi-benh.jpg",
            title: "Người bị tai biến nên ăn gì?",
            describe: "Để đảm bảo quá trình phục hồi của những người bị bệnh tai biến được diễn ra nhanh chóng và thuận lợi, thì chế độ dinh dưỡng chính là một trong những điều vô cùng quan trọng. Vậy bệnh nhân tai biến nên ăn gì để nhanh bình phục? Chế độ dinh dưỡng cần đảm bảo như thế nào?,… Bạn đọc hãy cùng tham khảo bài viết sau đây của chúng tôi. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2020/12/dau-lung-an-gi.jpg",
            title:"Đau lưng nên ăn gì? Những thực phẩm tốt cho người đau lưng",
            describe: "Đau lưng là một trong những căn bệnh phổ biến nhất mà con người gặp phải.. Căn bệnh gây ra nhiều cản trở đến khả năng lao động và chất lượng cuộc sống của con người. Để có thể điều trị tận gốc bệnh đau lưng không chỉ cần sử dụng các loại thuốc, tập luyện,… mà còn cần có chế độ ăn uống phù hợp. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/nhung-sai-lam-khi-che-bien-rau-xanh1.jpg",
            title: "Đau mỏi cổ vai gáy nên ăn gì để hỗ trợ điều trị?",
            describe: "Ngoài tư thế ngủ, làm việc, học tập, tập luyện, chế độ dinh dưỡng cũng là 1 trong những nguyên nhân gây đau mỏi cổ vai gáy. Bệnh có thể gặp ở mọi lứa tuổi, đặc biệt là người già và người trưởng thành. Vậy đau mỏi cổ nên ăn gì để nhanh khỏi?",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/benh-tim-mach-nen-an-gi-thi-an-toan-va-tot-cho-suc-khoe.jpg",
            title: "Người bị mắc bệnh tim mạch nên ăn gì và không nên ăn gì?",
            describe: "Bệnh tim mạch nên ăn gì là một câu hỏi rất nhiều người quan tâm. Bệnh tim mạch là một bệnh lý vô cùng nguy hiểm đối với sức khỏe con người, đặc biệt là đối với những người cao tuổi. Theo một nghiên cứu cho thấy, bệnh tim mạch là một trong số các bệnh đứng top đầu về nguyên nhân gây tử vong ở người. Đó là một vấn đề hết sức lo ngại.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/10/che-do-dinh-duong-1400x788.jpg",
            title: "Những người mắc bệnh đau nhức xương khớp nên ăn gì?",
            describe: "Đau nhức xương khớp nên ăn gì? Cũng như những bộ phận khác trên cơ thể, xương khớp cần được đảm bảo chăm sóc, bảo vệ và đảm bảo chế độ dinh dưỡng đầy đủ để chúng luôn khỏe mạnh, đảm bảo quá trình vận động của con người. Một chế độ ăn uống hợp lý sẽ giúp xương khớp chắc khỏe, đồng thời cải thiện tốt các tình",
            date: "17/2/2024",
            url:"/"
        }
    ];

    const [first, setFirst] = useState(0);    
    const rows = 3; // số bài viết trên mỗi trang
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
      <div className="ThucDonKhoeManh">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Hỏi đáp</p>
        </div>
        <div className="bodyThucDonKhoeManh">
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
            <div className="thucDonKhoeManh">
                <h3>Thực đơn khỏe mạnh</h3>
                <div className="paragraph">
                  <p>Chuyên mục <Link className="no-underline" href="/client/newfeed/TuVanSucKhoe/ThucDonKhoeManh">Thực Đơn Khỏe Mạnh</Link> là nơi tổng hợp các bài viết về các món ăn, đồ uống, các thực đơn giúp cải thiện sức khỏe.</p>
                  <p>Các thực đơn được tổng hợp hướng tới đối tượng người trung niên, người già, người cao tuổi, người mắc một số vấn đề về sức khỏe, người đang bị bệnh tự theo dõi tại nhà. Các bài viết sẽ được Spa Trị Liệu Đông Y Hảo Nguyễn tổng hợp từ nhiều nguồn uy tín, đặc biệt là của các website bệnh viện nổi tiếng như:<Link className="no-underline" href={"http://benhviendaihocyhanoi.com/"}>Bệnh viện Đại Học Y Hà Nội</Link> , <Link className="no-underline" href={"https://bachmai.gov.vn/"}>Bệnh viện Bạch Mai</Link> ,<Link className="no-underline" href={"https://www.benhvien108.vn/home.htm"}>Bệnh viện quân đội 108</Link> ,<Link className="no-underline" href={"https://benhvien103.vn/"}>Bệnh viện 103</Link> ,… website của Bộ Y Tế, Sở Y tế Hà Nội,…Bạn hoàn toàn có thể tham khảo và tin tưởng nhưng thông tin mà chúng tôi cung cấp</p>
                </div>
                 <div className="ThucDonKhoeManh_Bottom">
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
  