import React from 'react';
import styled from 'styled-components';

const MenuContainer = styled.div`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const MenuTitle = styled.h1`
  text-align: center;
  color: #B9B28A;
  margin-bottom: 3rem;
  font-size: 2.5rem;
`;

const MenuSection = styled.section`
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  color: #B9B28A;
  margin-bottom: 2rem;
  font-size: 2rem;
  border-bottom: 2px solid #FFD700;
  padding-bottom: 0.5rem;
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const MenuItem = styled.div`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ItemImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ItemContent = styled.div`
  padding: 1.5rem;
`;

const ItemTitle = styled.h3`
  color: #8B0000;
  margin-bottom: 0.5rem;
`;

const ItemDescription = styled.p`
  color: #666;
  margin-bottom: 1rem;
`;

const ItemPrice = styled.p`
  color: #8B0000;
  font-weight: bold;
  font-size: 1.2rem;
`;

function Menu() {
  const menuItems = {
    'Beverages': [
      {
        name: 'Lumpia',
        description: 'Crispy spring rolls filled with vegetables and meat',
        price: '₱128.99',
        image: '/menu/lumpia.jpg'
      },
      {
        name: 'Pancit Canton',
        description: 'Stir-fried noodles with vegetables and meat',
        price: '₱110.99',
        image: '/menu/pancit.jpg'
      }
    ],
    'Main Courses': [
      {
        name: 'Adobo',
        description: 'Classic Filipino dish with chicken or pork in soy sauce and vinegar',
        price: '₱214.99',
        image: '/menu/adobo.jpg'
      },
      {
        name: 'Sinigang',
        description: 'Sour soup with pork, vegetables, and tamarind',
        price: '₱315.99',
        image: '/menu/sinigang.jpg'
      },
      {
        name: 'Kare-Kare',
        description: 'Oxtail and vegetables in peanut sauce',
        price: '₱16.99',
        image: '/menu/karekare.jpg'
      }
    ],
    'Desserts': [
      {
        name: 'Halo-Halo',
        description: 'Mixed fruits, beans, and shaved ice with milk and ice cream',
        price: '₱157.99',
        image: '/menu/halohalo.jpg'
      },
      {
        name: 'Leche Flan',
        description: 'Creamy caramel custard',
        price: '₱136.99',
        image: '/menu/lecheflan.jpg'
      }
    ]
  };

  return (
    <MenuContainer>
      <MenuTitle>Our Menu</MenuTitle>
      {Object.entries(menuItems).map(([category, items]) => (
        <MenuSection key={category}>
          <SectionTitle>{category}</SectionTitle>
          <MenuGrid>
            {items.map((item, index) => (
              <MenuItem key={index}>
                <ItemImage src={item.image} alt={item.name} />
                <ItemContent>
                  <ItemTitle>{item.name}</ItemTitle>
                  <ItemDescription>{item.description}</ItemDescription>
                  <ItemPrice>{item.price}</ItemPrice>
                </ItemContent>
              </MenuItem>
            ))}
          </MenuGrid>
        </MenuSection>
      ))}
    </MenuContainer>
  );
}

export default Menu; 