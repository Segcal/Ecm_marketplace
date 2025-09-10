"use client";

import Image from "next/image";
import Link from "next/link";
import heroImage from "../../../public/assets/images/bg-35-BhhkH8DM.png"; 
import darkHeroImage from "../../../public/assets/images/bg-34-BnDywrDn.png";
import systemHeroImage from "../../../public/assets/images/bg-35-BhhkH8DM.png"; 
import { useTheme } from "next-themes";
import { LuChevronsRight } from "react-icons/lu";

export default function HeroSection() {
      const { theme } = useTheme();

  const getHeroImage = () => {
    if (theme === "dark") return heroImage;
    if (theme === "light") return darkHeroImage;
    if (theme === "system") return systemHeroImage;
    return heroImage; 
  };
  return (
    <>
  <div className="relative  flex items-center justify-center">
       <article className="container mx-auto min-h-[70vh] flex flex-col md:text-left text-center md:flex-row items-center  px-4 md:px-8 gap-12">
        <div>
          <h1 className="lg:text-7xl text-5xl font-bold mb-6 lg:w-3/5">
            <span className="text-blue-400">Elegance</span> for your web app
          </h1>
          <p className="mb-8 lg:w-3/5 text-gray-600 dark:text-gray-300">
            Standard, modern and Elegant solution for your next web app so you
            don’t have to look further. Sign up or check the demo below.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <Link href="/sign-up" className="px-8 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 duration-200 ease-in-out">
              Sign Up
            </Link>
            <Link href="/dashboard" className="px-4 py-2 hover:underline duration-200 ease-in-out text-blue-500 rounded-lg inline-flex items-center gap-2">
              Check Demo
              <LuChevronsRight />
            </Link>
          </div>
        </div>
        <div  className="block sm:hidden">
          <Image
            src={getHeroImage()}
            alt="illustration"
            width={700}
            height={700}
            priority
          />
        </div>
      </article>
        <div  className="absolute top-32 right-0 hidden  sm:block">
          <Image
            src={getHeroImage()}
            alt="illustration"
            width={700}
            height={700}
            priority
            className="-z-10"
          />
        </div>
  </div>
    </>
  )
}
