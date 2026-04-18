
// "use client";
// import {UsersIcon,ClockIcon,ArrowIcon} from "./Icons"

// export default function RoomCard(){


//     return <div className="room-card cursor-pointer overflow-hidden border-2 border-[#1a1a1a] rounded-2xl transition-all duration-200 w-[280px] h-[380px]">
//         <div className="bg-white border border-[#1a1a1a] rounded-[10px] m-[10px] h-[140px] w-[calc(100%-20px)]">
//             hi there 
//         </div>

//     </div>
// }

export default function RoomCard() {
    return (
      <div className="w-[320px] rounded-2xl border-2 border-black bg-[#dca7a0] overflow-hidden">
        
        {/* Top preview */}
        <div className="bg-gray-200 h-[170px] flex items-center justify-center border-b-2 border-black">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-black rotate-45"></div>
            <div className="w-16 h-[2px] bg-black relative">
              <div className="absolute right-[-6px] top-[-4px] w-0 h-0 border-l-[8px] border-l-black border-y-[5px] border-y-transparent"></div>
            </div>
            <div className="w-12 h-10 border-2 border-orange-400 rounded-md"></div>
          </div>
        </div>
  
        {/* Content */}
        <div className="p-4">
          
          {/* Header */}
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-[16px]">
              Product Roadmap Q3
            </h3>
            <span className="text-[10px] tracking-widest">
              PRODUCT
            </span>
          </div>
  
          {/* Meta */}
          <div className="flex items-center gap-3 text-sm mt-2">
            <span>👥 3</span>
            <span>🕒 2 hours ago</span>
          </div>
  
          {/* Footer */}
          <div className="flex justify-between items-center mt-3">
            <span className="text-sm italic">
              Room #482910
            </span>
            <button className="border border-black px-3 py-1 rounded-md text-sm">
              Open →
            </button>
          </div>
  
        </div>
      </div>
    );
  }