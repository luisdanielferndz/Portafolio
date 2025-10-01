"use client";
import { useState } from "react";

export default function SignatureAnimation() {
  const [animate, setAnimate] = useState(true);

  const handleReplay = () => {
    setAnimate(false);
    setTimeout(() => setAnimate(true), 50);
  };
// bg-[#EFEFEF] 
  return (
    <div className=" h-screen w-full flex flex-col justify-center items-center bg-grayCream from-white to-neutral-300 relative font-sans text-neutral-800">
      <section className="flex flex-col items-center justify-center h-full relative text-center px-6">
        <blockquote className="relative text-xl leading-relaxed font-luxury font-light tracking-wide text-center max-w-xl">
          <cite className="block mb-8 font-smallcaps">
          “No hay límites cuando tu visión tiene propósito, tu esfuerzo tiene dirección y tu corazón tiene hambre de grandeza.”
          </cite>
          <p>Luis Daniel Fernández</p>


          {/* <span
            onClick={handleReplay}
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-xs px-3 py-1 border border-neutral-400 bg-neutral-200/50 cursor-pointer uppercase z-10 hover:opacity-70 transition"
          >
            Replay
          </span> */}

          {/* <a
            href="http://drygiel.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-[255px] h-[84px] absolute -bottom-28 right-0 bg-[url('http://drygiel.com/projects/sign/frames.png')] bg-no-repeat ${
              animate ? "animate-signature" : ""
            }`}
          /> */}
        </blockquote>
      </section>
    </div>
  );
}
