import landing from "../../assets/Pictures/Landingimage.png";
import object from "../../assets/Pictures/Vector.png";
import Card from "../TopGroupComponents/Card";
import dubaiImage from "../../assets/Pictures/dubai.png";
import umrah from "../../assets/Pictures/umrah.png";
import ukgroup from "../../assets/Pictures/ukgroup.png";
import riyadh from "../../assets/Pictures/riyadh.png";
import GroupFlightCard from "../TopGroupComponents/GroupFlightCard";
import flyjinnah from "../../assets/Pictures/flyjinnah.png";

const HomeComp = () => {
  const flights = [
    {
      outbound: {
        airline: "Airline",
        flightNumber: "FJ123",
        from: "PEW",
        to: "DXB",
        departureDate: "05 Nov 2025",
        departureTime: "13:05",
        arrivalDate: "05 Nov 2025",
        arrivalTime: "15:40",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      inbound: {
        airline: "Airline",
        flightNumber: "FJ124",
        from: "DXB",
        to: "PEW",
        departureDate: "10 Nov 2025",
        departureTime: "16:10",
        arrivalDate: "10 Nov 2025",
        arrivalTime: "18:30",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      price: "PKR 0",
    },
  ];
  const flights2 = [
    {
      outbound: {
        airline: "Airline",
        flightNumber: "FJ123",
        from: "PEW",
        to: "DXB",
        departureDate: "05 Nov 2025",
        departureTime: "13:05",
        arrivalDate: "05 Nov 2025",
        arrivalTime: "15:40",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      inbound: {
        airline: "Airline",
        flightNumber: "FJ124",
        from: "DXB",
        to: "PEW",
        departureDate: "10 Nov 2025",
        departureTime: "16:10",
        arrivalDate: "10 Nov 2025",
        arrivalTime: "18:30",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      price: "PKR 0",
    },
  ];
  const flights3 = [
    {
      outbound: {
        airline: "Airline",
        flightNumber: "FJ123",
        from: "PEW",
        to: "DXB",
        departureDate: "05 Nov 2025",
        departureTime: "13:05",
        arrivalDate: "05 Nov 2025",
        arrivalTime: "15:40",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      inbound: {
        airline: "Airline",
        flightNumber: "FJ124",
        from: "DXB",
        to: "PEW",
        departureDate: "10 Nov 2025",
        departureTime: "16:10",
        arrivalDate: "10 Nov 2025",
        arrivalTime: "18:30",
        baggage: "30+7 KG",
        handCarry: "NO",
      },
      price: "PKR 0",
    },
  ];

  return (
    <div>
      {/*Parent Section */}
      <div className="flex items-end screen-h relative h-[380px]">
        {/*Left Image Section */}
        <div>
          <img src={object} alt="" className="w-[88%]" />
        </div>
        <div>
          <img src={object} alt="" className="w-[88%] ml-[-75px]" />
        </div>
        <div className="h-[300px]">
          <img
            src={landing}
            alt=""
            className="h-[380px] w-[320px] absolute right-0 top-0"
          />
        </div>
        <div className="absolute top-18 left-[100px] font ">
          <div className="flex gap-5 text-[50px]">
            <h1 className="text-[#696A69]"> UMRAH PACKAGE </h1>
            <h1 className="font-bold text-[#002C8B]"> DEC 2025 </h1>
          </div>
          <h1 className="text-[40px]">
            <b>25</b> Slots Available
          </h1>

          <button className="font-latol flex items-center justify-center gap-1 cursor-pointer bg-[#002C8B] text-white py-2 px-[30px] text-[15px] mt-4 rounded-sm">
            Book Now
          </button>
        </div>
      </div>
      <section className="mt-24 sm:px-12 max-w-[1400px] mx-auto">
        <h2 className="text-[39.66px] font-roboto font-bold capitalize text-[#002C8B] mb-10">
          Top Groups
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4">
          <Card
            image={dubaiImage}
            title="Dubai"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={umrah}
            title="Umrah Group"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={ukgroup}
            title="Uk Group"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={riyadh}
            title="Riyadh"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={dubaiImage}
            title="Dubai"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={umrah}
            title="Umrah Group"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={ukgroup}
            title="UK Group"
            subtitle="Slot Available"
            price="50 P"
          />
          <Card
            image={riyadh}
            title="Riyadh"
            subtitle="Slot Available"
            price="50 P"
          />
        </div>
      </section>
      <section className="mt-24 sm:px-12 max-w-[1400px] mx-auto">
        <h2 className="text-[39.66px] font-roboto font-bold capitalize text-[#002C8B] mb-10">
          Available Group Tickets
        </h2>
        {/* first three card */}
        <div className="flex flex-col mb-6 bg-white border border-gray-200 rounded-2xl">
          <GroupFlightCard
            outbound={flights[0].outbound}
            inbound={flights[0].inbound}
            price={flights[0].price}
          />
          <GroupFlightCard
            outbound={flights2[0].outbound}
            inbound={flights2[0].inbound}
            price={flights2[0].price}
          />
          <GroupFlightCard
            outbound={flights3[0].outbound}
            inbound={flights3[0].inbound}
            price={flights3[0].price}
          />
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl">
          <GroupFlightCard
            outbound={flights[0].outbound}
            inbound={flights[0].inbound}
            price={flights[0].price}
          />
          <GroupFlightCard
            outbound={flights[0].outbound}
            inbound={flights[0].inbound}
            price={flights[0].price}
          />
          <GroupFlightCard
            outbound={flights[0].outbound}
            inbound={flights[0].inbound}
            price={flights[0].price}
          />
        </div>
      </section>
    </div>
  );
};

export default HomeComp;
