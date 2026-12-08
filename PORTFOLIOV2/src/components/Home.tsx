"use client"
import { useEffect, useState } from "react"
import { IconCloud } from "@/components/ui/icon-cloud"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"

const slugs = [
  "typescript", "javascript", "dart", "react", "flutter",
  "html5", "css3", "nodedotjs", "express", "nextdotjs",
  "prisma", "amazonaws", "postgresql", "firebase", "vercel",
  "docker", "git", "github", "gitlab", "visualstudiocode",
  "androidstudio", "figma", "php", "laravel", "vue.js", "tailwindcss",
  "nestjs", "mongodb", "mysql", "wordpress",
]

const Home = () => {
  const [cloudSize, setCloudSize] = useState(360)

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth
      if (w < 400) setCloudSize(240)
      else if (w < 640) setCloudSize(280)
      else if (w < 768) setCloudSize(320)
      else if (w < 1024) setCloudSize(340)
      else setCloudSize(380)
    }
    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  const images = slugs.map((slug) => `https://cdn.simpleicons.org/${slug}`)
  const iconSize = Math.round(cloudSize * 0.1)

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 xl:gap-32 items-center px-6 py-10 md:py-24 w-full max-w-7xl mx-auto overflow-hidden"
      id="Home"
    >
      {/* Conteneur du Terminal */}
      <div className="w-full flex justify-center lg:justify-end min-w-0">
        <Terminal
          className="w-full max-w-[550px] shadow-lg"
          height="h-auto"
          contentClassName="text-xs sm:text-sm leading-relaxed overflow-x-hidden"
        >
          <TypingAnimation>&gt; whoami</TypingAnimation>
          <AnimatedSpan className="text-green-500 font-semibold">
            AKESSE KAMENAN GUY EZECHIEL
          </AnimatedSpan>

          <TypingAnimation>&gt; role</TypingAnimation>
          <AnimatedSpan className="text-blue-500 font-semibold">
            DEVELOPPEUR FULLSTACK JUNIOR
          </AnimatedSpan>

          <TypingAnimation>&gt; about</TypingAnimation>
          <AnimatedSpan>
            Passionné par l'écosystème web et mobile, je crée des applications
            fluides et centrées sur l'utilisateur.
          </AnimatedSpan>

          <TypingAnimation>&gt; skills</TypingAnimation>
          <AnimatedSpan className="text-orange-400">
            Frontend  Next.js · React · Vue.js · Tailwind
          </AnimatedSpan>
          <AnimatedSpan className="text-orange-400">
            Backend   NestJS · Laravel · Node.js · PHP
          </AnimatedSpan>
          <AnimatedSpan className="text-orange-400">
            Mobile    Flutter · React Native
          </AnimatedSpan>
          <AnimatedSpan className="text-orange-400">
            Database  MySQL · MongoDB · PostgreSQL · Firebase
          </AnimatedSpan>

          <TypingAnimation className="text-muted-foreground">
            &gt; status: ready_to_build_
          </TypingAnimation>
        </Terminal>
      </div>

      {/* Conteneur de l'Icon Cloud */}
      <div className="w-full flex justify-center lg:justify-start min-w-0">
        <div
          className="relative flex items-center justify-center"
          style={{ width: cloudSize, height: cloudSize }}
        >
          <IconCloud
            images={images}
            size={cloudSize}
            iconSize={iconSize}
            showControl={false}
          />
        </div>
      </div>
    </div>
  )
}

export default Home