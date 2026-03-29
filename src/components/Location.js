import React from 'react';
import styled from 'styled-components';

const LocationContainer = styled.div`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const LocationTitle = styled.h1`
  text-align: center;
  color: #B9B28A;
  margin-bottom: 3rem;
  font-size: 2.5rem;
`;

const LocationContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const LocationInfo = styled.div`
  h2 {
    color: #B9B28A;
    margin-bottom: 1.5rem;
    font-size: 2rem;
  }

  p {
    color: #666;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: #666;

  svg {
    margin-right: 1rem;
    color: #B9B28A;
  }
`;

const DirectionsButton = styled.a`
  display: inline-block;
  background-color: #B9B28A;
  color: white;
  padding: 1rem 2rem;
  border-radius: 4px;
  text-decoration: none;
  margin-top: 2rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #A52A2A;
  }
`;

function Location() {
  return (
    <LocationContainer>
      <LocationTitle>Our Location</LocationTitle>
      <LocationContent>
        <MapContainer>
          <iframe
            title="Hapag Halina Location"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345096034!2d144.95373631531984!3d-37.817327679751734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEmporium%20Melbourne!5e0!3m2!1sen!2sus!4v1645369870000!5m2!1sen!2sus"
            allowFullScreen
          />
        </MapContainer>
        <LocationInfo>
          <h2>Visit Us</h2>
          <p>
            We're conveniently located in the heart of the city, making it easy for you to
            enjoy our authentic Filipino cuisine. Whether you're coming for lunch or dinner,
            we look forward to welcoming you to Hapag Halina.
          </p>
          <InfoItem>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
              <path d="M12 6C9.79 6 8 7.79 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 7.79 14.21 6 12 6ZM12 12C10.9 12 10 11.1 10 10C10 8.9 10.9 8 12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12Z" fill="currentColor"/>
            </svg>
            123 Restaurant Street, City, State 12345
          </InfoItem>
          <InfoItem>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
            </svg>
            Located in the downtown area, near public transportation
          </InfoItem>
          <InfoItem>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
              <path d="M12 6C9.79 6 8 7.79 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 7.79 14.21 6 12 6ZM12 12C10.9 12 10 11.1 10 10C10 8.9 10.9 8 12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12Z" fill="currentColor"/>
            </svg>
            Parking available in the nearby parking garage
          </InfoItem>
          <DirectionsButton
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </DirectionsButton>
        </LocationInfo>
      </LocationContent>
    </LocationContainer>
  );
}

export default Location; 