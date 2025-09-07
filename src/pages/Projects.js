import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import antenna from "../pictures/antenna.png";
import bdlc from "../pictures/bldc.jpg";
import delivery from "../pictures/delivery.png";
import fallDetector from "../pictures/fallDetector.png";
import health from "../pictures/health.png";
import heartbeat from "../pictures/heartbeat.png";
import motorBike from "../pictures/motorBike.png";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

function Projects() {
  const swiperRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Health Monitoring System for Infants",
      description:
        "Tracks temperature and heart rate of infants in real-time using 74 series ICs and sensors. Designed with focus on power efficiency, accuracy, and clinical reliability.",
      image: health,
      link: "https://github.com/HimadriPanthadas/Heallth-Monitoring-System-for-Infants",
    },
    {
      id: 2,
      title: "Self Balancing Bike using PID",
      description:
        "3D printed bike stabilized using a reaction wheel, MPU sensor, and PID tuning. Achieves precise balance correction by counteracting disturbances.",
      image: motorBike,
      link: "https://drive.google.com/file/d/1UFRRykWBDoI8Ex-VBlf-sG8XjzFLLrHP/view",
    },
    {
      id: 3,
      title: "Novel Multiband Microstrip Patch Antenna",
      description:
        "MIMO antenna with three resonant peaks at 23.9 GHz, 35.5 GHz, and 70.9 GHz for astronomy, radar, and 5G. Designed for efficient multi-frequency operation.",
      image: antenna,
      link: "https://docs.google.com/presentation/d/1vquX7yBAykxQlr3cIfaj7kxkRvs0Qdo3c",
    },
    {
      id: 4,
      title: "IoT Based Fall Detection System",
      description:
        "Automated system detecting falls, identifying location, and sending SOS alerts to caregivers. Targets elderly and physically vulnerable individuals.",
      image: fallDetector,
      link: "https://drive.google.com/drive/folders/1jHgB-K7qf2K_bZSuXHuarYbFKHPeBO48",
    },
    {
      id: 5,
      title: "BLDC Motor Controller",
      description:
        "Driver for BLDC motors enabling smooth commutation, speed/torque control, and reverse operation. Designed for reliable, efficient applications.",
      image: bdlc,
      link: "https://github.com/HimadriPanthadas/BLDC_motor_driver",
    },
    {
      id: 6,
      title: "Classification of Heartbeat from ECG Data",
      description:
        "Machine learning program analyzing ECG signals to detect arrhythmias. Tested KNN & SVM; final solution uses KNN for heartbeat classification.",
      image: heartbeat,
      link: "https://drive.google.com/file/d/1UPw7_GNcjfnzqLJ2dQK81eFjBYf3XOfw/view",
    },
    {
      id: 7,
      title: "Smart Home Delivery Box",
      description:
        "IoT-enabled secure parcel system using ESP32, OTP-based authentication, Telegram API, load sensors, and smart lock. Provides real-time alerts and scalability for logistics.",
      image: delivery,
      link: "https://drive.google.com/file/d/1saK8dmbEtRn78EHM_ot5jk5EY6bHMbVJ/view",
    },
  ];

  return (
    <div className="min-h-screen py-4 px-4 overflow-x-hidden">
      <div className="text-center mb-4">
        <h2 className="text-2xl md:text-3xl font-montserrat mt-8" style={{ color: "#2D232E" }}>
          Project Gallery
        </h2>
      </div>

      <div className="relative max-w-4xl mx-auto px-2 md:px-4">
        {/* Arrows */}
        <div
          className="custom-arrow custom-arrow-prev"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <span className="custom-icon">←</span>
        </div>
        <div
          className="custom-arrow custom-arrow-next"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <span className="custom-icon">→</span>
        </div>

        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 15,
            stretch: 0,
            depth: 300,
            modifier: 1.2,
            slideShadows: false,
          }}
          pagination={{
            el: ".custom-pagination",
            clickable: true,
          }}
          modules={[EffectCoverflow, Pagination, Navigation]}
          className="swiper-container"
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div
                className="h-full rounded-2xl overflow-hidden shadow-lg flex flex-col"
                style={{ backgroundColor: "#534B52" }}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-32 object-cover"
                />

                {/* Content */}
                <div className="flex-1 p-3 flex flex-col">
                  <h3 className="text-sm font-bold mb-1" style={{ color: "#E0DDCF" }}>
                    {project.title}
                  </h3>
                  <p className="text-xs flex-1 overflow-y-auto leading-tight" style={{ color: "#F1F0EA" }}>
                    {project.description}
                  </p>
                </div>

                {/* Button */}
                <div
                  className="p-2 border-t"
                  style={{ borderColor: "rgba(241,240,234,0.2)" }}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-1 text-center rounded-lg font-medium transition text-xs"
                    style={{
                      background: "linear-gradient(to right, #474448, #2D232E)",
                      color: "#E0DDCF",
                    }}
                  >
                    View Project
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Pagination */}
          <div className="custom-pagination"></div>
        </Swiper>
      </div>

      {/* Custom styles */}
      <style>{`
        .swiper-container {
          padding: 2rem 0 3rem 0;
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .custom-pagination {
          display: flex;
          justify-content: center;
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          z-index: 10;
          width: 100%;
        }
        .swiper-pagination-bullet {
          background: #E0DDCF;
          opacity: 0.5;
          width: 8px;
          height: 8px;
          margin: 0 4px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background: #2D232E;
          opacity: 1;
          width: 20px;
          border-radius: 8px;
        }
        .custom-arrow {
          background: #E0DDCF;
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          color: #2D232E;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 10px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .custom-arrow:hover {
          background: #2D232E;
          color: #E0DDCF;
          transform: translateY(-50%) scale(1.1);
        }
        .custom-arrow-prev { left: -30px; }
        .custom-arrow-next { right: -30px; }
        .custom-icon { font-size: 1rem; font-weight: bold; }
        @media (max-width:768px){
          .custom-arrow-prev{ left:-15px;}
          .custom-arrow-next{ right:-15px;}
        }
      `}</style>
    </div>
  );
}

export default Projects;
