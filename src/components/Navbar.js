import React, { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const NavContainer = styled.nav`
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(20, 15, 10, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(212, 200, 168, 0.15);
  padding: 1.2rem 5%;
  transition: all 0.4s ease;
`;

const NavContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
`;

const LogoImage = styled.img`
  height: 52px;
  width: auto;
  filter: brightness(1.1);
`;

const LogoText = styled.div`
  font-family: "Playfair Display", serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: #ede4c9;
  letter-spacing: -1px;
  line-height: 1;
`;

const Tagline = styled.span`
  font-family: "Inter", sans-serif;
  font-size: 0.75rem;
  letter-spacing: 2px;
  color: #d4c8a8;
  opacity: 0.85;
  margin-top: 2px;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2.8rem;
  font-family: "Inter", sans-serif;
`;

const NavLink = styled(Link)`
  color: #ede4c9;
  text-decoration: none;
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  position: relative;
  transition: color 0.3s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 0;
    height: 2px;
    background: #d4c8a8;
    transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    color: #d4c8a8;
  }

  &:hover::after {
    width: 100%;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  width: 260px;
`;

const SearchBar = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(212, 200, 168, 0.2);
  border-radius: 50px;
  color: white;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }

  &:focus {
    background: rgba(255, 255, 255, 0.12);
    border-color: #d4c8a8;
    box-shadow: 0 0 0 3px rgba(212, 200, 168, 0.1);
  }
`;

const SearchIcon = styled.svg`
  position: absolute;
  left: 1.1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  fill: rgba(255, 255, 255, 0.6);
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #ede4c9;
  font-size: 1.8rem;
  cursor: pointer;
  padding: 0.5rem;

  @media (max-width: 968px) {
    display: block;
  }
`;

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    // Add your search logic here
  };

  return (
    <NavContainer>
      <NavContent>
        <Logo to="/">
          <LogoImage src="/logo.png" alt="Hapag Halina" />
          <div>
            <LogoText>Hapag Halina</LogoText>
            <Tagline>Authentic Filipino Soul</Tagline>
          </div>
        </Logo>

        <NavLinks>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/contact">Visit Us</NavLink>
          <NavLink to="/location">Location</NavLink>

          <SearchContainer>
            <SearchIcon viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </SearchIcon>
            <SearchBar
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={handleSearch}
            />
          </SearchContainer>
        </NavLinks>

        {/* Mobile Menu Button (for future mobile menu) */}
        <MobileMenuButton>☰</MobileMenuButton>
      </NavContent>
    </NavContainer>
  );
}

export default Navbar;
