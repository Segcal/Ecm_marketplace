"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import React from "react";
import Autoplay from "embla-carousel-autoplay";
import { IoIosStar, IoIosStarHalf } from "react-icons/io";
import Image from "next/image";
import TestimonialImg from "@/public/assets/images/12-hnp4JAY4.webp";
import TestimonialImg2 from "@/public/assets/images/13-XussQKd6.webp";
import TestimonialImg3 from "@/public/assets/images/14-DiKtgzzt.webp";

export function Example() {
  const testimonials = [
    {
      id: 1,
      description:
        "Amazing theme, excellent support from ThemeWagon with really fast reaction time! Thank you!",
      rating: 5,
      image: TestimonialImg,
      name: "John Doe",
      role: "CEO",
    },
    {
      id: 2,
      description:
        "An excellent theme with fast support team to aid the development process! Thanks team Phoenix!",
      rating: 4.5,
      image: TestimonialImg2,
      name: "Jane Smith",
      role: "Developer",
    },
    {
      id: 3,
      description:
        "Amazing support system with quickest reply and steady communication of the concerned. Really loved working with Phoenix!",
      rating: 5,
      image: TestimonialImg3,
      name: "Alice Johnson",
      role: "Designer",
    },
  ];

  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    return (
      <div className="flex text-yellow-500 mb-2">
        {Array.from({ length: fullStars }).map((_, i) => (
          <IoIosStar key={i} />
        ))}
        {hasHalf && <IoIosStarHalf />}
      </div>
    );
  };

  return (
    <Carousel
      setApi={setApi}
      plugins={[
        Autoplay({
          delay: 3000, // 3 seconds
          stopOnMouseEnter: true,
          stopOnInteraction: false,
        }),
      ]}
      className="w-full max-w-3xl mx-auto"
    >
      <CarouselContent>
        {testimonials.map((t) => (
          <CarouselItem key={t.id}>
            <div className="p-6 flex flex-col items-center text-center bg-gray-50 dark:bg-gray-900 rounded-lg shadow-md">
              {renderStars(t.rating)}
              <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                "{t.description}"
              </p>
          <div className="flex items-center py-4">
                <Image
                src={t.image}
                alt={t.name}
                className="w-20 h-20 border border-blue-500 rounded-full mb-4 object-cover"
              />

             <div className="flex flex-col ml-4 text-left">
                 <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
                {t.name}
              </h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {t.role}
              </span>
             </div>
          </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="md:flex justify-center hidden items-center mt-4 gap-2 text-sm text-gray-500">
        {current} / {count}
      </div>
      <CarouselPrevious />
      <CarouselNext className="hidden lg:block" />
    </Carousel>
  );
}
