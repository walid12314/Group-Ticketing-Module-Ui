// import { Luggage } from "lucide-react";

// export default function GroupFlightCard() {
//   return (
//     <div className="w-full flex bg-white border border-gray-200 rounded-2xl p-6">
//       {/* Single Row Flight Info */}
//       <div className="flex items-center justify-between">
//         {/* Outbound Flight */}
//         <div className="w-auto flex items-center border border-gray-50 rounded-md shadow-sm">
//           {/* Airline Section */}
//           <div className="flex flex-col">
//             <p className="text-xl text-gray-600 font-lato font-medium leading-tight">
//               Airline
//             </p>
//             <p className="text-base ml-1 text-gray-500 leading-tight">FZ376</p>
//           </div>
//           {/* Departure - PEW */}
//           <span className="w-0.5 h-16 bg-[#002C8B] mx-6"></span>
//           <div className="">
//             <p className="text-3xl text-gray-900 mb-1 font-semibold">PEW</p>
//             <p className="text-md text-gray-500 mb-1 leading-tight">
//               05 Nov 2025
//             </p>
//             <p className="text-lg text-gray-900">13:05</p>
//           </div>

//           {/* Baggage & NO */}
//           <div className="flex flex-col mx-5">
//             <div className="flex ml-8 gap-1.5">
//               <Luggage className="w-4 h-4 text-gray-400" />
//               <span className="text-xs text-gray-600">30+7 KG</span>
//             </div>
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 180 22"
//               className="w-[180px] h-[22px] fill-none"
//             >
//               {/* Horizontal line */}
//               <line
//                 x1="0"
//                 y1="11"
//                 x2="150"
//                 y2="11"
//                 className="stroke-gray-200"
//                 strokeWidth="2"
//               />
//               {/* Arrowhead */}
//               <path
//                 d="M166.494 8.91297C166.302 8.91297 165.648 8.91297 165.464 8.93063L161.749 9.03069C161.73 9.03199 161.71 9.02773 161.693 9.01838C161.676 9.00902 161.661 8.99494 161.652 8.97771L156.088 0.433582C156.006 0.301779 155.892 0.19311 155.759 0.117406C155.625 0.0417015 155.475 0.00134983 155.322 0H153.96C153.64 0 153.531 0.327639 153.646 0.633698L156.517 9.00714C156.524 9.02457 156.527 9.0436 156.525 9.06251C156.524 9.08142 156.517 9.0996 156.507 9.1154C156.497 9.13119 156.483 9.1441 156.467 9.15295C156.45 9.1618 156.432 9.1663 156.413 9.16606L149.411 9.272C149.337 9.27501 149.264 9.26003 149.198 9.22829C149.131 9.19656 149.073 9.14899 149.028 9.08954L146.911 6.45077C146.826 6.33859 146.716 6.24806 146.591 6.18616C146.466 6.12425 146.329 6.09262 146.19 6.0937H145.233C145.196 6.0932 145.16 6.10175 145.127 6.1186C145.095 6.13546 145.066 6.16014 145.045 6.19054C145.024 6.22095 145.01 6.2562 145.004 6.2933C144.999 6.3304 145.003 6.36826 145.014 6.40368L146.151 10.4315C146.237 10.656 146.237 10.9055 146.151 11.1299L145.013 15.1597C145.001 15.1951 144.997 15.233 145.002 15.2701C145.008 15.3072 145.022 15.3424 145.043 15.3728C145.064 15.4033 145.093 15.4279 145.125 15.4448C145.158 15.4616 145.194 15.4702 145.231 15.4697H146.188C146.326 15.4695 146.463 15.4373 146.588 15.3754C146.713 15.3136 146.823 15.2238 146.909 15.1126L149.062 12.4326C149.108 12.3737 149.166 12.3264 149.233 12.2948C149.299 12.2631 149.372 12.2478 149.445 12.2502L156.408 12.4091C156.426 12.4093 156.444 12.4142 156.46 12.4231C156.476 12.4321 156.49 12.445 156.5 12.4606C156.51 12.4763 156.517 12.4942 156.519 12.513C156.52 12.5317 156.518 12.5506 156.511 12.568L153.64 20.9473C153.525 21.2514 153.64 21.581 153.954 21.581H155.309C155.462 21.5802 155.612 21.5401 155.746 21.4643C155.88 21.3886 155.993 21.2796 156.075 21.1475L161.646 12.6092C161.657 12.5913 161.672 12.5767 161.69 12.567C161.708 12.5574 161.729 12.553 161.749 12.5543L165.462 12.6543C165.653 12.6661 166.296 12.672 166.492 12.672C169.026 12.672 170.627 11.8343 170.627 10.7944C170.627 9.75463 169.033 8.91297 166.494 8.91297Z"
//                 className="fill-gray-200"
//               />
//             </svg>

