"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";
import { useEffect, useState } from "react";
export default function AboutUsAndMission(){
    const [data, setData] = useState(null);
    useEffect(() => {
        fetch("/json/aboutUs.json")
            .then((response) => response.json())
            .then((json) => setData(json))
            .catch((error) => console.log("Error fetch data: ", error));
    }, []);

    if (!data) return <p>Đang tải...</p>;

    return (
        <div className="AboutUs">
            <div className="AboutUsTitle">
                <div className="title">
                    <h2>Giới thiệu cơ sở chuyên chăm sóc sức khỏe, sắc đẹp Spa Trị Liệu Đông Y Hảo Nguyễn</h2>
                </div>
                <div className="describeAboutUs">
                    <p>Xã hội phát triển, nhu cầu làm đẹp và chăm sóc sức khỏe của con người cũng được chú trọng hơn. Vì vậy, các dịch vụ làm đẹp, các cơ sở spa dưỡng sinh xuất hiện ngày càng nhiều. Nhất là ở các thành phố lớn, các tỉnh là trung tâm phát triển kinh tế của các nước. Vinh dự là một trong các cơ sở dưỡng sinh, chăm sóc sức khỏe giành được sự mến mộ, tin cậy của đông đảo khách hàng, Spa Trị Liệu Đông Y Hảo NguyễnNguyễn đã và đang thực hiện rất tốt sứ mệnh của mình. Mang lại dịch vụ chuyên nghiệp, uy tín, hiệu quả với chi phí cạnh tranh nhất hiện nay.</p>
                </div>
            </div>
            <div className="AboutUsBody">
                <div className="aFewWordsSpa">
                    <h3>1. Đôi nét về Spa Trị Liệu Đông Y Hảo Nguyễn</h3>
                    {data.aFewWordsSpa.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}              
                </div>
                <div className="sharingBySpa">
                    <h3>2. Chia sẻ của Spa Trị Liệu Đông Y Hảo Nguyễn</h3>
                    {data.sharing.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}
                    <p style={{fontWeight:"500"}}>Lợi ích của dưỡng sinh Đông y</p>
                    <p>Dưỡng sinh Đông y mang lại rất nhiều lợi ích cho sức khỏe mà nhiều người chưa nắm rõ. Đó chính là những lợi ích như:</p>
                    <ul>
                        {data.subSharing.map((paragrapph, index) => (
                            <li key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragrapph}</li>
                        ))}
                    </ul>
                    {data.paraSubShar.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}
                    <ul>
                        {data.sub1Share.map((paragrapph, index) => (
                            <li key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragrapph}</li>
                        ))}
                    </ul>
                    {data.para2SubShar.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}
                    <ul>
                        {data.sub2Sahre.map((paragrapph, index) => (
                            <li key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragrapph}</li>
                        ))}
                    </ul>
                </div>
                <div className="endShareSpa">
                    {data.theEnd.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"14px", color:"#777777"}}>{paragraph}</p>
                    ))} 
                </div>
            </div>
        </div>
    );
}