import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import fadel from '../pictures/fadelpic.png';
import facebook from '../pictures/facebook.png';
import email from '../pictures/email.png';
import linkedin from '../pictures/linkedin.png';

function Home() {
  // Typewriter animation states
  const [showTypewriter, setShowTypewriter] = useState(true);
  const [typewriterText, setTypewriterText] = useState('');
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  
  const fullText = "MD. Fadel Faruk";

  // Typewriter animation effect
  useEffect(() => {
    if (typewriterIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypewriterText(prevText => prevText + fullText[typewriterIndex]);
        setTypewriterIndex(prevIndex => prevIndex + 1);
      }, 80);
      
      return () => clearTimeout(timeout);
    } else {
      const finishTimeout = setTimeout(() => {
        setShowTypewriter(false);
      }, 500);
      
      return () => clearTimeout(finishTimeout);
    }
  }, [typewriterIndex, fullText]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <>
      {/* Typewriter Overlay */}
      {showTypewriter && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-transparent z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-mono font-bold text-themeColor typewriter-cursor">
            {typewriterText}
          </h1>
        </motion.div>
      )}

      {/* Main Content */}
      <motion.div
        className="min-h-screen flex flex-col lg:flex-row items-center mt-20 md:mt-10 md:justify-between px-6 md:px-12 lg:px-36 py-10 gap-12"
        initial="hidden"
        animate={!showTypewriter ? "visible" : "hidden"}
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
            className="w-40 sm:w-52 md:w-72 lg:w-400px aspect-square rounded-full border-4 border-themeColor object-cover shadow-lg"
            style={{backgroundColor:"#534B52"}}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          />
        </motion.div>

        {/* Left side */}
        <motion.div
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left w-full lg:w-6/12"
          variants={containerVariants}
        >
          {/* Intro text */}
          <motion.p
            className="text-base sm:text-sm md:text-md lg:text-lg font-poppins text-themeColor whitespace-pre-line leading-relaxed"
            variants={itemVariants}
          >
            <span className="text-2xl md:text-3xl lg:text-4xl font-bold block mb-2">Hi!</span>
            <span className="text-lg md:text-xl lg:text-2xl font-semibold block mb-4 text-gray-600 italic">
              Welcome to my corner of the web!
            </span>
            This is <strong>Md. Fadel Faruk</strong>, an Electrical and Electronic Engineering graduate from <strong>Bangladesh University of Engineering and Technology (BUET)</strong>. Currently I am working for <strong>Robi Axiata PLC.</strong>, the second largest mobile operator in the country. With a strong foundation in technology and industry experience, I constantly strive to grow both personally and professionally, guided by a simple mantra: <strong>'Driven to excel, diligent in effort, adaptable to every challenge.'</strong>
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto justify-center lg:justify-start"
            variants={itemVariants}
          >
            <motion.a
              href="mailto:fadelfaruk1864@gmail.com"
              className="w-full sm:w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-base sm:text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.1 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              Contact
            </motion.a>
            <motion.a
              href="https://drive.google.com/file/d/1j78e1rBoakk9E5yI0I3NkWvwenQ_srrJ/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-40 md:w-48 lg:w-60 border-2 border-themeColor rounded-full px-6 py-3 font-montserrat text-base sm:text-lg md:text-xl bg-transparent text-center transition duration-300 hover:bg-themeColor hover:text-white shadow-md"
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.1 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              My CV
            </motion.a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="flex gap-6 sm:gap-8 md:gap-10 mt-8 justify-center lg:justify-start"
            variants={itemVariants}
          >
            {[facebook, email, linkedin].map((icon, idx) => (
              <motion.a
                key={idx}
                href={
                  idx === 0
                    ? 'https://www.facebook.com/fadel.faruk.amio'
                    : idx === 1
                    ? 'mailto:fadelfaruk1864@gmail.com'
                    : 'https://www.linkedin.com/in/md-fadel-faruk-csca%E2%84%A2-1365b01a9/'
                }
                target={idx === 1 ? '_self' : '_blank'}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, transition: { duration: 0.1 } }}
              >
                <img
                  src={icon}
                  alt={idx === 0 ? 'facebook' : idx === 1 ? 'email' : 'linkedin'}
                  className="w-7 sm:w-8 md:w-10 lg:w-12 cursor-pointer"
                />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Cursor Effect */}
      <style jsx>{`
        .typewriter-cursor {
          overflow: hidden;
          border-right: 2px solid #2563eb;
          white-space: nowrap;
          animation: blink 0.7s step-end infinite;
        }
        
        @keyframes blink {
          from, to { border-color: transparent; }
          50% { border-color: #2563eb; }
        }
      `}</style>
    </>
  );
}

export default Home;
