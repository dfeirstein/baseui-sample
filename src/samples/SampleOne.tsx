import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@base-ui/react/button";
import { Checkbox } from "@base-ui/react/checkbox";
import { Input } from "@base-ui/react/input";
import { Progress } from "@base-ui/react/progress";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Separator } from "@base-ui/react/separator";
import { Slider } from "@base-ui/react/slider";
import { Tabs } from "@base-ui/react/tabs";
import { Toggle } from "@base-ui/react/toggle";

// ═══════════════════════════════════════════════════════════════════════════
// THEME DETECTION HOOK
// ═══════════════════════════════════════════════════════════════════════════

type ThemeVariant = "brutalist" | "cloud-nine" | "synthwave" | "type-specimen";

function useCurrentTheme(): ThemeVariant {
  const [theme, setTheme] = useState<ThemeVariant>("brutalist");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const dataTheme = document.documentElement.getAttribute("data-theme");
      setTheme((dataTheme as ThemeVariant) || "brutalist");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Initial check
    const dataTheme = document.documentElement.getAttribute("data-theme");
    setTheme((dataTheme as ThemeVariant) || "brutalist");

    return () => observer.disconnect();
  }, []);

  return theme;
}

// ═══════════════════════════════════════════════════════════════════════════
// BRUTALIST: DEVELOPER CONSOLE / SYSTEM MONITOR
// ═══════════════════════════════════════════════════════════════════════════

interface LogEntry {
  id: string;
  timestamp: Date;
  level: "info" | "warn" | "error" | "success";
  message: string;
  source: string;
}

const mockLogs: LogEntry[] = [
  {
    id: "1",
    timestamp: new Date(),
    level: "success",
    message: "Build completed in 2.4s",
    source: "vite",
  },
  {
    id: "2",
    timestamp: new Date(Date.now() - 1000),
    level: "info",
    message: "Hot module replacement enabled",
    source: "vite",
  },
  {
    id: "3",
    timestamp: new Date(Date.now() - 2000),
    level: "warn",
    message: "React.StrictMode is enabled",
    source: "react",
  },
  {
    id: "4",
    timestamp: new Date(Date.now() - 3000),
    level: "info",
    message: "Listening on http://localhost:5173",
    source: "server",
  },
  {
    id: "5",
    timestamp: new Date(Date.now() - 5000),
    level: "error",
    message: "Failed to resolve import './missing'",
    source: "vite",
  },
  {
    id: "6",
    timestamp: new Date(Date.now() - 8000),
    level: "info",
    message: "Dependencies pre-bundled: react, react-dom",
    source: "vite",
  },
  {
    id: "7",
    timestamp: new Date(Date.now() - 10000),
    level: "success",
    message: "TypeScript compilation successful",
    source: "tsc",
  },
  {
    id: "8",
    timestamp: new Date(Date.now() - 12000),
    level: "info",
    message: "Detected 35 components",
    source: "base-ui",
  },
];

const systemMetrics = [
  { label: "CPU", value: 42, max: 100, unit: "%" },
  { label: "Memory", value: 6.2, max: 16, unit: "GB" },
  { label: "Network", value: 24, max: 100, unit: "Mbps" },
  { label: "Disk I/O", value: 128, max: 500, unit: "MB/s" },
];

