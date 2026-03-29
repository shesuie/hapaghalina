import React from 'react';
import styled from 'styled-components';

const AboutContainer = styled.div`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const AboutTitle = styled.h1`
  text-align: center;
  color: #B9B28A;
  margin-bottom: 3rem;
  font-size: 2.5rem;
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutImage = styled.img`
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const AboutText = styled.div`
  h2 {
    color: #B9B28A;
    margin-bottom: 1.5rem;
    font-size: 2rem;
  }

  p {
    color: #666;
    line-height: 1.8;
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
  }
`;

const ValuesList = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 2rem;
`;

const ValueItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: #666;

  &::before {
    content: "•";
    color: #8B0000;
    font-weight: bold;
    margin-right: 1rem;
  }
`;

function About() {
  return (
    <AboutContainer>
      <AboutTitle>About Hapag Halina</AboutTitle>
      <AboutContent>
        <AboutImage src="/about-restaurant.png" alt="Hapag Halina Restaurant" />
        <AboutText>
          <h2>Our Story</h2>
          <p>
            Hapag Halina was founded in 2010 with a simple mission: to bring the authentic
            flavors of Filipino cuisine to our community. Our name, which means "Welcome to
            the Table" in Filipino, reflects our commitment to creating a warm and welcoming
            atmosphere where everyone can experience the rich culinary heritage of the
            Philippines.
          </p>
          <p>
            Our chefs, trained in traditional Filipino cooking techniques, use only the
            freshest ingredients to create dishes that honor our cultural roots while
            embracing modern culinary innovation.
          </p>
          <h2>Our Values</h2>
          <ValuesList>
            <ValueItem>Authenticity in every dish we serve</ValueItem>
            <ValueItem>Quality ingredients sourced locally when possible</ValueItem>
            <ValueItem>Warm hospitality and excellent service</ValueItem>
            <ValueItem>Preservation of Filipino culinary traditions</ValueItem>
            <ValueItem>Creating memorable dining experiences</ValueItem>
          </ValuesList>
        </AboutText>
      </AboutContent>
    </AboutContainer>
  );
}

export default About; 