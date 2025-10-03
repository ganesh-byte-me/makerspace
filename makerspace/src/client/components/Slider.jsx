import React, { useState } from 'react';


import Slide from './Slide';

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Welcome to Concordia's Makerspace",
      subtitle: "Department of Computer Science\nConcordia University of Wisconsin",
      image: 'HomeW1.jpg',
      altText: 'Welcome to Concordia Image',
    },
    {
      id: 2,
      title: 'Innovation in Action',
      description: `Opened in fall 2019, Concordia’s Makerspace included several standard, 
        industrial, high-end direct drive, enclosed multimaterial, and large-format 
        3-D printers, along with all of the software and support to learn how to use them. 
        In short, Makerspace is the place where Concordians and community members can 
        come together to create and explore.`,
      images: ['Innovation1.jpg', 'Innovation2.jpg'],
      altText: ['Innovation1.jpg', 'Innovation 2'],
    },
    {
      id: 3,
      title: 'Dr. Mike Litman',
      description: `Dr. Mike Litman became the head of Concordia’s computer science department 
        ahead of the 2019-20 academic year, just in time for the opening of the Makerspace. 
        An experienced and demonstrated tech entrepreneur, Litman is largely responsible 
        for the creation of the Makerspace.`,
      image: 'prof_Litman.png',
      altText: 'Dr. Mike Litman',
    },
    {
      id: 4,
      title: 'Professor Yiming Liao',
      description: `Yiming Liao, a graduate assistant for the computer science program, is 
        a regular in the Makerspace. He oversees the machines and is on hand to troubleshoot 
        the printing process.`,
      image: 'prof_Yiming.png',
      altText: 'Professor Yiming Liao',
    },
  ];

  const handleNext = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + slides.length) % slides.length);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center ">
      <div className="w-[95%] h-[80%] bg-[#1e7aaf] opacity-100 rounded-xl ">

        {slides.map((slide, index) => (
          <Slide
            key={index}
            slide={slide}
            visible={index === currentSlide}
          />
        ))}
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white text-white px-4 py-2 rounded-full"
        >
          <span className='text-black'>&lt;</span>
          
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white text-white px-4 py-2 rounded-full"
        >
           <span className='text-black'>&gt;</span>
        </button>
      </div>
    </div>
      
  );
};

export default Slider;