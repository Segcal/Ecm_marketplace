import { Button } from "@/components/ui/button";
import { LuChevronsRight } from "react-icons/lu";
import FbgImg from "@/public/assets/images/fimg1.png";
import FbgImg2 from "@/public/assets/images/fimg2.png";
import FbgImg3 from "@/public/assets/images/fimg3.png";
import Image from "next/image";

export default function MiniHero() {
  const features = [
    {
      id: 1,
      title: "Recieve the signals instantly",
      description: "Phoenix allows you to receive every signal instantly and fruitfully. No need for long waits.",
      link: "check demo",
      icon: <LuChevronsRight />,
      image: FbgImg,
    },
    {
      id: 2,
      title: "Make everyday a joyride",
      description: "Phoenix helps you show reports and data in one place and make the journey a glee trip for everyone.",
      link: "check demo",
      icon: <LuChevronsRight />,
      image: FbgImg2,
    },
    {
      id: 3,
      title: "See Your Revenue Grow",
      description: "Grow with Phoenix. We help you with everything you might need, We make it easy and keep it simple.",
      link: "check demo",
      icon: <LuChevronsRight />,
      image: FbgImg3,
    },
  ];
  return (
    <section className="min-h-[40vh]  transition-colors duration-500 flex items-center">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h4 className="text-lg font-semibold text-center text-blue-500">
            Features
          </h4>
          <h2 className="md:text-3xl text-2xl font-bold">
            Complete suite of payment products.
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Focus only on functionalities for your digital products with
            Phoenix! Leave the UIs for us.
          </p>
          <Button className="border-blue-600 inline-flex gap-4 capitalize text-base hover:bg-blue-400 border bg-transparent text-blue-400 hover:text-blue-200 cursor-pointer px-6 py-2 ">
            see more
            <LuChevronsRight />
          </Button>
        </div>
        <div
          className="
    md:grid flex md:grid-cols-3 gap-6 mt-8
    overflow-x-scroll md:overflow-x-visible
    no-scrollbar w-full
  "
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className="
        bg-white dark:bg-gray-900 rounded-lg shadow-md p-6
        flex flex-col items-center
        flex-shrink-0 w-full md:w-auto
      "
            >
              <Image
                src={feature.image}
                alt={feature.title}
                className="w-full h-32 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-center dark:text-gray-400 mb-4">
                {feature.description}
              </p>
              <Button className="border-blue-600 inline-flex gap-2 capitalize text-base hover:bg-blue-400 border bg-transparent text-blue-400 hover:text-blue-200 cursor-pointer px-4 py-2">
                {feature.link}
                {feature.icon}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
