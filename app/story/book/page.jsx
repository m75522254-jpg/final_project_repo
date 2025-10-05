"use client";

import { useEffect, useRef, useState } from "react";
import SpaceScene from "@/components/SpaceScene";
import NavBar from '@/components/NavBar'
const IMAGES_URL = [
  "/1.jpg",
  "/1.jpg",
  "/1.jpg",
  "/1.jpg",
  "/1.jpg",
  "/1.jpg",
  "/1.jpg",
];

const STORY_PAGES = [
  {
    index:0,
    title: "Chapter 1: What is Space Weather?",
    text: '1. What is Space Weather?It was a winter of sharp cold in northern Norway. Snow covered the land like an endless white page. The whole family gathered inside a small wooden cabin, and around the fireplace, the logs crackled warmly, filling the room with heat. After dinner, they all went outside to glance at the night sky. But this night was different. Green and violet lights swirled above their heads, moving slowly like heavenly curtains breathing with the wind.“Wow!” shouted Salma, Layla’s little sister.“Look at the colors! Green… violet… and even red!”Ahmed, their 10-year-old cousin, held his grandfather’s hand tightly and asked:— “Grandpa, is this what they call the Northern Lights?”The old man smiled, lifting his head to the sky ',
  },
  {
    index:0,
    title: "",
    text: 'as though reading from a familiar book:— “Yes, Ahmed. But do you know something important? These lights are not just pretty colors. They are a message… sent from the Sun itself!”The children quickly gathered around him, their voices overlapping with endless questions. Layla stepped forward curiously:— “A message from the Sun? What do you mean?”The grandfather sat on an old wooden chair, his voice blending with the crackle of the fire:— “The Sun isn’t a calm ball in the sky. It’s a boiling star. Every minute, massive explosions erupt—called Solar Flares. And sometimes, the Sun throws out giant clouds of plasma, called Coronal Mass Ejections. All of this energy travels through space… reaching us at speeds of nearly a million miles per hour!”Kareem, the youngest, giggled and said innocently:— “A million miles an hour? That’s like 100 times faster than racing cars!',
  },
  {
    index:0,
    title: "",
    text: '”They all laughed, but the grandfather raised his brows seriously:— Exactly! And that’s what we call Space Weather. Sometimes it’s calm, but sometimes it’s powerful enough to change our lives.”',
  },
  {
    index:1,
    title: "Chapter 2: Aurora and Space Weather",
    text: 'Salma raised her hand like a schoolgirl:— “But the colors in the sky… what makes them?”The grandfather smiled, pointing upward:— “When charged particles from the Sun reach Earth, our magnetic field guides them toward the poles—north and south. There, they collide with oxygen and nitrogen atoms. Oxygen at lower altitudes glows green, at higher altitudes it glows rare red. Nitrogen sometimes shines violet or blue.”📊 (NASA Data):Oxygen at 100–150 km → GreenOxygen at 200–300 km → Rare redNitrogen → Violet/BlueAhmed’s eyes widened with wonder:— “So every color tells a story?!”The grandfather chuckled, patting his shoulder:— “Exactly… every color is a clue about the gas and its altitude. It’s like Earth painting with the Sun’s light.”',
  },
  {
    index:2,
    title: "Chapter 3: When Solar Storms are Strong",
    text: 'For a moment, silence fell. Everyone gazed at the sky in awe. But Layla, her voice tinged with worry, asked:— “Grandpa… what’s happening up there… could it affect us down here? Our homes, our lives?”The old man pulled his chair closer, lowering his voice as though sharing a secret:— “You know… once, the Sun sent a storm so powerful that in a faraway country—Canada—the lights went out completely. Power stations failed, and hospitals and homes were thrown into darkness. It wasn’t a war. It was space weather.”The children exchanged stunned looks. Ahmed shook his head:— “How? The Sun sends something across millions of kilometers… and it can turn off our lights?”The grandfather laughed softly:— “',
  },
  {
    index:2,
    title: "",
    text: 'Yes, my boy! Those solar particles can sometimes enter power grids, creating enormous currents—like a massive electric shock. And sometimes, the networks can’t handle it.”Salma leaned in curiously:— “And what about satellites up there—the ones that take pictures of Earth?”The grandfather nodded:— “Ah… they’re the most vulnerable. Solar storms hit satellites directly. If they fail, we lose GPS, the internet, and communications. Imagine the world without the internet for just one day!”The kids burst into laughter, but Layla frowned seriously:— “That would be a disaster, Grandpa!”The grandfather smiled:— “And there’s more. Airplanes flying over the North Pole sometimes change their routes, because the radiation there becomes dangerously high, risking the passengers. Even radio signals used by pilots sometimes get cut off.',
  },
  {
    index:2,
    title: "",
    text: '”He paused briefly, drawing them closer with suspense:— “But the most at risk… are astronauts. Those living on the space station are exposed to dangerous radiation during solar storms. That’s why NASA issues alerts, guiding them into shielded areas inside the spacecraft.”The children’s faces reflected fear, awe, and imagination. Salma whispered softly:— “So these lights… aren’t just beautiful. They could change our lives down here.”The grandfather gazed at her kindly, patting her shoulder:— “Exactly. That’s why scientists don’t just admire the sky… they work day and night to protect us from the Sun’s secrets.”Ahmed raised his hand excitedly, like in a science class:— “Grandpa, are all solar storms like this? Or are there really huge ones?”The grandfather sighed deeply, his voice lowering with weight:— “Not all storms are the same. Some are small and harmless.',
  },
  {
    index:2,
    title: "",
    text: ' But sometimes… the Sun gets angry. And when it does, it unleashes massive storms. Scientists call them Strong Solar Storms.”Layla stepped closer, eyes filled with curiosity:— “Like what?”The grandfather waved his hand in the air, painting the image:— “Let me tell you a story from long ago… In 1859, the strongest solar storm in recorded history happened. It’s called the Carrington Event. Telegraph wires—the lifeline of communication at the time—caught fire! Sparks flew from the lines, and some machines burned out. People saw the aurora in places it had never appeared before—Mexico, India…”The children gasped:— “Telegraph wires on fire?!!”The old man nodded:— “Yes. And that’s an old story. But even recently—in May 2024—a powerful G5 storm struck. It came from a solar flare called X8.7—one of the strongest possible. That storm made auroras visible in strange places—',
  },
  {
    index:2,
    title: "",
    text: 'like Texas in the U.S., and even parts of Europe that never see them!”Ahmed jumped with excitement:— “So if the Sun gets angry, we could see auroras anywhere?!”The grandfather chuckled:— “Yes… but the problem isn’t the view. It’s what comes with it. Strong storms can disrupt satellites, damage electricity grids, and confuse navigation systems.”Layla raised her brows seriously:— “So if one happened now… the whole world could go dark?”The grandfather nodded slowly:— “Scientists warn it’s possible. If a storm stronger than Carrington hit today, global internet could collapse for days or even weeks. Imagine life without the internet… without communications… without GPS. The world would be thrown into chaos.”',
  },
  {
    index:3,
    title: "Chapter 4 : Impacts on Earth ",
    text: 'A heavy silence fell. The children imagined the planet plunged into sudden darkness. As the fire flickered, the grandfather lifted his gaze to the sky: — “That’s why studying space weather isn’t a luxury… it’s a necessity. These storms can change the course of life in an instant.” A cold breeze swept through, and the children huddled closer. The old man’s eyes glistened as he whispered: “See this beauty? Behind it lies incredible power… power born from the Sun itself.” The kids exchanged puzzled looks, until one little girl asked softly: — “What makes the lights so strong, Grandpa?” He smiled: — “It’s because of massive solar storms. The Sun doesn’t only send light and heat. Sometimes, it explodes and hurls enormous clouds of ',
  },
  {
    index:3,
    title: "",
    text: 'charged particles—Coronal Mass Ejections, or CMEs. When they reach Earth, they shake the magnetic field violently. That’s when the aurora becomes brighter, stronger, and reaches far beyond the poles.” The children gasped, and the older boy asked seriously: — “But isn’t that dangerous?” The grandfather nodded: — “Exactly. The more beautiful the aurora, the stronger the storm behind it. These storms can damage satellites, shut down GPS, and even overload power grids. In 1989, Canada experienced a massive blackout for hours… all caused by a solar storm.”',
  },
  {
    index:4,
    title: "5. NASA’s Role ",
    text: 'The children gasped again finally realizing the sky wasn’t just beauty—it carried danger too. The grandfather smiled, seeing their wonder and fear, and added: — “That’s why studying solar storms is so important. NASA scientists monitor the Sun constantly, tracking every eruption and calculating its speed. This way, they can warn the world before danger strikes.” He polished his glasses, then leaned forward, his voice calm but heavy: — “Children… solar storms are not just a pretty sight. Their impact on Earth is enormous.” One of the girls raised her brows: — “Like how? Like rain and lightning?” The grandfather chuckled gently: — “Not exactly. But they affect the things we use every day. ',
  },
  {
    index:4,
    title: "",
    text: 'Satellites that give us internet and GPS can be scrambled or shut down. Planes may be rerouted to protect passengers. Power grids can fail, as in the 1989 blackout. And astronauts face the highest risk—exposed to deadly radiation in space.” The old man clasped his hands with a reassuring smile: — “But don’t be afraid, my dears. There are scientists working night and day to protect us. Do you know who?” All the children shouted together: — “NASA!” The grandfather laughed: — “Exactly! NASA is like Earth’s guardian. They have satellites—like DSCOVR—that constantly watch the Sun. These satellites capture solar explosions and send data back immediately.” Salma’s eyes sparkled: — “And what do they do with that data?” The grandfather leaned forward: — “They analyze it, just like a doctor reading X-rays. If they see a storm heading toward Earth,',
  },
  {
    index:4,
    title: "",
    text: ' they send warnings to governments, airlines, and power companies. Planes change their routes early, power grids prepare, and astronauts move to safe zones.” Ahmed exclaimed: — “So NASA is like a shield for Earth?” The old man pointed upward: — “Yes. Without monitoring, we’d never know what the Sun sends our way. But now we can predict, prepare, and reduce the damage. And the aurora you see? It’s not just a natural show—it’s a warning light. Scientists call it the ‘language of the sky’—a message of the Sun’s power.”',
  },
  {
    index:5,
    title: "6. Aurora as a Warning ",
    text: 'The children stared in awe, realizing the lights were not only beauty… but science and protection too. After a pause, little Layla whispered: — “So these colors… they’re not just decoration?” The grandfather nodded slowly: — “Exactly, Layla. The aurora is like a masterpiece, but also a warning. The brighter the colors, the stronger the solar storm behind them. The aurora is nature’s alarm bell, telling scientists: a storm has arrived.” Salma giggled: — “So the aurora is both beautiful and a warning!” The old man chuckled: — “Yes, it’s magic and science combined. Every time we see it, we must remember—it’s not only a sky painting… it’s a sign of the Sun’s immense power.”',
  },
  {
    index:6,
    title: "7. Conclusion",
    text: 'The children fell silent, gazing at the lights as though reading a glowing message. The air was filled with awe—beauty mixed with warning. Later, as they sat again by the fire, the grandfather spoke softly but firmly: — “You know, tonight wasn’t only about beauty. We learned the Sun is not just warmth and light, but a force of nature called Space Weather. A force that can change life in a single moment.” Ahmed frowned: — “So should we be afraid of it, Grandpa?” The old man smiled warmly: — “Not afraid… but aware. Science is the key. NASA and scientists around the world study space weather day and night, predicting storms and giving warnings. That’s what keeps us safe.” Layla looked at the glowing sky and whispered with a smile: — “So every time we see the aurora, it’s both a warning… and a gift from nature.”',
  },
  {
    index:6,
    title: "",
    text: ' The grandfather’s eyes sparkled: — “Exactly. The aurora is the perfect example that beauty can come with danger, and science is what allows us to understand and face it. Without curiosity and questions like yours, we’d never know the truth hidden behind those lights.” And as the children slowly drifted to sleep, the aurora kept dancing above the small cabin—an eternal blend of beauty and warning, a reminder that science is the only guardian between us and the secrets of the Sun.',
  },
];

