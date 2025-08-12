"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

export default function BickerOS() {
  const [openWindows, setOpenWindows] = useState<string[]>([])
  const [minimizedWindows, setMinimizedWindows] = useState<string[]>([])
  const [maximizedWindows, setMaximizedWindows] = useState<string[]>([])
  const [currentSpace, setCurrentSpace] = useState(1)
  const [timerSeconds, setTimerSeconds] = useState(7200) // 2 hours
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerClicked, setTimerClicked] = useState(false)
  const [assistantEyes, setAssistantEyes] = useState("0_0")
  const [assistantMessage, setAssistantMessage] = useState("")
  const [assistantTyping, setAssistantTyping] = useState(false)
  const [folderPositions, setFolderPositions] = useState({
    resources: { top: 0, left: 0 },
    apps: { top: 0, left: 70 },
    courses: { top: 77, left: 0 },
  })
  const [windowPositions, setWindowPositions] = useState<{
    [key: string]: { x: number; y: number; width: number; height: number }
  }>({
    resources: { x: 300, y: 150, width: 600, height: 400 },
    apps: { x: 350, y: 200, width: 600, height: 400 },
    courses: { x: 400, y: 250, width: 600, height: 400 },
  })
  const [timeInWords, setTimeInWords] = useState("")
  const [showAssistantInput, setShowAssistantInput] = useState(false)
  const [chatHistory, setChatHistory] = useState<Array<{ message: string; timestamp: Date }>>([])
  const [showSideMenu, setShowSideMenu] = useState(false)
  const [chatSearchQuery, setChatSearchQuery] = useState("")

  const dragRef = useRef<{ [key: string]: { isDragging: boolean; startX: number; startY: number } }>({})

  const chatList = [
    { id: 1, name: "DeepStart", lastMessage: "AI agent diving into tasks", time: "2m", unread: 2, avatar: "🤖" },
    {
      id: 2,
      name: "TrailTracker",
      lastMessage: "AI agent reviewing past experiences",
      time: "5m",
      unread: 0,
      avatar: "🔍",
    },
    {
      id: 3,
      name: "HumanPathSimulator",
      lastMessage: "AI agent modeling human journeys",
      time: "1h",
      unread: 1,
      avatar: "👤",
    },
    {
      id: 4,
      name: "ChaosLoader",
      lastMessage: "AI agent generating creative chaos",
      time: "3h",
      unread: 0,
      avatar: "⚡",
    },
    { id: 5, name: "CodeMaster", lastMessage: "Ready to help with coding tasks", time: "1d", unread: 0, avatar: "💻" },
    { id: 6, name: "DesignBot", lastMessage: "Let's create something beautiful", time: "2d", unread: 0, avatar: "🎨" },
  ]

  const filteredChats = chatList.filter(
    (chat) =>
      chat.name.toLowerCase().includes(chatSearchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(chatSearchQuery.toLowerCase()),
  )

  useEffect(() => {
    const hoursInWords = [
      "twelve",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
    ]
    const minutesInWords = [
      "",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ]
    const tensInWords = ["", "", "twenty", "thirty", "forty", "fifty"]

    const getMinutesInWords = (m: number) => {
      if (m < 20) {
        return minutesInWords[m]
      } else {
        const tens = Math.floor(m / 10)
        const ones = m % 10
        return tensInWords[tens] + (ones > 0 ? " " + minutesInWords[ones] : "")
      }
    }

    const updateClock = () => {
      const now = new Date()
      const h = now.getHours()
      const m = now.getMinutes()

      const hourWord = hoursInWords[h % 12]
      let timeString = ""

      if (m === 0) {
        timeString = "it's " + hourWord + " o'clock"
      } else if (m > 30) {
        const nextHour = hoursInWords[(h + 1) % 12]
        const minuteWord = getMinutesInWords(60 - m)
        timeString = minuteWord + " to " + nextHour
      } else {
        const minuteWord = getMinutesInWords(m)
        timeString = "time is " + minuteWord + " past " + hourWord
      }

      setTimeInWords(timeString)
    }

    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => Math.max(0, prev - 1)) // Count down instead of up
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [timerRunning, timerSeconds])

  useEffect(() => {
    const interval = setInterval(() => {
      const animations = ["0_0", "^_^", "-_-", "o_o", "0_0"]
      setAssistantEyes(animations[Math.floor(Math.random() * animations.length)])
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const formatTimer = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes.toString().padStart(2, "0")}m`
  }

  const toggleTimer = () => {
    if (timerSeconds > 0) {
      setTimerRunning(!timerRunning)
      setTimerClicked(true)
    }
  }

  const navigationItems = [
    {
      label: "Resources",
      id: "resources",
    },
    {
      label: "Apps",
      id: "apps",
    },
    {
      label: "Courses",
      id: "courses",
    },
  ]

  const openWindow = (windowId: string) => {
    if (!openWindows.includes(windowId)) {
      setOpenWindows([...openWindows, windowId])
    }
    if (minimizedWindows.includes(windowId)) {
      setMinimizedWindows(minimizedWindows.filter((id) => id !== windowId))
    }
  }

  const closeWindow = (windowId: string) => {
    setOpenWindows(openWindows.filter((id) => id !== windowId))
    setMinimizedWindows(minimizedWindows.filter((id) => id !== windowId))
    setMaximizedWindows(maximizedWindows.filter((id) => id !== windowId))
  }

  const minimizeWindow = (windowId: string) => {
    if (minimizedWindows.includes(windowId)) {
      setMinimizedWindows(minimizedWindows.filter((id) => id !== windowId))
    } else {
      setMinimizedWindows([...minimizedWindows, windowId])
    }
  }

  const maximizeWindow = (windowId: string) => {
    if (maximizedWindows.includes(windowId)) {
      setMaximizedWindows(maximizedWindows.filter((id) => id !== windowId))
    } else {
      setMaximizedWindows([...maximizedWindows, windowId])
    }
  }

  const handleMouseDown = (windowId: string, e: React.MouseEvent) => {
    if (maximizedWindows.includes(windowId)) return

    dragRef.current[windowId] = {
      isDragging: true,
      startX: e.clientX - windowPositions[windowId].x,
      startY: e.clientY - windowPositions[windowId].y,
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (dragRef.current[windowId]?.isDragging) {
        setWindowPositions((prev) => ({
          ...prev,
          [windowId]: {
            ...prev[windowId],
            x: e.clientX - dragRef.current[windowId].startX,
            y: e.clientY - dragRef.current[windowId].startY,
          },
        }))
      }
    }

    const handleMouseUp = () => {
      if (dragRef.current[windowId]) {
        dragRef.current[windowId].isDragging = false
      }
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleFolderMouseDown = (folderId: string, e: React.MouseEvent) => {
    e.preventDefault()
    let isDragging = false
    const startX = e.clientX - folderPositions[folderId as keyof typeof folderPositions].left
    const startY = e.clientY - folderPositions[folderId as keyof typeof folderPositions].top

    const handleMouseMove = (e: MouseEvent) => {
      isDragging = true
      const newLeft = e.clientX - startX
      const newTop = e.clientY - startY

      setFolderPositions((prev) => ({
        ...prev,
        [folderId]: { left: newLeft, top: newTop },
      }))
    }

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
      if (!isDragging) {
        openWindow(folderId)
      }
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleAssistantInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setAssistantMessage(value)

    if (value.length > 0 && !assistantTyping) {
      setAssistantTyping(true)
      setAssistantEyes("o_o")
    } else if (value.length === 0 && assistantTyping) {
      setAssistantTyping(false)
      setAssistantEyes("0_0")
    }

    // Change eyes while typing
    if (assistantTyping) {
      const expressions = ["o_o", "^_^", "O_O", "@_@"]
      setAssistantEyes(expressions[Math.floor(Math.random() * expressions.length)])
    }
  }

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (assistantMessage.trim()) {
      setChatHistory((prev) => [...prev, { message: assistantMessage, timestamp: new Date() }])
      setAssistantMessage("")
      setAssistantEyes("^_^")
      setTimeout(() => setAssistantEyes("0_0"), 1000)
    }
  }

  const getWindowContent = (windowId: string) => {
    switch (windowId) {
      case "resources":
        return (
          <div className="overflow-y-auto max-h-80 pr-2">
            <article className="font-mono font-normal text-[#6d6d6d] text-[10px] tracking-[0] leading-3">
              This guide provides an overview of text-based resources to support creative courses, including writing,
              visual arts, design, music, and other creative disciplines. These resources can inspire, educate, and
              enhance skills for students, educators, and independent creators.
              <br />
              <br />
              1. Books and E-Books
              <br />
              Books are foundational for creative learning, offering in-depth knowledge, techniques, and inspiration.
              <br />
              Types of Books:
              <br />
              Instructional Guides: Books like The Elements of Style by Strunk and White for writing, or Drawing on the
              Right Side of the Brain by Betty Edwards for visual arts.
              <br />
              Inspirational Works: Biographies of artists (e.g., Leonardo da Vinci by Walter Isaacson) or anthologies of
              poetry and short stories.
              <br />
              Theory and History: Texts like Ways of Seeing by John Berger for art theory or This Is Your Brain on Music
              by Daniel J. Levitin for music theory.
              <br />
              Where to Find:
              <br />
              Libraries (physical or digital like OverDrive).
              <br />
              Online retailers (e.g., Amazon, Bookshop.org).
              <br />
              Free e-books via Project Gutenberg or Open Library for public domain works.
              <br />
              Tips for Use:
              <br />
              Select books aligned with your course goals (e.g., technical skills vs. creative inspiration).
              <br />
              Use e-readers or apps like Kindle for searchable, portable access.
              <br />
              Create reading schedules to balance theory and practice.
            </article>
          </div>
        )
      case "apps":
        return (
          <div className="overflow-y-auto max-h-80 pr-2">
            <div className="font-mono font-normal text-[#6d6d6d] text-[10px] tracking-[0] leading-3">
              Available Applications:
              <br />
              <br />• Text Editor - Create and edit documents
              <br />• Image Viewer - View and organize images
              <br />• Calculator - Perform calculations
              <br />• Terminal - Command line interface
              <br />• File Manager - Browse system files
              <br />• Web Browser - Access internet resources
              <br />• Music Player - Play audio files
              <br />• Settings - Configure system preferences
            </div>
          </div>
        )
      case "courses":
        return (
          <div className="overflow-y-auto max-h-80 pr-2">
            <div className="font-mono font-normal text-[#6d6d6d] text-[10px] tracking-[0] leading-3">
              Available Courses:
              <br />
              <br />• Creative Writing Fundamentals
              <br />• Digital Art & Design
              <br />• Music Theory & Composition
              <br />• Photography Basics
              <br />• Video Production
              <br />• Web Development
              <br />• Graphic Design Principles
              <br />• Animation Techniques
            </div>
          </div>
        )
      default:
        return <div>Content not found</div>
    }
  }

  return (
    <main className="bg-white w-screen h-screen relative overflow-hidden">
      <div className="bg-white w-full h-full relative">
        <header className="absolute top-0 left-0 right-0 h-[50px] bg-white border-b border-gray-200 flex items-center px-4 z-30">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm font-medium">Bicker OS</span>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <div className="text-sm text-gray-600">{timeInWords}</div>
            <div
              onClick={toggleTimer}
              className={`text-sm font-mono cursor-pointer transition-colors ${
                timerClicked ? "text-black" : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {formatTimer(timerSeconds)}
            </div>
          </div>
        </header>

        <div className="absolute left-0 top-0 h-full z-40">
          <button
            onClick={() => setShowSideMenu(!showSideMenu)}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-300 rounded-r-lg px-2 py-4 shadow-lg hover:shadow-xl transition-all duration-200 z-50"
          >
            <div className="w-1 h-6 bg-gray-400 rounded-full"></div>
          </button>

          {showSideMenu && (
            <div className="absolute left-0 top-0 h-full bg-gray-50 border-r border-gray-300 shadow-xl w-80 flex flex-col">
              {/* Header */}
              <div className="p-3 border-b border-gray-300">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-medium text-black">Chats</h2>
                  <button onClick={() => setShowSideMenu(false)} className="text-gray-600 hover:text-black text-lg">
                    ×
                  </button>
                </div>

                {/* Search */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search chats..."
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-gray-300 rounded text-xs focus:outline-none focus:border-gray-500"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs">🔍</div>
                </div>
              </div>

              {/* Chat List */}
              <div className="flex-1 overflow-y-auto">
                {filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    className="flex items-center p-2 hover:bg-gray-100 cursor-pointer border-b border-gray-200 transition-colors"
                  >
                    <div className="w-8 h-8 rounded bg-gray-300 flex items-center justify-center text-sm mr-2 flex-shrink-0">
                      {chat.avatar}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-black truncate text-xs">{chat.name}</h3>
                        <span className="text-xs text-gray-600 flex-shrink-0">{chat.time}</span>
                      </div>
                      <p className="text-xs text-gray-600 truncate">{chat.lastMessage}</p>
                    </div>

                    {chat.unread > 0 && (
                      <div className="w-4 h-4 bg-black rounded flex items-center justify-center ml-2 flex-shrink-0">
                        <span className="text-xs text-white font-medium">{chat.unread}</span>
                      </div>
                    )}
                  </div>
                ))}

                {filteredChats.length === 0 && (
                  <div className="p-6 text-center text-gray-600">
                    <div className="text-2xl mb-1">💬</div>
                    <p className="text-xs">No chats found</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <nav className="absolute top-[67px] left-10 z-20">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              onMouseDown={(e) => handleFolderMouseDown(item.id, e)}
              className="flex flex-col w-[50px] items-center gap-[3px] absolute hover:bg-gray-100 p-1 rounded transition-colors cursor-move"
              style={{
                top: `${folderPositions[item.id as keyof typeof folderPositions].top}px`,
                left: `${folderPositions[item.id as keyof typeof folderPositions].left}px`,
              }}
              aria-label={item.label}
            >
              <div className="relative w-[48px] h-[48px] flex items-center justify-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Folder%20Icon-vtwEsYTvXrlBsC6IJxedR99hks98sV.svg"
                  alt="Folder"
                  className="w-10 h-8"
                />
              </div>
              <span className="relative self-stretch font-normal text-black text-[9px] text-center tracking-[0] leading-normal">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {openWindows.map((windowId) => {
          const isMaximized = maximizedWindows.includes(windowId)
          const isMinimized = minimizedWindows.includes(windowId)
          const position = windowPositions[windowId]

          return (
            <section
              key={windowId}
              className={`inline-flex flex-col items-start gap-2.5 p-[5px] absolute bg-white border-r-[0.2px] border-b-[0.2px] border-black shadow-lg ${
                isMinimized ? "h-auto" : ""
              } ${isMaximized ? "!top-12 !left-0 !w-full !h-[calc(100vh-3rem)]" : ""}`}
              style={
                isMaximized
                  ? {}
                  : {
                      top: `${position.y}px`,
                      left: `${position.x}px`,
                      width: `${position.width}px`,
                      height: isMinimized ? "auto" : `${position.height}px`,
                    }
              }
            >
              <div
                className="flex items-center justify-between relative self-stretch w-full cursor-move"
                onMouseDown={(e) => handleMouseDown(windowId, e)}
              >
                <div className="inline-flex items-center justify-end relative">
                  <h2 className="relative font-normal text-black text-[11px] text-center tracking-[0] leading-normal whitespace-nowrap">
                    :: {navigationItems.find((item) => item.id === windowId)?.label} ::
                  </h2>
                </div>

                <div className="inline-flex items-center justify-end relative">
                  <button
                    onClick={() => minimizeWindow(windowId)}
                    className="relative font-normal text-black text-[13px] text-center tracking-[0] leading-normal hover:bg-gray-100 px-1 transition-colors"
                    aria-label="Minimize"
                  >
                    [-]
                  </button>
                  <button
                    onClick={() => maximizeWindow(windowId)}
                    className="relative font-normal text-black text-[13px] text-center tracking-[0] leading-normal hover:bg-gray-100 px-1 transition-colors"
                    aria-label="Maximize"
                  >
                    [o]
                  </button>
                  <button
                    onClick={() => closeWindow(windowId)}
                    className="relative font-normal text-black text-[13px] text-center tracking-[0] leading-normal hover:bg-gray-100 px-1 transition-colors"
                    aria-label="Close"
                  >
                    [×]
                  </button>
                </div>
              </div>

              {!isMinimized && <div className="flex-1 w-full">{getWindowContent(windowId)}</div>}
            </section>
          )
        })}

        <div className="absolute bottom-4 right-4">
          {showAssistantInput ? (
            <div className="bg-white border-2 border-gray-300 rounded-lg p-4 shadow-lg w-80 max-h-60">
              {chatHistory.length > 0 && (
                <div className="mb-3 max-h-32 overflow-y-auto">
                  {chatHistory.slice(-3).map((chat, index) => (
                    <div key={index} className="text-xs text-gray-600 mb-1 p-2 bg-gray-50 rounded">
                      {chat.message}
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={handleAssistantSubmit} className="flex items-center gap-3">
                <div className="text-lg font-mono transition-all duration-200 select-none">({assistantEyes})</div>
                <input
                  type="text"
                  value={assistantMessage}
                  onChange={handleAssistantInputChange}
                  placeholder="What can i help?"
                  className="text-sm border-none outline-none bg-transparent placeholder-gray-400 text-gray-800 flex-1 font-medium"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowAssistantInput(false)}
                  className="text-xs text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </form>
            </div>
          ) : (
            <button
              onClick={() => setShowAssistantInput(true)}
              className="bg-white border-2 border-gray-300 rounded-full px-4 py-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className="text-lg font-mono transition-all duration-200 select-none">({assistantEyes})</div>
                <span className="text-sm text-gray-500">Click to chat...</span>
              </div>
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
