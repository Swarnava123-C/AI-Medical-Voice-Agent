"use client";


import { motion } from "motion/react";

export default function HeroSectionOne() {
  return (
    <div className="relative flex flex-col justify-center items-center mx-auto my-10 max-w-7xl">
      <Navbar />
      <div className="left-0 absolute inset-y-0 bg-neutral-200/80 dark:bg-neutral-800/80 w-px h-full">
        <div className="top-0 absolute bg-linear-to-b from-transparent via-blue-500 to-transparent w-px h-40" />
      </div>
      <div className="right-0 absolute inset-y-0 bg-neutral-200/80 dark:bg-neutral-800/80 w-px h-full">
        <div className="absolute bg-linea-to-b from-transparent via-blue-500 to-transparent w-px h-40" />
      </div>
      <div className="bottom-0 absolute inset-x-0 bg-neutral-200/80 dark:bg-neutral-800/80 w-full h-px">
        <div className="absolute bg-linear-to-r from-transparent via-blue-500 to-transparent mx-auto w-40 h-px" />
      </div>
      <div className="px-4 py-10 md:py-20">
        <h1 className="z-10 relative mx-auto max-w-4xl font-bold text-slate-700 dark:text-slate-300 text-2xl md:text-4xl lg:text-7xl text-center">
          {"Launch your website in hours, not days"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="z-10 relative mx-auto py-4 max-w-xl font-normal text-neutral-600 dark:text-neutral-400 text-lg text-center"
        >
          With AI, you can launch your website in hours, not days. Try our best
          in class, state of the art, cutting edge AI tools to get your website
          up.
        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="z-10 relative flex flex-wrap justify-center items-center gap-4 mt-8"
        >
          <button className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 px-6 py-2 rounded-lg w-60 font-medium text-white dark:text-black transition-all hover:-translate-y-0.5 duration-300 transform">
            Explore Now
          </button>
          <button className="bg-white hover:bg-gray-100 dark:bg-black dark:hover:bg-gray-900 px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg w-60 font-medium text-black dark:text-white transition-all hover:-translate-y-0.5 duration-300 transform">
            Contact Support
          </button>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
          className="z-10 relative bg-neutral-100 dark:bg-neutral-900 shadow-md mt-20 p-4 border border-neutral-200 dark:border-neutral-800 rounded-3xl"
        >
          <div className="border border-gray-300 dark:border-gray-700 rounded-xl w-full overflow-hidden">
            <img
              src="https://assets.aceternity.com/pro/aceternity-landing.webp"
              alt="Landing page preview"
              className="w-full h-auto object-cover aspect-video"
              height={1000}
              width={1000}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-4 py-4 border-neutral-200 dark:border-neutral-800 border-t border-b w-full">
      <div className="flex items-center gap-2">
        <div className="bg-linear-to-br from-violet-500 to-pink-500 rounded-full size-7" />
        <h1 className="font-bold text-base md:text-2xl">Aceternity UI</h1>
      </div>
      <button className="bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 px-6 py-2 rounded-lg w-24 md:w-32 font-medium text-white dark:text-black transition-all hover:-translate-y-0.5 duration-300 transform">
        Login
      </button>
    </nav>
  );
};
