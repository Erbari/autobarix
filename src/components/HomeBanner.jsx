import { useRef } from "react";
import { Sparkles } from "lucide-react";
import video2 from "../assets/video2.mp4";

export default function HeroSleek() {
  

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center pt-20">
      {/* prapafija e figures */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src={video2}
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        />
      </div>

      {/* kontenti */}
      <div className="relative z-20 flex flex-col md:flex-row items-center justify-between px-6 pt-16 w-full max-w-6xl">
        
        {/* majtas */}
        <div className="text-white mb-10 md:mb-0">
          <div className="flex items-center bg-zinc-300/20 px-3 py-1 rounded-full mb-3 text-xs uppercase tracking-widest text-sky-300/80">
            <Sparkles className="h-4 w-4 mr-1" />
            Your Journey
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-montserrat tracking-tight text-white">
            <span className="grad1">Premium</span> car <br />
            rental
          </h1>
        </div>

        {/* djathtas */}
        <p className="mt-2 text-base text-slate-300 max-w-md">
          Unlock freedom with our car rental.
          <br className="hidden md:block" />
          Drive in comfort.
        </p>

      </div>
    </div>
  );
}