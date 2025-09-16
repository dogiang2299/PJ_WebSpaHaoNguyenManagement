"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
import { Paginator } from 'primereact/paginator';
import React, { useEffect, useState } from "react";
export default function QuestionAnswer() {
    const pressSayUsData = [
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/12/bi-quyet-tre-lau-bang-phuong-phap-dung-sinh-4.jpeg",
            title: "Những bí quyết trẻ lâu theo phương pháp dưỡng sinh ",
            describe: "Sau tuổi 25, làn da của nhiều phụ nữ bắt đầu xuất hiện các dấu hiệu lão hóa như nếp nhăn, da nâu, sạm… Đây có thể là những thay đổi nhỏ khó nhận thấy. Tuy nhiên, đừng đợi đến khi các dấu hiệu rõ ràng mới bắt đầu chăm sóc bản thân! Hãy cùng Hoa Mộc Tâm An khám phá những bí quyết trẻ lâu theo phương pháp dưỡng sinh sau đây nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/12/Hong-quang-than-cuu-ich.jpg",
            title: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y",
            describe: "Dưỡng sinh tỳ vị theo nguyên tắc Đông y không còn là phương pháp mới được sử dụng khi chữa các bệnh lý liên quan. Tuy nhiên, rất ít người biết đến tác dụng hiệu quả của phương pháp dưỡng sinh tỳ vị. Vì vậy, để giúp bạn đọc hiểu rõ và an tâm sử dụng phương pháp này Hoa Mộc Tâm An sẽ cung cấp các thông tin cần thiết dưới bài viết sau đây:",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2022/05/tranh-duong-sinh-dong-y-2.jpg",
            title:"Nên mua nhượng quyền Spa dưỡng sinh đông y hay không?",
            describe: "Hiện nay, kinh doanh dịch vụ Spa dưỡng sinh đông y là con đường khởi nghiệp mà nhiều bạn trẻ lựa chọn.Tuy nhiên, để có thể kinh doanh được ngành nghề này trên một thị trường có sự cạnh tranh khốc liệt và đầy biến động thì không phải ai cũng làm được. Nên mua nhượng quyền thương hiệu hay xây dựng thương hiệu của riêng mình khi muốn khởi nghiệp là câu hỏi mà nhiều bạn vẫn đang băn khoăn. Hãy theo dõi bài viết dưới đây, bạn sẽ có thêm nhiều thông tin hữu ích và từ đó có quyết định riêng cho mình nhé. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/10/tu-van-marketing-duong-sinh-dong-y-1.jpg",
            title: "Tư vấn các hướng marketing dưỡng sinh đông y hiệu quả",
            describe: "Spa dưỡng sinh đông y là một trong những ngành nghề đang được ưa chuộng nhất hiện nay bởi nhu cầu làm đẹp, thư giãn ngày một tăng cao. Cùng với đó là các thách thức cho spa vừa và nhỏ làm sao để thu hút khách hàng đến với spa của mình. Bài viết dưới đây, Hoa Mộc Tâm An Spa sẽ tư vấn các hướng marketing dưỡng sinh đông y hiệu quả nhất đến bạn. Cùng tìm hiểu nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/09/Tuc-Duong-tam-thang-2.jpg",
            title: "Tư vấn chi phí ngân sách mở Spa dưỡng sinh đông y",
            describe: "Để hoạt động kinh doanh trong lĩnh vực spa chăm sóc sức khỏe cần lên được chi phí mở Spa dưỡng sinh đông y. Kinh doanh spa chăm sóc sức khỏe hiện nay là ý tưởng rất tuyệt vời dành cho những người yêu thích cái đẹp và muốn cung cấp dịch vụ chăm sóc sức khỏe sắc đẹp đến tất cả mọi người. Một trong số những yếu tố ảnh hưởng lớn trong kinh doanh spa đó là chi phí: chi phí đầu tư cơ sở vật chất, chi phí thiết bị máy móc, chi phí thảo dược, mặt bằng… ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/08/bua-an-mua-he.jpeg",
            title: "Trời sang thu – Thay đổi chế độ ăn uống sinh hoạt như thế nào để đảm bảo sức khỏe",
            describe: "Mùa thu là thời điểm chuyển giao giữa mùa hè và mùa đông, điều này ảnh hưởng lớn tới sức khoẻ con người, nhất là trẻ em và người già. Vì vậy, chúng ta cần có chế độ ăn uống sinh hoạt mùa thu cần tăng sức đề kháng cho cơ thể bằng cách đảm bảo chế độ ăn uống dinh dưỡng khoa học nhất. Cùng theo dõi bài viết dưới đây của chúng tôi để có thêm kiến thức dinh dưỡng và chăm sóc tốt hơn cho những người thân yêu của mình nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2022/04/duongsinhdongy-Large.jpg",
            title:"Lợi ích mô hình nhượng quyền spa đông y dưỡng sinh chăm sóc sức khỏe",
            describe: "Spa chăm sóc sức khỏe đông y dưỡng sinh là xu hướng và tương lai trong thế kỷ 21. Chất lượng đời sống được nâng cao, con người đã biết chú trọng hơn đến sức khỏe. Đặc biệt, ưu tiên các phương pháp và sản phẩm mang tính tự nhiên. Nắm bắt cơ hội vô cùng tiềm năng này Hoa Mộc Tâm An Spa đã đẩy mạnh mô Nhượng quyền spa đông y dưỡng sinh chăm sóc sức khỏe. Giúp các bạn khởi nghiệp tiết kiệm thời gian xây dựng thương hiệu, chi phí và nhanh chóng đạt được thành công trong lĩnh vực chăm sóc sức khỏe đông y dưỡng sinh. ",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/09/ho-tro-chuyen-giao-dao-tao-set-up-spa-3.png",
            title: "Hoa Mộc Tâm An Spa hỗ trợ chuyển giao – đào tạo – Setup Spa dưỡng sinh Đông Y",
            describe: "Sức khỏe và sắc đẹp là xu hướng đang được rất nhiều các chị em phụ nữ quan tâm hiện nay, nhất là các phương pháp làm đẹp mang tính tự nhiên. Vì vậy Setup Spa dưỡng sinh Đông Y và đào tạo các khóa học spa dưỡng sinh đang là sự lựa chọn hàng đầu của các học viên. Nắm bắt được xu hướng này, Hoa Mộc Tâm An Spa đẩy mạnh chuyển giao, đào tạo, setup Spa dưỡng sinh Đông Y. Giúp các bạn khởi nghiệp tiết kiệm thời gian xây dựng thương hiệu và đạt được thành công trong lĩnh vực chăm sóc sắc đẹp.",
            date: "17/2/2024",
            url:"/"
        }
        ,
        {
            img : "https://hoamoctamanspa.vn/wp-content/uploads/2022/11/1-top-5-dia-diem-goi-dau-duong-sinh-uy-tin-tai-Hai-Duong.jpg",
            title:"Top 5 địa điểm gội đầu dưỡng sinh uy tín tại Hải Dương",
            describe: "Hiện nay, gội đầu dưỡng sinh đang trở thành xu hướng thư giãn, chăm sóc bản thân được nhiều chị em lựa chọn. Gội đầu dưỡng sinh không chỉ giúp bạn chăm sóc mái tóc mà còn có thể giúp đả thông kinh lạc, giảm căng thẳng, đem đến sự sảng khoái để bạn có thể làm việc tốt hơn. Hãy theo chân chúng tôi dạo quanh một vòng Hải Dương và  khám phá những địa điểm gội đầu dưỡng sinh uy tín nhất nhé!",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/02/giam-trieu-chung-choang-vang-dau-oc-1-1536x1024.jpg",
            title: "Giảm triệu chứng choáng váng đầu óc, thở dốc, hụt hơi bằng Đông y dưỡng sinh",
            describe: "Bạn bị choáng váng đầu óc, thở dốc và có dấu hiệu hụt hơi thì không thể bỏ qua phương pháp Đông y dưỡng sinh để giảm các triệu chứng đó. Bằng cách áp dụng các phương pháp dưỡng sinh, chúng ta sẽ nâng cao được thể trạng của mình, kích thích lưu thông khí huyết, đả thông kinh lạc.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2022/02/tieu-dem-nhieu-lan-co-nguy-hiem-khong.jpg",
            title: "Giảm tình trạng tiểu nhiều lần, tiểu đêm cho người già bằng phương pháp Đông y dưỡng sinh",
            describe: "Bệnh tiểu đêm bắt nguồn từ rất nhiều nguyên nhân khác nhau. Các nền y học đã nghiên cứu và phát hiện ra rằng, tiểu đêm có khả năng do một số bệnh lý về thần kinh, bài tiết hoặc là do bệnh lý về thận. Dù là với nguyên do nào đi chăng nữa, việc giảm tình trạng tiểu đêm nhiều lần, tiểu đêm ở người già bằng phương pháp Đông y dưỡng sinh trị tiểu đêm cũng mang lại kết quả đáng khen ngợi.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "https://hoamoctamanspa.vn/wp-content/uploads/2021/12/dau-mo-5.jpg",
            title: "Tại sao người già không nên ăn nhiều dầu mỡ mỗi ngày?",
            describe: "Dầu mỡ là chất mà ai cũng nên hạn chế đặc biệt là người già. Vậy tại sao người già không nên ăn nhiều dầu mỡ trong những bữa? Cùng tìm hiểu với Hoa Mộc Tâm An qua bài viết sau đây nhé!",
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
  