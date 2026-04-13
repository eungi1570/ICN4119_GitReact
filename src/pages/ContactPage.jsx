import React from "react";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";

const ContactPage = () => {
  return (
    <div className="contact-container" style={{ padding: '40px', backgroundColor:
     '#f4f7f6', borderRadius: '15px' }}>
      {/* 디자인 수정: 제목 스타일 변경 */}
      <h2 style={{ borderBottom: '2px solid #2c3e50', display: 'inline-block',
         paddingBottom: '10px' }}>
        Contact Me
      </h2>
      <h2>연락처</h2>
      <ContactInfo />
      <ContactForm />
    </div>
  );
};

export default ContactPage; 