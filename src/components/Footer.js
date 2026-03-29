import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const FooterContainer = styled.footer`
  background: #1a140f;
  color: #ede4c9;
  padding: 5rem 5% 2rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(to right, transparent, #d4c8a8, transparent);
    opacity: 0.3;
  }
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const FooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoImage = styled.img`
  height: 58px;
  width: auto;
  filter: brightness(1.1);
`;

const LogoText = styled.div`
  font-family: "Playfair Display", serif;
  font-size: 2rem;
  font-weight: 700;
  color: #ede4c9;
  letter-spacing: -1px;
`;

const BrandDescription = styled.p`
  max-width: 320px;
  line-height: 1.8;
  color: rgba(237, 228, 201, 0.85);
  font-size: 1.05rem;
`;

const FooterColumn = styled.div``;

const FooterTitle = styled.h3`
  font-family: "Playfair Display", serif;
  font-size: 1.4rem;
  color: #d4c8a8;
  margin-bottom: 1.8rem;
  letter-spacing: 0.5px;
`;

const FooterList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

// Missing component - Added here
const FooterItem = styled.li`
  margin: 0;
`;

const FooterLink = styled(Link)`
  color: rgba(237, 228, 201, 0.85);
  text-decoration: none;
  font-size: 1.05rem;
  transition: all 0.3s ease;
  position: relative;
  width: fit-content;

  &:hover {
    color: #d4c8a8;
    padding-left: 8px;
  }

  &::before {
    content: "→";
    position: absolute;
    left: -15px;
    opacity: 0;
    transition: all 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
    left: -5px;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  color: rgba(237, 228, 201, 0.85);
  font-size: 1.05rem;
  line-height: 1.7;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1.2rem;
  margin-top: 1.5rem;
`;

const SocialIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1.5px solid rgba(212, 200, 168, 0.4);
  border-radius: 50%;
  color: #d4c8a8;
  font-size: 1.3rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: #d4c8a8;
    color: #1a140f;
    border-color: #d4c8a8;
    transform: translateY(-4px);
  }
`;

const CopyrightBar = styled.div`
  max-width: 1400px;
  margin: 4rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid rgba(212, 200, 168, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  color: rgba(237, 228, 201, 0.6);
  font-size: 0.95rem;

  @media (max-width: 768px) {
    justify-content: center;
    text-align: center;
  }
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        {/* Brand Section */}
        <FooterBrand>
          <Logo>
            <LogoImage src="/logo.png" alt="Hapag Halina" />
            <LogoText>Hapag Halina</LogoText>
          </Logo>
          <BrandDescription>
            A celebration of Filipino flavors, heritage, and warm hospitality.
            Where every dish tells a story from our rich culinary traditions.
          </BrandDescription>
        </FooterBrand>

        {/* Quick Links */}
        <FooterColumn>
          <FooterTitle>Explore</FooterTitle>
          <FooterList>
            <FooterItem>
              <FooterLink to="/menu">Our Menu</FooterLink>
            </FooterItem>
            <FooterItem>
              <FooterLink to="/about">Our Story</FooterLink>
            </FooterItem>
            <FooterItem>
              <FooterLink to="/location">Visit Us</FooterLink>
            </FooterItem>
            <FooterItem>
              <FooterLink to="/reservations">Reservations</FooterLink>
            </FooterItem>
          </FooterList>
        </FooterColumn>

        {/* Contact */}
        <FooterColumn>
          <FooterTitle>Contact</FooterTitle>
          <ContactInfo>
            <div>123 Paseo de Roxas, Makati City</div>
            <div>Philippines 1226</div>
            <div>+63 917 123 4567</div>
            <div>hello@hapaghalina.com</div>
          </ContactInfo>
        </FooterColumn>

        {/* Hours + Social */}
        <FooterColumn>
          <FooterTitle>Visit Us</FooterTitle>
          <ContactInfo>
            <div>Monday – Thursday: 11:00 AM – 9:00 PM</div>
            <div>Friday – Saturday: 11:00 AM – 11:00 PM</div>
            <div>Sunday: 10:00 AM – 9:00 PM</div>
          </ContactInfo>

          <FooterTitle style={{ marginTop: "2.5rem" }}>
            Follow Our Journey
          </FooterTitle>
          <SocialIcons>
            <SocialIcon
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              📷
            </SocialIcon>
            <SocialIcon
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              f
            </SocialIcon>
            <SocialIcon
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              ♪
            </SocialIcon>
          </SocialIcons>
        </FooterColumn>
      </FooterContent>

      <CopyrightBar>
        <div>
          © {new Date().getFullYear()} Hapag Halina. All Rights Reserved.
        </div>
        <div>Crafted with ❤️ in the Philippines</div>
      </CopyrightBar>
    </FooterContainer>
  );
}

export default Footer;
