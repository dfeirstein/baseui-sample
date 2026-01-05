import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@base-ui/react/button";
import { Progress } from "@base-ui/react/progress";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Select } from "@base-ui/react/select";
import { Separator } from "@base-ui/react/separator";
import { Switch } from "@base-ui/react/switch";
import { Tabs } from "@base-ui/react/tabs";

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
// BRUTALIST: DEV OPS / SYSTEM MONITORING DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

interface SystemMetric {
  id: string;
  name: string;
  value: number;
  max: number;
  unit: string;
  status: "healthy" | "warning" | "critical";
  trend: number[];
}

interface Deployment {
  id: string;
  name: string;
  status: "success" | "pending" | "failed";
  branch: string;
  commit: string;
  timestamp: Date;
  duration: number;
}

const systemMetrics: SystemMetric[] = [
  {
    id: "cpu",
    name: "CPU_LOAD",
    value: 42,
    max: 100,
    unit: "%",
    status: "healthy",
    trend: [30, 35, 42, 38, 45, 42],
  },
  {
    id: "mem",
    name: "MEMORY",
    value: 6.2,
    max: 16,
    unit: "GB",
    status: "healthy",
    trend: [5.8, 6.0, 6.2, 6.1, 6.3, 6.2],
  },
  {
    id: "disk",
    name: "DISK_I/O",
    value: 128,
    max: 500,
    unit: "MB/s",
    status: "healthy",
    trend: [100, 120, 128, 115, 140, 128],
  },
  {
    id: "net",
    name: "NETWORK",
    value: 847,
    max: 1000,
    unit: "Mbps",
    status: "warning",
    trend: [700, 750, 800, 820, 847, 847],
  },
];

const deployments: Deployment[] = [
  {
    id: "1",
    name: "api-gateway",
    status: "success",
    branch: "main",
    commit: "a3f2c1d",
    timestamp: new Date(Date.now() - 300000),
    duration: 124,
  },
  {
    id: "2",
    name: "web-frontend",
    status: "pending",
    branch: "feature/themes",
    commit: "b7e4f2a",
    timestamp: new Date(Date.now() - 60000),
    duration: 0,
  },
  {
    id: "3",
    name: "auth-service",
    status: "success",
    branch: "main",
    commit: "c9d1e3f",
    timestamp: new Date(Date.now() - 3600000),
    duration: 89,
  },
  {
    id: "4",
    name: "data-pipeline",
    status: "failed",
    branch: "hotfix/sync",
    commit: "d2f4a1b",
    timestamp: new Date(Date.now() - 7200000),
    duration: 45,
  },
];

const services = [
  { name: "API Gateway", status: "online", latency: 23, requests: "1.2M" },
  { name: "Auth Service", status: "online", latency: 12, requests: "890K" },
  { name: "Database", status: "online", latency: 8, requests: "2.4M" },
  { name: "Cache Layer", status: "degraded", latency: 45, requests: "3.1M" },
  { name: "CDN", status: "online", latency: 5, requests: "8.7M" },
];

