import { useState, useEffect, useRef, useCallback } from "react";
import { X, Send, Plus, ChevronDown, Maximize2, Minimize2, Mic, Copy, ThumbsUp, ThumbsDown, Share2, RotateCcw, GripVertical, FileText, MessageSquare, Sparkles, Paperclip } from "lucide-react";
import aiLogo from "@/assets/ai-logo.png";
import { useActiveVideo } from "@/contexts/ActiveVideoContext";
const suggestionsInitial = [
  "Explain maritime safety procedures",
  "What is STCW certification?",
  "How do I handle cargo operations?",
];

const useDraggable = (initialPos: { x: number; y: number }) => {
  const [pos, setPos] = useState(initialPos);
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    e.preventDefault();
  }, [pos]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const newX = Math.max(0, Math.min(window.innerWidth - 60, e.clientX - offset.current.x));
    const newY = Math.max(0, Math.min(window.innerHeight - 60, e.clientY - offset.current.y));
    setPos({ x: newX, y: newY });
  }, []);

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  return { pos, setPos, onPointerDown, onPointerMove, onPointerUp, isDragging: dragging };
};

const AiChatWidget = () => {
  const { activeVideo } = useActiveVideo();

  const quickActions = [
    {
      icon: FileText,
      label: "Summarize video",
      prompt: activeVideo
        ? `Summarize the video "${activeVideo.title}" from the lesson "${activeVideo.lessonTitle}" in the course "${activeVideo.courseTitle}"`
        : "Summarize video — please specify which video you'd like me to summarize",
    },
    { icon: MessageSquare, label: "Write comment", prompt: "Write a comment about this course" },
    { icon: Sparkles, label: "Create prompt", prompt: "Create a custom prompt for" },
    { icon: Paperclip, label: "Attach file", prompt: "" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [message, setMessage] = useState("");
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string; suggestions?: string[]; attachment?: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const clickStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const quickActionsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Button draggable
  const btn = useDraggable({ x: window.innerWidth - 68, y: window.innerHeight - 140 });
  // Panel draggable
  const panel = useDraggable({ x: window.innerWidth - 430, y: window.innerHeight - 600 });

  useEffect(() => {
    const timer = setTimeout(() => setIsExpanded(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  // Update default positions on resize
  useEffect(() => {
    const handler = () => {
      if (!isOpen) {
        btn.setPos({ x: Math.min(btn.pos.x, window.innerWidth - 68), y: Math.min(btn.pos.y, window.innerHeight - 80) });
      }
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [isOpen, btn.pos]);

  const handleSend = (text?: string) => {
    const userMsg = (text || message).trim();
    if (!userMsg) return;
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setMessage("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Got it. I can help with that.\nCould you tell me which course or topic you're referring to?\n\nThis will help me give you more accurate and relevant information.",
          suggestions: [
            "Explain this in more detail",
            "Give me a practical example",
            "What are the key safety points?",
          ],
        },
      ]);
    }, 1500);
  };

  const hasMessages = messages.length > 0;

  const handleBtnPointerDown = (e: React.PointerEvent) => {
    clickStart.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    btn.onPointerDown(e);
  };

  const handleBtnPointerUp = (e: React.PointerEvent) => {
    btn.onPointerUp();
    if (clickStart.current) {
      const dx = Math.abs(e.clientX - clickStart.current.x);
      const dy = Math.abs(e.clientY - clickStart.current.y);
      const dt = Date.now() - clickStart.current.time;
      // Only open if it was a tap, not a drag
      if (dx < 5 && dy < 5 && dt < 300) {
        // Position panel near button
        panel.setPos({
          x: Math.max(0, Math.min(btn.pos.x - 358, window.innerWidth - 420)),
          y: Math.max(0, btn.pos.y - 560),
        });
        setIsFullScreen(false);
        setIsOpen(true);
      }
    }
    clickStart.current = null;
  };

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-[59] bg-black/40" onClick={() => { setIsOpen(false); setIsFullScreen(false); }} />
          <div
            className={`fixed z-[60] bg-background border border-border shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
              isFullScreen
                ? "inset-0 rounded-none"
                : "w-[420px] h-[600px] max-h-[95vh] rounded-2xl animate-scale-in"
            }`}
            style={isFullScreen ? undefined : { left: panel.pos.x, top: panel.pos.y }}
          >
            {/* Header */}
            <div
              className={`flex items-center gap-2.5 px-4 py-3.5 border-b border-border bg-background select-none ${
                isFullScreen ? "" : "cursor-grab active:cursor-grabbing"
              }`}
              onPointerDown={isFullScreen ? undefined : panel.onPointerDown}
              onPointerMove={isFullScreen ? undefined : panel.onPointerMove}
              onPointerUp={isFullScreen ? undefined : panel.onPointerUp}
            >
              {!isFullScreen && <GripVertical className="w-4 h-4 text-muted-foreground/50" />}
              <div className="w-7 h-7 rounded-full flex items-center justify-center">
                <img src={aiLogo} alt="AI" className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold text-foreground">Ask the AI</span>
              <div className="flex-1" />
              <button
                onClick={() => setIsFullScreen(!isFullScreen)}
                className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button onClick={() => { setIsOpen(false); setIsFullScreen(false); }} className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className={`flex-1 overflow-y-auto px-5 py-4 space-y-4 ${isFullScreen ? "" : "max-h-[60vh]"}`}>
              {!hasMessages && (
                <div className="flex flex-col items-center pt-8 pb-4">
                  <p className="text-base font-semibold text-foreground mb-1">Hi Captain 👋</p>
                  <p className="text-sm text-muted-foreground text-center mb-1">What would you like help with today?</p>
                  <p className="text-sm text-muted-foreground text-center">You can ask about your courses, safety topics, or training modules.</p>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={isFullScreen ? "max-w-2xl mx-auto" : ""}>
                  {msg.role === "user" ? (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-muted text-sm text-foreground">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <div className="max-w-[90%] px-4 py-3 rounded-2xl rounded-bl-sm border border-border bg-background text-sm text-foreground leading-relaxed whitespace-pre-line">
                        {msg.content}
                      </div>
                      {msg.suggestions && (
                        <div className="flex flex-col gap-2">
                          {msg.suggestions.map((s, j) => (
                            <button
                              key={j}
                              onClick={() => handleSend(s)}
                              className="self-start px-4 py-2 rounded-full border border-border bg-muted/40 text-sm text-foreground hover:bg-muted transition-colors"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="text-sm italic text-muted-foreground">If you want, I can also provide more details or help with related topics.</p>
                      {/* Action icons */}
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <button className="hover:text-foreground"><Copy className="w-4 h-4" /></button>
                        <button className="hover:text-foreground"><ThumbsUp className="w-4 h-4" /></button>
                        <button className="hover:text-foreground"><ThumbsDown className="w-4 h-4" /></button>
                        <button className="hover:text-foreground"><Share2 className="w-4 h-4" /></button>
                        <button className="hover:text-foreground"><RotateCcw className="w-4 h-4" /></button>
                        <button className="hover:text-foreground"><Plus className="w-4 h-4" /></button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className={`flex gap-1 px-4 py-3 ${isFullScreen ? "max-w-2xl mx-auto" : ""}`}>
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-border px-4 py-3">
              {!hasMessages && (
                <div className={`flex gap-2 overflow-x-auto pb-2 scrollbar-none ${isFullScreen ? "max-w-2xl mx-auto" : ""}`}>
                  {suggestionsInitial.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(s)}
                      className="shrink-0 px-3.5 py-1.5 rounded-full border border-border bg-muted/40 text-xs text-foreground hover:bg-muted transition-colors whitespace-nowrap"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div className={`relative ${isFullScreen ? "max-w-2xl mx-auto" : ""}`}>
                {/* Quick Actions Popup */}
                {showQuickActions && (
                  <div ref={quickActionsRef} className="absolute bottom-full left-0 mb-2 w-56 bg-background border border-border rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-10">
                    {quickActions.map((action, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (action.label === "Attach file") {
                            fileInputRef.current?.click();
                          } else {
                            setMessage(action.prompt);
                          }
                          setShowQuickActions(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-foreground hover:bg-muted/60 transition-colors text-left"
                      >
                        <action.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-2 rounded-full border border-border bg-muted/30 px-3 py-1">
                  <button onClick={() => setShowQuickActions(prev => !prev)} className="shrink-0">
                    <Plus className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${showQuickActions ? "rotate-45" : ""}`} />
                  </button>
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask anything"
                    className="flex-1 h-9 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                  <Mic className="w-5 h-5 text-muted-foreground shrink-0" />
                  <button
                    onClick={() => handleSend()}
                    disabled={!message.trim()}
                    className="w-8 h-8 rounded-full bg-muted flex items-center justify-center disabled:opacity-40"
                  >
                    <Send className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx,.txt"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setMessages((prev) => [...prev, { role: "user", content: `📎 Attached: ${file.name}`, attachment: file.name }]);
                      setIsTyping(true);
                      setTimeout(() => {
                        setIsTyping(false);
                        setMessages((prev) => [
                          ...prev,
                          { role: "assistant", content: `I've received your file "${file.name}". How would you like me to help you with this document?`, suggestions: ["Summarize this document", "Extract key points", "Explain the content"] },
                        ]);
                      }, 1500);
                    }
                    e.target.value = "";
                  }}
                />
              </div>
              <p className={`text-[11px] text-muted-foreground text-center mt-2 ${isFullScreen ? "max-w-2xl mx-auto" : ""}`}>AI can make mistakes. Check important info.</p>
            </div>
          </div>
        </>
      )}

      {/* Floating Button - Draggable */}
      {!isOpen && (
        <div
          onPointerDown={handleBtnPointerDown}
          onPointerMove={btn.onPointerMove}
          onPointerUp={handleBtnPointerUp}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="fixed z-[60] group flex items-center gap-2 bg-white text-foreground shadow-lg transition-shadow duration-500 ease-in-out hover:shadow-xl rounded-full border border-border cursor-grab active:cursor-grabbing touch-none select-none"
          style={{
            left: btn.pos.x,
            top: btn.pos.y,
            padding: isExpanded || isHovered ? "10px 18px 10px 14px" : "0",
            width: isExpanded || isHovered ? "auto" : "52px",
            height: isExpanded || isHovered ? "auto" : "52px",
            justifyContent: "center",
          }}
        >
          <div className={`flex items-center justify-center rounded-full transition-all duration-500 ${isExpanded || isHovered ? "w-8 h-8 bg-primary-foreground/20" : "w-full h-full"}`}>
            <img src={aiLogo} alt="AI" className={`transition-all duration-500 ${isExpanded || isHovered ? "w-5 h-5" : "w-7 h-7"} pointer-events-none`} />
          </div>
          <span
            className="text-sm font-semibold whitespace-nowrap overflow-hidden transition-all duration-500 pointer-events-none"
            style={{
              maxWidth: isExpanded || isHovered ? "120px" : "0px",
              opacity: isExpanded || isHovered ? 1 : 0,
            }}
          >
            Ask AI
          </span>
        </div>
      )}
    </>
  );
};

export default AiChatWidget;
