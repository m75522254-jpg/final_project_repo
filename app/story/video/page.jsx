"use client";
import SpaceScene from "@/components/SpaceScene";
import NavBar from "@/components/NavBar";
import { useState } from "react";

export default function Page({ params }) {
  console.log(params);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Navbar */}
      <NavBar />

      {/* Fullscreen YouTube video */}
      <div className="absolute inset-0 z-0">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/nZP4gNOBVXw?autoplay=1&mute=1&controls=0&loop=1&playlist=nZP4gNOBVXw"
          title="YouTube video player"
          allow="autoplay; fullscreen"
          allowFullScreen
        ></iframe>
      </div>

      {/* Optional overlay content */}
      {/* <div className="relative z-10 flex items-center justify-center h-screen text-white bg-black/40 backdrop-blur-sm">
        <h1 className="text-4xl font-bold">Welcome to the Cosmos 🌌</h1>
      </div> */}
    </div>
  );
}
