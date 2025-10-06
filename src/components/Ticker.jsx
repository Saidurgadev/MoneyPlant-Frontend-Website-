import { memo } from "react";
import tradImage from "../assets/Images/tradImage.jpg";

const Ticker = () => {
  return (
    <div className="relative w-full flex justify-center pointer-events-none opacity-60">
      <Image src={tradImage} alt="World" className="w-full h-auto object-cover" />
    </div>
  );
};

export default memo(Ticker);
