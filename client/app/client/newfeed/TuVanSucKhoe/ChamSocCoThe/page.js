"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { Paginator } from 'primereact/paginator';
import React, { useEffect, useState } from "react";
import Link from "next/link";
export default function ChamSocCoThe() {
    const pressSayUsData = [
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/12/cai-thien-tri-nho-3.jpg",
            title: "5+ bí kíp vàng cải thiện trí nhớ cho người trung niên",
            describe: "Lứa tuổi trung niên là lứa tuổi cơ thể sẽ có nhiều sự thay đổi nhất. Và cũng là lứa tuổi xuất hiện mọi mối nguy hại cho sức khỏe. Đặc biệt là sự suy thoái não bộ và suy giảm trí nhớ. Vậy phải làm gì để cải thiện trí nhớ cho người trung niên? 5+ bí kíp vàng dưới đây sẽ giúp bạn cải thiện tất cả.",
            date: "17/2/2024",
            url:"/"
        },
        
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2021/12/chua-dau-vai-gay-ngai-cuu.jpg",
            title:"101+ Cách chữa đau vai gáy bằng ngải cứu đơn giản và giảm đau nhanh",
            describe: "Đau vai gáy là một trong những nỗi lo của nhiều người hiện nay. Bởi cơn đau khiến cho bạn khó khăn khi vận động, sinh động mỗi ngày. Vì vậy hãy tìm hiểu cách chữa đau vai gáy bằng ngải cứu an toàn, hiệu quả sau nhé. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/12/tu-the-yo-ga-An-Do-mang-lai-cho-ban-giac-ngu-sau.jpg",
            title: "Tư thế yoga Ấn Độ mang đến cho bạn giấc ngủ sâu",
            describe: "Bạn đang mất ngủ và thường xuyên phải sử dụng các loại thuốc để có một giấc ngủ sâu nhưng tất cả đều không mang lại hiệu quả tích cực. Hoa Mộc Tâm an sẽ hướng dẫn bạn tư thế yoga Ấn Độ để mang đến cho bạn một giấc ngủ sâu mà không gây hại cho cơ thể. Hoa Mộc Tâm An sẽ hướng dẫn bạn tư thế  yoga Ấn Độ  mang đến cho bạn một giấc ngủ sâu mà không có hại cho cơ thể.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/05/cac-huyet-dao-o-mat-3.jpg",
            title: "Các huyệt đạo ở mặt và những hiệu quả tuyệt vời khi bấm huyệt",
            describe: "Trong nhiều năm gần đây, có rất nhiều người lạm dụng thuốc tân dược để chữa trị bệnh mà lại bỏ qua những phương pháp vô cùng đơn giản nhưng đem lại hiệu quả cao đó chính là tự bấm các huyệt đạo ở mặt. Vậy vị trí của các huyệt đó nằm ở đâu cũng như những nguyên tắc cơ bản để bấm huyệt sao cho đúng? Chúng ta hãy cùng bắt đầu từ những bước đơn giản dưới đây.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/04/tu-the-ngu-cho-nguoi-bi-dau-lung-3.jpg",
            title: "“Bỏ túi” những tư thế nằm ngủ cho người đau lưng đơn giản mà hiệu quả",
            describe: "Đau lưng là tình trạng mà đối tượng nào cũng đều gặp phải ít nhất một lần trong đời. Những cơn đau không chỉ gây khó chịu mà còn ảnh hưởng rất lớn tới vận động và sinh hoạt của người bệnh. Hầu hết các cơn đau bắt nguồn do bạn nằm sai cách. Nếu bạn chưa biết tư thế nằm ngủ cho người đau lưng như thế nào là đúng và chuẩn thì đừng bỏ lỡ bài viết sau.",
            date: "17/2/2024",
            url:"/"
        },
        {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/hinh-anh-xuong-cut.jpg",
          title: "Đau xương cụt ở nam giới có gây nguy hiểm hay không?",
          describe: "Đau xương cụt ở nam giới và nữ giới là một trong những bệnh lý rất thường gặp ở người.Tuy nhiên có vẻ căn bệnh này lại ít được để ý tới. Nếu không chẩn đoán sớm nguyên nhân và đưa ra cách điều trị sẽ có thể gây nhiều hậu quả nguy hiểm tới sức khỏe.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/tang-cuong-mau-len-nao.jpg",
          title: "Cách tăng cường máu lên não tự nhiên không cần dùng thuốc",
          describe: "Nhiều người tìm đến thuốc như cách tăng cường máu lên não hiệu quả nhất. Tuy nhiên, sử dụng thuốc không có chỉ định của bác sĩ rất nguy hiểm, có thể gặp phải những tác dụng phụ không thể lường trước. ",
          date: "17/2/2024",
          url:"/"
      },
      {
          img : "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/di-ngu-som.jpg",
          title:"Thói quen tốt cho não bộ khỏe mạnh được khuyên duy trì",
          describe: "Bộ não là một trong những bộ phận rất quan trọng của con người. Nếu không chăm sóc tốt não bộ của mình sẽ dẫn đến những căn bệnh như nhức đầu, đau đầu,… Vậy làm thế nào để bộ não khỏe mạnh? Hãy cùng chúng tôi tìm hiểu về 10 thói quen tốt cho não bộ khỏe mạnh.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/da-chay-xe.jpg",
          title: "Bài độc ngũ hành siêu năng – loại bỏ độc tố cải thiện sức khỏe",
          describe: "Đào thải độc tố ra khỏi cơ thể là cách cải thiện sức khỏe.tốt nhất và an toàn nhất. Dưỡng sinh bài độc ngũ hành siêu năng chính là liệu pháp giúp chúng ta có sức khỏe tốt hơn để chống quá quá trình lão hóa và.ngăn ngừa bệnh tật.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/hong-quan-than-cuu.jpg",
          title: "Liệu trình bài độc axit trong cơ thể",
          describe: "Theo bạn, tính axit trong cơ thể chúng ta như thế nào? Biểu hiện của nó ra sao? Có cách nào để  khắc phục không? Để trả lời cho những câu hỏi này, ngay sau đây chúng tôi sẽ chia sẻ đến các bạn liệu trình bài độc axit có trong cơ thể. Hãy cùng theo dõi bài viết này nhé!.",
          date: "17/2/2024",
          url:"/"
      },
      {
          img: "https://hoamoctamanspa.vn/wp-content/uploads/2020/11/chuan-bi-xong-hoi.jpg",
          title: "Giới thiệu liệu pháp xông hơi bài độc chăm sóc và làm đẹp",
          describe: "Liệu pháp xông hơi bài độc là một trong các biện pháp dưỡng sinh đông y chăm sóc sức khỏe toàn diện thu hút được sự quan tâm của đông đảo mọi người. Để hiểu rõ hơn về liệu pháp xông hơi bài độc là gì, mang lại tác dụng như thế nào cho sức khỏe và lựa chọn được địa chỉ xông hơi uy tín tại Hà Nội, bạn đọc đừng bỏ lỡ nội dung bài viết dưới đây.",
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
      <div className="ChamSocCoThe">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Chăm sóc cơ thể</p>
        </div>
        <div className="bodyChamSocCoThe">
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
            <div className="chamSocCoThe">
                <h3>Chăm sóc cơ thể</h3>
                <div className="paragraph">
                  <p>Chuyên mục <Link href={"client/newfeed/TuVanSucKhoe/ChamSocCoThe"}></Link> Chăm Sóc Cơ Thể là nơi tổng hợp các bài viết về việc chăm sóc cơ thể cho người trung niên, người già, cao tuổi. Giúp những đối tượng này cải thiện sức khỏe cụ thể là các bộ phận cụ thể như: phần đầu, cổ, vai, gáy, lưng eo, mông, ngực, tay, chân… các bộ phận trong cơ thể như lưng, tim, gan, tỳ vị,…</p>
                  <p>Chuyên mục này là một chuyên mục nhỏ của Tư Vấn Sức Khỏe. Bạn có thể tìm hiểu chi tiết các bài viết chăm sóc cho từng bộ phận. Ví dụ như phần đầu sẽ gồm những bài viết về phần đầu của cơ thể. Phần lưng eo sẽ tập chung các bài viết vùng lưng eo. Các phần khác nhau phù hợp với vấn đề bạn gặp phải.</p>
                  <p>Spa Trị Liệu Đông Y Hảo Nguyễn mong rằng bạn có được kiến thức vững vàng. Một sức khỏe tốt sau khi tham khảo những bài viết này! Nếu có ý kiến góp ý vui lòng liên hệ với chúng tôi qua email: lamchankhang6699522@gmail.com. Chúng tôi sẽ phải hồi thông tin đến bạn đọc một cách nhanh nhất.</p>
                </div>
                 <div className="ChamSocCoThe_Bottom">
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
  