"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Lenis from "lenis";
import {
  CalendarHeart,
  Check,
  ChevronDown,
  Clock,
  Crown,
  Heart,
  MapPin,
  Share2,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { KbachCorner, KhmerLotusCrest, LotusDivider } from "./KhmerOrnaments";
import { AmbientPetalsAndHearts, AnimatedButterfly, GlowingHeart } from "./FlyingCreatures";
import { CountdownTimer } from "./CountdownTimer";
import { WishesGuestbook } from "./WishesGuestbook";
import { MusicPlayer, type MusicPlayerHandle } from "./MusicPlayer";

export function WeddingExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroPinRef = useRef<HTMLElement | null>(null);
  const musicRef = useRef<MusicPlayerHandle | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [isOpened, setIsOpened] = useState(false);
  const [coverDismissed, setCoverDismissed] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger + MotionPathPlugin
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    // Respect reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const rafFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafFn);
    gsap.ticker.lagSmoothing(0);

    // Lock scroll until user taps "Open Invitation"
    if (!isOpened) {
      lenis.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis.start();
      document.body.style.overflow = "";
    }

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(".stage-curtain-left", { xPercent: -100 });
        gsap.set(".stage-curtain-right", { xPercent: 100 });
        gsap.set(".stage-couple-layer", { opacity: 1, scale: 1 });
        return;
      }

      // Top cinematic scroll progress bar
      gsap.to(".scroll-progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });

      // === VIDEO-LIKE PINNED OPENING SCENE ===
      const openTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroPinRef.current,
          start: "top top",
          end: "+=210%",
          pin: true,
          scrub: 1.05,
          anticipatePin: 1,
        },
      });

      // Step 1: Velvet Gradient Pink curtains part smoothly left & right
      openTl
        .to(
          ".stage-curtain-left",
          { xPercent: -102, rotateY: 16, ease: "power2.inOut", duration: 2.2 },
          0
        )
        .to(
          ".stage-curtain-right",
          { xPercent: 102, rotateY: -16, ease: "power2.inOut", duration: 2.2 },
          0
        )
        // Curtain centerpiece card fades and lifts away cleanly on scroll
        .to(".stage-scroll-prompt", { opacity: 0, scale: 0.92, y: -28, duration: 0.75, ease: "power2.in" }, 0)
        .to(".stage-valance", { yPercent: -110, opacity: 0, duration: 1.4, ease: "power2.inOut" }, 0.2)
        // Lotus sanctuary backdrop blooms forward
        .fromTo(
          ".stage-sanctuary-img",
          { scale: 1.18, opacity: 0.92 },
          { scale: 1.04, opacity: 0.28, duration: 2.8, ease: "power1.inOut" },
          0.1
        )
        // Reveal Cambodian couple hero portrait inside the golden arch
        .fromTo(
          ".stage-couple-layer",
          { opacity: 0, scale: 0.88, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 2.2, ease: "power2.out" },
          0.75
        )
        // Golden frame halo glows brighter
        .fromTo(
          ".stage-arch-halo",
          { opacity: 0.2, scale: 0.85 },
          { opacity: 0.95, scale: 1.08, duration: 2.2, ease: "power1.out" },
          0.6
        )
        // Couple names & date caption glide in gracefully
        .fromTo(
          ".stage-couple-caption",
          { opacity: 0, y: 38 },
          { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
          1.75
        );

      // Step 2: Butterflies flying along curved Bézier MotionPaths in sync with scroll
      openTl.fromTo(
        ".fly-bf-1",
        { x: -70, y: 120, scale: 0.75, opacity: 0 },
        {
          opacity: 1,
          scale: 1.1,
          duration: 3.1,
          ease: "none",
          motionPath: {
            path: [
              { x: -40, y: 80 },
              { x: 90, y: -40 },
              { x: 220, y: -150 },
              { x: 380, y: -260 },
            ],
            autoRotate: 14,
          },
        },
        0.15
      );

      openTl.fromTo(
        ".fly-bf-2",
        { x: 80, y: 140, scale: 0.8, opacity: 0 },
        {
          opacity: 1,
          scale: 1.05,
          duration: 3.0,
          ease: "none",
          motionPath: {
            path: [
              { x: 40, y: 70 },
              { x: -95, y: -30 },
              { x: -230, y: -140 },
              { x: -390, y: -270 },
            ],
            autoRotate: -14,
          },
        },
        0.25
      );

      openTl.fromTo(
        ".fly-bf-3",
        { x: -120, y: -20, scale: 0.6, opacity: 0 },
        {
          opacity: 0.95,
          scale: 0.95,
          duration: 2.7,
          ease: "none",
          motionPath: {
            path: [
              { x: -30, y: -70 },
              { x: 110, y: -120 },
              { x: 280, y: -40 },
            ],
            autoRotate: 10,
          },
        },
        0.7
      );

      openTl.fromTo(
        ".fly-bf-4",
        { x: 110, y: -10, scale: 0.6, opacity: 0 },
        {
          opacity: 0.95,
          scale: 0.9,
          duration: 2.6,
          ease: "none",
          motionPath: {
            path: [
              { x: 25, y: -80 },
              { x: -115, y: -135 },
              { x: -270, y: -35 },
            ],
            autoRotate: -10,
          },
        },
        0.85
      );

      // Step 3: Glowing hearts burst & rise during curtain reveal
      openTl.fromTo(
        ".burst-heart",
        { y: 120, opacity: 0, scale: 0.45 },
        {
          y: -260,
          opacity: 0.95,
          scale: 1.15,
          stagger: 0.14,
          duration: 2.3,
          ease: "power1.out",
        },
        0.4
      );

      // Hold the final romantic frame briefly like the end of an opening shot
      openTl.to({}, { duration: 0.9 });

      // === BELOW-THE-FOLD SCROLL REVEALS ===
      gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 42, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".schedule-row").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -28 : 28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".parallax-photo").forEach((el) => {
        gsap.fromTo(
          el,
          { y: -18, scale: 1.07 },
          {
            y: 18,
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, rootRef);

    // Refresh ScrollTrigger once cover overlay opens
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
      gsap.ticker.remove(rafFn);
      lenis.destroy();
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    musicRef.current?.play();
    window.setTimeout(() => {
      setCoverDismissed(true);
      ScrollTrigger.refresh();
    }, 850);
  };

  const handleScrollToOpenCurtain = () => {
    const lenis = lenisRef.current;
    const targetY = Math.round(window.innerHeight * 1.85);
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 2.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `អាពាហ៍ពិពាហ៍ ${WEDDING_CONFIG.couple.groomKh} & ${WEDDING_CONFIG.couple.brideKh}`,
      text: `សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ ថ្ងៃទី០២ ខែមករា ឆ្នាំ២០២៧ 💕`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // user cancelled share
    }
  };

  const renderScheduleIcon = (icon: "procession" | "rings" | "blessing" | "dinner") => {
    switch (icon) {
      case "procession":
        return <Crown className="h-4 w-4" />;
      case "rings":
        return <Sparkles className="h-4 w-4" />;
      case "blessing":
        return <Heart className="h-4 w-4 fill-current" />;
      case "dinner":
        return <Utensils className="h-4 w-4" />;
    }
  };

  return (
    <div ref={rootRef} className="relative min-h-[100svh] overflow-x-clip">
      {/* Top Scroll Progress Bar ("video timeline") */}
      <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-pink-200/40">
        <div className="scroll-progress-bar h-full origin-left scale-x-0 bg-gradient-to-r from-[#ff9ebb] via-[#d6336c] to-[#d4af37]" />
      </div>

      {/* Continuous subtle floating lotus petals & hearts */}
      {isOpened && <AmbientPetalsAndHearts />}

      {/* === COVER / TAP-TO-OPEN ENVELOPE SCREEN (MODERN LUXE ARCH) === */}
      {!coverDismissed && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 text-center transition-all duration-700 ${
            isOpened ? "pointer-events-none scale-105 opacity-0" : "opacity-100"
          }`}
        >
          {/* Dreamy blurred Cambodian lotus sanctuary backdrop */}
          <Image
            src="/images/lotus-sanctuary.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover object-center blur-[5px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 28%, rgba(255,228,238,0.68) 0%, rgba(232,93,144,0.58) 52%, rgba(140,18,62,0.82) 100%)",
            }}
          />

          {/* Soft golden bokeh sparkles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="animate-bokeh absolute left-[14%] top-[16%] h-3 w-3 rounded-full bg-[#fff5cf] blur-[1px]" />
            <span className="animate-bokeh absolute right-[18%] top-[22%] h-2.5 w-2.5 rounded-full bg-[#ffe1ec] blur-[1px]" style={{ animationDelay: "1.1s" }} />
            <span className="animate-bokeh absolute left-[22%] bottom-[20%] h-2 w-2 rounded-full bg-[#fff1c2] blur-[1px]" style={{ animationDelay: "2s" }} />
            <span className="animate-bokeh absolute right-[14%] bottom-[26%] h-3.5 w-3.5 rounded-full bg-[#fff5cf] blur-[2px]" style={{ animationDelay: "0.6s" }} />
          </div>

          {/* Idle fluttering butterflies */}
          <div className="pointer-events-none absolute left-[8%] top-[14%] z-20 opacity-95">
            <AnimatedButterfly variant="gold" size={46} slow />
          </div>
          <div className="pointer-events-none absolute right-[8%] top-[19%] z-20 opacity-90">
            <AnimatedButterfly variant="pink" size={40} />
          </div>

          {/* Frosted Modern Cambodian Arch Invitation Card */}
          <div className="modern-cover-card relative z-10 flex w-full max-w-[356px] flex-col items-center rounded-t-[175px] rounded-b-[34px] px-7 pb-9 pt-12">
            <KbachCorner position="bl" className="absolute bottom-2.5 left-2.5 h-11 w-11 opacity-85" />
            <KbachCorner position="br" className="absolute bottom-2.5 right-2.5 h-11 w-11 opacity-85" />

            <p className="font-moul text-[11px] tracking-wide text-[#b5174b] sm:text-xs">
              {WEDDING_CONFIG.blessing.titleKh}
            </p>
            <p className="mt-1 font-serif-en text-[10px] font-medium uppercase tracking-[0.34em] text-[#9b4464]">
              Royal Wedding Invitation
            </p>

            <div className="animate-gentle-float my-5">
              <KhmerLotusCrest monogram={WEDDING_CONFIG.couple.monogram} />
            </div>

            <div className="space-y-1 text-[#5c1230]">
              <h1 className="font-moul text-[23px] leading-[1.65] sm:text-[26px]">
                {WEDDING_CONFIG.couple.groomKh}
              </h1>
              <p className="font-script text-3xl leading-none text-[#c8961c]">&amp;</p>
              <h2 className="font-moul text-[23px] leading-[1.65] sm:text-[26px]">
                {WEDDING_CONFIG.couple.brideKh}
              </h2>
            </div>

            <LotusDivider className="my-4 max-w-[175px]" />

            <p className="rounded-full border border-[#d4af37]/50 bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-[#7d1c42] shadow-sm">
              {WEDDING_CONFIG.date.displayKh}
            </p>
            <p className="mt-1 font-serif-en text-[10px] uppercase tracking-[0.26em] text-[#9b4464]">
              {WEDDING_CONFIG.date.shortEn}
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="animate-seal-pulse mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#fff3c4] bg-gradient-to-r from-[#ff7aa2] via-[#e03e78] to-[#b5174b] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(166,30,77,0.34)] transition-transform active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-[#fff0c4]" />
              បើកសំបុត្រអាពាហ៍ពិពាហ៍
            </button>

            <p className="mt-3 text-[10px] text-[#8c4360]">
              ចុចដើម្បីបើក និងស្តាប់បទ «{WEDDING_CONFIG.song.titleKh}»
            </p>
          </div>
        </div>
      )}

      {/* === SCENE 1: PINNED VIDEO-LIKE CURTAIN OPENING STAGE === */}
      <section
        ref={heroPinRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#ffb8d0] via-[#ffdce8] to-[#fff5f8]"
      >
        {/* Background Cambodian Lotus Sanctuary */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/lotus-sanctuary.jpg"
            alt="Cambodian Lotus Sanctuary"
            fill
            priority
            sizes="100vw"
            className="stage-sanctuary-img object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#d6336c]/25 via-transparent to-[#fff0f5]/80" />
        </div>

        {/* Soft Golden Radial Halo */}
        <div
          aria-hidden="true"
          className="stage-arch-halo pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,244,204,0.9)_0%,rgba(255,158,187,0.35)_45%,transparent_72%)] blur-xl"
        />

        {/* Revealed Cambodian Couple Arch Portrait */}
        <div className="stage-couple-layer relative z-10 flex w-full max-w-[410px] flex-col items-center px-5">
          <div className="kbach-border relative w-full overflow-hidden rounded-t-[180px] rounded-b-[28px] bg-[#fff8f5] p-2 shadow-[0_24px_60px_rgba(140,18,60,0.28)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[170px] rounded-b-[20px]">
              <Image
                src="/images/couple-hero.jpg"
                alt={`${WEDDING_CONFIG.couple.groomKh} & ${WEDDING_CONFIG.couple.brideKh}`}
                fill
                priority
                sizes="(max-width: 640px) 90vw, 410px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#6b1132]/85 via-[#a61e4d]/35 to-transparent" />
              <div className="stage-couple-caption absolute inset-x-0 bottom-4 px-4 text-center text-white">
                <p className="font-moul text-lg leading-snug drop-shadow sm:text-xl">
                  {WEDDING_CONFIG.couple.groomKh} &amp; {WEDDING_CONFIG.couple.brideKh}
                </p>
                <p className="mt-1 font-serif-en text-xs tracking-[0.22em] text-[#fff0c4] uppercase">
                  {WEDDING_CONFIG.date.shortEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Flying Butterflies (scrubbed along MotionPath Bézier curves) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
          <div className="fly-bf-1 absolute">
            <AnimatedButterfly variant="pink" size={50} />
          </div>
          <div className="fly-bf-2 absolute">
            <AnimatedButterfly variant="gold" size={44} slow />
          </div>
          <div className="fly-bf-3 absolute">
            <AnimatedButterfly variant="rose" size={38} />
          </div>
          <div className="fly-bf-4 absolute">
            <AnimatedButterfly variant="pink" size={36} slow />
          </div>
        </div>

        {/* Rising Heart Burst Layer */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <GlowingHeart size={28} color="#ff5c8a" className="burst-heart absolute -translate-x-28 drop-shadow-lg" />
          <GlowingHeart size={20} color="#ffd166" className="burst-heart absolute -translate-x-12 translate-y-10 drop-shadow-lg" />
          <GlowingHeart size={30} color="#ff8ab0" className="burst-heart absolute translate-x-16 drop-shadow-lg" />
          <GlowingHeart size={22} color="#ffc2d8" className="burst-heart absolute translate-x-32 translate-y-8 drop-shadow-lg" />
          <GlowingHeart size={18} color="#e64980" className="burst-heart absolute -translate-y-4 drop-shadow-lg" />
        </div>

        {/* Left & Right Luxe Silk Gradient-Pink Curtains */}
        <div
          aria-hidden="true"
          className="stage-curtain-left curtain-left pointer-events-none absolute inset-y-0 left-0 z-30 w-[50.5%] will-change-transform"
        >
          <div className="gold-trim-edge absolute inset-y-0 right-0 w-[2.5px] opacity-80" />
        </div>
        <div
          aria-hidden="true"
          className="stage-curtain-right curtain-right pointer-events-none absolute inset-y-0 right-0 z-30 w-[50.5%] will-change-transform"
        >
          <div className="gold-trim-edge absolute inset-y-0 left-0 w-[2.5px] opacity-80" />
        </div>

        {/* Royal Scalloped Top Valance Drape */}
        <div
          aria-hidden="true"
          className="stage-valance curtain-valance pointer-events-none absolute inset-x-0 top-0 z-30 h-14 rounded-b-[50%] border-b-2 border-[#f6e6b4]/75 sm:h-16"
        />

        {/* Subtle golden bokeh sparkles floating over closed curtains */}
        <div
          aria-hidden="true"
          className="stage-scroll-prompt pointer-events-none absolute inset-0 z-[35] overflow-hidden"
        >
          <span className="animate-bokeh absolute left-[16%] top-[24%] h-2.5 w-2.5 rounded-full bg-[#fff3c4] blur-[1px]" />
          <span className="animate-bokeh absolute right-[15%] top-[20%] h-3 w-3 rounded-full bg-[#ffe1ec] blur-[1px]" style={{ animationDelay: "1.2s" }} />
          <span className="animate-bokeh absolute left-[12%] bottom-[26%] h-2 w-2 rounded-full bg-[#fff3c4] blur-[1px]" style={{ animationDelay: "2s" }} />
          <span className="animate-bokeh absolute right-[18%] bottom-[22%] h-2.5 w-2.5 rounded-full bg-[#ffe8f0] blur-[1px]" style={{ animationDelay: "0.7s" }} />
        </div>

        {/* Modern Glassmorphic Centerpiece Card — sits cleanly ABOVE curtain seam (z-40) */}
        <div className="stage-scroll-prompt absolute inset-x-0 z-40 flex flex-col items-center px-5 text-center">
          <div className="modern-glass-arch relative flex w-full max-w-[332px] flex-col items-center rounded-t-[165px] rounded-b-[32px] px-6 pb-7 pt-10 text-white">
            {/* Idle butterflies gracing the glass arch */}
            <div className="pointer-events-none absolute -left-4 top-10 opacity-95">
              <AnimatedButterfly variant="gold" size={38} slow />
            </div>
            <div className="pointer-events-none absolute -right-3 bottom-20 opacity-90">
              <AnimatedButterfly variant="pink" size={34} />
            </div>

            <KbachCorner position="bl" className="pointer-events-none absolute bottom-2 left-2 h-10 w-10 opacity-75" />
            <KbachCorner position="br" className="pointer-events-none absolute bottom-2 right-2 h-10 w-10 opacity-75" />

            <p className="font-serif-en text-[10px] uppercase tracking-[0.34em] text-[#fff0c4]">
              The Wedding Of
            </p>
            <p className="mt-1 rounded-full border border-[#fff3c4]/45 bg-white/10 px-3.5 py-1 text-[11px] font-medium text-[#fff9ed]">
              {WEDDING_CONFIG.date.displayKh}
            </p>

            <div className="animate-gentle-float my-4 scale-90">
              <KhmerLotusCrest monogram={WEDDING_CONFIG.couple.monogram} />
            </div>

            <h2 className="font-moul text-[22px] leading-[1.65] drop-shadow-[0_4px_14px_rgba(65,5,26,0.45)] sm:text-[25px]">
              {WEDDING_CONFIG.couple.groomKh}
            </h2>
            <span className="font-script text-3xl leading-none text-[#fff0c4] drop-shadow">
              &amp;
            </span>
            <h2 className="font-moul text-[22px] leading-[1.65] drop-shadow-[0_4px_14px_rgba(65,5,26,0.45)] sm:text-[25px]">
              {WEDDING_CONFIG.couple.brideKh}
            </h2>

            <LotusDivider className="my-4 max-w-[160px]" />

            <button
              type="button"
              onClick={handleScrollToOpenCurtain}
              className="group flex items-center gap-2 rounded-full border border-[#fff3c4]/80 bg-gradient-to-r from-[#fff6d6]/95 via-[#ffe6a8]/95 to-[#e8c668]/95 px-5 py-2.5 text-xs font-bold text-[#611532] shadow-[0_10px_24px_rgba(65,5,26,0.3)] transition-transform active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#b5174b]" />
              បើកវាំងននមង្គលការ
            </button>

            <p className="mt-3 text-[11px] font-medium tracking-wide text-[#fff4f8]/95">
              ឬអូសចុះក្រោមដើម្បីទស្សនា
            </p>
            <p className="text-[9px] uppercase tracking-[0.26em] text-[#ffe2ec]/90">
              Scroll slowly like a film
            </p>
            <ChevronDown className="animate-scroll-cue mt-1.5 h-5 w-5 text-[#fff0c4]" />
          </div>
        </div>
      </section>

      {/* === INVITATION CONTENT SECTIONS (MOBILE-FIRST MAX-W-MD) === */}
      <main className="relative z-20 mx-auto flex w-full max-w-lg flex-col gap-8 px-4 pb-28 pt-10">
        {/* Scene 2: Blessing & Couple Names Card */}
        <section className="reveal-card gradient-pink-card kbach-border relative overflow-hidden rounded-[28px] px-6 py-9 text-center">
          <KbachCorner position="tl" className="absolute left-2.5 top-2.5 h-12 w-12" />
          <KbachCorner position="tr" className="absolute right-2.5 top-2.5 h-12 w-12" />
          <KbachCorner position="bl" className="absolute bottom-2.5 left-2.5 h-12 w-12" />
          <KbachCorner position="br" className="absolute bottom-2.5 right-2.5 h-12 w-12" />

          <p className="font-moul text-xs text-[#b5174b] sm:text-sm">
            {WEDDING_CONFIG.blessing.subtitleKh}
          </p>
          <p className="mt-1 font-script text-3xl text-[#d4af37]">Save The Date</p>

          <LotusDivider className="my-5 max-w-[220px] mx-auto" />

          <div className="space-y-4 text-xs leading-relaxed text-[#6b2440]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a65170]">
                មាតាបិតាកូនកំលោះ • Groom&apos;s Parents
              </p>
              <p className="mt-1 font-medium text-[#521830]">
                {WEDDING_CONFIG.couple.groomParentsKh}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a65170]">
                មាតាបិតាកូនក្រមុំ • Bride&apos;s Parents
              </p>
              <p className="mt-1 font-medium text-[#521830]">
                {WEDDING_CONFIG.couple.brideParentsKh}
              </p>
            </div>
          </div>

          <div className="my-6 rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#fffaf7] to-[#ffdde9]/90 px-4 py-5 shadow-inner">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#a65170]">កូនកំលោះ • Groom</p>
            <h2 className="mt-1 font-moul text-2xl text-[#b5174b]">
              {WEDDING_CONFIG.couple.groomKh}
            </h2>
            <p className="font-serif-en text-xs text-[#8f4460]">{WEDDING_CONFIG.couple.groomEn}</p>

            <div className="my-3 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#d4af37]/70" />
              <GlowingHeart size={18} color="#d6336c" />
              <span className="h-[1px] w-10 bg-[#d4af37]/70" />
            </div>

            <p className="text-[10px] uppercase tracking-[0.22em] text-[#a65170]">កូនក្រមុំ • Bride</p>
            <h2 className="mt-1 font-moul text-2xl text-[#b5174b]">
              {WEDDING_CONFIG.couple.brideKh}
            </h2>
            <p className="font-serif-en text-xs text-[#8f4460]">{WEDDING_CONFIG.couple.brideEn}</p>
          </div>

          <p className="text-xs leading-loose text-[#5e233a] sm:text-sm">
            {WEDDING_CONFIG.blessing.messageKh}
          </p>
          <p className="mt-2 font-serif-en text-xs italic leading-relaxed text-[#8d4762]">
            {WEDDING_CONFIG.blessing.messageEn}
          </p>
        </section>

        {/* Scene 3: Wedding Date & Live Countdown */}
        <section className="reveal-card gradient-pink-card kbach-border relative rounded-[28px] px-5 py-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#fff3c4] bg-gradient-to-br from-[#ff8ab0] to-[#c9184a] text-white shadow-md">
            <CalendarHeart className="h-5 w-5" />
          </div>
          <h3 className="font-moul text-lg text-[#b5174b]">ថ្ងៃអាពាហ៍ពិពាហ៍</h3>
          <p className="mt-1 text-sm font-semibold text-[#5b1834]">
            {WEDDING_CONFIG.date.displayKh}
          </p>
          <p className="font-serif-en text-xs text-[#8f4460]">{WEDDING_CONFIG.date.displayEn}</p>

          <LotusDivider className="my-5 max-w-[190px] mx-auto" />

          <CountdownTimer />
        </section>

        {/* Scene 4: Wedding Schedule Timeline */}
        <section className="reveal-card gradient-pink-card kbach-border relative rounded-[28px] px-5 py-8">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#fff3c4] bg-gradient-to-br from-[#f6d57a] to-[#b88a1e] text-white shadow-md">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="font-moul text-lg text-[#b5174b]">កម្មវិធីមង្គលការ</h3>
            <p className="font-serif-en text-xs uppercase tracking-[0.2em] text-[#8f4460]">
              Wedding Schedule
            </p>
          </div>

          <LotusDivider className="my-5 max-w-[190px] mx-auto" />

          <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-[#d4af37] before:via-[#ff7aa2] before:to-[#d4af37]">
            {WEDDING_CONFIG.schedule.map((item, idx) => (
              <div
                key={idx}
                className="schedule-row relative rounded-2xl border border-[#d4af37]/40 bg-white/80 p-4 shadow-sm"
              >
                <span className="absolute -left-[24px] top-4 flex h-6 w-6 items-center justify-center rounded-full border border-[#fff3c4] bg-gradient-to-br from-[#ff8ab0] to-[#c9184a] text-white shadow">
                  {renderScheduleIcon(item.icon)}
                </span>
                <p className="text-xs font-bold text-[#c9184a]">
                  {item.timeKh} <span className="font-normal text-[#9b506b]">• {item.timeEn}</span>
                </p>
                <h4 className="mt-1 font-moul text-sm text-[#4a192c]">{item.titleKh}</h4>
                <p className="font-serif-en text-[11px] text-[#8f4460]">{item.titleEn}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6b3047]">
                  {item.descriptionKh}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Scene 5: Romantic Gallery with Parallax */}
        <section className="reveal-card space-y-4">
          <div className="text-center">
            <h3 className="font-moul text-lg text-[#b5174b]">រូបភាពអនុស្សាវរីយ៍</h3>
            <p className="font-serif-en text-xs uppercase tracking-[0.2em] text-[#8f4460]">
              Royal Pink &amp; Gold Gallery
            </p>
            <LotusDivider className="mt-3 max-w-[180px] mx-auto" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WEDDING_CONFIG.gallery.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg({ src: photo.src, caption: photo.captionKh })}
                className="kbach-border group relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-[#fff8f5] text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.captionKh}
                  fill
                  sizes="(max-width: 640px) 92vw, 260px"
                  className="parallax-photo object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5e0f2d]/85 via-[#8c123c]/25 to-transparent p-3.5 text-white">
                  <p className="text-xs font-semibold">{photo.captionKh}</p>
                  <p className="text-[10px] text-[#ffe2ec]">{photo.captionEn}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Scene 6: Venue & Share with Friends Far Away */}
        <section className="reveal-card gradient-pink-card kbach-border rounded-[28px] px-5 py-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#fff3c4] bg-gradient-to-br from-[#ff8ab0] to-[#c9184a] text-white shadow-md">
            <MapPin className="h-5 w-5" />
          </div>
          <h3 className="font-moul text-lg text-[#b5174b]">ទីតាំងកម្មវិធី</h3>
          <p className="mt-2 text-sm font-semibold text-[#521830]">{WEDDING_CONFIG.venue.nameKh}</p>
          <p className="mt-1 text-xs text-[#7b3b52]">{WEDDING_CONFIG.venue.addressKh}</p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={WEDDING_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="gradient-pink-pill flex flex-1 items-center justify-center gap-2 rounded-full border border-[#fff3c4]/70 px-5 py-3 text-xs font-semibold text-white shadow-md transition-transform active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              បើកផែនទី Google Maps
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#d4af37] bg-white/85 px-5 py-3 text-xs font-semibold text-[#8c123c] shadow-sm transition-transform active:scale-95"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              {copied ? "បានចម្លងតំណរួចហើយ!" : "ចែករំលែកទៅមិត្តភក្តិ"}
            </button>
          </div>
        </section>

        {/* Scene 7: Wishes Guestbook for Friends Far Away */}
        <section className="reveal-card gradient-pink-card kbach-border rounded-[28px] px-5 py-8">
          <div className="text-center">
            <h3 className="font-moul text-lg text-[#b5174b]">ពាក្យជូនពរពីមិត្តភក្តិ</h3>
            <p className="mt-1 text-xs text-[#7b3b52]">
              ផ្ញើក្តីស្រឡាញ់ និងពរជ័យពីចម្ងាយជូនដល់ {WEDDING_CONFIG.couple.groomShort} &amp;{" "}
              {WEDDING_CONFIG.couple.brideShort}
            </p>
            <LotusDivider className="my-5 max-w-[190px] mx-auto" />
          </div>

          <WishesGuestbook />
        </section>

        {/* Footer */}
        <footer className="pb-6 pt-2 text-center">
          <AnimatedButterfly variant="pink" size={38} className="mx-auto mb-2" slow />
          <p className="font-moul text-base text-[#b5174b]">
            សូមអរគុណ!
          </p>
          <p className="mt-1 font-script text-2xl text-[#d4af37]">
            {WEDDING_CONFIG.couple.groomEn} &amp; {WEDDING_CONFIG.couple.brideEn}
          </p>
          <p className="mt-1 text-[11px] text-[#8f4460]">
            {WEDDING_CONFIG.date.displayKh} • {WEDDING_CONFIG.date.displayEn}
          </p>
        </footer>
      </main>

      {/* Lightbox Modal for Gallery Photos */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#320818]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#d4af37]/70 bg-[#fff8f5] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#8c123c] shadow-md"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.caption}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <p className="py-2.5 text-center text-xs font-semibold text-[#5b1834]">
              {lightboxImg.caption}
            </p>
          </div>
        </div>
      )}

      {/* Floating Music Player («ថ្ងៃនេះជាថ្ងៃមង្គលយើង») */}
      <MusicPlayer ref={musicRef} />
    </div>
  );
}
