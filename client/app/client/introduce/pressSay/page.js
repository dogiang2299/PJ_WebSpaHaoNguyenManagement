"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";
import React, { useEffect, useState } from "react";

export default function PressSay(){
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

    const pressSayUsData = [
        {
            img: "/1KHACH-HANG.jpg",
            title: "Afamily.vn – Hoa Mộc Tâm An – Spa dưỡng chăm sóc sức khoẻ đáng lưu tâm tại Hà Nội",
            describe: "Đối với một thành phố lớn như Hà Nội thì việc tìm kiếm cho mình một cơ sở chăm sóc sức khỏe bằng phương pháp dưỡng sinh không phải là vấn đề quá khó khăn.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/banner7.jpg",
            title: "Alobacsi.vn – Hoa Mộc Tâm An trung tâm dưỡng sinh đông y đáng tin cậy",
            describe: "Dưỡng sinh Đông y hiện đang là cách chăm sóc sức khỏe toàn diện mang lại sức khỏe, sắc đẹp từ sâu bên trong cơ thể. Mang lại giá trị lợi ích nổi bật cả về thể chất lẫn tinh thần đang được rất nhiều người ưa chuộng. Hiện nay có rất nhiều trung tâm dưỡng sinh Đông y hoạt động nhưng Hoa Mộc Tâm An vẫn là lựa chọn hoàn hảo nhất, đem lại giá trị dịch vụ xứng đáng với giá trị tiền bạc khách hàng phải bỏ ra.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img : "/hmtaspa.jpg",
            title:"Giadinh.net.vn – Chuỗi Hoa Mộc Tâm An Spa – Chuẩn đông y Dưỡng Sinh từ Trung Hoa",
            describe: "Dưỡng sinh đông y là liệu pháp chăm sóc sức khỏe an toàn, thân thiện với sức khỏe. Mang lại năng lượng sống tích cực, chăm sóc sắc đẹp, giảm căng thẳng, stress được nhiều người lựa chọn. Chuỗi Hoa Mộc Tâm An Spa – chuẩn dưỡng sinh từ Trung Hoa là một trong những địa chỉ uy tín hàng đầu hiện nay.",
            date: "17/2/2024",
            url:"/"
        },
        {
            img: "/hoamoc1.jpg",
            title: "Khai trương Hoa Mộc Tâm An Spa Hà Đông",
            describe: "Suckhoedoisong.vn – Với mong muốn đáp ứng nhu cầu sử dụng dịch vụ spa dưỡng sinh, chăm sóc sức khỏe toàn diện. Giúp mọi người sống vui, sống khỏe, tránh xa bệnh tật và những cơn đau nhức xương khớp gây ra phiền toái cho cuộc sống thường ngày.",
            date: "17/2/2024",
            url:"/"
        }
    ];

    const pressSayTemplate = (pressSayUs) => {
        return(
            <div className="pressSayUs_">
                <a href={pressSayUs.url}>
                    <div className="pressSayUs__img"><img src={pressSayUs.img}></img></div>
                    <div className="pressSayUs__inf">
                        <span className="pressTitle"> {pressSayUs.title}</span>
                        <span className="pressDescribe"> {truncateText(pressSayUs.describe, 15)}</span>
                        <div className="btn">
                            <span className="desDate">{pressSayUs.date}</span>
                        </div>
                        
                    </div>
                </a>
            </div>
        )
    }

    return(
        <div className="pressSay">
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
            <div className="pressSayRight">
                <div className="title"><p>Báo chí nói về chúng tôi</p></div>
                <div className="pressSayUs">
                    {pressSayUsData.map((items, indexs) => (
                        <React.Fragment key={indexs}>
                            {pressSayTemplate(items)}
                        </React.Fragment>
                    ))}
                </div>
            </div>

        </div>
    )
}