"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false); 
  const [storyOpen, setStoryOpen] = useState(false);  
  return (
    <nav className="glass fixed inset-x-0 top-6 mx-auto w-[92%] max-w-5xl z-50 rounded-2xl bg-black/6 backdrop-blur-md border border-white/10 shadow-lg text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold tracking-tight">Aurora Story</div>
        <span className="hidden sm:inline-block text-xs text-white/60">
          — journal of the cosmos
        </span>
      </div>

      <div className="hidden md:flex items-center gap-3 relative">
        <Link
          href="/"
          className="text-sm font-medium px-3 py-1 rounded-md hover:bg-white/10 transition"
        >
          Home
        </Link>

        <div className="relative">
          <button
            onClick={() => setStoryOpen(!storyOpen)}
            className="text-sm hover:cursor-pointer font-medium px-3 py-1 rounded-md hover:bg-white/10 transition flex items-center gap-1"
          >
            Story <ChevronDown size={16} className={`transition ${storyOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {storyOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute mt-2 w-36 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg flex flex-col overflow-hidden z-50"
              >
                <Link
                  href="/story/video"
                  className="px-3 py-2 text-sm hover:bg-white/20 transition"
                  onClick={() => setStoryOpen(false)}
                >
                   📽️ Video
                </Link>
                <Link
                  href="/story/book"
                  className="px-3 py-2 text-sm hover:bg-white/20 transition"
                  onClick={() => setStoryOpen(false)}
                >
                   📖 Book
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link
          href="/resources"
          className="text-sm font-medium px-3 py-1 rounded-md hover:bg-white/10 transition"
        >
          Resources
        </Link>
        <Link
          href="/about"
          className="text-sm font-medium px-3 py-1 rounded-md hover:bg-white/10 transition"
        >
          About Us
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button className="hover:cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full right-0 mt-3 w-56 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl flex flex-col p-3 md:hidden"
          >
            <Link
              href="/"
              className="text-sm font-medium px-3 py-2 rounded-md hover:bg-white/20 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            {/* Story Dropdown for mobile */}
            <div className="relative">
              <button
                onClick={() => setStoryOpen(!storyOpen)}
                className="text-sm hover:cursor-pointer font-medium px-3 py-2 rounded-md hover:bg-white/20 transition flex justify-between w-full"
              >
                Story <ChevronDown size={16} className={`transition ${storyOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {storyOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col ml-3 mt-1 border-l border-white/20"
                  >
                    <Link
                      href="/story/video"
                      className="text-sm px-3 py-2 hover:bg-white/20 transition rounded-md"
                      onClick={() => {
                        setStoryOpen(false);
                        setIsOpen(false);
                      }}
                    >
                      📽️ Video 
                    </Link>
                    <Link
                      href="/story/book"
                      className="text-sm px-3 py-2 hover:bg-white/20 transition rounded-md"
                      onClick={() => {
                        setStoryOpen(false);
                        setIsOpen(false);
                      }}
                    >
                      📖 Book 
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/resources"
              className="text-sm font-medium px-3 py-2 rounded-md hover:bg-white/20 transition"
              onClick={() => setIsOpen(false)}
            >
              Resources
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium px-3 py-2 rounded-md hover:bg-white/20 transition"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
