"use client";
import { cn } from "@/lib/utils";
import React from "react";

import {
  IconBoxAlignRightFilled,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";


export function FeatureBentoGrid() {
  return (
    <BentoGrid className="md:auto-rows-[20rem] mx-auto max-w-4xl">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          className={cn("[&>p:text-lg]", item.className)}
          icon={item.icon}
        />
      ))}
    </BentoGrid>
  );
}

const SkeletonOne = () => {
  const variants = {
    initial: {
      x: 0,
    },
    animate: {
      x: 10,
      rotate: 5,
      transition: {
        duration: 0.2,
      },
    },
  };
  const variantsSecond = {
    initial: {
      x: 0,
    },
    animate: {
      x: -10,
      rotate: -5,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-col flex-1 space-y-2 bg-dot-black/[0.2] dark:bg-dot-white/[0.2] w-full h-full min-h-24"
    >
      <motion.div
        variants={variants}
        className="flex flex-row items-center space-x-2 bg-white dark:bg-black p-2 border border-neutral-100 dark:border-white/20 rounded-full"
      >
        <div className="bg-linear-to-r from-pink-500 to-violet-500 rounded-full w-6 h-6 shrink-0" />
        <div className="bg-gray-100 dark:bg-neutral-900 rounded-full w-full h-4" />
      </motion.div>
      <motion.div
        variants={variantsSecond}
        className="flex flex-row items-center space-x-2 bg-white dark:bg-black ml-auto p-2 border border-neutral-100 dark:border-white/20 rounded-full w-3/4"
      >
        <div className="bg-gray-100 dark:bg-neutral-900 rounded-full w-full h-4" />
        <div className="bg-linear-to-r from-pink-500 to-violet-500 rounded-full w-6 h-6 shrink-0" />
      </motion.div>
      <motion.div
        variants={variants}
        className="flex flex-row items-center space-x-2 bg-white dark:bg-black p-2 border border-neutral-100 dark:border-white/20 rounded-full"
      >
        <div className="bg-linear-to-r from-pink-500 to-violet-500 rounded-full w-6 h-6 shrink-0" />
        <div className="bg-gray-100 dark:bg-neutral-900 rounded-full w-full h-4" />
      </motion.div>
    </motion.div>
  );
};
const SkeletonTwo = () => {
  const variants = {
    initial: {
      width: 0,
    },
    animate: {
      width: "100%",
      transition: {
        duration: 0.2,
      },
    },
    hover: {
      width: ["0%", "100%"],
      transition: {
        duration: 2,
      },
    },
  };
  const arr = new Array(6).fill(0);
  return (
    <motion.div
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="flex flex-col flex-1 space-y-2 bg-dot-black/[0.2] dark:bg-dot-white/[0.2] w-full h-full min-h-24"
    >
      {arr.map((_, i) => (
        <motion.div
          key={"skelenton-two" + i}
          variants={variants}
          style={{
            maxWidth: Math.random() * (100 - 40) + 40 + "%",
          }}
          className="flex flex-row items-center space-x-2 bg-neutral-100 dark:bg-black p-2 border border-neutral-100 dark:border-white/20 rounded-full w-full h-4"
        ></motion.div>
      ))}
    </motion.div>
  );
};
const SkeletonThree = () => {
  const variants = {
    initial: {
      backgroundPosition: "0 50%",
    },
    animate: {
      backgroundPosition: ["0, 50%", "100% 50%", "0 50%"],
    },
  };
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={variants}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
      }}
      className="flex flex-col flex-1 space-y-2 bg-dot-black/[0.2] dark:bg-dot-white/[0.2] rounded-lg w-full h-full min-h-24"
      style={{
        background:
          "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
        backgroundSize: "400% 400%",
      }}
    >
      <motion.div className="rounded-lg w-full h-full"></motion.div>
    </motion.div>
  );
};
const SkeletonFour = () => {
  const first = {
    initial: {
      x: 20,
      rotate: -5,
    },
    hover: {
      x: 0,
      rotate: 0,
    },
  };
  const second = {
    initial: {
      x: -20,
      rotate: 5,
    },
    hover: {
      x: 0,
      rotate: 0,
    },
  };
  return (
    <motion.div
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="flex flex-row flex-1 space-x-2 bg-dot-black/[0.2] dark:bg-dot-white/[0.2] w-full h-full min-h-24"
    >
      <motion.div
        variants={first}
        className="flex flex-col justify-center items-center bg-white dark:bg-black p-4 border border-neutral-200 dark:border-white/20 rounded-2xl w-1/3 h-full"
      >
        <img
          src="https://pbs.twimg.com/profile_images/1417752099488636931/cs2R59eW_400x400.jpg"
          alt="avatar"
          height="100"
          width="100"
          className="rounded-full w-10 h-10"
        />
        <p className="mt-4 font-semibold text-neutral-500 text-xs sm:text-sm text-center">
          Just code in Vanilla Javascript
        </p>
        <p className="bg-red-100 dark:bg-red-900/20 mt-4 px-2 py-0.5 border border-red-500 rounded-full text-red-600 text-xs">
          Delusional
        </p>
      </motion.div>
      <motion.div className="z-20 relative flex flex-col justify-center items-center bg-white dark:bg-black p-4 border border-neutral-200 dark:border-white/10 rounded-2xl w-1/3 h-full">
        <img
          src="https://pbs.twimg.com/profile_images/1417752099488636931/cs2R59eW_400x400.jpg"
          alt="avatar"
          height="100"
          width="100"
          className="rounded-full w-10 h-10"
        />
        <p className="mt-4 font-semibold text-neutral-500 text-xs sm:text-sm text-center">
          Tailwind CSS is cool, you know
        </p>
        <p className="bg-green-100 dark:bg-green-900/20 mt-4 px-2 py-0.5 border border-green-500 rounded-full text-green-600 text-xs">
          Sensible
        </p>
      </motion.div>
      <motion.div
        variants={second}
        className="flex flex-col justify-center items-center bg-white dark:bg-black p-4 border border-neutral-200 dark:border-white/10 rounded-2xl w-1/3 h-full"
      >
        <img
          src="https://pbs.twimg.com/profile_images/1417752099488636931/cs2R59eW_400x400.jpg"
          alt="avatar"
          height="100"
          width="100"
          className="rounded-full w-10 h-10"
        />
        <p className="mt-4 font-semibold text-neutral-500 text-xs sm:text-sm text-center">
          I love angular, RSC, and Redux.
        </p>
        <p className="bg-orange-100 dark:bg-orange-900/20 mt-4 px-2 py-0.5 border border-orange-500 rounded-full text-orange-600 text-xs">
          Helpless
        </p>
      </motion.div>
    </motion.div>
  );
};
const SkeletonFive = () => {
  const variants = {
    initial: {
      x: 0,
    },
    animate: {
      x: 10,
      rotate: 5,
      transition: {
        duration: 0.2,
      },
    },
  };
  const variantsSecond = {
    initial: {
      x: 0,
    },
    animate: {
      x: -10,
      rotate: -5,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-col flex-1 space-y-2 bg-dot-black/[0.2] dark:bg-dot-white/[0.2] w-full h-full min-h-24"
    >
      <motion.div
        variants={variants}
        className="flex flex-row items-start space-x-2 bg-white dark:bg-black p-2 border border-neutral-100 dark:border-white/20 rounded-2xl"
      >
        <img
          src="https://pbs.twimg.com/profile_images/1417752099488636931/cs2R59eW_400x400.jpg"
          alt="avatar"
          height="100"
          width="100"
          className="rounded-full w-10 h-10"
        />
        <p className="text-neutral-500 text-xs">
          There are a lot of cool framerworks out there like React, Angular,
          Vue, Svelte that can make your life ....
        </p>
      </motion.div>
      <motion.div
        variants={variantsSecond}
        className="flex flex-row justify-end items-center space-x-2 bg-white dark:bg-black ml-auto p-2 border border-neutral-100 dark:border-white/20 rounded-full w-3/4"
      >
        <p className="text-neutral-500 text-xs">Use PHP.</p>
        <div className="bg-linear-to-r from-pink-500 to-violet-500 rounded-full w-6 h-6 shrink-0" />
      </motion.div>
    </motion.div>
  );
};
const items = [
  {
    title: "AI Content Generation",
    description: (
      <span className="text-sm">
        Experience the power of AI in generating unique content.
      </span>
    ),
    header: <SkeletonOne />,
    className: "md:col-span-1",
    icon: <IconClipboardCopy className="w-4 h-4 text-neutral-500" />,
  },
  {
    title: "Automated Proofreading",
    description: (
      <span className="text-sm">
        Let AI handle the proofreading of your documents.
      </span>
    ),
    header: <SkeletonTwo />,
    className: "md:col-span-1",
    icon: <IconFileBroken className="w-4 h-4 text-neutral-500" />,
  },
  {
    title: "Contextual Suggestions",
    description: (
      <span className="text-sm">
        Get AI-powered suggestions based on your writing context.
      </span>
    ),
    header: <SkeletonThree />,
    className: "md:col-span-1",
    icon: <IconSignature className="w-4 h-4 text-neutral-500" />,
  },
  {
    title: "Sentiment Analysis",
    description: (
      <span className="text-sm">
        Understand the sentiment of your text with AI analysis.
      </span>
    ),
    header: <SkeletonFour />,
    className: "md:col-span-2",
    icon: <IconTableColumn className="w-4 h-4 text-neutral-500" />,
  },

  {
    title: "Text Summarization",
    description: (
      <span className="text-sm">
        Summarize your lengthy documents with AI technology.
      </span>
    ),
    header: <SkeletonFive />,
    className: "md:col-span-1",
    icon: <IconBoxAlignRightFilled className="w-4 h-4 text-neutral-500" />,
  },
];
