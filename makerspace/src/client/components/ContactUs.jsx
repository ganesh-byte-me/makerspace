import React, { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import Loader from './Loader';
import Swal from 'sweetalert2';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './ContactUs.css';
import GlobalConfig from "../../../config/GlobalConfig";
const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', question: '' });
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const recaptchaRef = useRef();
  const isXLScreen = window.innerWidth >= 2000;
  const isSmallScreen = window.innerWidth < 640; // Example for screens smaller than 640px

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleRecaptchaChange = (token) => setRecaptchaToken(token);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!recaptchaToken) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please complete the reCAPTCHA', timer: 2500 });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${GlobalConfig.nodeUrl}/apicontact/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, recaptchaToken })
      });

      if (response.ok) {
        Swal.fire({ icon: 'success', title: 'Success', text: 'Your message has been sent!', timer: 2500 });
        setFormData({ name: '', email: '', question: '' });
        recaptchaRef.current.reset();
        setRecaptchaToken(null);
      } else {
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to send your message.', timer: 2500 });
      }
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'An error occurred. Please try again.', timer: 2500 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" relative w-screen h-screen flex justify-center items-center">
      <img
        src="/3D-Printing.jpg" // Replace with your image path
        alt="3D Printer"
        className="absolute inset-0 w-full h-full object-cover "
      />
      {loading && <Loader />}

      <div className=" bg-white w-[90%] h-[95%] lg:h-[90%]  border rounded-2xl opacity-95" >
        <header>
          <h1 className="font-bold text-3xl ml-4 mt-2 xl:text-4xl ">Contact Us</h1>
          <p className="text-base ml-4 xl:mt-2 text-xs sm:text-xl xl:text-3xl ">3-D print your own designs with Maker's Space Lab</p>
        </header>

        <div className="flex justify-evenly w-full h-full grid md:grid-cols-1  lg:grid-cols-3">
          <div className="m-1 lg:m-2 sm:w-full sm:h-[95%] md:w-[99%] md:h-[90%] lg:w-full lg:h-[82%]  col-span-1 lg:col-span-2 bg-[#115176] border rounded-2xl  ">
            <h2 className="text-white ml-4 mt-2 text-xs sm:text-lg xl:text-3xl ">Get In Touch</h2>
            <div className="contact-details">
              <div className=" xl:h-[80%] text-white p-1 flex mt-0.5 ">
                <FaEnvelope className='text-sm sm:text-2xl xl:text-3xl  ' />
                <h1 className='pl-1 text-xs sm:text-base xl:text-3xl '>Email : </h1>
                <p className="text-white pl-1 text-xs sm:text-base xl:text-3xl ">computer.science.cuwaa@gmail.com</p>
              </div>
              <div className="flex p-1 text-white">
                <FaPhoneAlt className='text-sm sm:text-xl xl:text-3xl ' />
                <h1 className='text-white text-xs sm:text-sm pl-1 xl:text-3xl '>Phone : </h1>
                <p className="text-white pl-2 text-xs sm:text-sm xl:text-3xl ">+1 (262) 327-9422</p>
              </div>
            </div>
            <div className="h-[64%] md:h-[64%] lg:h-[68%] xl:h-[72%] bg-white border rounded-2xl ml-6 mr-6 ">
              <div className="flex justify-center item-center">
                <FaMapMarkerAlt className='text-sm sm:text-xl xl:text-3xl' />
                <h3 className='font-bold text-sm xl:text-3xl'>Location</h3>
              </div>
                <div className="m-auto w-52 h-24 sm:w-72 sm:h-52 md:w-96  md:h-52  lg:w-96 lg:h-[80%] xl:w-[90%] xl:h-[78%] xl:m-auto ">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d726.4879245930606!2d-87.91469205505777!3d43.25243410722831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8804e757bf2136c3%3A0x1e466e14195bcc43!2sRobert%20W.%20Plaster%20Free%20Enterprise%20Center!5e0!3m2!1sen!2sus!4v1722831698351!5m2!1sen!2sus"
                  className='w-[100%] h-[100%]  border border-blue-500 rounded-2xl'
                  allowFullScreen="true"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className='flex justify-center items-center'>
                  <p className="text-xs sm:text-xs lg:text-xs lg:text-black xl:text-lg pl-4 p-2">Maker's Space Lab, Department of Computer Science, Concordia University of Wisconsin</p>

              </div>
            </div>
          </div>

          <div className="m-2 sm:mb-4 col-span-1 lg:m-2 h-[80%] sm:h-[76%] md:h-[78%] lg:h-[82%] bg-[#115175] p-4 border rounded-2xl"  >
            <h2 className="text-white xl:mb-4 xl:text-3xl">Ask Us Anything</h2>
              <form className="" onSubmit={handleSubmit}>
              <input
                className="mt-2 form-input xl:text-xl h-4 sm:h-6 lg:h-8 xl:h-16 w-full"
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="form-input h-4 sm:h-6 lg:h-8 xl:text-xl xl:h-16 w-full"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="question"
                placeholder="Your Question"
                className="form-textarea w-full h-12  sm:h-16 lg:h-20 xl:text-xl xl:h-32"
                value={formData.question}
                onChange={handleChange}
                required
                rows={5}
              ></textarea>
              <div
                style={{
                  height: isSmallScreen ? '40px' : isXLScreen ? '90px' : '70px',
                  transform: `scale(${isXLScreen ? 1.6 : isSmallScreen ? 0.4 : 0.9})`,
                  transformOrigin: '0 0',
                }}
              >
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LfgryEqAAAAAAjgDC59sPicE-5035y8Xz32r2u5"
                  onChange={handleRecaptchaChange}
                />
              </div>
              <div className='mt-0 xl:mt-12'>
                <button type="submit" className="mt-2 w-20 h-6 lg:w-24 lg:h-8 xl:w-40 text-sm xl:text-3xl xl:h-16  bg-neutral-300 border rounded-xl">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ContactUs;