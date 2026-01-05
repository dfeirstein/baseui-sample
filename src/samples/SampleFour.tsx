import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@base-ui/react/button";
import { Checkbox } from "@base-ui/react/checkbox";
import { Dialog } from "@base-ui/react/dialog";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { Menu } from "@base-ui/react/menu";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Select } from "@base-ui/react/select";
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
// BRUTALIST: API KEYS / SECRETS MANAGER
// ═══════════════════════════════════════════════════════════════════════════

interface ApiKey {
  id: string;
  name: string;
  key: string;
  type: "production" | "development" | "staging";
  permissions: string[];
  created: Date;
  lastUsed: Date;
  status: "active" | "revoked" | "expired";
}

const apiKeys: ApiKey[] = [
  {
    id: "1",
    name: "prod-api-main",
    key: "sk_live_a3f2c1d8e7b4f9a2",
    type: "production",
    permissions: ["read", "write"],
    created: new Date(Date.now() - 86400000 * 30),
    lastUsed: new Date(Date.now() - 60000),
    status: "active",
  },
  {
    id: "2",
    name: "dev-frontend",
    key: "sk_test_b7e4f2a1c9d3e8f5",
    type: "development",
    permissions: ["read"],
    created: new Date(Date.now() - 86400000 * 14),
    lastUsed: new Date(Date.now() - 3600000),
    status: "active",
  },
  {
    id: "3",
    name: "staging-deploy",
    key: "sk_stg_c9d1e3f4a2b7c8d9",
    type: "staging",
    permissions: ["read", "write", "delete"],
    created: new Date(Date.now() - 86400000 * 7),
    lastUsed: new Date(Date.now() - 86400000),
    status: "active",
  },
  {
    id: "4",
    name: "old-integration",
    key: "sk_live_d2f4a1b8c3e7f9a4",
    type: "production",
    permissions: ["read"],
    created: new Date(Date.now() - 86400000 * 90),
    lastUsed: new Date(Date.now() - 86400000 * 30),
    status: "revoked",
  },
];

