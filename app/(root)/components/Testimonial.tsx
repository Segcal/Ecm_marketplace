import Image from "next/image";
import { Example } from "./Carousel";
import bgTestimonial from "@/public/assets/images/bg-left-22-DoQN29CG.png";
import bgTestimonial2 from "@/public/assets/images/bg-right-22-3bKKoKt6.png";


export default function Testimonial() {
  return (
    <section className="min-h-screen   transition-colors duration-500 py-36">
      <div className="container mx-auto px-4 md:px-8 relative">
        <div className="flex flex-col items-center justify-center gap-6 text-center py-8">
          <h4 className="text-lg font-semibold text-center text-blue-500">
            Testimonial
          </h4>
          <h2 className="md:text-3xl text-2xl font-bold">
           What our customers has to say about us
          </h2>
        </div>
        <div className="absolute top-0 left-32 hidden  sm:block">
            <Image
              src={bgTestimonial}
              alt="Testimonial"
              className="w-40 h-auto "
            />
        </div>
        <div>

        </div>
        <Example />
        <div className="absolute bottom-0 right-0 hidden  sm:block">
            <Image
              src={bgTestimonial2}
              alt="Testimonial"
              className="w-60 h-auto "
            />
        </div>
      </div>
    </section>
  )
}
