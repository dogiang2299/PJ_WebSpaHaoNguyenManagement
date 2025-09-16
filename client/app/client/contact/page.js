"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { InputText } from "primereact/inputtext";
import "@/styles/globals.css";
import { Button } from "primereact/button";
import { Label } from "recharts";
export default function Contact() {
  const router = useRouter();
    return (
      <div className="Contact">
        <div className="contactHeader">
          <p><Button label="Trang chủ" icon="pi pi-angle-right" iconPos="right" onClick={() => router.push("/")} 
          style={{backgroundColor:"transparent", padding:"0", fontWeight:"400", color:"#7B5A25"}} /> Liên hệ</p>
        </div>
        <div className="contactBody">
            <div className="contactBody_Left">
                <h4> Liên hệ</h4>
                <div className="information_contact">
                  <form action={"#"} className="form_Contact">
                      <div className="infor_">
                        <span>Họ và tên</span>
                        <InputText placeholder="Nhập họ và tên" id="nameCustomer"></InputText>
                      </div>
                      <div className="infor_">
                        <span>Số điện thoại</span>
                        <InputText placeholder="Nhập số điện thoại" id="phoneNumber"></InputText>
                      </div>
                      <div className="infor_">
                        <span>Email</span>
                        <InputText placeholder="Nhập emailemail" id="Email"></InputText>
                      </div>
                      <div className="infor_">
                        <span>Nội dung liên hệ</span>
                        <textarea placeholder="Nhập nội dung liên hệ" id="contactContent"></textarea>
                      </div>
                  </form>
                </div>
            </div>
            <div className="contactBody_Right">
              <div className="Facebook">
                <Link href={"https://www.facebook.com/hao.ng.9047"} className="no-underline">
                  <div className="faceTop">
                    <img src="/480961032_2091525501310318_3711819578876459017_n.jpg"></img>
                    <div className="contact_personal">
                      <div className="img"><img src="/432145532_1831497660646438_5011649667171304784_n.jpg"></img></div>
                      <div className="nameFacebook">
                        <div className="nameLeft">
                          <div className="inf">
                            <h3>Nguyễn Hảo</h3>
                            <p>61k người theo dõi</p>
                          </div>
                          <div className="friendFacebook">
                            <img src="/432145532_1831497660646438_5011649667171304784_n.jpg"></img>
                            <img src="/428704882_1823447461491481_3966444475217086516_n.jpg"></img>
                            <img src="/340596587_1640321039765470_6034912530965196863_n.jpg"></img>
                            <img src="/475305886_1763415070895096_6386957904177072137_n.jpg"></img>
                            <img src="/468409301_1251876069467039_4199432956726688014_n.jpg"></img>
                            <img src="/468813164_1252525389402107_6961187434294772951_n.jpg"></img>
                          </div>
                        </div>
                        <div className="nameRight">
                          <Button className="follow" icon="pi pi-eye" label="Theo dõi"></Button>
                          <Button className="search" icon="pi pi-search" label="Tìm kiếm"></Button>
                        </div>
                      </div>
                    </div>
                  </div>     
                  
                </Link>
              </div>
                
            </div>
        </div>
      </div>
    );
  }
  