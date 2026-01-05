import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@base-ui/react/button";
import { Input } from "@base-ui/react/input";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Separator } from "@base-ui/react/separator";
import { Tabs } from "@base-ui/react/tabs";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";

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
    const dataTheme = document.documentElement.getAttribute("data-theme");
    setTheme((dataTheme as ThemeVariant) || "brutalist");

    return () => observer.disconnect();
  }, []);

  return theme;
}

// ═══════════════════════════════════════════════════════════════════════════
// BRUTALIST: AI CODE ASSISTANT / TERMINAL CHAT
// ═══════════════════════════════════════════════════════════════════════════

interface CodeMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  codeBlock?: { language: string; code: string };
  thinking?: boolean;
}

const codeConversation: CodeMessage[] = [
  {
    id: "1",
    role: "system",
    content: "SESSION_INITIALIZED // Claude Code Assistant v4.5",
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: "2",
    role: "user",
    content: "How do I create a custom hook for detecting the current theme?",
    timestamp: new Date(Date.now() - 55000),
  },
  {
    id: "3",
    role: "assistant",
    content: "Here's a React hook that observes data-theme attribute changes:",
    timestamp: new Date(Date.now() - 50000),
    codeBlock: {
      language: "typescript",
      code: `function useCurrentTheme() {
  const [theme, setTheme] = useState("brutalist");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const dataTheme = document.documentElement
        .getAttribute("data-theme");
      setTheme(dataTheme || "brutalist");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    return () => observer.disconnect();
  }, []);

  return theme;
}`,
    },
  },
  {
    id: "4",
    role: "user",
    content: "Can you add TypeScript types?",
    timestamp: new Date(Date.now() - 30000),
  },
  {
    id: "5",
    role: "assistant",
    content: "Updated with strict typing:",
    timestamp: new Date(Date.now() - 25000),
    codeBlock: {
      language: "typescript",
      code: `type Theme = "brutalist" | "cloud-nine" | "synthwave" | "type-specimen";

function useCurrentTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("brutalist");
  // ... rest of implementation
  return theme;
}`,
    },
  },
];

