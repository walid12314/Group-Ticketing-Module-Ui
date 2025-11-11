// import React from "react";

// const Card = ({ image, title, subtitle, price }) => {
//   return (
//     <div
//       className="w-[90%] sm:w-[210px] md:w-[250px] lg:w-[300px]
//                  bg-white border border-[#F5F5F5]
//                  shadow-[1.14462px_4.57846px_4.57846px_rgba(0,0,0,0.25)]
//                  rounded-[17px] mx-auto mt-6 flex flex-col
//                  transform transition-transform duration-300
//                  hover:scale-105 hover:shadow-xl"
//     >
//       {/* Image Section */}
//       <div className="w-full h-[200px] sm:h-[220px] md:h-[250px] p-2 overflow-hidden">
//         <img
//           src={image}
//           alt={title}
//           className="w-full h-full rounded-2xl object-cover"
//         />
//       </div>

//       {/* Text Section */}
//       <div className="flex flex-col">
//         <span className="text-[18px] pl-2 sm:text-[20px] md:text-[22px] font-lato font-bold text-black">
//           {title}
//         </span>
//         <div className="flex">
//           <span className="text-[14px] pl-2 sm:text-[15px] md:text-[16px] text-[#302D3C] mt-1">
//             {subtitle}
//           </span>
//           <span className="text-[18px] sm:text-[20px] md:text-[22px] pl-43 font-lato font-bold text-[#002C8B]">
//             {price}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Card;
import React from "react";

const Card = ({ image, title, subtitle, price }) => {
  return (
    <div
      className="w-full bg-white border border-[#F5F5F5]
                 shadow-[1.14462px_4.57846px_4.57846px_rgba(0,0,0,0.25)]
                 rounded-2xl flex flex-col 
                 transform transition-transform duration-300
                 hover:scale-105 hover:shadow-xl"
    >
      {/* Image Section */}
      <div className="w-full h-56 sm:h-60 md:h-64 overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-2xl p-2"
        />
      </div>

      {/* Text Section */}
      <div className="flex flex-col px-2 py-5">
        <h3 className="text-lg sm:text-xl md:text-2xl font-lato font-bold text-black">
          {title}
        </h3>
        <div className="flex justify-between ">
          <p className="text-sm sm:text-base text-[#302D3C] mt-1">{subtitle}</p>
          <span className="text-lg sm:text-xl font-lato font-bold text-[#002C8B]">
            {price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