function BrutalistDashboard() {
  const [timeRange, setTimeRange] = useState("1h");

  return (
    <div className="sample-brutalist dashboard-brutalist">
      <header className="dash-header">
        <div className="dash-title">
          <span className="dash-icon">◉</span>
          <h1>SYSTEM_MONITOR</h1>
          <span className="dash-env">PRODUCTION</span>
        </div>
        <div className="dash-controls">
          <Select.Root
            defaultValue="1h"
            onValueChange={(v) => v && setTimeRange(v)}
          >
            <span className="visually-hidden">{timeRange}</span>
            <Select.Trigger className="select-trigger dash-select">
              <Select.Value />
              <Select.Icon className="select-icon">▾</Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner className="select-positioner">
                <Select.Popup className="select-popup">
                  {["15m", "1h", "6h", "24h", "7d"].map((v) => (
                    <Select.Item key={v} value={v} className="select-item">
                      <Select.ItemText>{v}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
          <Button className="btn btn-ghost">⟳ Refresh</Button>
        </div>
      </header>

      <div className="dash-grid">
        <section className="dash-metrics">
          <h2 className="section-title">SYSTEM_METRICS</h2>
          <div className="metrics-grid">
            {systemMetrics.map((metric, i) => (
              <motion.div
                key={metric.id}
                className="metric-card"
                data-status={metric.status}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="metric-header">
                  <span className="metric-name">{metric.name}</span>
                  <span className="metric-status" data-status={metric.status}>
                    {metric.status === "healthy"
                      ? "●"
                      : metric.status === "warning"
                        ? "◐"
                        : "○"}
                  </span>
                </div>
                <div className="metric-value">
                  {metric.value}
                  <span className="metric-unit">{metric.unit}</span>
                </div>
                <div className="metric-sparkline">
                  {metric.trend.map((v, j) => (
                    <div
                      key={j}
                      className="sparkline-bar"
                      style={{ height: `${(v / metric.max) * 100}%` }}
                    />
                  ))}
                </div>
                <Progress.Root
                  value={(metric.value / metric.max) * 100}
                  className="progress-root progress-sm"
                >
                  <Progress.Track className="progress-track">
                    <Progress.Indicator
                      className="progress-indicator"
                      data-status={metric.status}
                    />
                  </Progress.Track>
                </Progress.Root>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="dash-deployments">
          <h2 className="section-title">RECENT_DEPLOYMENTS</h2>
          <ScrollArea.Root className="deployments-scroll">
            <ScrollArea.Viewport className="deployments-viewport">
              {deployments.map((dep, i) => (
                <motion.div
                  key={dep.id}
                  className="deployment-row"
                  data-status={dep.status}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="dep-status">
                    {dep.status === "success"
                      ? "✓"
                      : dep.status === "pending"
                        ? "◌"
                        : "✕"}
                  </span>
                  <div className="dep-info">
                    <span className="dep-name">{dep.name}</span>
                    <span className="dep-branch">
                      {dep.branch} @ {dep.commit}
                    </span>
                  </div>
                  <div className="dep-meta">
                    {dep.status === "pending" ? (
                      <span className="dep-pending">Building...</span>
                    ) : (
                      <span className="dep-duration">{dep.duration}s</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>

        <section className="dash-services">
          <h2 className="section-title">SERVICE_STATUS</h2>
          <div className="services-list">
            {services.map((svc, i) => (
              <motion.div
                key={svc.name}
                className="service-row"
                data-status={svc.status}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="svc-indicator" data-status={svc.status} />
                <span className="svc-name">{svc.name}</span>
                <span className="svc-latency">{svc.latency}ms</span>
                <span className="svc-requests">{svc.requests}/day</span>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CLOUD NINE: PERSONAL WELLNESS DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

interface WellnessMetric {
  id: string;
  name: string;
  value: number;
  target: number;
  unit: string;
  icon: string;
  color: string;
}

interface WellnessActivity {
  id: string;
  name: string;
  duration: number;
  calories: number;
  time: Date;
  icon: string;
}

const wellnessMetrics: WellnessMetric[] = [
  {
    id: "steps",
    name: "Steps",
    value: 7842,
    target: 10000,
    unit: "",
    icon: "👟",
    color: "#9b8cdb",
  },
  {
    id: "water",
    name: "Water",
    value: 6,
    target: 8,
    unit: "glasses",
    icon: "💧",
    color: "#7eb8da",
  },
  {
    id: "sleep",
    name: "Sleep",
    value: 7.5,
    target: 8,
    unit: "hours",
    icon: "🌙",
    color: "#b8a9c9",
  },
  {
    id: "mindful",
    name: "Mindful",
    value: 15,
    target: 20,
    unit: "min",
    icon: "🧘",
    color: "#e8b4b8",
  },
];

const recentActivities: WellnessActivity[] = [
  {
    id: "1",
    name: "Morning Yoga",
    duration: 30,
    calories: 120,
    time: new Date(Date.now() - 3600000 * 2),
    icon: "🧘",
  },
  {
    id: "2",
    name: "Walk in Park",
    duration: 45,
    calories: 180,
    time: new Date(Date.now() - 3600000 * 5),
    icon: "🚶",
  },
  {
    id: "3",
    name: "Meditation",
    duration: 15,
    calories: 15,
    time: new Date(Date.now() - 3600000 * 8),
    icon: "✨",
  },
  {
    id: "4",
    name: "Evening Stretch",
    duration: 20,
    calories: 50,
    time: new Date(Date.now() - 3600000 * 26),
    icon: "🌸",
  },
];

const weeklyMood = [
  { day: "Mon", value: 75 },
  { day: "Tue", value: 82 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 90 },
  { day: "Sat", value: 88 },
  { day: "Sun", value: 80 },
];

function CloudNineDashboard() {
  const totalCalories = recentActivities.reduce(
    (sum, a) => sum + a.calories,
    0,
  );
  const totalMinutes = recentActivities.reduce((sum, a) => sum + a.duration, 0);

  return (
    <div className="sample-cloud dashboard-cloud">
      <header className="wellness-dash-header">
        <div className="greeting-section">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Welcome back, friend
          </motion.h1>
          <p>Here's your wellness snapshot for today</p>
        </div>
        <div className="header-stats">
          <div className="header-stat">
            <span className="stat-icon">🔥</span>
            <div className="stat-info">
              <span className="stat-value">{totalCalories}</span>
              <span className="stat-label">calories burned</span>
            </div>
          </div>
          <div className="header-stat">
            <span className="stat-icon">⏱️</span>
            <div className="stat-info">
              <span className="stat-value">{totalMinutes}</span>
              <span className="stat-label">active minutes</span>
            </div>
          </div>
        </div>
      </header>

      <div className="wellness-grid">
        <section className="daily-progress">
          <h2>Daily Goals</h2>
          <div className="progress-cards">
            {wellnessMetrics.map((metric, i) => (
              <motion.div
                key={metric.id}
                className="wellness-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="card-icon">{metric.icon}</div>
                <div className="card-content">
                  <span className="card-name">{metric.name}</span>
                  <div className="card-value">
                    {metric.value}
                    <span className="card-target">
                      / {metric.target} {metric.unit}
                    </span>
                  </div>
                </div>
                <div className="card-progress">
                  <Progress.Root
                    value={(metric.value / metric.target) * 100}
                    className="progress-root"
                  >
                    <Progress.Track className="progress-track progress-cloud">
                      <Progress.Indicator
                        className="progress-indicator"
                        style={{ background: metric.color }}
                      />
                    </Progress.Track>
                  </Progress.Root>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mood-tracker">
          <h2>Weekly Mood</h2>
          <div className="mood-chart">
            {weeklyMood.map((day, i) => (
              <div key={day.day} className="mood-bar-container">
                <motion.div
                  className="mood-bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${day.value}%` }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                />
                <span className="mood-day">{day.day}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="recent-activity">
          <h2>Recent Activity</h2>
          <ScrollArea.Root className="activity-scroll">
            <ScrollArea.Viewport className="activity-viewport">
              {recentActivities.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  className="activity-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <span className="activity-icon">{activity.icon}</span>
                  <div className="activity-info">
                    <span className="activity-name">{activity.name}</span>
                    <span className="activity-time">
                      {activity.time.toLocaleDateString("en-US", {
                        weekday: "short",
                      })}{" "}
                      at{" "}
                      {activity.time.toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="activity-stats">
                    <span>{activity.duration} min</span>
                    <span>{activity.calories} cal</span>
                  </div>
                </motion.div>
              ))}
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>

        <section className="quick-actions">
          <h2>Quick Start</h2>
          <div className="action-buttons">
            <Button className="btn action-btn">
              <span>🧘</span> Start Meditation
            </Button>
            <Button className="btn action-btn">
              <span>📝</span> Log Activity
            </Button>
            <Button className="btn action-btn">
              <span>💧</span> Add Water
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SYNTHWAVE: GAMING / STREAMING DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

interface GameStats {
  id: string;
  name: string;
  value: string;
  change: number;
  icon: string;
}

interface StreamEvent {
  id: string;
  type: "follow" | "sub" | "donation" | "raid";
  user: string;
  amount?: number;
  message?: string;
  timestamp: Date;
}

const gameStats: GameStats[] = [
  { id: "viewers", name: "VIEWERS", value: "2,847", change: 12, icon: "👁️" },
  {
    id: "followers",
    name: "FOLLOWERS",
    value: "47.2K",
    change: 234,
    icon: "❤️",
  },
  { id: "subs", name: "SUBS", value: "1,892", change: 45, icon: "⭐" },
  { id: "bits", name: "BITS", value: "125K", change: 8500, icon: "💎" },
];

const streamEvents: StreamEvent[] = [
  {
    id: "1",
    type: "donation",
    user: "CyberPunk2099",
    amount: 25,
    message: "Keep up the grind! 🔥",
    timestamp: new Date(Date.now() - 30000),
  },
  {
    id: "2",
    type: "sub",
    user: "NeonDreamer",
    amount: 3,
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: "3",
    type: "follow",
    user: "LaserWolf",
    timestamp: new Date(Date.now() - 180000),
  },
  {
    id: "4",
    type: "raid",
    user: "RetroGamer_",
    amount: 156,
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: "5",
    type: "donation",
    user: "SynthLord",
    amount: 50,
    message: "POG PLAY!!!",
    timestamp: new Date(Date.now() - 600000),
  },
  {
    id: "6",
    type: "sub",
    user: "ChromeHeart",
    amount: 12,
    timestamp: new Date(Date.now() - 900000),
  },
];

const leaderboard = [
  { rank: 1, name: "NeonRider", score: 98750, avatar: "🎮" },
  { rank: 2, name: "CyberQueen", score: 87420, avatar: "👑" },
  { rank: 3, name: "LaserPro", score: 76890, avatar: "⚡" },
  { rank: 4, name: "RetroMax", score: 65430, avatar: "🕹️" },
  { rank: 5, name: "SynthMaster", score: 54210, avatar: "🎹" },
];

function SynthwaveDashboard() {
  const [isLive, setIsLive] = useState(true);

  const eventIcons = {
    follow: "❤️",
    sub: "⭐",
    donation: "💎",
    raid: "🚀",
  };

  return (
    <div className="sample-synthwave dashboard-synth">
      <div className="synth-dash-bg" />

      <header className="synth-dash-header">
        <div className="stream-info">
          <span className="stream-logo">◈</span>
          <div className="stream-details">
            <h1>NEON_STREAM</h1>
            <span className="stream-game">Playing: Cyber Drift 2085</span>
          </div>
        </div>
        <div className="stream-controls">
          <label className="live-toggle">
            <span className="live-label" data-live={isLive}>
              {isLive ? "● LIVE" : "○ OFFLINE"}
            </span>
            <Switch.Root
              checked={isLive}
              onCheckedChange={setIsLive}
              className="switch-root synth-switch"
            >
              <Switch.Thumb className="switch-thumb" />
            </Switch.Root>
          </label>
        </div>
      </header>

      <div className="synth-dash-grid">
        <section className="stream-stats">
          {gameStats.map((stat, i) => (
            <motion.div
              key={stat.id}
              className="stat-card synth-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-content">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-name">{stat.name}</span>
              </div>
              <span className="stat-change" data-positive={stat.change > 0}>
                +{stat.change}
              </span>
            </motion.div>
          ))}
        </section>

        <section className="stream-events">
          <h2>LIVE_FEED</h2>
          <ScrollArea.Root className="events-scroll">
            <ScrollArea.Viewport className="events-viewport">
              <AnimatePresence>
                {streamEvents.map((event, i) => (
                  <motion.div
                    key={event.id}
                    className={`event-card event-${event.type}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="event-icon">{eventIcons[event.type]}</span>
                    <div className="event-content">
                      <span className="event-user">{event.user}</span>
                      <span className="event-action">
                        {event.type === "follow" && "just followed!"}
                        {event.type === "sub" &&
                          `subscribed for ${event.amount} months!`}
                        {event.type === "donation" &&
                          `donated $${event.amount}!`}
                        {event.type === "raid" &&
                          `raided with ${event.amount} viewers!`}
                      </span>
                      {event.message && (
                        <span className="event-message">"{event.message}"</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>

        <section className="leaderboard">
          <h2>TOP_PLAYERS</h2>
          <div className="leaderboard-list">
            {leaderboard.map((player, i) => (
              <motion.div
                key={player.rank}
                className="leaderboard-row"
                data-rank={player.rank}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="player-rank">#{player.rank}</span>
                <span className="player-avatar">{player.avatar}</span>
                <span className="player-name">{player.name}</span>
                <span className="player-score">
                  {player.score.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="quick-controls">
          <h2>CONTROLS</h2>
          <div className="control-grid">
            <Button className="btn synth-control-btn">🎵 Music</Button>
            <Button className="btn synth-control-btn">💬 Chat</Button>
            <Button className="btn synth-control-btn">🎬 Clip</Button>
            <Button className="btn synth-control-btn">⚙️ OBS</Button>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPE SPECIMEN: EDITORIAL ANALYTICS DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

interface ArticleMetric {
  id: string;
  title: string;
  views: number;
  reads: number;
  shares: number;
  avgReadTime: number;
}

interface AudienceData {
  source: string;
  percentage: number;
}

const articleMetrics: ArticleMetric[] = [
  {
    id: "1",
    title: "The Future of Typography in Digital Interfaces",
    views: 24500,
    reads: 18200,
    shares: 1240,
    avgReadTime: 8.5,
  },
  {
    id: "2",
    title: "Minimalism's Second Wave",
    views: 18900,
    reads: 14100,
    shares: 890,
    avgReadTime: 6.2,
  },
  {
    id: "3",
    title: "The Quiet Revolution of Headless Design",
    views: 15600,
    reads: 11800,
    shares: 720,
    avgReadTime: 9.1,
  },
  {
    id: "4",
    title: "Color Theory in the Age of Dark Mode",
    views: 12400,
    reads: 9200,
    shares: 560,
    avgReadTime: 7.4,
  },
];

const audienceData: AudienceData[] = [
  { source: "Direct", percentage: 42 },
  { source: "Social", percentage: 28 },
  { source: "Search", percentage: 18 },
  { source: "Email", percentage: 12 },
];

const keyMetrics = [
  { label: "Total Readers", value: "47,234", change: "+12%" },
  { label: "Avg. Read Time", value: "7.8 min", change: "+8%" },
  { label: "Subscribers", value: "12,891", change: "+156" },
  { label: "Open Rate", value: "48.2%", change: "+2.4%" },
];

function TypeSpecimenDashboard() {
  const [period, setPeriod] = useState("week");

  return (
    <div className="sample-editorial dashboard-editorial">
      <header className="editorial-dash-header">
        <div className="dash-masthead">
          <h1>Analytics</h1>
          <p className="dash-subtitle">
            Performance metrics for The Weekly Specimen
          </p>
        </div>
        <Tabs.Root
          value={period}
          onValueChange={setPeriod}
          className="period-tabs"
        >
          <Tabs.List className="tabs-list editorial-tabs">
            <Tabs.Tab value="day" className="tabs-tab">
              Day
            </Tabs.Tab>
            <Tabs.Tab value="week" className="tabs-tab">
              Week
            </Tabs.Tab>
            <Tabs.Tab value="month" className="tabs-tab">
              Month
            </Tabs.Tab>
            <Tabs.Tab value="year" className="tabs-tab">
              Year
            </Tabs.Tab>
            <Tabs.Indicator className="tabs-indicator" />
          </Tabs.List>
        </Tabs.Root>
      </header>

      <Separator className="editorial-rule" />

      <div className="editorial-dash-grid">
        <section className="key-metrics">
          {keyMetrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              className="key-metric-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="metric-label">{metric.label}</span>
              <span className="metric-value">{metric.value}</span>
              <span className="metric-change">{metric.change}</span>
            </motion.div>
          ))}
        </section>

        <section className="top-articles">
          <h2>Top Performing Articles</h2>
          <div className="articles-table">
            <div className="table-header">
              <span className="col-title">Article</span>
              <span className="col-views">Views</span>
              <span className="col-reads">Reads</span>
              <span className="col-shares">Shares</span>
              <span className="col-time">Avg. Time</span>
            </div>
            {articleMetrics.map((article, i) => (
              <motion.div
                key={article.id}
                className="table-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="col-title">{article.title}</span>
                <span className="col-views">
                  {article.views.toLocaleString()}
                </span>
                <span className="col-reads">
                  {article.reads.toLocaleString()}
                </span>
                <span className="col-shares">{article.shares}</span>
                <span className="col-time">{article.avgReadTime} min</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="audience-breakdown">
          <h2>Audience Sources</h2>
          <div className="audience-chart">
            {audienceData.map((source, i) => (
              <div key={source.source} className="audience-row">
                <span className="source-name">{source.source}</span>
                <div className="source-bar-container">
                  <motion.div
                    className="source-bar"
                    initial={{ width: 0 }}
                    animate={{ width: `${source.percentage}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  />
                </div>
                <span className="source-value">{source.percentage}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="reading-engagement">
          <h2>Reading Depth</h2>
          <div className="engagement-visual">
            <div className="funnel-stage">
              <span className="stage-label">Opened</span>
              <div className="stage-bar" style={{ width: "100%" }} />
              <span className="stage-value">100%</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-label">Read 25%</span>
              <div className="stage-bar" style={{ width: "78%" }} />
              <span className="stage-value">78%</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-label">Read 50%</span>
              <div className="stage-bar" style={{ width: "56%" }} />
              <span className="stage-value">56%</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-label">Read 75%</span>
              <div className="stage-bar" style={{ width: "42%" }} />
              <span className="stage-value">42%</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-label">Completed</span>
              <div className="stage-bar" style={{ width: "34%" }} />
              <span className="stage-value">34%</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="editorial-dash-footer">
        <Separator className="editorial-rule" />
        <p>Last updated: {new Date().toLocaleString()}</p>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════════════════

export default function SampleThree() {
  const theme = useCurrentTheme();

  return (
    <div className="sample-container sample-three">
      <AnimatePresence mode="wait">
        {theme === "brutalist" && (
          <motion.div
            key="brutalist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BrutalistDashboard />
          </motion.div>
        )}
        {theme === "cloud-nine" && (
          <motion.div
            key="cloud"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CloudNineDashboard />
          </motion.div>
        )}
        {theme === "synthwave" && (
          <motion.div
            key="synthwave"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SynthwaveDashboard />
          </motion.div>
        )}
        {theme === "type-specimen" && (
          <motion.div
            key="editorial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TypeSpecimenDashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
