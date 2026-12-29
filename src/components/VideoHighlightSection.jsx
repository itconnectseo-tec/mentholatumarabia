"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeIn, viewportOnce } from "../lib/animations";

const VIDEO_URL = "https://cdn.mentholatumarabia.com/videos/homeVideo.mp4";

export default function VideoHighlightSection() {
  return (
    <motion.section
      className="w-full relative overflow-hidden aspect-1440/600 min-h-75"
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <video
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </motion.section>
  );
}
