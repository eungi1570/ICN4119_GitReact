import React from "react";
import ProfileCard from "../components/ProfileCard";
import SkillsList from "../components/SkillsList";

const AboutPage = () => {
  const skills = ["HTML/CSS", "JavaScript", "React", "Node.js"];

  return (
    <div className="about-container">
      <h2>자기소개</h2>
      {/* 소개의 말 추가*/}
      <p style={{ color: '#666', fontSize: '1.1rem' }}>끊임없이 성장하는 개발자, 이은기입니다.</p>
      <ProfileCard />
      <SkillsList skills={skills} />
    </div>
  );
};

export default AboutPage; 