function BrutalistCRUD() {
  const [keys, setKeys] = useState(apiKeys);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyType, setNewKeyType] = useState("development");
  const [filter, setFilter] = useState("all");

  const toggleSelect = (id: string) => {
    setSelectedKeys((prev) =>
      prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id],
    );
  };

  const revokeKey = (id: string) => {
    setKeys(
      keys.map((k) => (k.id === id ? { ...k, status: "revoked" as const } : k)),
    );
  };

  const createKey = () => {
    const newKey: ApiKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `sk_${newKeyType.slice(0, 4)}_${Math.random().toString(36).slice(2, 18)}`,
      type: newKeyType as ApiKey["type"],
      permissions: ["read"],
      created: new Date(),
      lastUsed: new Date(),
      status: "active",
    };
    setKeys([newKey, ...keys]);
    setShowCreate(false);
    setNewKeyName("");
  };

  const filteredKeys =
    filter === "all" ? keys : keys.filter((k) => k.type === filter);

  return (
    <div className="sample-brutalist crud-brutalist">
      <header className="crud-header">
        <div className="crud-title">
          <span className="crud-icon">🔑</span>
          <h1>API_KEYS</h1>
          <span className="crud-count">
            {keys.filter((k) => k.status === "active").length} active
          </span>
        </div>
        <div className="crud-actions">
          <ToggleGroup
            value={[filter]}
            onValueChange={(v) => setFilter(v[0] || "all")}
            className="toggle-group"
          >
            <Toggle value="all" className="toggle-item">
              All
            </Toggle>
            <Toggle value="production" className="toggle-item">
              Prod
            </Toggle>
            <Toggle value="development" className="toggle-item">
              Dev
            </Toggle>
            <Toggle value="staging" className="toggle-item">
              Stg
            </Toggle>
          </ToggleGroup>
          <Dialog.Root open={showCreate} onOpenChange={setShowCreate}>
            <Dialog.Trigger className="btn btn-primary">
              + Create Key
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="dialog-backdrop" />
              <Dialog.Popup className="dialog-popup crud-dialog">
                <Dialog.Title className="dialog-title">
                  CREATE_NEW_KEY
                </Dialog.Title>
                <Field.Root className="field-root">
                  <Field.Label className="field-label">KEY_NAME</Field.Label>
                  <Input
                    className="input"
                    placeholder="my-api-key"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                  />
                </Field.Root>
                <Field.Root className="field-root">
                  <Field.Label className="field-label">ENVIRONMENT</Field.Label>
                  <Select.Root
                    value={newKeyType}
                    onValueChange={(v) => v && setNewKeyType(v)}
                  >
                    <Select.Trigger className="select-trigger">
                      <Select.Value />
                      <Select.Icon className="select-icon">▾</Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Positioner className="select-positioner">
                        <Select.Popup className="select-popup">
                          {["development", "staging", "production"].map((v) => (
                            <Select.Item
                              key={v}
                              value={v}
                              className="select-item"
                            >
                              <Select.ItemText>
                                {v.toUpperCase()}
                              </Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Popup>
                      </Select.Positioner>
                    </Select.Portal>
                  </Select.Root>
                </Field.Root>
                <div className="dialog-actions">
                  <Dialog.Close className="btn btn-ghost">Cancel</Dialog.Close>
                  <Button className="btn btn-primary" onClick={createKey}>
                    Create
                  </Button>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>

      <div className="crud-table">
        <div className="table-header">
          <span className="col-check"></span>
          <span className="col-name">NAME</span>
          <span className="col-key">KEY</span>
          <span className="col-type">ENV</span>
          <span className="col-status">STATUS</span>
          <span className="col-used">LAST_USED</span>
          <span className="col-actions"></span>
        </div>
        <ScrollArea.Root className="table-scroll">
          <ScrollArea.Viewport className="table-viewport">
            {filteredKeys.map((key, i) => (
              <motion.div
                key={key.id}
                className="table-row"
                data-status={key.status}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="col-check">
                  <Checkbox.Root
                    className="checkbox-root checkbox-sm"
                    checked={selectedKeys.includes(key.id)}
                    onCheckedChange={() => toggleSelect(key.id)}
                  >
                    <Checkbox.Indicator className="checkbox-indicator">
                      ✓
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                </span>
                <span className="col-name">{key.name}</span>
                <span className="col-key">
                  <code>
                    {key.key.slice(0, 12)}...{key.key.slice(-4)}
                  </code>
                  <button className="copy-btn">⎘</button>
                </span>
                <span className="col-type" data-type={key.type}>
                  {key.type.slice(0, 4).toUpperCase()}
                </span>
                <span className="col-status" data-status={key.status}>
                  {key.status === "active"
                    ? "●"
                    : key.status === "revoked"
                      ? "○"
                      : "◐"}{" "}
                  {key.status}
                </span>
                <span className="col-used">
                  {key.lastUsed.toLocaleDateString()}
                </span>
                <span className="col-actions">
                  <Menu.Root>
                    <Menu.Trigger className="btn btn-ghost btn-sm">
                      ⋯
                    </Menu.Trigger>
                    <Menu.Portal>
                      <Menu.Positioner className="menu-positioner">
                        <Menu.Popup className="menu-popup">
                          <Menu.Item className="menu-item">
                            View Details
                          </Menu.Item>
                          <Menu.Item className="menu-item">
                            Edit Permissions
                          </Menu.Item>
                          <Menu.Separator className="menu-separator" />
                          <Menu.Item
                            className="menu-item menu-item-danger"
                            onClick={() => revokeKey(key.id)}
                          >
                            Revoke Key
                          </Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                </span>
              </motion.div>
            ))}
          </ScrollArea.Viewport>
        </ScrollArea.Root>
      </div>

      {selectedKeys.length > 0 && (
        <motion.div
          className="bulk-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span>{selectedKeys.length} selected</span>
          <Button className="btn btn-ghost btn-sm">Export</Button>
          <Button className="btn btn-danger btn-sm">Revoke Selected</Button>
        </motion.div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CLOUD NINE: HABIT TRACKER / ROUTINE MANAGER
// ═══════════════════════════════════════════════════════════════════════════

interface Habit {
  id: string;
  name: string;
  icon: string;
  frequency: "daily" | "weekly";
  streak: number;
  completedToday: boolean;
  category: string;
  color: string;
}

const habits: Habit[] = [
  {
    id: "1",
    name: "Morning meditation",
    icon: "🧘",
    frequency: "daily",
    streak: 12,
    completedToday: true,
    category: "mindfulness",
    color: "#9b8cdb",
  },
  {
    id: "2",
    name: "Drink 8 glasses of water",
    icon: "💧",
    frequency: "daily",
    streak: 8,
    completedToday: false,
    category: "health",
    color: "#7eb8da",
  },
  {
    id: "3",
    name: "Read for 30 minutes",
    icon: "📚",
    frequency: "daily",
    streak: 5,
    completedToday: true,
    category: "learning",
    color: "#b8a9c9",
  },
  {
    id: "4",
    name: "Evening walk",
    icon: "🚶",
    frequency: "daily",
    streak: 3,
    completedToday: false,
    category: "exercise",
    color: "#a8d5ba",
  },
  {
    id: "5",
    name: "Gratitude journaling",
    icon: "✨",
    frequency: "daily",
    streak: 15,
    completedToday: true,
    category: "mindfulness",
    color: "#e8b4b8",
  },
  {
    id: "6",
    name: "Weekly meal prep",
    icon: "🥗",
    frequency: "weekly",
    streak: 4,
    completedToday: false,
    category: "health",
    color: "#c5e0b4",
  },
];

function CloudNineCRUD() {
  const [habitList, setHabitList] = useState(habits);
  const [showAdd, setShowAdd] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const toggleHabit = (id: string) => {
    setHabitList(
      habitList.map((h) =>
        h.id === id
          ? {
              ...h,
              completedToday: !h.completedToday,
              streak: !h.completedToday ? h.streak + 1 : h.streak - 1,
            }
          : h,
      ),
    );
  };

  const deleteHabit = (id: string) => {
    setHabitList(habitList.filter((h) => h.id !== id));
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;
    const icons = ["🌟", "💫", "🎯", "🌈", "🦋"];
    const colors = ["#9b8cdb", "#7eb8da", "#b8a9c9", "#e8b4b8", "#a8d5ba"];
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName,
      icon: icons[Math.floor(Math.random() * icons.length)],
      frequency: "daily",
      streak: 0,
      completedToday: false,
      category: "mindfulness",
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    setHabitList([...habitList, newHabit]);
    setNewHabitName("");
    setShowAdd(false);
  };

  const completedCount = habitList.filter((h) => h.completedToday).length;

  return (
    <div className="sample-cloud crud-cloud">
      <header className="habits-header">
        <div className="habits-title">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Your Habits
          </motion.h1>
          <p>
            {completedCount} of {habitList.length} completed today
          </p>
        </div>
        <Button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          + New Habit
        </Button>
      </header>

      <Tabs.Root
        value={selectedCategory}
        onValueChange={setSelectedCategory}
        className="category-tabs"
      >
        <Tabs.List className="tabs-list cloud-tabs">
          <Tabs.Tab value="all" className="tabs-tab">
            All
          </Tabs.Tab>
          <Tabs.Tab value="mindfulness" className="tabs-tab">
            🧘 Mind
          </Tabs.Tab>
          <Tabs.Tab value="health" className="tabs-tab">
            💪 Health
          </Tabs.Tab>
          <Tabs.Tab value="learning" className="tabs-tab">
            📚 Learn
          </Tabs.Tab>
          <Tabs.Tab value="exercise" className="tabs-tab">
            🏃 Move
          </Tabs.Tab>
          <Tabs.Indicator className="tabs-indicator" />
        </Tabs.List>
      </Tabs.Root>

      <div className="habits-grid">
        <AnimatePresence>
          {habitList
            .filter(
              (h) =>
                selectedCategory === "all" || h.category === selectedCategory,
            )
            .map((habit, i) => (
              <motion.div
                key={habit.id}
                className="habit-card"
                data-completed={habit.completedToday}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                layout
              >
                <div
                  className="habit-main"
                  onClick={() => toggleHabit(habit.id)}
                >
                  <span
                    className="habit-icon"
                    style={{ background: `${habit.color}30` }}
                  >
                    {habit.icon}
                  </span>
                  <div className="habit-info">
                    <span className="habit-name">{habit.name}</span>
                    <span className="habit-streak">
                      🔥 {habit.streak} day streak
                    </span>
                  </div>
                  <div className="habit-check">
                    <Checkbox.Root
                      className="checkbox-root checkbox-cloud"
                      checked={habit.completedToday}
                      onCheckedChange={() => toggleHabit(habit.id)}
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
                  </div>
                </div>
                <div className="habit-actions">
                  <Button className="btn btn-ghost btn-sm">Edit</Button>
                  <AlertDialog.Root>
                    <AlertDialog.Trigger className="btn btn-ghost btn-sm">
                      Delete
                    </AlertDialog.Trigger>
                    <AlertDialog.Portal>
                      <AlertDialog.Backdrop className="dialog-backdrop" />
                      <AlertDialog.Popup className="dialog-popup cloud-dialog">
                        <AlertDialog.Title className="dialog-title">
                          Delete habit?
                        </AlertDialog.Title>
                        <AlertDialog.Description className="dialog-description">
                          This will remove "{habit.name}" and reset your streak.
                          This can't be undone.
                        </AlertDialog.Description>
                        <div className="dialog-actions">
                          <AlertDialog.Close className="btn btn-ghost">
                            Keep it
                          </AlertDialog.Close>
                          <AlertDialog.Close
                            className="btn btn-danger"
                            onClick={() => deleteHabit(habit.id)}
                          >
                            Delete
                          </AlertDialog.Close>
                        </div>
                      </AlertDialog.Popup>
                    </AlertDialog.Portal>
                  </AlertDialog.Root>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      <Dialog.Root open={showAdd} onOpenChange={setShowAdd}>
        <Dialog.Portal>
          <Dialog.Backdrop className="dialog-backdrop" />
          <Dialog.Popup className="dialog-popup cloud-dialog">
            <Dialog.Title className="dialog-title">
              Create a new habit
            </Dialog.Title>
            <Field.Root className="field-root">
              <Field.Label className="field-label">
                What habit do you want to build?
              </Field.Label>
              <Input
                className="input"
                placeholder="e.g., Practice gratitude"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
              />
            </Field.Root>
            <div className="dialog-actions">
              <Dialog.Close className="btn btn-ghost">Cancel</Dialog.Close>
              <Button className="btn btn-primary" onClick={addHabit}>
                Create Habit
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SYNTHWAVE: GAME INVENTORY / LOADOUT MANAGER
// ═══════════════════════════════════════════════════════════════════════════

interface GameItem {
  id: string;
  name: string;
  type: "weapon" | "armor" | "mod" | "consumable";
  rarity: "common" | "rare" | "epic" | "legendary";
  level: number;
  stats: { [key: string]: number };
  equipped: boolean;
}

const gameItems: GameItem[] = [
  {
    id: "1",
    name: "Neon Katana",
    type: "weapon",
    rarity: "legendary",
    level: 50,
    stats: { damage: 450, speed: 85 },
    equipped: true,
  },
  {
    id: "2",
    name: "Chrome Jacket",
    type: "armor",
    rarity: "epic",
    level: 48,
    stats: { defense: 320, style: 95 },
    equipped: true,
  },
  {
    id: "3",
    name: "Laser Sight Mk.IV",
    type: "mod",
    rarity: "rare",
    level: 45,
    stats: { accuracy: 25 },
    equipped: false,
  },
  {
    id: "4",
    name: "Synth Boost",
    type: "consumable",
    rarity: "common",
    level: 1,
    stats: { boost: 50 },
    equipped: false,
  },
  {
    id: "5",
    name: "Plasma Rifle",
    type: "weapon",
    rarity: "epic",
    level: 47,
    stats: { damage: 380, range: 90 },
    equipped: false,
  },
  {
    id: "6",
    name: "Neural Shield",
    type: "armor",
    rarity: "rare",
    level: 44,
    stats: { defense: 250, hack_resist: 60 },
    equipped: false,
  },
  {
    id: "7",
    name: "Cyber Claws",
    type: "weapon",
    rarity: "legendary",
    level: 50,
    stats: { damage: 520, crit: 35 },
    equipped: false,
  },
  {
    id: "8",
    name: "Holographic Decoy",
    type: "mod",
    rarity: "epic",
    level: 46,
    stats: { evasion: 40 },
    equipped: true,
  },
];

function SynthwaveCRUD() {
  const [items, setItems] = useState(gameItems);
  const [filter, setFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GameItem | null>(null);

  const toggleEquip = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, equipped: !item.equipped } : item,
      ),
    );
  };

  const scrapItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const rarityColors = {
    common: "#808080",
    rare: "#3498db",
    epic: "#9b59b6",
    legendary: "#f1c40f",
  };

  const typeIcons = {
    weapon: "⚔️",
    armor: "🛡️",
    mod: "⚙️",
    consumable: "💊",
  };

  const filteredItems =
    filter === "all" ? items : items.filter((i) => i.type === filter);

  return (
    <div className="sample-synthwave crud-synth">
      <div className="synth-crud-bg" />

      <header className="inventory-header">
        <div className="inventory-title">
          <span className="inventory-icon">📦</span>
          <h1>INVENTORY</h1>
          <span className="inventory-count">{items.length}/100</span>
        </div>
        <div className="inventory-currency">
          <span className="currency-item">💎 12,450</span>
          <span className="currency-item">🪙 89,200</span>
        </div>
      </header>

      <div className="inventory-filters">
        <ToggleGroup
          value={[filter]}
          onValueChange={(v) => setFilter(v[0] || "all")}
          className="toggle-group synth-toggles"
        >
          <Toggle value="all" className="toggle-item">
            ALL
          </Toggle>
          <Toggle value="weapon" className="toggle-item">
            ⚔️ WEAPONS
          </Toggle>
          <Toggle value="armor" className="toggle-item">
            🛡️ ARMOR
          </Toggle>
          <Toggle value="mod" className="toggle-item">
            ⚙️ MODS
          </Toggle>
          <Toggle value="consumable" className="toggle-item">
            💊 ITEMS
          </Toggle>
        </ToggleGroup>
      </div>

      <div className="inventory-grid">
        <ScrollArea.Root className="items-scroll">
          <ScrollArea.Viewport className="items-viewport">
            <div className="items-grid">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="item-card"
                  data-rarity={item.rarity}
                  data-equipped={item.equipped}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: `0 0 30px ${rarityColors[item.rarity]}40`,
                  }}
                  onClick={() => setSelectedItem(item)}
                >
                  <div
                    className="item-rarity-bar"
                    style={{ background: rarityColors[item.rarity] }}
                  />
                  <div className="item-icon">{typeIcons[item.type]}</div>
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-level">LVL {item.level}</span>
                  </div>
                  {item.equipped && (
                    <span className="equipped-badge">EQUIPPED</span>
                  )}
                </motion.div>
              ))}
            </div>
          </ScrollArea.Viewport>
        </ScrollArea.Root>

        <AnimatePresence>
          {selectedItem && (
            <motion.div
              className="item-detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div
                className="detail-header"
                style={{ borderColor: rarityColors[selectedItem.rarity] }}
              >
                <span className="detail-icon">
                  {typeIcons[selectedItem.type]}
                </span>
                <div className="detail-title">
                  <h2>{selectedItem.name}</h2>
                  <span
                    className="detail-rarity"
                    style={{ color: rarityColors[selectedItem.rarity] }}
                  >
                    {selectedItem.rarity.toUpperCase()}
                  </span>
                </div>
                <button
                  className="close-detail"
                  onClick={() => setSelectedItem(null)}
                >
                  ✕
                </button>
              </div>

              <div className="detail-stats">
                <h3>STATS</h3>
                {Object.entries(selectedItem.stats).map(([stat, value]) => (
                  <div key={stat} className="stat-row">
                    <span className="stat-name">{stat.toUpperCase()}</span>
                    <div className="stat-bar">
                      <motion.div
                        className="stat-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(value, 100)}%` }}
                      />
                    </div>
                    <span className="stat-value">+{value}</span>
                  </div>
                ))}
              </div>

              <div className="detail-actions">
                <Button
                  className={`btn ${selectedItem.equipped ? "btn-ghost" : "synth-equip-btn"}`}
                  onClick={() => toggleEquip(selectedItem.id)}
                >
                  {selectedItem.equipped ? "UNEQUIP" : "EQUIP"}
                </Button>
                <AlertDialog.Root>
                  <AlertDialog.Trigger className="btn btn-ghost">
                    SCRAP
                  </AlertDialog.Trigger>
                  <AlertDialog.Portal>
                    <AlertDialog.Backdrop className="dialog-backdrop" />
                    <AlertDialog.Popup className="dialog-popup synth-dialog">
                      <AlertDialog.Title className="dialog-title">
                        SCRAP ITEM?
                      </AlertDialog.Title>
                      <AlertDialog.Description className="dialog-description">
                        Scrapping "{selectedItem.name}" will give you 💎{" "}
                        {selectedItem.level * 10} crystals.
                      </AlertDialog.Description>
                      <div className="dialog-actions">
                        <AlertDialog.Close className="btn btn-ghost">
                          CANCEL
                        </AlertDialog.Close>
                        <AlertDialog.Close
                          className="btn btn-danger"
                          onClick={() => {
                            scrapItem(selectedItem.id);
                            setSelectedItem(null);
                          }}
                        >
                          SCRAP
                        </AlertDialog.Close>
                      </div>
                    </AlertDialog.Popup>
                  </AlertDialog.Portal>
                </AlertDialog.Root>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPE SPECIMEN: SUBSCRIBER / CONTACT MANAGER
// ═══════════════════════════════════════════════════════════════════════════

interface Subscriber {
  id: string;
  email: string;
  name: string;
  status: "active" | "unsubscribed" | "bounced";
  tier: "free" | "premium" | "patron";
  joined: Date;
  lastOpened: Date;
  openRate: number;
}

const subscribers: Subscriber[] = [
  {
    id: "1",
    email: "helena@design.co",
    name: "Helena Voss",
    status: "active",
    tier: "patron",
    joined: new Date(Date.now() - 86400000 * 365),
    lastOpened: new Date(Date.now() - 86400000),
    openRate: 94,
  },
  {
    id: "2",
    email: "marcus@typography.io",
    name: "Marcus Webb",
    status: "active",
    tier: "premium",
    joined: new Date(Date.now() - 86400000 * 180),
    lastOpened: new Date(Date.now() - 86400000 * 2),
    openRate: 87,
  },
  {
    id: "3",
    email: "ana@studio.design",
    name: "Ana Petrova",
    status: "active",
    tier: "premium",
    joined: new Date(Date.now() - 86400000 * 90),
    lastOpened: new Date(Date.now() - 86400000 * 3),
    openRate: 78,
  },
  {
    id: "4",
    email: "james@creative.co",
    name: "James Wright",
    status: "active",
    tier: "free",
    joined: new Date(Date.now() - 86400000 * 30),
    lastOpened: new Date(Date.now() - 86400000 * 7),
    openRate: 65,
  },
  {
    id: "5",
    email: "old@subscriber.com",
    name: "Former Reader",
    status: "unsubscribed",
    tier: "free",
    joined: new Date(Date.now() - 86400000 * 200),
    lastOpened: new Date(Date.now() - 86400000 * 60),
    openRate: 22,
  },
  {
    id: "6",
    email: "bounced@email.bad",
    name: "Invalid Email",
    status: "bounced",
    tier: "free",
    joined: new Date(Date.now() - 86400000 * 14),
    lastOpened: new Date(Date.now() - 86400000 * 14),
    openRate: 0,
  },
];

function TypeSpecimenCRUD() {
  const [subs, setSubs] = useState(subscribers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");

  const filteredSubs = subs.filter((sub) => {
    const matchesSearch =
      sub.email.toLowerCase().includes(search.toLowerCase()) ||
      sub.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || sub.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const addSubscriber = () => {
    if (!newEmail.trim()) return;
    const newSub: Subscriber = {
      id: Date.now().toString(),
      email: newEmail,
      name: newName || newEmail.split("@")[0],
      status: "active",
      tier: "free",
      joined: new Date(),
      lastOpened: new Date(),
      openRate: 100,
    };
    setSubs([newSub, ...subs]);
    setNewEmail("");
    setNewName("");
    setShowAdd(false);
  };

  const removeSubscriber = (id: string) => {
    setSubs(subs.filter((s) => s.id !== id));
  };

  const tierBadges = {
    free: "",
    premium: "★",
    patron: "♦",
  };

  return (
    <div className="sample-editorial crud-editorial">
      <header className="subs-header">
        <div className="subs-title">
          <h1>Subscribers</h1>
          <p className="subs-count">
            {subs.filter((s) => s.status === "active").length} active
            subscribers
          </p>
        </div>
        <Dialog.Root open={showAdd} onOpenChange={setShowAdd}>
          <Dialog.Trigger className="btn btn-primary">
            Add subscriber
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="dialog-backdrop" />
            <Dialog.Popup className="dialog-popup editorial-dialog">
              <Dialog.Title className="dialog-title">
                Add new subscriber
              </Dialog.Title>
              <Field.Root className="field-root">
                <Field.Label className="field-label">Email address</Field.Label>
                <Input
                  className="input"
                  type="email"
                  placeholder="reader@example.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </Field.Root>
              <Field.Root className="field-root">
                <Field.Label className="field-label">
                  Name (optional)
                </Field.Label>
                <Input
                  className="input"
                  placeholder="Full name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </Field.Root>
              <div className="dialog-actions">
                <Dialog.Close className="btn btn-ghost">Cancel</Dialog.Close>
                <Button className="btn btn-primary" onClick={addSubscriber}>
                  Add
                </Button>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </header>

      <Separator className="editorial-rule" />

      <div className="subs-controls">
        <div className="search-box">
          <Input
            className="input search-input"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Tabs.Root
          value={statusFilter}
          onValueChange={setStatusFilter}
          className="status-tabs"
        >
          <Tabs.List className="tabs-list editorial-tabs">
            <Tabs.Tab value="all" className="tabs-tab">
              All
            </Tabs.Tab>
            <Tabs.Tab value="active" className="tabs-tab">
              Active
            </Tabs.Tab>
            <Tabs.Tab value="unsubscribed" className="tabs-tab">
              Unsubscribed
            </Tabs.Tab>
            <Tabs.Tab value="bounced" className="tabs-tab">
              Bounced
            </Tabs.Tab>
            <Tabs.Indicator className="tabs-indicator" />
          </Tabs.List>
        </Tabs.Root>
      </div>

      <div className="subs-table">
        <div className="table-header">
          <span className="col-name">Subscriber</span>
          <span className="col-tier">Tier</span>
          <span className="col-status">Status</span>
          <span className="col-joined">Joined</span>
          <span className="col-rate">Open rate</span>
          <span className="col-actions"></span>
        </div>
        <ScrollArea.Root className="table-scroll">
          <ScrollArea.Viewport className="table-viewport">
            {filteredSubs.map((sub, i) => (
              <motion.div
                key={sub.id}
                className="table-row"
                data-status={sub.status}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="col-name">
                  <span className="sub-name">{sub.name}</span>
                  <span className="sub-email">{sub.email}</span>
                </div>
                <span className="col-tier" data-tier={sub.tier}>
                  {tierBadges[sub.tier]} {sub.tier}
                </span>
                <span className="col-status" data-status={sub.status}>
                  {sub.status}
                </span>
                <span className="col-joined">
                  {sub.joined.toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="col-rate">{sub.openRate}%</span>
                <span className="col-actions">
                  <Menu.Root>
                    <Menu.Trigger className="btn btn-ghost btn-sm">
                      •••
                    </Menu.Trigger>
                    <Menu.Portal>
                      <Menu.Positioner className="menu-positioner">
                        <Menu.Popup className="menu-popup">
                          <Menu.Item className="menu-item">
                            View profile
                          </Menu.Item>
                          <Menu.Item className="menu-item">
                            Send email
                          </Menu.Item>
                          <Menu.Item className="menu-item">
                            Change tier
                          </Menu.Item>
                          <Menu.Separator className="menu-separator" />
                          <Menu.Item
                            className="menu-item menu-item-danger"
                            onClick={() => removeSubscriber(sub.id)}
                          >
                            Remove
                          </Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                </span>
              </motion.div>
            ))}
          </ScrollArea.Viewport>
        </ScrollArea.Root>
      </div>

      <footer className="subs-footer">
        <Separator className="editorial-rule" />
        <p>
          Showing {filteredSubs.length} of {subs.length} subscribers
        </p>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════════════════

export default function SampleFour() {
  const theme = useCurrentTheme();

  return (
    <div className="sample-container sample-four">
      <AnimatePresence mode="wait">
        {theme === "brutalist" && (
          <motion.div
            key="brutalist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BrutalistCRUD />
          </motion.div>
        )}
        {theme === "cloud-nine" && (
          <motion.div
            key="cloud"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CloudNineCRUD />
          </motion.div>
        )}
        {theme === "synthwave" && (
          <motion.div
            key="synthwave"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SynthwaveCRUD />
          </motion.div>
        )}
        {theme === "type-specimen" && (
          <motion.div
            key="editorial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TypeSpecimenCRUD />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
