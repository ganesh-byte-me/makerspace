import React from 'react';
 
const Slide = ({ slide, visible }) => {
  const { title, subtitle, description, image, images, altText } = slide;

  if (!visible) return null;

  return (
    <div className="flex items-center justify-center h-full">
      <div className=" sm:grid grid-cols-2 items-center justify-center h-full w-full ">
        {/* Text Content */}
        <div className="m-4 p-4 text-white text-xs sm:text-base flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4">{title}</h1>
          {subtitle && (
            <p className="mb-4 text-lg ">
              {subtitle.split('\n').map((line, idx) => (
                <span key={idx}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          )}
          {description && <p className=''>{description}</p>}
        </div>

        {/* Image Content */}
        <div className="flex items-center justify-center ">
            {image && <img src={image} alt={altText} className="  w-[90%] h-full sm:w-96 sm:h-full 2xl:w-[80%] rounded-lg shadow-lg sm:mr-4" />}
          
          <div className='sm:flex'>
            {images &&
              images.map((img, idx) => (
                <div> <img key={idx} src={img} alt={altText[idx]} className= "mt-2 sm:mt-4  sm:m-1 block  h-32 sm:w-48 sm:h-72 2xl:w-[90%] 2xl:h-[100%] rounded-lg shadow-lg" /></div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide;