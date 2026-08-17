"use client";

import { useMemo, useState } from "react";

type IconName =
  | "home" | "message" | "users" | "bell" | "bookmark" | "file" | "activity" | "contact" | "settings"
  | "search" | "plus" | "sun" | "moon" | "chevron" | "hash" | "paperclip" | "send" | "phone" | "video"
  | "more" | "spark" | "command" | "check" | "arrow" | "download" | "filter" | "close";

const icons: Record<IconName, string> = {
  home: "⌂", message: "◌", users: "◉", bell: "♢", bookmark: "▱", file: "□", activity: "↗", contact: "◎", settings: "◒",
  search: "⌕", plus: "+", sun: "☼", moon: "◐", chevron: "⌄", hash: "#", paperclip: "⌕", send: "➤", phone: "◡", video: "▣",
  more: "•••", spark: "✦", command: "⌘", check: "✓", arrow: "→", download: "↓", filter: "≡", close: "×",
};

function Icon({ name, size = "md" }: { name: IconName; size?: "sm" | "md" | "lg" }) {
  return <span aria-hidden="true" className={`icon icon-${size}`}>{icons[name]}</span>;
}

const conversations = [
  { name: "Maya Chen", preview: "The new onboarding flow is ready for…", time: "10:42 AM", initials: "MC", color: "peach", status: "online", unread: 3, label: "Design sync", priority: true },
  { name: "Product Guild", preview: "Alex: I added the research notes.", time: "9:18 AM", initials: "PG", color: "violet", status: "group", unread: 0, label: "8 members", group: true },
  { name: "Jagan M", preview: "Let’s ship this by Friday. 🚀", time: "Yesterday", initials: "JM", color: "blue", status: "away", unread: 0, label: "Direct message" },
  { name: "Northstar launch", preview: "You: Sounds good, I’ll take this.", time: "Yesterday", initials: "NL", color: "yellow", status: "group", unread: 0, label: "Private channel", group: true },
  { name: "Sarah Kim", preview: "Shared a Figma file with you", time: "Mon", initials: "SK", color: "mint", status: "offline", unread: 0, label: "Direct message", file: true },
];

const messages = [
  { author: "Maya Chen", initials: "MC", color: "peach", time: "10:34 AM", text: "I’ve been refining the onboarding flow based on the last round of interviews. The biggest opportunity is making the first moment feel more purposeful.", reactions: ["✨ 4", "💛 2"] },
  { author: "You", initials: "AR", color: "ink", time: "10:36 AM", text: "Love that direction. I noticed people are looking for a clear win before they commit to setting up their workspace. What if we made that the first milestone?", mine: true },
  { author: "Maya Chen", initials: "MC", color: "peach", time: "10:38 AM", text: "Exactly. I mocked up a lighter version that gets them there in under 60 seconds.", attachment: true },
  { author: "You", initials: "AR", color: "ink", time: "10:40 AM", text: "This feels much more intentional. I’ll pull the key insight into the product brief and tag the engineering notes.", mine: true, reactions: ["👍 1"] },
];

