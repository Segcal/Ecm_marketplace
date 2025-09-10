"use client";

import Netflix from "@/public/assets/images/netflix.png";
import Image from "next/image";
import Blender from "@/public/assets/images/blender.png";
import Discord from "@/public/assets/images/discord.png";
import Facebook from "@/public/assets/images/facebook.png"
import Upwork from "@/public/assets/images/upwork.png";
import Pocket from "@/public/assets/images/pocket.png";
import Mailbluster from "@/public/assets/images/mailbluster.png";
import Google from "@/public/assets/images/google.png";


export default function Showcase() {
    const imgBanner = [
        {
            src: Netflix,
            alt: "Netflix",
        },
        {
            src: Blender,
            alt: "Blender",
        },
        {
            src: Discord,
            alt: "Discord",
        },
        {
            src: Facebook,
            alt: "Facebook",
        },
        {
            src: Upwork,
            alt: "Upwork",
        },
        {
            src: Pocket,
            alt: "Pocket",
        },
        {
            src: Mailbluster,
            alt: "Mailbluster",
        },
        {
            src: Google,
            alt: "Google",
        },
    ]
  return (
    <div
  className="
    container mx-auto gap-6 py-8 px-4 md:px-8
    flex md:grid
    md:grid-cols-3 lg:grid-cols-4
    overflow-x-scroll md:overflow-x-visible
    no-scrollbar  border border-gray-100 border-dotted divide-dotted dark:border-gray-700/50 divide-x divide-y  dark:divide-gray-700/50
  "
>
  {imgBanner.map((img) => (
    <div key={img.alt} className="flex-shrink-0 w-64 md:w-auto">
      <Image src={img.src} alt={img.alt} className="rounded-lg " />
    </div>
  ))}
</div>
  )
}
