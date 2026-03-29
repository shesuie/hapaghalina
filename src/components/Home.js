import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const HeroSection = styled.section`
  position: relative;
  height: 100vh;
  min-height: 800px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: white;

  /* Beautiful dark overlay with subtle gold accent */
  background:
    linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.75)),
    url("/hero-image.png") center/cover no-repeat fixed;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at center,
      rgba(185, 178, 138, 0.08) 0%,
      transparent 70%
    );
    pointer-events: none;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 900px;
  padding: 2rem;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: "Playfair Display", serif;
  font-size: 1.4rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: #d4c8a8;
  margin-bottom: 1rem;
  opacity: 0.9;
`;

const Title = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: clamp(3.5rem, 8vw, 6.5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: #ede4c9;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
  letter-spacing: -2px;
`;

const Description = styled.p`
  font-size: 1.35rem;
  max-width: 680px;
  margin: 0 auto 3rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.95);
  font-weight: 300;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  padding: 1.1rem 3rem;
  background: transparent;
  color: #ede4c9;
  border: 2px solid #d4c8a8;
  border-radius: 50px;
  font-size: 1.15rem;
  font-weight: 600;
  text-decoration: none;
  letter-spacing: 1px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &:hover {
    background: #d4c8a8;
    color: #1a1a1a;
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(212, 200, 168, 0.3);
  }

  &::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 40%;
    height: 400%;
    background: linear-gradient(
      120deg,
      transparent,
      rgba(255, 255, 255, 0.4),
      transparent
    );
    transform: skewX(-25deg);
    transition: left 0.6s;
  }

  &:hover::after {
    left: 150%;
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.7;
  transition: opacity 0.3s;

  &:hover {
    opacity: 1;
  }
`;

const ScrollText = styled.span`
  font-size: 0.85rem;
  letter-spacing: 2px;
  color: #d4c8a8;
`;

const ScrollLine = styled.div`
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, transparent, #d4c8a8, transparent);
`;

function Home() {
  return (
    <HeroSection>
      <HeroContent>
        <Subtitle>Manila • Since 2024</Subtitle>
        <Title>Hapag Halina</Title>
        <Description>
          Where every plate tells a story. Experience the soul of Filipino
          cuisine through modern interpretations of cherished family recipes in
          an elegant setting.
        </Description>
        <CTAButton to="/menu">Explore Our Menu</CTAButton>
      </HeroContent>

      <ScrollIndicator>
        <ScrollText>SCROLL TO DISCOVER</ScrollText>
        <ScrollLine />
      </ScrollIndicator>
    </HeroSection>
  );
}

export default Home;