//             <div className="flex ml-10 gap-1.5">
//               <Luggage className="w-4 h-4 text-gray-400" />
//               <span className="text-xs text-gray-600 font-medium">NO</span>
//             </div>
//           </div>

//           {/* Arrival - DXB */}
//           <div>
//             <p className="text-3xl font-semibold mb-2 text-gray-900">DXB</p>
//             <p className="text-md text-gray-500 mb-2 leading-tight">
//               05 Nov 2025
//             </p>
//             <p className="text-lg text-gray-900">15:40</p>
//           </div>
//         </div>
//         {/* Route Line */}
//         <div className="h-1 bg-[#002C8B] w-8"></div>

//         {/* Return Flight */}
//         <div className="flex items-center border border-gray-50 rounded-md shadow-sm p-2">
//           {/* Airline Section */}
//           <div className="flex flex-col">
//             <p className="text-xl text-gray-600 font-medium leading-tight">
//               Airline
//             </p>
//             <p className="text-base ml-1 text-gray-500 leading-tight">FZ376</p>
//           </div>
//           {/* Departure - PEW */}
//           <span className="w-0.5 h-16 bg-[#002C8B] mx-4"></span>
//           <div className="">
//             <p className="text-3xl text-gray-900 mb-2 font-semibold">PEW</p>
//             <p className="text-md text-gray-500 mb-2 leading-tight">
//               05 Nov 2025
//             </p>
//             <p className="text-lg text-gray-900">13:05</p>
//           </div>

//           {/* Baggage & NO */}
//           <div className="flex flex-col mx-5">
//             <div className="flex ml-8 gap-1.5">
//               <Luggage className="w-4 h-4 text-gray-400" />
//               <span className="text-xs text-gray-600">30+7 KG</span>
//             </div>
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 180 22"
//               className="w-[180px] h-[22px] fill-none"
//             >
//               {/* Horizontal line */}
//               <line
//                 x1="0"
//                 y1="11"
//                 x2="150"
//                 y2="11"
//                 className="stroke-gray-200"
//                 strokeWidth="2"
//               />
//               {/* Arrowhead */}
//               <path
//                 d="M166.494 8.91297C166.302 8.91297 165.648 8.91297 165.464 8.93063L161.749 9.03069C161.73 9.03199 161.71 9.02773 161.693 9.01838C161.676 9.00902 161.661 8.99494 161.652 8.97771L156.088 0.433582C156.006 0.301779 155.892 0.19311 155.759 0.117406C155.625 0.0417015 155.475 0.00134983 155.322 0H153.96C153.64 0 153.531 0.327639 153.646 0.633698L156.517 9.00714C156.524 9.02457 156.527 9.0436 156.525 9.06251C156.524 9.08142 156.517 9.0996 156.507 9.1154C156.497 9.13119 156.483 9.1441 156.467 9.15295C156.45 9.1618 156.432 9.1663 156.413 9.16606L149.411 9.272C149.337 9.27501 149.264 9.26003 149.198 9.22829C149.131 9.19656 149.073 9.14899 149.028 9.08954L146.911 6.45077C146.826 6.33859 146.716 6.24806 146.591 6.18616C146.466 6.12425 146.329 6.09262 146.19 6.0937H145.233C145.196 6.0932 145.16 6.10175 145.127 6.1186C145.095 6.13546 145.066 6.16014 145.045 6.19054C145.024 6.22095 145.01 6.2562 145.004 6.2933C144.999 6.3304 145.003 6.36826 145.014 6.40368L146.151 10.4315C146.237 10.656 146.237 10.9055 146.151 11.1299L145.013 15.1597C145.001 15.1951 144.997 15.233 145.002 15.2701C145.008 15.3072 145.022 15.3424 145.043 15.3728C145.064 15.4033 145.093 15.4279 145.125 15.4448C145.158 15.4616 145.194 15.4702 145.231 15.4697H146.188C146.326 15.4695 146.463 15.4373 146.588 15.3754C146.713 15.3136 146.823 15.2238 146.909 15.1126L149.062 12.4326C149.108 12.3737 149.166 12.3264 149.233 12.2948C149.299 12.2631 149.372 12.2478 149.445 12.2502L156.408 12.4091C156.426 12.4093 156.444 12.4142 156.46 12.4231C156.476 12.4321 156.49 12.445 156.5 12.4606C156.51 12.4763 156.517 12.4942 156.519 12.513C156.52 12.5317 156.518 12.5506 156.511 12.568L153.64 20.9473C153.525 21.2514 153.64 21.581 153.954 21.581H155.309C155.462 21.5802 155.612 21.5401 155.746 21.4643C155.88 21.3886 155.993 21.2796 156.075 21.1475L161.646 12.6092C161.657 12.5913 161.672 12.5767 161.69 12.567C161.708 12.5574 161.729 12.553 161.749 12.5543L165.462 12.6543C165.653 12.6661 166.296 12.672 166.492 12.672C169.026 12.672 170.627 11.8343 170.627 10.7944C170.627 9.75463 169.033 8.91297 166.494 8.91297Z"
//                 className="fill-gray-200"
//               />
//             </svg>

