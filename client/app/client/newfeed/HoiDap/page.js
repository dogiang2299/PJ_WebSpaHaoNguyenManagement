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

export default function VissionAndMission(){
    const [data, setData] = useState(null);
    useEffect(() => {
        fetch("/json/vissionAndMission.json")
            .then((response) => response.json())
            .then((json) => setData(json))
            .catch((error) => console.log("Error fetch data: ", error));
    }, []);

    if (!data) return <p>Đang tải...</p>;

    return (
        <div className="vissionMission">
            <div className="vissionTitle">
                <h2>Tầm nhìn, sứ mệnh và giá trị cốt lõi đến từ Spa Trị Liệu Đông Y Hảo Nguyễn </h2>
            </div>
            <div className="vissionBody">
                <div className="coreValues">
                    <h3>1. Giá trị cốt lõi</h3>
                    {data.coreValues.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}              
                </div>
                <div className="vision">
                    <h3>2. Tầm nhìn</h3>
                    {data.vision.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}
                </div>
                <div className="missionmission">
                    <h3>3. Xứ mệnh</h3>
                    {data.vision.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"15px", color:"#777777"}}>{paragraph}</p>
                    ))}
                </div>
                <div className="endShareSpa">
                    <h3>Thông tin công ty</h3>
                    {data.theEnd.map((paragraph, index) => (
                        <p key={index} style={{marginBottom:"10px", fontSize:"14px", color:"#777777"}}>{paragraph}</p>
                    ))} 
                    <p>Website: <a href="http://localhost:3000">http://localhost:3000</a> </p>
                </div>
            </div>
        </div>
    );
}