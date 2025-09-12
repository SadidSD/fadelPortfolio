import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import antenna from "../pictures/antenna.png";
import bdlc from "../pictures/bldc.jpg";
import delivery from "../pictures/delivery.jpeg";
import fallDetector from "../pictures/fallDetector.png";
import health from "../pictures/health.png";
import heartbeat from "../pictures/heartbeat.png";
import motorBike from "../pictures/motorBike.png";
import spiderRobot from "../pictures/spiderRobot.png"
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

function Projects() {
  const swiperRef = useRef(null);

  const projects = [
    { id: 1, title: "Health Monitoring System for Infants", description: "Tracks temperature and heart rate of infants in real-time using 74 series ICs and sensors. Designed with focus on power efficiency, accuracy, and clinical reliability.", image: health, link: "https://github.com/HimadriPanthadas/Heallth-Monitoring-System-for-Infants" },
    { id: 2, title: "Self Balancing Bike using PID", description: "3D printed bike stabilized using a reaction wheel, MPU sensor, and PID tuning. Achieves precise balance correction by counteracting disturbances.", image: motorBike, link: "https://drive.google.com/file/d/1UFRRykWBDoI8Ex-VBlf-sG8XjzFLLrHP/view" },
    { id: 3, title: "Novel Multiband Microstrip Patch Antenna", description: "MIMO antenna with three resonant peaks at 23.9 GHz, 35.5 GHz, and 70.9 GHz for astronomy, radar, and 5G. Designed for efficient multi-frequency operation.", image: antenna, link: "https://docs.google.com/presentation/d/1vquX7yBAykxQlr3cIfaj7kxkRvs0Qdo3c" },
    { id: 4, title: "IoT Based Fall Detection System", description: "Automated system detecting falls, identifying location, and sending SOS alerts to caregivers. Targets elderly and physically vulnerable individuals.", image: fallDetector, link: "https://drive.google.com/drive/folders/1jHgB-K7qf2K_bZSuXHuarYbFKHPeBO48" },
    { id: 5, title: "BLDC Motor Controller", description: "Driver for BLDC motors enabling smooth commutation, speed/torque control, and reverse operation. Designed for reliable, efficient applications.", image: bdlc, link: "https://github.com/HimadriPanthadas/BLDC_motor_driver" },
    { id: 6, title: "Classification of Heartbeat from ECG Data", description: "Machine learning based approach to detect arrhythmia and other abnormal heart condition analyzing ECG data, also explored different ML models. ", image: heartbeat, link: "https://drive.google.com/file/d/1UPw7_GNcjfnzqLJ2dQK81eFjBYf3XOfw/view" },
    { id: 7, title: "Smart Home Delivery Box", description: "IoT-enabled secure parcel system using ESP32, OTP-based authentication, Telegram API, load sensors, and smart lock. Provides real-time alerts and scalability for logistics.", image: delivery, link: "https://drive.google.com/file/d/1saK8dmbEtRn78EHM_ot5jk5EY6bHMbVJ/view" },
    { id: 8, title: "Spider Robot", description: "Built a multi-legged robot mimicking spider locomotion using Arduino Nano, ESP32-CAM, and servo motors; capable of remote control, surveillance, and adaptable navigation across complex terrains.", image: spiderRobot, link: "https://docs.google.com/presentation/d/14CdEPratZnWYICELPlaeRAjDPfBcrD3f/edit?usp=sharing&ouid=109082213126500722372&rtpof=true&sd=true" },
  ];

  return (
    <div className="min-h-screen py-40 px-4 overflow-x-hidden">
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-5xl font-montserrat mt-0" style={{ color: "#2D232E" }}>
          Project Gallery
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        {/* Arrows */}
        <div className="custom-arrow custom-arrow-prev" onClick={() => swiperRef.current?.slidePrev()}>
          <span className="custom-icon">←</span>
        </div>
        <div className="custom-arrow custom-arrow-next" onClick={() => swiperRef.current?.slideNext()}>
          <span className="custom-icon">→</span>
        </div>

        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView={"auto"}
          coverflowEffect={{ rotate: 15, stretch: 0, depth: 300, modifier: 1.2, slideShadows: false }}
          pagination={{ el: ".custom-pagination", clickable: true }}
          modules={[EffectCoverflow, Pagination, Navigation]}
          className="swiper-container"
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 32 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div
                className="h-full rounded-2xl overflow-hidden shadow-lg flex flex-col project-card"
                style={{ backgroundColor: "#534B52" }}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col">
                  <h3
                    className="text-base md:text-lg font-bold mb-2"
                    style={{ color: "#E0DDCF" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm md:text-base flex-1 overflow-y-auto leading-snug"
                    style={{ color: "#F1F0EA" }}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Button */}
                <div
                  className="p-4 border-top"
                  style={{ borderColor: "rgba(241,240,234,0.2)" }}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2 text-center rounded-lg font-medium transition text-sm md:text-base"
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
          padding: 3rem 0 4rem 0;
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
          width: 10px;
          height: 10px;
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background: #2D232E;
          opacity: 1;
          width: 24px;
          border-radius: 10px;
        }
        .custom-arrow {
          background: #E0DDCF;
          width: 3.5rem;
          height: 3.5rem;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          color: #2D232E;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .custom-arrow:hover {
          background: #2D232E;
          color: #E0DDCF;
          transform: translateY(-50%) scale(1.1);
        }
        .custom-arrow-prev {
          left: -45px;
        }
        .custom-arrow-next {
          right: -45px;
        }
        .custom-icon {
          font-size: 1.75rem;
          font-weight: bold;
        }

        /* Make boxes narrower on small screens */
        @media (max-width: 640px) {
          .project-card {
            max-width: 85%;
            margin: 0 auto;
          }
          .custom-arrow-prev {
            left: -25px;
          }
          .custom-arrow-next {
            right: -25px;
          }
        }
      `}</style>
    </div>
  );
}

export default Projects;
