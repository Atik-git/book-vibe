import Image from "next/image";
import Link from "next/link";

import bannerImage from "@/assets/hero_img.jpg";

const Banner = () => {
  return (
    <section className="mx-auto max-w-6xl">
      <div className=" relative flex min-h-[500px] items-center justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-green-50 via-white to-cyan-50 px-8 py-12 md:px-14 lg:px-20">

        {/* Decorative background circles */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-green-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

        {/* Content */}
        <div className="relative z-10 max-w-xl space-y-7">

          {/* Small badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Discover your next favorite book
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Books to freshen up{" "}
            <span className="text-green-600">
              your bookshelf
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Explore thousands of amazing books and discover stories,
            knowledge, and adventures waiting for you.
          </p>

          {/* Button */}
          <Link
            href="/listed-books"
            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-xl"
          >
            View The List
            <span className="text-lg">→</span>  
          </Link>

        </div>

         {/* Image */}
        <div className="relative z-10 hidden md:block">
          {/* Image background */}
          <div className="absolute inset-0 scale-105 rounded-2xl bg-green-200/40 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-2xl">
            <Image
              src={bannerImage}
              width={500}
              height={500}
              alt="Books"
              className="h-[360px] w-[360px] rounded-xl object-cover lg:h-[400px] lg:w-[400px]"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;