function BrutalistConsole() {
  const [logs, setLogs] = useState(mockLogs);
  const [filter, setFilter] = useState<string>("all");
  const [command, setCommand] = useState("");

  const filteredLogs =
    filter === "all" ? logs : logs.filter((l) => l.level === filter);

  const levelColors = {
    info: "var(--text-muted)",
    warn: "#f59e0b",
    error: "var(--accent-alt)",
    success: "var(--accent-primary)",
  };

  return (
    <div className="sample-brutalist">
      <header className="console-header">
        <div className="console-title">
          <span className="console-icon">⌘</span>
          <h1>SYSTEM_CONSOLE</h1>
          <span className="console-status" data-status="online">
            ● ONLINE
          </span>
        </div>
        <div className="console-metrics">
          {systemMetrics.map((metric) => (
            <div key={metric.label} className="console-metric">
              <span className="metric-label">{metric.label}</span>
              <Progress.Root
                value={(metric.value / metric.max) * 100}
                className="progress-root progress-sm"
              >
                <Progress.Track className="progress-track">
                  <Progress.Indicator className="progress-indicator" />
                </Progress.Track>
              </Progress.Root>
              <span className="metric-value">
                {metric.value}
                {metric.unit}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="console-body">
        <aside className="console-sidebar">
          <nav className="console-nav">
            {["all", "info", "warn", "error", "success"].map((level) => (
              <button
                key={level}
                className="console-nav-item"
                data-active={filter === level}
                onClick={() => setFilter(level)}
              >
                <span
                  className="console-nav-dot"
                  style={{
                    background:
                      level === "all"
                        ? "var(--text-muted)"
                        : levelColors[level as keyof typeof levelColors],
                  }}
                />
                {level.toUpperCase()}
                <span className="console-nav-count">
                  {level === "all"
                    ? logs.length
                    : logs.filter((l) => l.level === level).length}
                </span>
              </button>
            ))}
          </nav>

          <Separator className="console-separator" />

          <div className="console-processes">
            <h3>ACTIVE_PROCESSES</h3>
            {["vite", "tsc", "eslint", "prettier"].map((proc) => (
              <div key={proc} className="console-process">
                <span className="process-indicator" />
                <span className="process-name">{proc}</span>
                <span className="process-pid">
                  PID:{Math.floor(Math.random() * 9000 + 1000)}
                </span>
              </div>
            ))}
          </div>
        </aside>

        <main className="console-main">
          <ScrollArea.Root className="console-logs-scroll">
            <ScrollArea.Viewport className="console-logs-viewport">
              <div className="console-logs">
                <AnimatePresence>
                  {filteredLogs.map((log, i) => (
                    <motion.div
                      key={log.id}
                      className="console-log-entry"
                      data-level={log.level}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <span className="log-time">
                        {log.timestamp.toLocaleTimeString("en-US", {
                          hour12: false,
                        })}
                      </span>
                      <span
                        className="log-level"
                        style={{ color: levelColors[log.level] }}
                      >
                        [{log.level.toUpperCase()}]
                      </span>
                      <span className="log-source">[{log.source}]</span>
                      <span className="log-message">{log.message}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar
              className="scroll-area-scrollbar"
              orientation="vertical"
            >
              <ScrollArea.Thumb className="scroll-area-thumb" />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>

          <div className="console-input-area">
            <span className="console-prompt">❯</span>
            <Input
              className="input console-input"
              placeholder="Enter command..."
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && command) {
                  setLogs([
                    {
                      id: Date.now().toString(),
                      timestamp: new Date(),
                      level: "info",
                      message: `$ ${command}`,
                      source: "user",
                    },
                    ...logs,
                  ]);
                  setCommand("");
                }
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CLOUD NINE: WELLNESS & MEDITATION APP
// ═══════════════════════════════════════════════════════════════════════════

interface MeditationSession {
  id: string;
  title: string;
  duration: number;
  category: string;
  instructor: string;
  image: string;
}

const meditationSessions: MeditationSession[] = [
  {
    id: "1",
    title: "Morning Calm",
    duration: 10,
    category: "Mindfulness",
    instructor: "Emma",
    image: "🌅",
  },
  {
    id: "2",
    title: "Deep Sleep",
    duration: 20,
    category: "Sleep",
    instructor: "James",
    image: "🌙",
  },
  {
    id: "3",
    title: "Stress Relief",
    duration: 15,
    category: "Anxiety",
    instructor: "Sofia",
    image: "🍃",
  },
  {
    id: "4",
    title: "Focus Flow",
    duration: 25,
    category: "Focus",
    instructor: "Alex",
    image: "✨",
  },
  {
    id: "5",
    title: "Body Scan",
    duration: 30,
    category: "Relaxation",
    instructor: "Maya",
    image: "🧘",
  },
  {
    id: "6",
    title: "Gratitude",
    duration: 8,
    category: "Mindfulness",
    instructor: "Leo",
    image: "💜",
  },
];

const dailyGoals = [
  { id: "1", title: "Morning meditation", completed: true },
  { id: "2", title: "Drink 8 glasses of water", completed: false },
  { id: "3", title: "10 minute walk", completed: true },
  { id: "4", title: "Evening reflection", completed: false },
];

function CloudNineWellness() {
  const [selectedSession, setSelectedSession] =
    useState<MeditationSession | null>(null);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">(
    "inhale",
  );
  const [goals, setGoals] = useState(dailyGoals);
  const [moodValue, setMoodValue] = useState(70);

  useEffect(() => {
    const phases: Array<"inhale" | "hold" | "exhale"> = [
      "inhale",
      "hold",
      "exhale",
    ];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % 3;
      setBreathPhase(phases[index]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const toggleGoal = (id: string) => {
    setGoals(
      goals.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)),
    );
  };

  return (
    <div className="sample-cloud">
      <header className="wellness-header">
        <div className="wellness-greeting">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Good morning, friend
          </motion.h1>
          <p>How are you feeling today?</p>
        </div>
        <div className="wellness-streak">
          <span className="streak-icon">🔥</span>
          <span className="streak-count">12 day streak</span>
        </div>
      </header>

      <div className="wellness-body">
        <section className="wellness-breathe">
          <motion.div
            className="breathe-circle"
            animate={{
              scale:
                breathPhase === "inhale"
                  ? 1.3
                  : breathPhase === "hold"
                    ? 1.3
                    : 1,
            }}
            transition={{ duration: 4, ease: "easeInOut" }}
          >
            <span className="breathe-text">{breathPhase}</span>
          </motion.div>
          <p className="breathe-instruction">
            {breathPhase === "inhale" && "Breathe in slowly..."}
            {breathPhase === "hold" && "Hold gently..."}
            {breathPhase === "exhale" && "Release softly..."}
          </p>
        </section>

        <section className="wellness-mood">
          <h2>How's your mood?</h2>
          <div className="mood-slider-container">
            <span className="mood-emoji">😔</span>
            <Slider.Root
              value={moodValue}
              onValueChange={(v) => setMoodValue(v as number)}
              className="slider-root mood-slider"
            >
              <Slider.Control className="slider-control">
                <Slider.Track className="slider-track mood-track">
                  <Slider.Indicator className="slider-indicator mood-indicator" />
                  <Slider.Thumb className="slider-thumb mood-thumb" />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
            <span className="mood-emoji">😊</span>
          </div>
        </section>

        <section className="wellness-goals">
          <h2>Daily intentions</h2>
          <div className="goals-list">
            {goals.map((goal) => (
              <motion.label
                key={goal.id}
                className="goal-item"
                data-completed={goal.completed}
                whileHover={{ x: 4 }}
              >
                <Checkbox.Root
                  className="checkbox-root checkbox-cloud"
                  checked={goal.completed}
                  onCheckedChange={() => toggleGoal(goal.id)}
                >
                  <Checkbox.Indicator className="checkbox-indicator">
                    <svg viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Checkbox.Indicator>
                </Checkbox.Root>
                <span className="goal-text">{goal.title}</span>
              </motion.label>
            ))}
          </div>
          <div className="goals-progress">
            <Progress.Root
              value={
                (goals.filter((g) => g.completed).length / goals.length) * 100
              }
              className="progress-root"
            >
              <Progress.Track className="progress-track progress-cloud">
                <Progress.Indicator className="progress-indicator" />
              </Progress.Track>
            </Progress.Root>
            <span className="goals-count">
              {goals.filter((g) => g.completed).length}/{goals.length} complete
            </span>
          </div>
        </section>

        <section className="wellness-sessions">
          <h2>Recommended for you</h2>
          <ScrollArea.Root className="sessions-scroll">
            <ScrollArea.Viewport className="sessions-viewport">
              <div className="sessions-grid">
                {meditationSessions.map((session, i) => (
                  <motion.button
                    key={session.id}
                    className="session-card"
                    data-selected={selectedSession?.id === session.id}
                    onClick={() => setSelectedSession(session)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    <span className="session-image">{session.image}</span>
                    <h3 className="session-title">{session.title}</h3>
                    <p className="session-meta">
                      {session.duration} min · {session.category}
                    </p>
                    <p className="session-instructor">
                      with {session.instructor}
                    </p>
                  </motion.button>
                ))}
              </div>
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>
      </div>

      <AnimatePresence>
        {selectedSession && (
          <motion.div
            className="session-player"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
          >
            <div className="player-content">
              <span className="player-image">{selectedSession.image}</span>
              <div className="player-info">
                <h3>{selectedSession.title}</h3>
                <p>
                  {selectedSession.duration} min with{" "}
                  {selectedSession.instructor}
                </p>
              </div>
              <Button className="btn btn-primary player-btn">Begin</Button>
              <Button
                className="btn btn-ghost"
                onClick={() => setSelectedSession(null)}
              >
                ✕
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SYNTHWAVE: MUSIC PLAYER / AUDIO APP
// ═══════════════════════════════════════════════════════════════════════════

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  bpm: number;
}

const playlist: Track[] = [
  {
    id: "1",
    title: "Neon Dreams",
    artist: "Midnight Runner",
    album: "Digital Horizons",
    duration: "4:32",
    bpm: 118,
  },
  {
    id: "2",
    title: "Retrograde",
    artist: "Synthex",
    album: "Chrome Future",
    duration: "5:17",
    bpm: 124,
  },
  {
    id: "3",
    title: "Electric Sunset",
    artist: "Laser Highway",
    album: "Night Drive",
    duration: "3:58",
    bpm: 110,
  },
  {
    id: "4",
    title: "Cybernetic Love",
    artist: "FM-84",
    album: "Atlas",
    duration: "4:45",
    bpm: 108,
  },
  {
    id: "5",
    title: "Outrun",
    artist: "Kavinsky",
    album: "OutRun",
    duration: "5:22",
    bpm: 128,
  },
  {
    id: "6",
    title: "Turbo Killer",
    artist: "Carpenter Brut",
    album: "Trilogy",
    duration: "4:08",
    bpm: 130,
  },
  {
    id: "7",
    title: "Tech Noir",
    artist: "Gunship",
    album: "GUNSHIP",
    duration: "6:12",
    bpm: 116,
  },
  {
    id: "8",
    title: "A Real Hero",
    artist: "College",
    album: "Drive OST",
    duration: "4:26",
    bpm: 100,
  },
];

function SynthwavePlayer() {
  const [currentTrack, setCurrentTrack] = useState(playlist[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState(75);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const visualizerBars = Array.from({ length: 32 }, (_, i) => ({
    height: Math.random() * 100,
    delay: i * 0.02,
  }));

  return (
    <div className="sample-synthwave">
      <div className="synth-visualizer">
        {visualizerBars.map((bar, i) => (
          <motion.div
            key={i}
            className="visualizer-bar"
            animate={{
              height: isPlaying ? `${20 + Math.random() * 80}%` : "20%",
            }}
            transition={{
              duration: 0.15,
              repeat: isPlaying ? Infinity : 0,
              repeatType: "reverse",
              delay: bar.delay,
            }}
          />
        ))}
      </div>

      <div className="synth-grid-overlay" />

      <header className="synth-header">
        <div className="synth-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">NEON.FM</span>
        </div>
        <Tabs.Root defaultValue="library" className="synth-tabs">
          <Tabs.List className="tabs-list">
            <Tabs.Tab value="library" className="tabs-tab">
              Library
            </Tabs.Tab>
            <Tabs.Tab value="discover" className="tabs-tab">
              Discover
            </Tabs.Tab>
            <Tabs.Tab value="radio" className="tabs-tab">
              Radio
            </Tabs.Tab>
            <Tabs.Indicator className="tabs-indicator synth-indicator" />
          </Tabs.List>
        </Tabs.Root>
      </header>

      <div className="synth-body">
        <aside className="synth-sidebar">
          <div className="synth-now-playing">
            <motion.div
              className="album-art"
              animate={{
                rotateY: isPlaying ? [0, 360] : 0,
                boxShadow: isPlaying
                  ? [
                      "0 0 30px var(--accent-primary)",
                      "0 0 60px var(--accent-alt)",
                      "0 0 30px var(--accent-primary)",
                    ]
                  : "0 0 30px var(--accent-primary)",
              }}
              transition={{
                rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
                boxShadow: { duration: 2, repeat: Infinity },
              }}
            >
              <div className="album-inner">
                <span className="album-icon">◈</span>
              </div>
            </motion.div>
            <h2 className="track-title">{currentTrack.title}</h2>
            <p className="track-artist">{currentTrack.artist}</p>
            <p className="track-album">{currentTrack.album}</p>
            <div className="track-bpm">
              <span className="bpm-label">BPM</span>
              <span className="bpm-value">{currentTrack.bpm}</span>
            </div>
          </div>
        </aside>

        <main className="synth-main">
          <div className="playlist-header">
            <h2>PLAYLIST</h2>
            <span className="track-count">{playlist.length} TRACKS</span>
          </div>

          <ScrollArea.Root className="playlist-scroll">
            <ScrollArea.Viewport className="playlist-viewport">
              <div className="playlist-tracks">
                {playlist.map((track, i) => (
                  <motion.button
                    key={track.id}
                    className="track-row"
                    data-active={currentTrack.id === track.id}
                    onClick={() => {
                      setCurrentTrack(track);
                      setIsPlaying(true);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{
                      x: 8,
                      backgroundColor: "rgba(255, 42, 109, 0.1)",
                    }}
                  >
                    <span className="track-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="track-info">
                      <span className="track-name">{track.title}</span>
                      <span className="track-meta">
                        {track.artist} · {track.album}
                      </span>
                    </div>
                    <span className="track-bpm-small">{track.bpm}</span>
                    <span className="track-duration">{track.duration}</span>
                  </motion.button>
                ))}
              </div>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar
              className="scroll-area-scrollbar synth-scrollbar"
              orientation="vertical"
            >
              <ScrollArea.Thumb className="scroll-area-thumb" />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
        </main>
      </div>

      <footer className="synth-player">
        <div className="player-progress">
          <span className="progress-time">1:34</span>
          <Slider.Root
            value={progress}
            onValueChange={(v) => setProgress(v as number)}
            className="slider-root synth-progress"
          >
            <Slider.Control className="slider-control">
              <Slider.Track className="slider-track">
                <Slider.Indicator className="slider-indicator synth-track-indicator" />
                <Slider.Thumb className="slider-thumb synth-thumb" />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
          <span className="progress-time">{currentTrack.duration}</span>
        </div>

        <div className="player-controls">
          <Toggle
            className="toggle-item synth-toggle"
            pressed={shuffle}
            onPressedChange={setShuffle}
            aria-label="Shuffle"
          >
            ⤮
          </Toggle>
          <Button className="btn btn-ghost synth-control">⏮</Button>
          <Button
            className="btn synth-play"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? "⏸" : "▶"}
          </Button>
          <Button className="btn btn-ghost synth-control">⏭</Button>
          <Toggle
            className="toggle-item synth-toggle"
            pressed={repeat}
            onPressedChange={setRepeat}
            aria-label="Repeat"
          >
            ↻
          </Toggle>
        </div>

        <div className="player-volume">
          <span className="volume-icon">🔊</span>
          <Slider.Root
            value={volume}
            onValueChange={(v) => setVolume(v as number)}
            className="slider-root volume-slider"
          >
            <Slider.Control className="slider-control">
              <Slider.Track className="slider-track">
                <Slider.Indicator className="slider-indicator" />
                <Slider.Thumb className="slider-thumb synth-thumb" />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPE SPECIMEN: EDITORIAL / MAGAZINE READER
// ═══════════════════════════════════════════════════════════════════════════

interface Article {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  category: string;
  readTime: number;
  featured: boolean;
  excerpt: string;
}

const articles: Article[] = [
  {
    id: "1",
    title: "The Future of Typography in Digital Interfaces",
    subtitle:
      "How variable fonts and CSS are reshaping the way we read on screens",
    author: "Alexandra Kovács",
    date: "January 2025",
    category: "Typography",
    readTime: 12,
    featured: true,
    excerpt:
      "Typography has always been the invisible art of language. In the digital age, we're witnessing a renaissance that challenges centuries of tradition while honoring its core principles.",
  },
  {
    id: "2",
    title: "Minimalism's Second Wave",
    subtitle: "Beyond the white cube: a new generation redefines restraint",
    author: "Marcus Chen",
    date: "January 2025",
    category: "Design",
    readTime: 8,
    featured: false,
    excerpt:
      "The first wave gave us clean lines and neutral palettes. The second wave asks: what happens when minimalism learns to breathe?",
  },
  {
    id: "3",
    title: "The Quiet Revolution of Headless Design",
    subtitle: "Why separating form from function changes everything",
    author: "Elena Martínez",
    date: "December 2024",
    category: "Technology",
    readTime: 15,
    featured: false,
    excerpt:
      "Component libraries promised reusability. Headless components delivered freedom. Here's what the shift means for designers and developers alike.",
  },
  {
    id: "4",
    title: "Color Theory in the Age of Dark Mode",
    subtitle: "Rethinking contrast, vibrancy, and accessibility after sunset",
    author: "James Wright",
    date: "December 2024",
    category: "Color",
    readTime: 10,
    featured: false,
    excerpt:
      "When the lights go down, everything changes. Our understanding of color must evolve to meet users where they are—in the dark.",
  },
];

function TypeSpecimenMagazine() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [fontSize, setFontSize] = useState(18);

  const featuredArticle = articles.find((a) => a.featured);
  const regularArticles = articles.filter((a) => !a.featured);

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id],
    );
  };

  return (
    <div className="sample-editorial">
      <header className="editorial-header">
        <div className="editorial-masthead">
          <h1 className="masthead-title">SPECIMEN</h1>
          <p className="masthead-tagline">A journal of design & typography</p>
        </div>
        <nav className="editorial-nav">
          {["Typography", "Design", "Technology", "Color", "Archive"].map(
            (item) => (
              <button key={item} className="nav-item">
                {item}
              </button>
            ),
          )}
        </nav>
        <div className="editorial-date">Issue №47 — January 2025</div>
      </header>

      <Separator className="editorial-rule" />

      <main className="editorial-body">
        {featuredArticle && (
          <article
            className="featured-article"
            onClick={() => setSelectedArticle(featuredArticle)}
          >
            <span className="article-category">{featuredArticle.category}</span>
            <h2 className="featured-title">{featuredArticle.title}</h2>
            <p className="featured-subtitle">{featuredArticle.subtitle}</p>
            <div className="featured-meta">
              <span className="article-author">
                By {featuredArticle.author}
              </span>
              <span className="meta-sep">·</span>
              <span className="article-date">{featuredArticle.date}</span>
              <span className="meta-sep">·</span>
              <span className="article-time">
                {featuredArticle.readTime} min read
              </span>
            </div>
            <p className="featured-excerpt">{featuredArticle.excerpt}</p>
            <button className="read-more">Continue Reading →</button>
          </article>
        )}

        <Separator className="editorial-rule" />

        <section className="articles-grid">
          {regularArticles.map((article, i) => (
            <motion.article
              key={article.id}
              className="article-card"
              onClick={() => setSelectedArticle(article)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="article-card-header">
                <span className="article-category">{article.category}</span>
                <button
                  className="bookmark-btn"
                  data-active={bookmarked.includes(article.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(article.id);
                  }}
                >
                  {bookmarked.includes(article.id) ? "★" : "☆"}
                </button>
              </div>
              <h3 className="article-title">{article.title}</h3>
              <p className="article-subtitle">{article.subtitle}</p>
              <div className="article-meta">
                <span>{article.author}</span>
                <span className="meta-sep">·</span>
                <span>{article.readTime} min</span>
              </div>
            </motion.article>
          ))}
        </section>
      </main>

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            className="article-reader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="reader-content"
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
            >
              <header className="reader-header">
                <Button
                  className="btn btn-ghost"
                  onClick={() => setSelectedArticle(null)}
                >
                  ← Back
                </Button>
                <div className="reader-controls">
                  <span className="font-size-label">Aa</span>
                  <Slider.Root
                    value={fontSize}
                    min={14}
                    max={24}
                    onValueChange={(v) => setFontSize(v as number)}
                    className="slider-root font-slider"
                  >
                    <Slider.Control className="slider-control">
                      <Slider.Track className="slider-track">
                        <Slider.Indicator className="slider-indicator" />
                        <Slider.Thumb className="slider-thumb" />
                      </Slider.Track>
                    </Slider.Control>
                  </Slider.Root>
                </div>
              </header>

              <ScrollArea.Root className="reader-scroll">
                <ScrollArea.Viewport className="reader-viewport">
                  <article
                    className="reader-article"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <span className="article-category">
                      {selectedArticle.category}
                    </span>
                    <h1 className="reader-title">{selectedArticle.title}</h1>
                    <p className="reader-subtitle">
                      {selectedArticle.subtitle}
                    </p>
                    <div className="reader-meta">
                      <span>By {selectedArticle.author}</span>
                      <span className="meta-sep">·</span>
                      <span>{selectedArticle.date}</span>
                      <span className="meta-sep">·</span>
                      <span>{selectedArticle.readTime} min read</span>
                    </div>
                    <Separator className="editorial-rule" />
                    <div className="reader-body">
                      <p className="drop-cap">{selectedArticle.excerpt}</p>
                      <p>
                        The evolution of digital typography represents one of
                        the most significant shifts in how we consume written
                        content. From the early days of bitmap fonts to today's
                        sophisticated variable fonts, each advancement has
                        brought us closer to the ideal of screen-native reading
                        experiences.
                      </p>
                      <p>
                        Consider the humble letter 'a'. In print, it exists as a
                        fixed form, carefully crafted by a type designer for a
                        specific size and weight. On screen, that same letter
                        must adapt to countless contexts—from a 10-pixel caption
                        to a 200-pixel headline, from a low-resolution mobile
                        display to a 5K retina monitor.
                      </p>
                      <h2>The Variable Revolution</h2>
                      <p>
                        Variable fonts solve this challenge elegantly. Instead
                        of shipping dozens of font files for different weights
                        and widths, a single file contains the entire design
                        space. The browser—or application—can interpolate
                        between any point in that space, creating precisely the
                        right variant for each context.
                      </p>
                      <p>
                        This isn't merely a technical convenience. It
                        fundamentally changes the relationship between designer
                        and text. Typography becomes responsive in the truest
                        sense, adapting not just to viewport width but to
                        reading context, user preference, and ambient
                        conditions.
                      </p>
                    </div>
                  </article>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar
                  className="scroll-area-scrollbar"
                  orientation="vertical"
                >
                  <ScrollArea.Thumb className="scroll-area-thumb" />
                </ScrollArea.Scrollbar>
              </ScrollArea.Root>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="editorial-footer">
        <Separator className="editorial-rule" />
        <div className="footer-content">
          <span className="footer-logo">SPECIMEN</span>
          <span className="footer-copy">© 2025 — A Base UI Showcase</span>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN EXPORT: RENDERS BASED ON CURRENT THEME
// ═══════════════════════════════════════════════════════════════════════════

export default function SampleOne() {
  const theme = useCurrentTheme();

  return (
    <div className="sample-container sample-one">
      <AnimatePresence mode="wait">
        {theme === "brutalist" && (
          <motion.div
            key="brutalist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BrutalistConsole />
          </motion.div>
        )}
        {theme === "cloud-nine" && (
          <motion.div
            key="cloud"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CloudNineWellness />
          </motion.div>
        )}
        {theme === "synthwave" && (
          <motion.div
            key="synthwave"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SynthwavePlayer />
          </motion.div>
        )}
        {theme === "type-specimen" && (
          <motion.div
            key="editorial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TypeSpecimenMagazine />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
