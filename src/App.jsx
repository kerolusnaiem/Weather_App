import myImg1 from "./assets/Group 1.png";
import myIcon1 from "./assets/Units Icon.png";
import myIcon2 from "./assets/Units Dropdown Icon.png";
import { IoIosSearch } from "react-icons/io";
import backImg from "./assets/Noise.png";
import sunImg from "./assets/Temperature Icon.png";
import rainImg from "./assets/Rain.png";
import weather1Img from "./assets/Weather1 Icon.png";
import cloudyImg from "./assets/Partly Cloudy.png";
import weather2Img from "./assets/Weather2 Icon.png";
import snowImg from "./assets/Snow.png"; 
import weather3Img from "./assets/Weather3 Icon.png"; 
import weatherImg from "./assets/Weather Icon.png"; 
import overImg from "./assets/Overcast.png"; 


export default function App(){
  return(
    <div className="bg-[#02012C] h-auto app  p-5 flex flex-col items-center">
      <div className="container flex justify-between w-full lg:w-[995px]  items-center">
        <div className="logo flex justify-between items-center gap-2">
          <img className="w-[25px] md:w-[30px]" src={myImg1} />
          <p className="text-white text-[12px] md:text-[16px]">Weather Now</p>
        </div>
        <div className="w-[100px] md:w-[120px] p-2 bg-[#262540] cursor-pointer hover:bg-[#262540]/70 rounded-lg flex justify-evenly items-center">
          <img className="w-3.5 h-3.5" src={myIcon1}/>
          <span className="text-white text-[12px] md:text-[14px]">Units</span>
          <img className="w-2 h-1.5 md:w-3" src={myIcon2}/>
        </div>
      </div>
      <h1 className="text-white w-full md:w-[50%] lg:w-full text-center font-bold text-[52px] mt-12 mb-12">How's The Sky Looking Today?</h1>
      <div className="flex flex-col md:flex-row gap-2 items-center w-full lg:w-[650px]  relative mb-12">
        <input type="search" className="bg-[#262540] w-full lg:w-[525px]  focus:outline-blue-500 relative text-white pt-3 pb-3 p-2 pl-10 rounded-[10px]" placeholder="search for a place..."/>
        <IoIosSearch className="text-[#D4D3D9]  absolute top-4  left-3 text-[18px]"/>
        <button className="bg-[#4658D9] text-white w-full md:w-[87px] rounded-[10px] cursor-pointer hover:bg-blue-900 pt-3 pb-3 pl-5 pr-5 ">Serach</button>
      </div>
      <div className="parent w-full lg:w-auto  flex flex-col lg:flex-row gap-6">
        <div className="big-cont w-full lg:w-[650px]">
          <div className="flex flex-col md:flex-row  justify-between p-4 items-center shadow-lg shadow-blue-500/50  rounded-[20px] md:h-[250px] lg:h-[200px] w-full lg:w-[650px] bg-center bg-cover" style={{backgroundImage:`url(${backImg})`}}>
            <div className="text-center md:text-left">
              <p className="text-white text-[25px] font-medium">Berlin,Germany</p>
              <span className="text-[#FFFFFF]/70 text-[14px]">Tuesday,Aug 5,2025</span>
            </div>
            <div className="flex items-center gap-10 md:gap-0">
              <img className="w-[80px] h-[80px]" src={sunImg}/>
              <p className="text-white font-semibold text-[80px]">20°</p>
            </div>
          </div>
          <div className="items grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
             <div className="item  bg-[#3C3B5E] hover:bg-[#3c3B5E]/70 hover:scale-105 cursor-pointer pt-5 pb-5 pr-3 pl-3 rounded-[10px]">
               <span className="text-[#D4D3D9]/75 font-medium text-[16px]">Feels Like</span>
               <p className="text-[#ffffff] text-[32px] font-light">18°</p>
             </div>
             <div className="item bg-[#3C3B5E] hover:bg-[#3c3B5E]/70 hover:scale-105 cursor-pointer pt-5 pb-5 pr-3 pl-3 rounded-[10px]">
               <span className="text-[#D4D3D9]/75 font-medium text-[16px]">Humidity</span>
               <p className="text-[#ffffff] text-[32px] font-light">46%</p>
             </div>
             <div className="item bg-[#3C3B5E] hover:bg-[#3c3B5E]/70 hover:scale-105 cursor-pointer pt-5 pb-5 pr-3 pl-3 rounded-[10px]">
               <span className="text-[#D4D3D9]/75 font-medium text-[16px]">Wind</span>
               <p className="text-[#ffffff] text-[32px] font-light">14 km/h</p>
             </div>
             <div className="item bg-[#3C3B5E] hover:bg-[#3c3B5E]/70 hover:scale-105 cursor-pointer pt-5 pb-5 pr-3 pl-3 rounded-[10px]">
               <span className="text-[#D4D3D9]/75 font-medium text-[16px]">Precipitation</span>
               <p className="text-[#ffffff] text-[32px] font-light">0 mm</p>
             </div>
          </div>
          <div className="mt-11">
            <h2 className="text-white text-[20px] mb-4">Daily forecast</h2>
            <div className="sec-3 grid grid-cols-3 md:grid-cols-7 gap-4">
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Tue</label>
                 <img className="w-[50px] h-[50px]" src={rainImg}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">20°</p>
                  <p className="text-[#D4D3D9]">14°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Wed</label>
                 <img className="w-[50px] h-[50px]" src={weather1Img}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">21°</p>
                  <p className="text-[#D4D3D9]">15°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Thu</label>
                 <img className="w-[50px] h-[50px]" src={sunImg}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">24°</p>
                  <p className="text-[#D4D3D9]">14°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Fri</label>
                 <img className="w-[50px] h-[50px]" src={cloudyImg}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">25°</p>
                  <p className="text-[#D4D3D9]">13°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Sat</label>
                 <img className="w-[50px] h-[50px]" src={weather2Img}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">21°</p>
                  <p className="text-[#D4D3D9]">15°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Sun</label>
                 <img className="w-[50px] h-[50px]" src={snowImg}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">25°</p>
                  <p className="text-[#D4D3D9]">16°</p>
                 </div>
               </div>
               <div className="bg-[#262540] rounded-[10px] pt-3 pb-3 flex flex-col items-center">
                 <label className="text-white">Mon</label>
                 <img className="w-[50px] h-[50px]" src={weather3Img}/>
                 <div className="flex justify-between gap-5 items-center">
                  <p className="text-white">24°</p>
                  <p className="text-[#D4D3D9]">15°</p>
                 </div>
               </div>
               
            </div>
          </div>
       </div>
       <div className="small-cont w-full lg:w-[320px] p-5 rounded-[20px] bg-[#262540]">
          <div className="title flex justify-between">
            <p className="text-white text-[18px] font-semibold">Hourly forecast</p>
            <div className="title-icon w-[100px] h-[30px] rounded-lg bg-[#3C3B5E] flex justify-evenly items-center">
              <p className="text-white text-[16px]">Tuesday</p>
              <img className="w-2.5 h-1.5" src={myIcon2}/>
            </div>
          </div>
          <div className="cont-items mt-3 mb-1">
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={weatherImg}/>
                  <p className="text-white text-[18px] font-medium">3 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">20°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={cloudyImg}/>
                  <p className="text-white text-[18px] font-medium">4 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">20°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={sunImg}/>
                  <p className="text-white text-[18px] font-medium">5 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">20°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={overImg}/>
                  <p className="text-white text-[18px] font-medium">6 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">19°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={snowImg}/>
                  <p className="text-white text-[18px] font-medium">7 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">18°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={weather3Img}/>
                  <p className="text-white text-[18px] font-medium">8 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">18°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg mb-3 pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={snowImg}/>
                  <p className="text-white text-[18px] font-medium">9 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">17°</p> 
             </div>
             <div className="cont-item bg-[#3C3B5E] rounded-lg pt-1 pb-1 pr-3 pl-3 flex justify-between items-center">
                <div className="item-left flex items-center gap-1">
                  <img className="w-[30px] h-10" src={overImg}/>
                  <p className="text-white text-[18px] font-medium">10 PM</p>
                </div>
                <p className="text-white text-[14px] font-thin">17°</p> 
             </div>
          </div>
       </div>
      </div>

    </div>
  )
}