const navItems: { label: string; icon: IconName; badge?: string }[] = [
  { label: "Home", icon: "home" }, { label: "Messages", icon: "message", badge: "8" }, { label: "Groups", icon: "users" },
  { label: "Mentions", icon: "bell", badge: "2" }, { label: "Saved", icon: "bookmark" }, { label: "Files", icon: "file" },
  { label: "Activity", icon: "activity" }, { label: "Contacts", icon: "contact" },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("Messages");
  const [activeConversation, setActiveConversation] = useState("Maya Chen");
  const [search, setSearch] = useState("");
  const [composer, setComposer] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [showCommand, setShowCommand] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showActivity, setShowActivity] = useState(false);

  const filtered = useMemo(() => conversations.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())), [search]);
  const active = conversations.find((item) => item.name === activeConversation) ?? conversations[0];

  const sendMessage = () => {
    if (!composer.trim()) return;
    setSent([...sent, composer.trim()]);
    setComposer("");
  };

  return (
    <main className={dark ? "app-shell dark" : "app-shell"}>
      <aside className={`rail ${collapsed ? "rail-collapsed" : ""}`}>
        <button className="brand" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse navigation"><div className="brand-mark">r<span>q</span></div>{!collapsed && <span className="brand-name">relay</span>}</button>
        <nav className="rail-nav" aria-label="Primary navigation">
          {navItems.map((item) => <button key={item.label} className={`rail-item ${activeNav === item.label ? "active" : ""}`} onClick={() => { setActiveNav(item.label); if (item.label === "Activity") setShowActivity(true); }} title={item.label}><Icon name={item.icon} /><span className="rail-label">{item.label}</span>{item.badge && <b>{item.badge}</b>}</button>)}
        </nav>
        <div className="rail-bottom"><button className="rail-item" onClick={() => setActiveNav("Settings")} title="Settings"><Icon name="settings" /><span className="rail-label">Settings</span></button><button className="profile-mini" onClick={() => setShowProfile(true)} aria-label="Open profile"><span className="avatar avatar-ink">AR</span><span className="presence-dot" /><span className="rail-label profile-copy"><strong>Alex Rivera</strong><small>Available</small></span><Icon name="chevron" /></button><button className="rail-item theme-button" onClick={() => setDark(!dark)} title="Toggle theme"><Icon name={dark ? "sun" : "moon"} /><span className="rail-label">{dark ? "Light mode" : "Dark mode"}</span></button></div>
      </aside>

      <section className="conversation-panel">
        <div className="panel-header"><div><p className="eyebrow">Messages</p><h1>Inbox <span className="count-pill">8</span></h1></div><button className="icon-button accent-button" aria-label="New message"><Icon name="plus" /></button></div>
        <button className="search-field" onClick={() => setShowCommand(true)}><Icon name="search" /><span>Search conversations</span><kbd>⌘ K</kbd></button>
        <div className="conversation-tabs"><button className="tab active">All <span>8</span></button><button className="tab">Unread <span>3</span></button><button className="tab">Pinned</button></div>
        <div className="conversation-list">{filtered.length === 0 ? <div className="empty-list"><div className="empty-icon"><Icon name="search" /></div><strong>No conversations found</strong><span>Try a different search term.</span></div> : filtered.map((item) => <button className={`conversation-item ${activeConversation === item.name ? "selected" : ""}`} key={item.name} onClick={() => setActiveConversation(item.name)}><span className={`avatar avatar-${item.color}`}>{item.initials}{item.status === "online" && <i className="avatar-status" />}</span><span className="conversation-copy"><span className="conversation-top"><strong>{item.name}</strong><time>{item.time}</time></span><span className="conversation-bottom"><span>{item.file && <Icon name="file" size="sm" />}{item.preview}</span>{item.priority && <em>●</em>}</span></span>{item.unread > 0 && <b className="unread-badge">{item.unread}</b>}</button>)}</div>
        <div className="panel-footer"><button className="add-space"><span>+</span><span><strong>Create a space</strong><small>Organize your work</small></span><Icon name="arrow" /></button></div>
      </section>

      <section className="chat-panel">
        <header className="chat-header"><div className="chat-identity"><span className={`avatar avatar-${active.color}`}>{active.initials}<i className="avatar-status" /></span><div><h2>{active.name}</h2><p><span className="online-dot" />{active.group ? active.label : "Active now"}</p></div></div><div className="chat-actions"><button className="icon-button subtle" onClick={() => setShowCommand(true)} aria-label="Search this conversation"><Icon name="search" /></button><button className="icon-button subtle" aria-label="Start voice call"><Icon name="phone" /></button><button className="icon-button subtle" aria-label="Start video call"><Icon name="video" /></button><button className="icon-button subtle" aria-label="More actions"><Icon name="more" /></button></div></header>
        <div className="topic-bar"><div className="topic-label"><Icon name="spark" /><span>Topic</span></div><button className="topic active">Product direction <span>12</span></button><button className="topic">Design feedback <span>7</span></button><button className="topic">Follow-ups</button><button className="topic-add" aria-label="Add topic">+</button><button className="summary-trigger" onClick={() => setShowSummary(true)}><Icon name="spark" /> Summarize</button></div>
        <div className="messages" aria-label="Conversation with Maya Chen"><div className="date-rule"><span>Today, June 18</span></div>{messages.map((message, index) => <div className={`message-row ${message.mine ? "mine" : ""}`} key={`${message.author}-${index}`}><span className={`avatar avatar-${message.color} message-avatar`}>{message.initials}</span><div className="message-content"><div className="message-meta"><strong>{message.author}</strong><time>{message.time}</time>{message.author === "Maya Chen" && index === 0 && <span className="role-tag">Product</span>}</div><div className={`message-bubble ${message.mine ? "mine-bubble" : ""}`}>{message.text}{message.attachment && <div className="attachment-card"><div className="file-thumb">▧</div><div><strong>onboarding-flow-v3.fig</strong><span>Figma file · 4.8 MB</span></div><button aria-label="Download attachment"><Icon name="download" /></button></div>}</div>{message.reactions && <div className="reactions">{message.reactions.map((reaction) => <button key={reaction}>{reaction}</button>)}<button className="add-reaction">+</button></div>}{message.mine && index === 3 && <span className="read-state"><Icon name="check" /> Read</span>}</div><button className="message-hover" aria-label="Message actions"><Icon name="more" /></button></div>)}{sent.map((text, index) => <div className="message-row mine" key={`sent-${index}`}><span className="avatar avatar-ink message-avatar">AR</span><div className="message-content"><div className="message-meta"><strong>You</strong><time>Just now</time></div><div className="message-bubble mine-bubble">{text}</div><span className="read-state"><Icon name="check" /> Sent</span></div></div>)}<div className="typing"><span className="avatar avatar-peach">MC</span><span>Maya is thinking</span><i /><i /><i /></div></div>
        <div className="composer-wrap"><div className="smart-suggestions"><button><Icon name="spark" /> Summarize</button><button>Make concise</button><button>Add action item</button></div><div className="composer"><button className="composer-icon" aria-label="Attach file"><Icon name="paperclip" /></button><textarea aria-label="Write a message" value={composer} onChange={(event) => setComposer(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Message Maya…" rows={1} /><button className="composer-icon" aria-label="Add emoji">☺</button><button className={`send-button ${composer.trim() ? "ready" : ""}`} aria-label="Send message" onClick={sendMessage}><Icon name="send" /></button></div><div className="composer-hint"><span><kbd>⌘</kbd> + <kbd>Enter</kbd> to send</span><span>Messages are end-to-end encrypted <Icon name="check" /></span></div></div>
      </section>

      {showSummary && <div className="overlay-panel summary-panel"><div className="drawer-head"><div><p className="eyebrow">Conversation intelligence</p><h2>Quick summary</h2></div><button className="icon-button subtle" onClick={() => setShowSummary(false)}><Icon name="close" /></button></div><div className="summary-highlight"><span className="spark-orb"><Icon name="spark" /></span><div><strong>Updated just now</strong><p>4 messages · 6 min read</p></div></div><div className="summary-section"><h3>Key points</h3><p>The team is simplifying onboarding to create an immediate, purposeful first win.</p><p>Early research shows users need clarity before committing to workspace setup.</p></div><div className="summary-section"><h3>Decisions <span>2</span></h3><div className="decision"><Icon name="check" /><span>Make the first milestone achievable in under 60 seconds.</span></div><div className="decision"><Icon name="check" /><span>Lead with the user outcome, not the setup steps.</span></div></div><div className="summary-section"><h3>Action items <span>1</span></h3><div className="action-item"><span className="check-box" /><span>Pull key insight into product brief</span><time>Today</time></div></div><button className="full-button">Open action items <Icon name="arrow" /></button></div>}
      {showActivity && <div className="overlay-panel activity-panel"><div className="drawer-head"><div><p className="eyebrow">Your workspace</p><h2>Activity</h2></div><button className="icon-button subtle" onClick={() => setShowActivity(false)}><Icon name="close" /></button></div><div className="activity-filter"><button className="active">All activity</button><button>Mentions</button><button>Files</button></div>{["Maya mentioned you in Product direction", "Sarah shared onboarding-research.pdf", "You reacted to Alex’s message", "Northstar launch has a new reply"].map((text, index) => <div className="activity-item" key={text}><span className={`activity-symbol activity-${index}`}><Icon name={index === 1 ? "file" : index === 2 ? "spark" : "message"} /></span><div><strong>{text}</strong><p>{index === 1 ? "Sarah Kim · 24 min ago" : "Product Guild · Today"}</p></div><Icon name="chevron" /></div>)}</div>}
      {showProfile && <div className="overlay-panel profile-panel"><div className="profile-cover" /><button className="profile-close icon-button subtle" onClick={() => setShowProfile(false)}><Icon name="close" /></button><div className="profile-main"><span className="avatar avatar-ink profile-avatar">AR</span><button className="edit-avatar">Edit photo</button><h2>Alex Rivera</h2><p>@alex · Product design</p><div className="profile-status"><span className="online-dot" /> Available <Icon name="chevron" /></div><div className="profile-actions"><button><Icon name="contact" /> View profile</button><button><Icon name="settings" /> Preferences</button><button><Icon name="bell" /> Notifications</button></div></div></div>}
      {showCommand && <div className="command-overlay" onClick={() => setShowCommand(false)}><div className="command-center" onClick={(event) => event.stopPropagation()}><div className="command-input"><Icon name="search" /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search messages, people, files…" /><kbd>ESC</kbd></div><div className="command-content"><p className="command-label">Suggested</p><button className="command-row"><span className="command-icon yellow"><Icon name="spark" /></span><span><strong>Summarize Maya Chen</strong><small>Generate a quick summary of this conversation</small></span><Icon name="arrow" /></button><button className="command-row"><span className="command-icon blue"><Icon name="message" /></span><span><strong>Start a new conversation</strong><small>Connect with someone on your team</small></span><kbd>⌘ N</kbd></button><p className="command-label">Jump to</p>{["Product Guild", "Saved messages", "Shared files", "Settings"].map((item, index) => <button className="command-row compact" key={item}><span className="command-icon muted"><Icon name={index === 0 ? "users" : index === 1 ? "bookmark" : index === 2 ? "file" : "settings"} /></span><strong>{item}</strong><span className="command-shortcut">{index + 1}</span></button>)}</div><div className="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span><span><kbd>ESC</kbd> Close</span></div></div></div>}
    </main>
  );
}
