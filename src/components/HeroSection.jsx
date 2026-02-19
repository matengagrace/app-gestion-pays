import React from "react";
import Logo from "../assets/logo.webp";
import Hero from "../assets/hero.png";


function HeroSection({ onStart }) {
  return (
    <div>
      <nav class="w-full h-[200px] bg-[#fff] border-b-8 border-yellow-300">
        <div class="flex justify-between items-center w-[80%] m-auto h-full text-white">
          <div>
            <img src={Logo} alt="logo" />
          </div>
          <div class="flex gap-10 items-center">
            <ul class="flex gap-10">
              {/* a faire apre */}
              <button className=" py-4 px-10 bg-[#29aae1] text-[#fff] rounded-3xl  hover:bg-[#ecca5c] hover:text-[#0c3378]">Apropos  </button>
            </ul>
          </div>
        </div>
      </nav>
      {/* hero section */}

      <section class="w-full bg-[#043873] h-[600px] bg-[url(/img/bg-header.png)]">
        <div class="grid grid-cols-[35%_65%]    w-[80%] m-auto h-full text-white items-center">
          <div class="  flex-col gap-20 justify-center items-center h-[60%]  ">
            <h1 class="font-bold text-6xl pb-8">Countries</h1>
            <h2 class="font-bold text-5xl pb-6">
              &nbsp;&nbsp;&nbsp;&nbsp;Info
            </h2>

            <div class=" ">
              <span class="font-bold text-5xl pb-10">&nbsp;App&nbsp; </span>

              <button
                onClick={onStart}
                className=" py-4 px-10 bg-[#29aae1] text-[#fff] rounded-3xl  hover:bg-[#ecca5c] hover:text-[#0c3378]"
              >
                Voir Plus...
              </button>
            </div>
          </div>
          <div class="bg-[#] w-[100%]">
            <img src={Hero} alt="image monde" />
          </div>
        </div>
      </section>
    </div>
  );
}
export default HeroSection;