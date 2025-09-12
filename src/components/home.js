import React from 'react';
import { motion } from 'framer-motion';
import fadel from '../pictures/fadelpic.jpg';
import facebook from '../pictures/facebook.png';
import email from '../pictures/email.png';
import linkedin from '../pictures/linkedin.png';

function Home() {
  // Faster animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,  // reduced
        staggerChildren: 0.1  // reduced
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3  // reduced from 0.5
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,  // reduced from 0.7
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col lg:flex-row items-center mt-20 md:mt-0 md:justify-between px-6 md:px-12 lg:px-36 py-10 gap-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Right side - Image */}
      <motion.div 
        className="order-1 lg:order-2 flex justify-center w-full lg:w-auto"
        variants={imageVariants}
      >
        <motion.img
          src={fadel}
          alt="fadel"
          className="w-48 sm:w-60 md:w-80 lg:w-400px rounded-full border-2 border-themeColor object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
      </motion.div>

      {/* Left side */}
      <motion.div 
        className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left w-6/12"
        variants={containerVariants}
      >
        <motion.p 
          className="text-3xl md:text-5xl lg:text-5xl font-montserrat text-themeColor"
          variants={itemVariants}
        >
          Md. Fadel Faruk 
        </motion.p>
        <motion.p 
          className="text-lg md:text-xl lg:text-xl font-roboto text-themeColor whitespace-pre-line"
          variants={itemVariants}
        >
{`Hi!
Welcome to my corner of the web!
I’m Md. Fadel Faruk, an Electrical and Electronic Engineering graduate from Bangladesh University of Engineering and Technology (BUET). Currently I am working for Robi Axiata PLC., second largest mobile operator in the country. With a strong foundation in technology and industry experience, I constantly strive to grow both personally and professionally, guided by a simple mantra: 'Driven to excel, diligent in effort, adaptable to every challenge.'`}
        </motion.p>

        {/* Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 mt-6"
          variants={itemVariants}
        >
          <motion.a
            href="mailto:fadelfaruk1864@gmail.com"
            className="w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.1 }  // faster
            }}
            whileTap={{ scale: 0.95 }}
          >
            Contact
          </motion.a>
          <motion.a
            href="https://drive.google.com/file/d/1j78e1rBoakk9E5yI0I3NkWvwenQ_srrJ/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.1 }  // faster
            }}
            whileTap={{ scale: 0.95 }}
          >
            My CV
          </motion.a>
        </motion.div>

        {/* Social Icons */}
        <motion.div 
          className="flex gap-10 mt-10 ml-20"
          variants={itemVariants}
        >
          {[facebook, email, linkedin].map((icon, idx) => (
            <motion.a
              key={idx}
              href={
                idx === 0
                  ? "https://www.facebook.com/fadel.faruk.amio"
                  : idx === 1
                  ? "mailto:fadelfaruk1864@gmail.com"
                  : "https://www.linkedin.com/in/md-fadel-faruk-csca%E2%84%A2-1365b01a9/"
              }
              target={idx === 1 ? "_self" : "_blank"}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, transition: { duration: 0.1 } }}  // faster
            >
              <img
                src={icon}
                alt={idx === 0 ? "facebook" : idx === 1 ? "email" : "linkedin"}
                className="w-8 md:w-10 lg:w-12 cursor-pointer"
              />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Home;