//             <div className="flex ml-10 gap-1.5">
//               <Luggage className="w-4 h-4 text-gray-400" />
//               <span className="text-xs text-gray-600 font-medium">NO</span>
//             </div>
//           </div>

//           {/* Arrival - DXB */}
//           <div>
//             <p className="text-3xl font-semibold mb-2 text-gray-900">DXB</p>
//             <p className="text-md text-gray-500 mb-2 leading-tight">
//               05 Nov 2025
//             </p>
//             <p className="text-lg text-gray-900">15:40</p>
//           </div>
//         </div>

//         {/* Price Section */}
//         <div className="text-right ml-4">
//           <p className="text-2xl mr-10 font-bold text-blue-600">PKR 0</p>
//           <p className="text-md text-blue-600 leading-tight">
//             Login to see the price
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Luggage } from "lucide-react";

export default function GroupFlightCard({
  outbound,
  inbound,
  price,
  priceNote = "Login to see the price",
}) {
  return (
    <div className="w-auto flex p-4">
      <div className="flex items-center">
        {/* === Outbound Flight === */}
        <div className="flex items-center border border-gray-50 rounded-md shadow-sm p-3">
          {/* Airline Info */}
          <div className="flex flex-col">
            <p className="text-xl text-gray-600 font-medium leading-tight">
              {outbound.airline}
            </p>
            <p className="text-base ml-1 text-gray-500 leading-tight">
              {outbound.flightNumber}
            </p>
          </div>

          <span className="w-0.5 h-16 bg-[#002C8B] mx-6"></span>

          {/* Departure */}
          <div>
            <p className="text-3xl text-gray-900 mb-1 font-semibold">
              {outbound.from}
            </p>
            <span className="text-xs text-gray-500 font-semibold mb-1 leading-tight">
              {outbound.departureDate}
            </span>
            <p className="text-lg text-gray-900">{outbound.departureTime}</p>
          </div>

          {/* Luggage + Arrow */}
          <div className="flex flex-col mx-4">
            <div className="flex ml-8 gap-1.5">
              <Luggage className="w-6 h-6 text-gray-400" />
              <span className="text-md text-gray-600">{outbound.baggage}</span>
            </div>

            {/* Simple arrow shape */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 180 22"
              className="w-[180px] h-[22px] fill-none"
            >
              {/* Horizontal line */}
              <line
                x1="0"
                y1="11"
                x2="150"
                y2="11"
                className="stroke-gray-200"
                strokeWidth="2"
              />
              {/* Arrowhead */}
              <path
                d="M166.494 8.91297C166.302 8.91297 165.648 8.91297 165.464 8.93063L161.749 9.03069C161.73 9.03199 161.71 9.02773 161.693 9.01838C161.676 9.00902 161.661 8.99494 161.652 8.97771L156.088 0.433582C156.006 0.301779 155.892 0.19311 155.759 0.117406C155.625 0.0417015 155.475 0.00134983 155.322 0H153.96C153.64 0 153.531 0.327639 153.646 0.633698L156.517 9.00714C156.524 9.02457 156.527 9.0436 156.525 9.06251C156.524 9.08142 156.517 9.0996 156.507 9.1154C156.497 9.13119 156.483 9.1441 156.467 9.15295C156.45 9.1618 156.432 9.1663 156.413 9.16606L149.411 9.272C149.337 9.27501 149.264 9.26003 149.198 9.22829C149.131 9.19656 149.073 9.14899 149.028 9.08954L146.911 6.45077C146.826 6.33859 146.716 6.24806 146.591 6.18616C146.466 6.12425 146.329 6.09262 146.19 6.0937H145.233C145.196 6.0932 145.16 6.10175 145.127 6.1186C145.095 6.13546 145.066 6.16014 145.045 6.19054C145.024 6.22095 145.01 6.2562 145.004 6.2933C144.999 6.3304 145.003 6.36826 145.014 6.40368L146.151 10.4315C146.237 10.656 146.237 10.9055 146.151 11.1299L145.013 15.1597C145.001 15.1951 144.997 15.233 145.002 15.2701C145.008 15.3072 145.022 15.3424 145.043 15.3728C145.064 15.4033 145.093 15.4279 145.125 15.4448C145.158 15.4616 145.194 15.4702 145.231 15.4697H146.188C146.326 15.4695 146.463 15.4373 146.588 15.3754C146.713 15.3136 146.823 15.2238 146.909 15.1126L149.062 12.4326C149.108 12.3737 149.166 12.3264 149.233 12.2948C149.299 12.2631 149.372 12.2478 149.445 12.2502L156.408 12.4091C156.426 12.4093 156.444 12.4142 156.46 12.4231C156.476 12.4321 156.49 12.445 156.5 12.4606C156.51 12.4763 156.517 12.4942 156.519 12.513C156.52 12.5317 156.518 12.5506 156.511 12.568L153.64 20.9473C153.525 21.2514 153.64 21.581 153.954 21.581H155.309C155.462 21.5802 155.612 21.5401 155.746 21.4643C155.88 21.3886 155.993 21.2796 156.075 21.1475L161.646 12.6092C161.657 12.5913 161.672 12.5767 161.69 12.567C161.708 12.5574 161.729 12.553 161.749 12.5543L165.462 12.6543C165.653 12.6661 166.296 12.672 166.492 12.672C169.026 12.672 170.627 11.8343 170.627 10.7944C170.627 9.75463 169.033 8.91297 166.494 8.91297Z"
                className="fill-gray-200"
              />
            </svg>

            <div className="flex ml-10  ">
              <Luggage className="w-6 h-6 text-gray-400" />
              <p className="text-md text-gray-600 font-medium">
                {outbound.handCarry}
              </p>
            </div>
          </div>

          {/* Arrival */}
          <div>
            <p className="text-3xl font-semibold mb-2 text-gray-900">
              {outbound.to}
            </p>
            <p className="text-xs text-gray-500 mb-2 leading-tight">
              {outbound.arrivalDate}
            </p>
            <p className="text-lg text-gray-900">{outbound.arrivalTime}</p>
          </div>
        </div>

        {/* Divider */}
        {inbound && <div className="h-1 bg-[#002C8B] w-8 mx-2"></div>}

        {/* === Inbound Flight (if exists) === */}
        {inbound && (
          <div className="flex items-center border border-gray-50 rounded-md shadow-sm p-3">
            <div className="flex flex-col">
              <p className="text-xl text-gray-600 font-medium leading-tight">
                {inbound.airline}
              </p>
              <p className="text-base ml-1 text-gray-500 leading-tight">
                {inbound.flightNumber}
              </p>
            </div>

            <span className="w-0.5 h-16 bg-[#002C8B] mx-6"></span>

            <div>
              <p className="text-3xl text-gray-900 mb-1 font-semibold">
                {inbound.from}
              </p>
              <p className="text-xs font-semibold my-2 text-gray-500 mb-1 leading-tight">
                {inbound.departureDate}
              </p>
              <p className="text-lg text-gray-900">{inbound.departureTime}</p>
            </div>

            <div className="flex flex-col mx-5">
              <div className="flex ml-8 gap-1.5">
                <Luggage className="w-6 h-6 text-gray-400" />
                <span className="text-md text-gray-600">{inbound.baggage}</span>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 180 22"
                className="w-[180px] h-[22px] fill-none"
              >
                {/* Horizontal line */}
                <line
                  x1="0"
                  y1="11"
                  x2="150"
                  y2="11"
                  className="stroke-gray-200"
                  strokeWidth="2"
                />
                {/* Arrowhead */}
                <path
                  d="M166.494 8.91297C166.302 8.91297 165.648 8.91297 165.464 8.93063L161.749 9.03069C161.73 9.03199 161.71 9.02773 161.693 9.01838C161.676 9.00902 161.661 8.99494 161.652 8.97771L156.088 0.433582C156.006 0.301779 155.892 0.19311 155.759 0.117406C155.625 0.0417015 155.475 0.00134983 155.322 0H153.96C153.64 0 153.531 0.327639 153.646 0.633698L156.517 9.00714C156.524 9.02457 156.527 9.0436 156.525 9.06251C156.524 9.08142 156.517 9.0996 156.507 9.1154C156.497 9.13119 156.483 9.1441 156.467 9.15295C156.45 9.1618 156.432 9.1663 156.413 9.16606L149.411 9.272C149.337 9.27501 149.264 9.26003 149.198 9.22829C149.131 9.19656 149.073 9.14899 149.028 9.08954L146.911 6.45077C146.826 6.33859 146.716 6.24806 146.591 6.18616C146.466 6.12425 146.329 6.09262 146.19 6.0937H145.233C145.196 6.0932 145.16 6.10175 145.127 6.1186C145.095 6.13546 145.066 6.16014 145.045 6.19054C145.024 6.22095 145.01 6.2562 145.004 6.2933C144.999 6.3304 145.003 6.36826 145.014 6.40368L146.151 10.4315C146.237 10.656 146.237 10.9055 146.151 11.1299L145.013 15.1597C145.001 15.1951 144.997 15.233 145.002 15.2701C145.008 15.3072 145.022 15.3424 145.043 15.3728C145.064 15.4033 145.093 15.4279 145.125 15.4448C145.158 15.4616 145.194 15.4702 145.231 15.4697H146.188C146.326 15.4695 146.463 15.4373 146.588 15.3754C146.713 15.3136 146.823 15.2238 146.909 15.1126L149.062 12.4326C149.108 12.3737 149.166 12.3264 149.233 12.2948C149.299 12.2631 149.372 12.2478 149.445 12.2502L156.408 12.4091C156.426 12.4093 156.444 12.4142 156.46 12.4231C156.476 12.4321 156.49 12.445 156.5 12.4606C156.51 12.4763 156.517 12.4942 156.519 12.513C156.52 12.5317 156.518 12.5506 156.511 12.568L153.64 20.9473C153.525 21.2514 153.64 21.581 153.954 21.581H155.309C155.462 21.5802 155.612 21.5401 155.746 21.4643C155.88 21.3886 155.993 21.2796 156.075 21.1475L161.646 12.6092C161.657 12.5913 161.672 12.5767 161.69 12.567C161.708 12.5574 161.729 12.553 161.749 12.5543L165.462 12.6543C165.653 12.6661 166.296 12.672 166.492 12.672C169.026 12.672 170.627 11.8343 170.627 10.7944C170.627 9.75463 169.033 8.91297 166.494 8.91297Z"
                  className="fill-gray-200"
                />
              </svg>

              <div className="flex ml-10 gap-1.5">
                <Luggage className="w-6 h-6 text-gray-400" />
                <span className="text-md text-gray-600 font-medium">
                  {inbound.handCarry}
                </span>
              </div>
            </div>

            <div>
              <p className="text-3xl font-semibold mb-2 text-gray-900">
                {inbound.to}
              </p>
              <p className="text-xs font-semibold text-gray-500 mb-2 leading-tight">
                {inbound.arrivalDate}
              </p>
              <p className="text-lg text-gray-900">{inbound.arrivalTime}</p>
            </div>
          </div>
        )}

        {/* Price Section */}
        <div className="ml-8 font-Roboto">
          <p className="text-3xl ml-12 font-semibold text-[#002C8B]">{price}</p>
          <p className="text-xl text-[#002C8B] underline ">{priceNote}</p>
        </div>
      </div>
    </div>
  );
}