export default function StoryBook() {
     useEffect(() => {
    const audio = new Audio("/flip.mp3");
    setFlipSound(audio);
  }, []);
  const [page, setPage] = useState(0);
  const [flipSound, setFlipSound] = useState(0);
  const [srcIndex, setsrcIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDir, setFlipDir] = useState("next"); // "next" or "prev"
  const totalPages = STORY_PAGES.length;
  const flipTimeoutRef = useRef(null);

  // keyboard navigation (re-attach when page/isFlipping changes so closure has fresh values)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") startFlip("next");
      if (e.key === "ArrowLeft") startFlip("prev");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [page, isFlipping, totalPages]);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    };
  }, []);

  const canGoNext = page < totalPages - 1;
  const canGoPrev = page > 0;

  function startFlip(direction) {
      flipSound.currentTime = 0;
      flipSound.play();
        setTimeout(() => flipSound.pause(), 1000);

    if (isFlipping) return;
    if (direction === "next" && !canGoNext) return;
    if (direction === "prev" && !canGoPrev) return;

    setFlipDir(direction);
    setIsFlipping(true);

    // animation duration must match CSS keyframes (650ms)
    flipTimeoutRef.current = setTimeout(() => {
      setPage((p) => (direction === "next" ? p + 1 : p - 1));
      setIsFlipping(false);
    }, 650);
  }

  const leftIndex = page;
  const rightIndex = Math.min(page + 1, totalPages - 1);

  return (
    <div className="min-h-screen pt-30 flex items-center justify-center bg-gradient-to-b from-[#041226] to-[#001220] p-6 relative">
        <NavBar></NavBar>
      <SpaceScene />
      <div className="w-full max-w-4xl relative z-10">
        {/* Controls */}
        <div className="flex bottom-10 absolute right-10  items-center justify-between mb-4 text-white z-20">
          <div className="flex items-center ">
            <button
              onClick={() => startFlip("prev")}
              disabled={!canGoPrev || isFlipping}
              className={`px-3 py-2 rounded-md backdrop-blur-md bg-white/6 border border-white/10 transition ${
                !canGoPrev || isFlipping ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10"
              }`}
            >
              ← Prev
            </button>
            <div className="text-sm text-white/70">
              Page {page + 1} / {totalPages}
            </div>
          </div>
          <button
            onClick={() => startFlip("next")}
            disabled={!canGoNext || isFlipping}
            className={`px-3 py-2 rounded-md backdrop-blur-md bg-white/6 border border-white/10 transition ${
              !canGoNext || isFlipping ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10"
            }`}
          >
            Next →
          </button>
        </div>

        {/* Book spread */}
        <div className="relative w-full h-[520px] select-none" style={{ perspective: 1400 }}>
          {/* left page (text) */}
          <div className="absolute scrollbar-hide left-0 top-0 bottom-0 w-1/2 pr-2 flex items-center justify-center">
            <div className="page face left-page scrollbar-hide glassy-paper w-full h-[94%] rounded-sm p-8 overflow-auto">
              <h3 className="text-2xl font-semibold text-slate-100 mb-3">{STORY_PAGES[leftIndex].title}</h3>
              <p className="text-slate-200 leading-relaxed">{STORY_PAGES[leftIndex].text}</p>
            </div>
          </div>

          {/* right page (image) */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 pl-2 flex items-center justify-center">
            <div className="page face right-page w-full h-[94%] rounded-sm overflow-hidden relative">
              <img src={IMAGES_URL[STORY_PAGES[rightIndex].index]} alt={`Illustration ${rightIndex + 1}`} className="object-cover w-full h-full" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent text-white">
                <h4 className="text-lg font-medium">{STORY_PAGES[rightIndex].title}</h4>
              </div>
            </div>
          </div>

          {/* FLIP LAYER - appears only while flipping */}
          <div aria-hidden={!isFlipping} className="absolute inset-0 pointer-events-none z-30">
            {isFlipping && flipDir === "next" && (
              <div className="absolute top-0 right-0 w-1/2 h-full transform-origin-left">
                <div className="page-flip next-flip w-full h-[94%] mx-auto rounded-sm overflow-hidden">
                  {/* front = image (right page front) */}
                  <div className="flip-front w-full h-full">
                    <img src={IMAGES_URL[STORY_PAGES[rightIndex].index]} alt="flipping" className="w-full h-full object-cover" />
                  </div>
                  {/* back = next page text */}
                  <div className="flip-back w-full h-full p-8 overflow-auto">
                    <h3 className="text-2xl font-semibold text-slate-100 mb-3">{STORY_PAGES[rightIndex].title}</h3>
                    <p className="text-slate-200 leading-relaxed">{STORY_PAGES[rightIndex].text}</p>
                  </div>
                </div>
              </div>
            )}

            {isFlipping && flipDir === "prev" && (
              <div className="absolute top-0 left-0 w-1/2 h-full transform-origin-right">
                <div className="page-flip prev-flip w-full h-[94%] mx-auto rounded-sm overflow-hidden">
                  {/* front = left page text */}
                  <div className="flip-front w-full h-full p-8 overflow-auto">
                    <h3 className="text-2xl font-semibold text-slate-100 mb-3">{STORY_PAGES[leftIndex].title}</h3>
                    <p className="text-slate-200 leading-relaxed">{STORY_PAGES[leftIndex].text}</p>
                  </div>
                  {/* back = image */}
                  <div className="flip-back w-full h-full">
                    <img src={IMAGES_URL[STORY_PAGES[leftIndex].index]} alt="flipping" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scoped styles for flip effect */}
      <style jsx>{`
        .glassy-paper {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));
          border: 1px solid rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 8px 30px rgba(2, 6, 23, 0.6);
        }

        .page-flip {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          perspective: 1400px;
        }

        .flip-front,
        .flip-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .flip-back {
          transform: rotateY(180deg);
        }

        .page-flip .flip-front,
        .page-flip .flip-back {
          border: 1px solid rgba(0, 0, 0, 0.06);
          background-clip: padding-box;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .next-flip {
          transform-origin: left center;
          animation: nextFlip 650ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        @keyframes nextFlip {
          0% {
            transform: rotateY(0deg) translateZ(0);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
          }
          60% {
            transform: rotateY(-120deg) translateZ(-6px);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
          }
          100% {
            transform: rotateY(-180deg) translateZ(-10px);
            box-shadow: -60px 30px 80px rgba(0, 0, 0, 0.6);
          }
        }

        .prev-flip {
          transform-origin: right center;
          animation: prevFlip 650ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        @keyframes prevFlip {
          0% {
            transform: rotateY(0deg) translateZ(0);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
          }
          60% {
            transform: rotateY(120deg) translateZ(-6px);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
          }
          100% {
            transform: rotateY(180deg) translateZ(-10px);
            box-shadow: 60px 30px 80px rgba(0, 0, 0, 0.6);
          }
        }

        /* responsive tweak */
        @media (max-width: 900px) {
          .page.face {
            padding: 18px !important;
          }
        }
      `}</style>
    </div>
  );
}
