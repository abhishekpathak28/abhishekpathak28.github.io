import { useState, useMemo } from "react";

type Category = "all" | "shipped" | "prototype" | "devlog";

interface ProjectPost {
  id: string;
  name: string;
  handle: string;
  category: Exclude<Category, "all">;
  badge: string;
  avatarBg: string;
  initials: string;
  description: string;
  bannerTitle: string;
  bannerSub: string;
  tags: string[];
  verified?: boolean;
  primaryLink?: { label: string; url: string };
  secondaryLink?: { label: string; url: string };
}

const PROJECTS: ProjectPost[] = [
  {
    id: "car-dash-3d",
    name: "Car Dash 3D",
    handle: "@shipped · Google Play Store",
    category: "shipped",
    badge: "CD",
    avatarBg: "#b8e1ff",
    initials: "CD",
    verified: true,
    description:
      "Engineered a cloud-based Addressables system across 70 levels, cutting the initial build size from ~200 MB down to ~75 MB without compromising gameplay speed.",
    bannerTitle: "[ Add Game Screenshot / GIF Here ]",
    bannerSub: "70 Levels · Mobile Performance Optimization",
    tags: ["Unity", "Addressables", "Mobile"],
    primaryLink: { label: "▶ Play Store Link", url: "#" },
    secondaryLink: { label: "⌘ Breakdown", url: "#" },
  },
  {
    id: "squad-rush",
    name: "Squad Rush: Zombie War",
    handle: "@in-progress · Hybrid-Casual",
    category: "prototype",
    badge: "SR",
    avatarBg: "#c7f9cc",
    initials: "SR",
    description:
      "Hybrid-casual zombie shooter & crowd-runner built in Unity. Implemented spline-driven crowd physics, shooting mechanics, level progression, and visual effects.",
    bannerTitle: "[ Add Squad Rush Gameplay Clip ]",
    bannerSub: "Dreamteck Splines · Crowd Physics · VFX",
    tags: ["Unity", "C#", "Splines"],
    primaryLink: { label: "▶ Watch Demo", url: "#" },
    secondaryLink: { label: "⌘ GitHub / Notes", url: "#" },
  },
  {
    id: "ludo-rally",
    name: "Ludo Rally",
    handle: "@in-progress · Multiplayer Board",
    category: "prototype",
    badge: "LR",
    avatarBg: "#ffd6a5",
    initials: "LR",
    description:
      "Building a 2D/3D Ludo game from scratch in Unity—turn-state machines, bot AI, Firebase authentication, and WebSocket matchmaking systems.",
    bannerTitle: "[ Add Ludo Rally Screenshot ]",
    bannerSub: "State Machines · Bot AI · WebSockets",
    tags: ["Firebase", "WebSockets", "Unity UI"],
    primaryLink: { label: "▶ Preview", url: "#" },
    secondaryLink: { label: "⌘ Tech Notes", url: "#" },
  },
  {
    id: "prefabhishek",
    name: "Prefabhishek",
    handle: "@devlog · YouTube",
    category: "devlog",
    badge: "YT",
    avatarBg: "#e2c2ff",
    initials: "YT",
    description:
      "Sharing behind-the-scenes Unity devlogs, shader breakdowns, and game mechanics experiments.",
    bannerTitle: "[ Featured Devlog Thumbnail ]",
    bannerSub: "Unity Tutorials · Devlogs · VFX",
    tags: ["YouTube", "Devlogs", "Shaders"],
    primaryLink: { label: "▶ Visit Channel", url: "#" },
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PROJECTS.filter((post) => {
      const matchesTab = activeFilter === "all" || post.category === activeFilter;
      const matchesSearch =
        !q ||
        post.name.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const navItems: { label: string; value: Category }[] = [
    { label: "Home", value: "all" },
    { label: "Shipped Games", value: "shipped" },
    { label: "Prototypes", value: "prototype" },
    { label: "Devlogs", value: "devlog" },
  ];

  return (
    <div className="min-h-screen max-w-[1260px] mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_310px] gap-6">
      {/* LEFT SIDEBAR */}
      <aside className="flex flex-row lg:flex-col flex-wrap items-center lg:items-stretch gap-2 lg:sticky lg:top-4 h-fit">
        <div className="text-3xl font-bold px-3 py-1 tracking-wide">AP / ✎</div>

        {navItems.map((item) => {
          const isActive = activeFilter === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setActiveFilter(item.value)}
              className={`text-left px-4 py-2 text-xl transition-all border-2 ${
                isActive
                  ? "bg-white border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a] font-bold"
                  : "border-transparent hover:bg-white hover:border-[#1a1a1a]"
              }`}
              style={{
                borderRadius: "255px 20px 225px 20px / 20px 225px 20px 255px",
              }}
            >
              {item.label}
            </button>
          );
        })}

        <a
          href="mailto:youremail@example.com"
          className="mt-2 bg-[#1a1a1a] text-white text-center text-xl px-6 py-2.5 border-2 border-[#1a1a1a] hover:bg-[#333] hover:-rotate-1 transition-transform"
          style={{
            borderRadius: "255px 25px 225px 25px / 25px 225px 25px 255px",
          }}
        >
          Hire / Contact
        </a>
      </aside>

      {/* CENTER FEED */}
      <main className="border-x-2 border-[#1a1a1a] bg-[#fdfbf7] min-h-[90vh]">
        {/* Tabs */}
        <div className="flex border-b-2 border-[#1a1a1a] bg-white sticky top-0 z-10">
          {(["all", "shipped", "prototype"] as Category[]).map((tab) => {
            const label =
              tab === "all" ? "For you" : tab === "shipped" ? "Shipped" : "In Progress";
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`flex-1 py-3.5 text-lg relative hover:bg-[#f0ece3] transition-colors ${
                  isActive ? "font-bold text-[#1a1a1a]" : "text-[#555555]"
                }`}
              >
                {label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-[20%] w-[60%] h-1 bg-[#1d9bf0]"
                    style={{ borderRadius: "10px 4px 10px 4px" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Intro / Composer */}
        <section className="p-5 border-b-2 border-[#1a1a1a] bg-white flex gap-3.5 items-start">
          <div
            className="w-12 h-12 shrink-0 flex items-center justify-center font-bold text-xl bg-[#ffe08a] border-2 border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a]"
            style={{ borderRadius: "50% 45% 52% 48% / 48% 52% 45% 50%" }}
          >
            AP
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold leading-tight">
              Abhishek Pathak <span className="text-[#1d9bf0] text-lg">✔</span>
            </h1>
            <p className="text-[#555555] text-lg mt-1 mb-2.5">
              Unity Game Developer · C#, 2D/3D Gameplay Systems, Optimization &amp; Level Design.
              Building games from scratch and sketching out devlogs.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Unity 6", "C#", "Blender", "Addressables"].map((skill) => (
                <span key={skill} className="sketch-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Project Posts */}
        {filteredPosts.length === 0 ? (
          <div className="p-10 text-center text-[#555555] text-xl">
            No projects match "{searchQuery}".
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="p-5 border-b-2 border-[#1a1a1a] bg-white hover:bg-[#fffdf7] flex gap-3.5 transition-colors"
            >
              <div
                className="w-11 h-11 shrink-0 flex items-center justify-center font-bold text-lg border-2 border-[#1a1a1a]"
                style={{
                  backgroundColor: post.avatarBg,
                  borderRadius: "48% 52% 46% 54% / 52% 48% 54% 46%",
                }}
              >
                {post.initials}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <span className="font-bold text-xl">{post.name}</span>
                  {post.verified && <span className="text-[#1d9bf0] text-base">✔</span>}
                  <span className="text-[#555555] text-base">{post.handle}</span>
                </div>

                <p className="text-lg mb-3">{post.description}</p>

                <div className="sketch-box p-3.5 mb-3 bg-[#fdfbf7]">
                  <div
                    className="h-36 border-2 border-[#1a1a1a] mb-2.5 flex flex-col items-center justify-center text-center px-3"
                    style={{
                      borderRadius: "12px 4px 14px 6px",
                      background:
                        "repeating-linear-gradient(-45deg, #f4efe4, #f4efe4 10px, #ebe4d5 10px, #ebe4d5 20px)",
                    }}
                  >
                    <span className="text-xl font-bold">{post.bannerTitle}</span>
                    <small className="text-[#555555] text-base">{post.bannerSub}</small>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="sketch-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-5 text-[#555555] text-base">
                  {post.primaryLink && (
                    <a
                      href={post.primaryLink.url}
                      className="hover:text-[#1a1a1a] hover:underline"
                    >
                      {post.primaryLink.label}
                    </a>
                  )}
                  {post.secondaryLink && (
                    <a
                      href={post.secondaryLink.url}
                      className="hover:text-[#1a1a1a] hover:underline"
                    >
                      {post.secondaryLink.label}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-4 h-fit">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects..."
          className="w-full px-4 py-2.5 text-lg bg-white border-2 border-[#1a1a1a] focus:outline-none focus:shadow-[3px_3px_0px_#1a1a1a]"
          style={{
            borderRadius: "255px 20px 225px 20px / 20px 225px 20px 255px",
          }}
        />

        <div className="sketch-box p-4">
          <h2 className="text-xl font-bold border-b-2 border-dashed border-[#1a1a1a] pb-1 mb-3">
            Current Status
          </h2>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-[#555555]">Availability</div>
              <div className="font-bold text-lg">Open for Mid-Level Unity Roles</div>
            </div>
            <div>
              <div className="text-sm text-[#555555]">Core Stack</div>
              <div className="font-bold text-lg">Unity · C# · URP/HDRP · Blender</div>
            </div>
            <div>
              <div className="text-sm text-[#555555]">Optimization</div>
              <div className="font-bold text-lg">Addressables · DOTween · UniRx</div>
            </div>
          </div>
        </div>

        <div className="sketch-box p-4">
          <h2 className="text-xl font-bold border-b-2 border-dashed border-[#1a1a1a] pb-1 mb-3">
            Elsewhere
          </h2>
          <div className="space-y-3">
            {[
              { name: "GitHub", sub: "@abhishekpathak28", cta: "Follow", url: "https://github.com/abhishekpathak28" },
              { name: "LinkedIn", sub: "Abhishek Pathak", cta: "Connect", url: "#" },
              { name: "YouTube", sub: "Prefabhishek", cta: "Watch", url: "#" },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold leading-tight">{item.name}</div>
                  <div className="text-sm text-[#555555]">{item.sub}</div>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#1a1a1a] text-white text-sm px-3.5 py-1 border-2 border-[#1a1a1a] hover:bg-[#333]"
                  style={{
                    borderRadius: "255px 25px 225px 25px / 25px 225px 25px 255px",
                  }}
                >
                  {item.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