function BrutalistCodeChat() {
  const [messages, setMessages] = useState(codeConversation);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: CodeMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const assistantMsg: CodeMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Processing request...",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="sample-brutalist chat-brutalist">
      <header className="code-chat-header">
        <div className="chat-title">
          <span className="chat-icon">⌘</span>
          <h1>CLAUDE_CODE</h1>
          <span className="chat-version">v4.5</span>
        </div>
        <div className="chat-status">
          <span className="status-dot" />
          <span>CONNECTED</span>
        </div>
      </header>

      <div className="code-chat-toolbar">
        <ToggleGroup defaultValue={["context"]} className="toggle-group">
          <Toggle value="context" className="toggle-item">
            Context
          </Toggle>
          <Toggle value="files" className="toggle-item">
            Files
          </Toggle>
          <Toggle value="terminal" className="toggle-item">
            Terminal
          </Toggle>
        </ToggleGroup>
        <div className="toolbar-actions">
          <Button className="btn btn-ghost btn-sm">Clear</Button>
          <Button className="btn btn-ghost btn-sm">Export</Button>
        </div>
      </div>

      <ScrollArea.Root className="code-chat-scroll">
        <ScrollArea.Viewport className="code-chat-viewport" ref={scrollRef}>
          <div className="code-messages">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                className={`code-message code-message-${msg.role}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="message-header">
                  <span className="message-role">
                    {msg.role === "user"
                      ? "USER"
                      : msg.role === "assistant"
                        ? "CLAUDE"
                        : "SYS"}
                  </span>
                  <span className="message-time">
                    {msg.timestamp.toLocaleTimeString("en-US", {
                      hour12: false,
                    })}
                  </span>
                </div>
                <div className="message-content">{msg.content}</div>
                {msg.codeBlock && (
                  <div className="code-block">
                    <div className="code-block-header">
                      <span className="code-lang">
                        {msg.codeBlock.language}
                      </span>
                      <Button className="btn btn-ghost btn-xs">Copy</Button>
                    </div>
                    <pre className="code-pre">
                      <code>{msg.codeBlock.code}</code>
                    </pre>
                  </div>
                )}
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                className="code-message code-message-assistant"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          className="scroll-area-scrollbar"
          orientation="vertical"
        >
          <ScrollArea.Thumb className="scroll-area-thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>

      <div className="code-chat-input">
        <span className="input-prompt">❯</span>
        <Input
          className="input code-input"
          placeholder="Ask about code..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <Button className="btn btn-primary" onClick={sendMessage}>
          SEND
        </Button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CLOUD NINE: GRATITUDE JOURNAL / REFLECTION APP
// ═══════════════════════════════════════════════════════════════════════════

interface JournalEntry {
  id: string;
  date: Date;
  mood: number;
  gratitude: string[];
  reflection: string;
}

const journalEntries: JournalEntry[] = [
  {
    id: "1",
    date: new Date(),
    mood: 85,
    gratitude: [
      "Morning sunshine through the window",
      "A warm cup of tea",
      "Kind message from a friend",
    ],
    reflection:
      "Today I'm choosing to focus on the small moments of joy. The morning light felt especially beautiful.",
  },
  {
    id: "2",
    date: new Date(Date.now() - 86400000),
    mood: 70,
    gratitude: ["Productive work session", "Delicious lunch", "Evening walk"],
    reflection:
      "Felt a bit overwhelmed but managed to stay centered through breathing exercises.",
  },
];

const journalPrompts = [
  "What made you smile today?",
  "What are you grateful for right now?",
  "What's one thing you're proud of?",
  "Who made a positive impact on your day?",
];

function CloudNineJournal() {
  const [entries] = useState(journalEntries);
  const [currentPrompt] = useState(
    journalPrompts[Math.floor(Math.random() * journalPrompts.length)],
  );
  const [newGratitude, setNewGratitude] = useState("");
  const [gratitudeList, setGratitudeList] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");

  const addGratitude = () => {
    if (newGratitude.trim()) {
      setGratitudeList([...gratitudeList, newGratitude.trim()]);
      setNewGratitude("");
    }
  };

  return (
    <div className="sample-cloud journal-cloud">
      <header className="journal-header">
        <motion.div
          className="journal-date"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="date-day">
            {new Date().toLocaleDateString("en-US", { weekday: "long" })}
          </span>
          <span className="date-full">
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </motion.div>
        <div className="journal-streak">
          <span className="streak-flame">✨</span>
          <span>7 day streak</span>
        </div>
      </header>

      <div className="journal-hero">
        <img
          src="/images/meditation-hero.png"
          alt="Meditation"
          className="journal-hero-image"
        />
        <div className="journal-hero-overlay">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {currentPrompt}
          </motion.h1>
        </div>
      </div>

      <div className="journal-body">
        <section className="journal-section gratitude-section">
          <h2>Today's gratitude</h2>
          <div className="gratitude-input-row">
            <Input
              className="input gratitude-input"
              placeholder="I'm grateful for..."
              value={newGratitude}
              onChange={(e) => setNewGratitude(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addGratitude()}
            />
            <Button className="btn btn-primary" onClick={addGratitude}>
              +
            </Button>
          </div>
          <AnimatePresence>
            {gratitudeList.map((item, i) => (
              <motion.div
                key={i}
                className="gratitude-item"
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, x: 20 }}
              >
                <span className="gratitude-icon">💜</span>
                <span>{item}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {gratitudeList.length === 0 && (
            <p className="gratitude-empty">
              Add something you're grateful for today...
            </p>
          )}
        </section>

        <section className="journal-section reflection-section">
          <h2>Reflection</h2>
          <textarea
            className="reflection-textarea"
            placeholder="How are you feeling? What's on your mind?"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={4}
          />
        </section>

        <Separator className="journal-separator" />

        <section className="journal-section past-entries">
          <h2>Recent entries</h2>
          <ScrollArea.Root className="entries-scroll">
            <ScrollArea.Viewport className="entries-viewport">
              {entries.map((entry) => (
                <motion.div
                  key={entry.id}
                  className="past-entry"
                  whileHover={{ x: 4 }}
                >
                  <div className="entry-header">
                    <span className="entry-date">
                      {entry.date.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="entry-mood">
                      {entry.mood >= 80 ? "😊" : entry.mood >= 60 ? "🙂" : "😌"}{" "}
                      {entry.mood}%
                    </span>
                  </div>
                  <p className="entry-preview">
                    {entry.reflection.slice(0, 80)}...
                  </p>
                  <div className="entry-gratitude-count">
                    💜 {entry.gratitude.length} gratitudes
                  </div>
                </motion.div>
              ))}
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>
      </div>

      <footer className="journal-footer">
        <Button className="btn btn-primary btn-lg journal-save">
          Save today's entry
        </Button>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SYNTHWAVE: RETRO SOCIAL FEED / ARCADE CHAT
// ═══════════════════════════════════════════════════════════════════════════

interface SynthPost {
  id: string;
  username: string;
  handle: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  reposts: number;
  comments: number;
  timestamp: Date;
  verified?: boolean;
}

const synthPosts: SynthPost[] = [
  {
    id: "1",
    username: "NeonRider",
    handle: "@neon_rider_85",
    avatar: "🎮",
    content:
      "Just dropped a new synthwave mix 🔥 CHROMATIC DREAMS is out now. Link in bio. #synthwave #retrowave #outrun",
    image: "/images/synth-album-1.png",
    likes: 2847,
    reposts: 423,
    comments: 89,
    timestamp: new Date(Date.now() - 3600000),
    verified: true,
  },
  {
    id: "2",
    username: "LaserGrid",
    handle: "@laser_grid",
    avatar: "⚡",
    content:
      "The sunset tonight gave me major outrun vibes 🌅 Who else sees the grid when they close their eyes?",
    likes: 1256,
    reposts: 187,
    comments: 45,
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    id: "3",
    username: "CyberDreamer",
    handle: "@cyber_dream_xx",
    avatar: "🌙",
    content:
      "Working on something special... teaser dropping at midnight 👀✨ #newmusic #synthwave",
    likes: 892,
    reposts: 134,
    comments: 67,
    timestamp: new Date(Date.now() - 14400000),
    verified: true,
  },
  {
    id: "4",
    username: "RetroWave",
    handle: "@retro_wav",
    avatar: "🎹",
    content:
      "PSA: The Kavinsky concert was UNREAL. If you get the chance to see him live, DO IT. My ears are still ringing (in a good way)",
    likes: 3421,
    reposts: 567,
    comments: 123,
    timestamp: new Date(Date.now() - 28800000),
  },
];

function SynthwaveSocial() {
  const [posts, setPosts] = useState(synthPosts);
  const [newPost, setNewPost] = useState("");
  const [activeTab, setActiveTab] = useState("feed");

  const toggleLike = (id: string) => {
    setPosts(
      posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)),
    );
  };

  const formatCount = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  const formatTime = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000);
    if (hours < 1) return "now";
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  };

  return (
    <div className="sample-synthwave social-synth">
      <div className="synth-social-bg" />

      <header className="social-header">
        <div className="social-logo">
          <span className="logo-glyph">◈</span>
          <span className="logo-text">NEON.SOCIAL</span>
        </div>
        <div className="social-user">
          <span className="user-xp">LVL 42</span>
          <span className="user-avatar">🎮</span>
        </div>
      </header>

      <Tabs.Root
        value={activeTab}
        onValueChange={setActiveTab}
        className="social-tabs"
      >
        <Tabs.List className="tabs-list synth-tabs-list">
          <Tabs.Tab value="feed" className="tabs-tab">
            FEED
          </Tabs.Tab>
          <Tabs.Tab value="trending" className="tabs-tab">
            TRENDING
          </Tabs.Tab>
          <Tabs.Tab value="arcade" className="tabs-tab">
            ARCADE
          </Tabs.Tab>
          <Tabs.Indicator className="tabs-indicator synth-indicator" />
        </Tabs.List>
      </Tabs.Root>

      <div className="social-compose">
        <Input
          className="input synth-input"
          placeholder="Share something rad..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <Button className="btn synth-post-btn">POST</Button>
      </div>

      <ScrollArea.Root className="social-feed-scroll">
        <ScrollArea.Viewport className="social-feed-viewport">
          <div className="social-feed">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                className="synth-post"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="post-avatar">{post.avatar}</div>
                <div className="post-content">
                  <div className="post-header">
                    <span className="post-username">
                      {post.username}
                      {post.verified && (
                        <span className="verified-badge">✓</span>
                      )}
                    </span>
                    <span className="post-handle">{post.handle}</span>
                    <span className="post-time">
                      {formatTime(post.timestamp)}
                    </span>
                  </div>
                  <p className="post-text">{post.content}</p>
                  {post.image && (
                    <motion.div
                      className="post-image"
                      whileHover={{ scale: 1.02 }}
                    >
                      <img src={post.image} alt="Post" />
                    </motion.div>
                  )}
                  <div className="post-actions">
                    <button
                      className="post-action"
                      onClick={() => toggleLike(post.id)}
                    >
                      <span className="action-icon">♥</span>
                      <span className="action-count">
                        {formatCount(post.likes)}
                      </span>
                    </button>
                    <button className="post-action">
                      <span className="action-icon">↻</span>
                      <span className="action-count">
                        {formatCount(post.reposts)}
                      </span>
                    </button>
                    <button className="post-action">
                      <span className="action-icon">💬</span>
                      <span className="action-count">
                        {formatCount(post.comments)}
                      </span>
                    </button>
                    <button className="post-action">
                      <span className="action-icon">⬆</span>
                    </button>
                  </div>
                </div>
              </motion.article>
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
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPE SPECIMEN: NEWSLETTER / EDITORIAL SUBSCRIPTION
// ═══════════════════════════════════════════════════════════════════════════

interface Newsletter {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: number;
  excerpt: string;
  category: string;
}

const newsletters: Newsletter[] = [
  {
    id: "1",
    title: "On the Art of Restraint",
    subtitle:
      "Why the most powerful design decisions are often what you leave out",
    author: "Helena Voss",
    date: "January 4, 2025",
    readTime: 8,
    excerpt:
      "In an era of infinite possibilities, the designer's most valuable skill may be knowing when to stop. This week, we explore the philosophy of restraint and its application across typography, layout, and interaction design.",
    category: "Design Philosophy",
  },
  {
    id: "2",
    title: "The Variable Font Revolution",
    subtitle:
      "How a single file changed everything we knew about digital typography",
    author: "Marcus Webb",
    date: "January 2, 2025",
    readTime: 12,
    excerpt:
      "Variable fonts promised to solve the web's typography problem. Five years later, we examine whether they delivered—and what the future holds for responsive type.",
    category: "Typography",
  },
  {
    id: "3",
    title: "Designing for Silence",
    subtitle: "The rise of calm technology in an attention-depleted world",
    author: "Ana Petrova",
    date: "December 30, 2024",
    readTime: 10,
    excerpt:
      "As our devices grow louder, a counter-movement emerges. We profile designers building products that whisper rather than shout.",
    category: "Technology",
  },
];

function TypeSpecimenNewsletter() {
  const [selectedNewsletter, setSelectedNewsletter] =
    useState<Newsletter | null>(null);
  const [email, setEmail] = useState("");

  return (
    <div className="sample-editorial newsletter-editorial">
      <header className="newsletter-header">
        <div className="newsletter-masthead">
          <h1>THE WEEKLY SPECIMEN</h1>
          <p className="masthead-sub">Essays on design, typography & craft</p>
        </div>
        <div className="newsletter-meta">
          <span>Est. 2019</span>
          <Separator orientation="vertical" className="meta-sep" />
          <span>47,000 subscribers</span>
        </div>
      </header>

      <Separator className="editorial-rule thick" />

      <section className="newsletter-subscribe">
        <div className="subscribe-content">
          <h2>Join the conversation</h2>
          <p>
            Weekly essays delivered every Saturday morning. No spam, unsubscribe
            anytime.
          </p>
        </div>
        <div className="subscribe-form">
          <Input
            className="input subscribe-input"
            placeholder="your@email.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button className="btn btn-primary subscribe-btn">Subscribe</Button>
        </div>
      </section>

      <Separator className="editorial-rule" />

      <section className="newsletter-archive">
        <h2 className="archive-title">Recent Issues</h2>

        <div className="newsletter-list">
          {newsletters.map((nl, i) => (
            <motion.article
              key={nl.id}
              className="newsletter-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedNewsletter(nl)}
            >
              <div className="newsletter-item-meta">
                <span className="item-category">{nl.category}</span>
                <span className="item-date">{nl.date}</span>
              </div>
              <h3 className="item-title">{nl.title}</h3>
              <p className="item-subtitle">{nl.subtitle}</p>
              <div className="item-footer">
                <span className="item-author">By {nl.author}</span>
                <span className="item-read-time">{nl.readTime} min read</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedNewsletter && (
          <motion.div
            className="newsletter-reader-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNewsletter(null)}
          >
            <motion.article
              className="newsletter-reader"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="reader-header">
                <Button
                  className="btn btn-ghost"
                  onClick={() => setSelectedNewsletter(null)}
                >
                  ← Back to archive
                </Button>
              </header>

              <div className="reader-content">
                <span className="reader-category">
                  {selectedNewsletter.category}
                </span>
                <h1 className="reader-title">{selectedNewsletter.title}</h1>
                <p className="reader-subtitle">{selectedNewsletter.subtitle}</p>

                <div className="reader-meta">
                  <span>By {selectedNewsletter.author}</span>
                  <span className="meta-sep">·</span>
                  <span>{selectedNewsletter.date}</span>
                  <span className="meta-sep">·</span>
                  <span>{selectedNewsletter.readTime} min read</span>
                </div>

                <Separator className="editorial-rule" />

                <div className="reader-body">
                  <p className="drop-cap">{selectedNewsletter.excerpt}</p>
                  <p>
                    The history of design is, in many ways, a history of
                    accumulation. Each generation adds its innovations to the
                    canon: new typefaces, new techniques, new technologies. The
                    result is an embarrassment of riches—more tools at our
                    disposal than any designer in history could have imagined.
                  </p>
                  <p>
                    And yet, the most celebrated work of our era often feels
                    remarkably spare. Apple's product pages. Stripe's
                    documentation. The interfaces that win awards tend to be
                    those that know what to omit.
                  </p>
                  <h2>The Paradox of Choice</h2>
                  <p>
                    This isn't coincidence. As our options multiply, the
                    cognitive cost of each decision increases. Every element we
                    add to a composition demands attention—from us during
                    creation, from our audience during consumption.
                  </p>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="newsletter-footer">
        <Separator className="editorial-rule" />
        <div className="footer-content">
          <span className="footer-logo">THE WEEKLY SPECIMEN</span>
          <span className="footer-copy">© 2025 — A Base UI Showcase</span>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN EXPORT: RENDERS BASED ON CURRENT THEME
// ═══════════════════════════════════════════════════════════════════════════

export default function SampleTwo() {
  const theme = useCurrentTheme();

  return (
    <div className="sample-container sample-two">
      <AnimatePresence mode="wait">
        {theme === "brutalist" && (
          <motion.div
            key="brutalist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BrutalistCodeChat />
          </motion.div>
        )}
        {theme === "cloud-nine" && (
          <motion.div
            key="cloud"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CloudNineJournal />
          </motion.div>
        )}
        {theme === "synthwave" && (
          <motion.div
            key="synthwave"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SynthwaveSocial />
          </motion.div>
        )}
        {theme === "type-specimen" && (
          <motion.div
            key="editorial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TypeSpecimenNewsletter />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
