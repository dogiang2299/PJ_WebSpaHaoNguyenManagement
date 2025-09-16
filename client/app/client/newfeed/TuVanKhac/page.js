"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { Paginator } from 'primereact/paginator';
import React, { useEffect, useState } from "react";
export default function OtherAdvice() {
    const pressSayUsData = [
        {
            img: "https://acc.vn/wp-content/uploads/2023/02/dau-bap-chan.jpg",
            title: "Khi bị căng cơ bắp chân thì phải làm sao để giảm đau?",
            describe: "Bị căng cơ bắp chân là tình trạng mà ít nhiều ta đã gặp phải trong cuộc sống thường ngày. Và gây ra rất nhiều khó khăn cho việc di chuyển cũng như trong hoạt động thường ngày. Vậy khi bị căng cơ bắp chân thì phải làm sao?",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/la-vong-tri-mat-ngu.jpg",
            title: "Có thể ăn lá vông trị mất ngủ đúng không?",
            describe: "Mất ngủ là bệnh thường ở tất cả mọi lứa tuổi hiện nay và có nhiều bài thuốc hay từ lá vông được truyền tai nhau. Vậy ăn lá vông trị mất ngủ đúng không? Hãy cùng nhau đi tìm đáp chính xác nhất nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "/dau-e-am-toan-than-5.png",
            title:"Khi gặp tình trạng đau ê ẩm toàn thân làm sao để hết?",
            describe: "Đau nhức toàn thân là vấn đề hay gặp với mọi người hiện nay. Nó khiến cho bạn bị mệt mỏi, đau ê ẩm không thể làm tốt công việc. Lúc đó bạn chỉ muốn nghỉ ngơi ngay trên giường bởi không còn tâm trí để làm việc nào khác. Để bạn không còn bị hành hạ bởi những cơn đau buốt giá như vậy nữa. Hãy tìm cách giải quyết tình trạng đau ê ẩm toàn thân làm sao để hết nhé. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/chuot-rut-o-chan-3.jpg",
            title: "Khi bạn bị chuột rút ở chân khi ngủ phải làm sao?",
            describe: "Chuột rút trên cơ thể đặc biệt ở chân là một hiện tượng khá phổ biến hiện nay. Vậy khi bạn bị chuột rút ở chân khi ngủ phải làm sao? Mình hãy cùng nhau đi tìm đáp án cho câu hỏi này nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/nam-ngu-khong-goi-dau-co-tot-khong-3.jpg",
            title: "Giải đáp thắc mắc: Nằm ngủ không dùng gối có tốt không?",
            describe: "Hầu hết ai trong chúng ta khi ngủ cũng đều có thói quen dùng gối để kê ở cổ và đầu. Thế nhưng theo nhiều nghiên cứu thì việc ngủ không có gối sẽ đem lại nhiều lợi ích về sức khỏe mà bạn không hề biết tới. Hãy cùng chúng tôi tìm hiểu những điều tuyệt vời của việc nằm ngủ không dùng gối và giải đáp đáp tại sao nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/dau-tay-trai-khong-khoi-1.jpg",
            title: "Đau tay trái có nguy hiểm không? Nguyên nhân và cách phòng ngừa",
            describe: "Hiện nay, rất nhiều người mắc phải những căn bệnh về xương khớp. Những bệnh về xương khớp điển hình như đau mỏi lưng, đau đầu gối, thoái hóa,… Nguyên nhân có thể do thay đổi thời tiết, do bạn dùng sức quá nhiều,… Dù có là do nguyên nhân nào đi chăng nữa bạn cũng cần phải khắc phục và chữa trị ngay. Một trong những căn bệnh thường gặp là đau tay trái, hãy cùng tìm hiểu về căn bệnh này nha",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "/dau-tay-phai-la-benh-gi.jpg",
            title:"Đau tay phải là bệnh gì? Nguyên nhân và cách phòng ngừa hiệu quả",
            describe: "Đau tay phải là bệnh gì? Có phải bạn cũng đang bị đau tay phải hay không? Hãy cảnh giác với biểu hiện này vì đôi khi nó không đơn thuần là những cơn đau thông thường. Bị đau tay phải rất có thể là dấu hiệu báo trước cho bạn về tình trạng sức khỏe của bản thân. Nếu như chúng ta luôn bỏ qua những cơn đau này thì hậu quả thực sự không ai có thể lường trước được. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/20190913_105426_798251_dau-co-gay.max-800x800-1.jpg",
            title: "Đau vùng cổ sau gáy cảnh báo bệnh gì?",
            describe: "Đau vùng cổ sau gáy là một trong những biểu hiện thường gặp ở nhiều người và ở cả những độ tuổi khác nhau. Liệu rằng triệu chứng này có phải là biểu hiện cảnh báo cho chúng ta biết mình đang có nguy cơ hoặc đã mắc phải bệnh gì hay không? Nếu như bạn đang gặp phải vấn đề này thì đừng chủ quan, hãy tham khảo một số chia sẻ dưới đây của chúng tôi để chủ động nắm bắt tình hình sức khỏe của bản thân và có những giải pháp điều trị kịp thời trước khi quá muộn",
            date: "17/2/2024",
            url:"/"
        }
        ,
        {
            img : "/dau-lung-moi-goi-3.jpg",
            title:"Đau lưng mỏi gối tê tay có nguy hiểm không ?",
            describe: "Trước đây chứng bệnh đau lưng mỏi gối tê tay thường xảy ra ở người cao tuổi. Tuy nhiên, trong xã hội hiện đại, chứng bệnh này đang có xu hướng trẻ hóa về độ tuổi khiến cho tỷ lệ người bị đau lưng mỏi gối tê tay tăng đột biến. Vậy đau lưng mỏi gối tê tay có nguy hiểm không? Bệnh có những triệu chứng gì?",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/hong-quan-than-cuu-co-768x517.jpg",
            title: "Hồng quang thần cứu là gì? Các liệu pháp hồng quang cứu HMTA",
            describe: "Hồng quang thần cứu là gì? Thuật ngữ này chắc hẳn cũng đang là nỗi băn khoăn của nhiều người. Vừa đọc đến tên thì có vẻ khá trừu tượng nhưng cụ thể về thuật ngữ này thì chỉ ngay khi nhắc đến là bạn đều có thể nhận ra. Vậy để trả lời cho câu hỏi trên, bạn hãy cùng Hoa Mộc Tâm An tìm hiểu đôi nét về hồng quang thần cứu và xem rằng nó có tác dụng gì đối với con người hiện nay.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/cang-co-bap-chan.jpg",
            title: "Khi bị căng cơ bắp chân thì phải làm sao để giảm đau?",
            describe: "Bị căng cơ bắp chân là tình trạng mà ít nhiều ta đã gặp phải trong cuộc sống thường ngày. Và gây ra rất nhiều khó khăn cho việc di chuyển cũng như trong hoạt động thường ngày. Vậy khi bị căng cơ bắp chân thì phải làm sao?",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/la-vong-tri-mat-ngu.jpg",
            title: "Có thể ăn lá vông trị mất ngủ đúng không?",
            describe: "Mất ngủ là bệnh thường ở tất cả mọi lứa tuổi hiện nay và có nhiều bài thuốc hay từ lá vông được truyền tai nhau. Vậy ăn lá vông trị mất ngủ đúng không? Hãy cùng nhau đi tìm đáp chính xác nhất nhé!",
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
      <div className="QuestionAnswer">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Hỏi đáp</p>
        </div>
        <div className="bodyQuestion">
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
            <div className="questionAnswer">
                <h3>Hỏi đáp</h3>
                {data.chuyenmuc.map((paragraph, index) => (
                    <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                ))} 
                 <div className="questionAnswer_Bottom">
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
  