"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { LoaderCircle } from "lucide-react"

type JitsiOptions = {
  roomName: string
  parentNode: HTMLElement
  width: string
  height: string
  lang: string
  configOverwrite: Record<string, unknown>
}

type JitsiApiInstance = {
  dispose: () => void
  getIFrame: () => HTMLIFrameElement
}

declare global {
  interface Window {
    JitsiMeetExternalAPI?: new (domain: string, options: JitsiOptions) => JitsiApiInstance
  }
}

interface JitsiRoomProps {
  baseUrl: string
  roomId: string
  language: "fr" | "mg" | "en"
  unavailableMessage: string
}

export function JitsiRoom({ baseUrl, roomId, language, unavailableMessage }: JitsiRoomProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<JitsiApiInstance | null>(null)
  const [apiLoaded, setApiLoaded] = useState(false)
  const [error, setError] = useState(false)
  const meetingUrl = baseUrl.replace(/\/$/, "")
  const scriptUrl = `${meetingUrl}/external_api.js`

  useEffect(() => {
    if (!apiLoaded || !containerRef.current || !window.JitsiMeetExternalAPI || apiRef.current) return

    try {
      const domain = new URL(meetingUrl).host
      const api = new window.JitsiMeetExternalAPI(domain, {
        roomName: roomId,
        parentNode: containerRef.current,
        width: "100%",
        height: "100%",
        lang: language === "en" ? "en" : "fr",
        configOverwrite: { prejoinPageEnabled: false },
      })
      const iframe = api.getIFrame()
      iframe.referrerPolicy = "no-referrer"
      iframe.title = "Jitsi video consultation"
      iframe.allow = "camera; microphone; fullscreen; display-capture; autoplay"
      iframe.allowFullscreen = true
      apiRef.current = api
    } catch {
      setError(true)
    }

    return () => {
      apiRef.current?.dispose()
      apiRef.current = null
    }
  }, [apiLoaded, language, meetingUrl, roomId])

  return (
    <>
      <Script
        src={scriptUrl}
        strategy="afterInteractive"
        onReady={() => setApiLoaded(true)}
        onError={() => setError(true)}
      />
      <div className="relative min-h-[70vh] flex-1 overflow-hidden rounded-xl bg-black">
        {!apiLoaded && !error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 bg-slate-950 text-sm text-slate-200">
            <LoaderCircle className="size-4 animate-spin" />
          </div>
        )}
        {error && (
          <div role="alert" className="absolute inset-0 z-10 flex items-center justify-center p-6 text-center text-sm text-rose-100">
            {unavailableMessage}
          </div>
        )}
        <div ref={containerRef} className="h-[70vh] min-h-[70vh] w-full" />
      </div>
    </>
  )
}
