import React, { useEffect } from 'react';
import Slider from "react-slick";
import styled from "styled-components";

import web1 from "../assets/web1.webp";
import web2 from "../assets/web2.webp";
import web3 from "../assets/web3.webp";
import web4 from "../assets/web4.webp";
import web5 from "../assets/web5.webp";
import web6 from "../assets/web6.webp";
// import web7 from "../assets/web7.avif";

// import webs1 from "../assets/images/webs1.jpg";
// import webs2 from "../assets/images/webs2.avif";
// import webs3 from "../assets/images/webs3.webp";
// import webs4 from "../assets/images/webs4.avif";
// import webs5 from "../assets/images/webs5.webp";
// import webs6 from "../assets/images/webs6.avif";
// import webs7 from "../assets/images/webs7.avif";
// import webs8 from "../assets/images/webs8.avif";
// import webs9 from "../assets/images/webs9.avif";
// import webs10 from "../assets/images/webs10.avif";
// import webs11 from "../assets/images/webs11.avif";
// import webs12 from "../assets/images/webs12.avif";
// import webs13 from "../assets/images/webs13.avif";
// import webs14 from "../assets/images/webs14.avif";
// import webs15 from "../assets/images/webs15.avif";
// import webs16 from "../assets/images/webs16.avif";
// import webs17 from "../assets/images/webs17.avif";
// import webs18 from "../assets/images/webs18.avif";
// import webs19 from "../assets/images/webs19.avif";
// import webs20 from "../assets/images/webs20.avif";
// import webs21 from "../assets/images/webs21.avif";
// import webs22 from "../assets/images/webs22.avif";
// import webs23 from "../assets/images/webs23.avif";
// import webs24 from "../assets/images/webs24.avif";
// // Styled components for the slider
const CustomHome = styled.div`
  width: 100%;
  padding-top: 10px;
  position: relative;
  overflow: hidden;

  .Slider-Container {
    width: 100%;
    height: 400px;

    .slick-slider,
    .slick-list,
    .slick-track {
      height: 100%;
    }

    .slick-slide {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .slick-slide img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 10px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    }

    .slick-dots {
      bottom: 10px;

      li button:before {
        font-size: 12px;
        color: #2b2929;
      }

      li.slick-active button:before {
        color: #ff9800;
      }
    }
  }
`;

const Arrow = styled.div`
  z-index: 1;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 30px;
  color: white;
  background: rgba(0, 0, 0, 0.4);
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
    color: #ff9800;
  }
`;
const PrevArrow = styled(Arrow)` left: 10px; `;
const NextArrow = styled(Arrow)` right: 10px; `;

// // Product Grid Section
// const ProductSection = styled.section`
//   padding: 40px 20px;
//   background: #fdfdfd;
// `;

// const ProductGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
//   gap: 20px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const ProductCard = styled.div`
//   background: #fff;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.08);
//   padding: 10px;
//   text-align: center;

  // img {
  //   width: 100%;
  //   height: 140px;
  //   object-fit: cover;
  //   border-radius: 8px;
  // }

  // h4 {
  //   margin-top: 10px;
  //   font-size: 14px;
  //   color: #444;
  // }
// `;

function SampleNextArrow({ onClick }) {
  return <NextArrow onClick={onClick}>›</NextArrow>;
}

function SamplePrevArrow({ onClick }) {
  return <PrevArrow onClick={onClick}>‹</PrevArrow>;
}

export const Home = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };
  const sliderImages = [web1, web2, web3, web4, web5, web6];

  useEffect(()=>{
    let api="";
    fetch(api).then((response)=>{
      return response.json()
    }).then((data)=>{
      console.log(data)
    })
  },[])

  // // 24 Products total now (added 4 new below)
  // const products = [
  //   { src: webs1, name: "Baby Blanket" },
  //   { src: webs2, name: "Feeding Set" },
  //   { src: webs3, name: "Musical Plush Toy" },
  //   { src: webs4, name: "Color Blocks" },
  //   { src: webs5, name: "Diaper Backpack" },
  //   { src: webs6, name: "Toddler Water Bottle" },
  //   { src: webs7, name: "Soft Bunny Rattle" },
  //   { src: webs8, name: "Cotton Romper" },
  //   { src: webs9, name: "Light Projector" },
  //   { src: webs10, name: "Portable Chair" },
  //   { src: webs11, name: "Crib Mobile" },
  //   { src: webs12, name: "Teething Rings" },
  //   { src: webs13, name: "Kids Book Set" },
  //   { src: webs14, name: "Newborn Starter Kit" },
  //   { src: webs15, name: "Foldable Play Mat" },
  //   { src: webs16, name: "Art Supplies" },
  //   { src: webs17, name: "Sippy Cups" },
  //   { src: webs18, name: "Mini Rocker" },
  //   { src: webs19, name: "Soft Towels" },
  //   { src: webs20, name: "Hooded Blanket" },
  //   { src: webs21, name: "Baby Monitor" },
  //   { src: webs22, name: "Safety Gates" },
  //   { src: webs23, name: "Stroller Organizer" },
  //   { src: webs24, name: "Pacifier Clips" },
  // ];

  return (
    <>
       <CustomHome>
        <div className="Slider-Container">
          <Slider {...sliderSettings}>
            {sliderImages.map((img, index) => (
              <div key={index}>
                 <img src={img} alt={`slide-${index + 1}`} />

              </div>
            ))}
          </Slider>
        </div>
      </CustomHome>

      {/* <ProductSection>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🛍️ Featured Products</h2>
        <ProductGrid>
          {products.map((product, index) => (
        //     <ProductCard key={index}> */}
        {/* //       <img src={product.src} alt={product.name} />
        //       <h4>{product.name}</h4>
        //     </ProductCard>
        //   ))}
        // </ProductGrid>
      </ProductSection>  */}
    </>
  ); }
// };
