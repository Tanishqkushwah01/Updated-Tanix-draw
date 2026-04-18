import RoomCard from "../Component/CreateRoom1";
import WelcomeHeading from "../Component/Main";
import Navbar from "../Component/Navbar";
// import {LightBtn,DarkBtn} from "../Component/Button";


export default function DashBoard() {

  return (
<div  >
   <Navbar/>
   <WelcomeHeading/>
   <div className="flex justify-center items-center">
    <RoomCard/>
   </div>
</div>
    


  );

}