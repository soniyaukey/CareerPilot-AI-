import { useMemo, useState } from "react";
import {
  Bell, BriefcaseBusiness, ChevronRight, CircleHelp, LayoutDashboard,
  MessageSquareText, Mic, Search, Sparkles, Star,
  GraduationCap, FileText, Bookmark, Clock3, MapPin, Building2,
  ArrowUpRight, Check, Send, Paperclip, Trophy, Target, CalendarDays,
} from "lucide-react";

type Page = "Dashboard" | "Jobs" | "Resume" | "Interviews" | "Assistant" | "Profile";

const jobs = [
  { id: 1, title: "Frontend Developer", company: "Webline India", location: "Pune", mode: "Full-time", type: "Hybrid", match: 92, salary: "₹6–10 LPA", skills: ["React", "TypeScript", "Figma"], color: "#d9e6ff" },
  { id: 2, title: "Java Developer Intern", company: "Infosys", location: "Bengaluru", mode: "Internship", type: "On-site", match: 86, salary: "₹25k–35k", skills: ["Java", "Spring", "SQL"], color: "#e5defa" },
  { id: 3, title: "Full Stack Developer", company: "TCS", location: "Mumbai", mode: "Full-time", type: "Remote", match: 78, salary: "₹5–8 LPA", skills: ["React", "Node.js", "MongoDB"], color: "#dff1eb" },
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Jobs", icon: BriefcaseBusiness },
  { label: "Resume", icon: FileText },
  { label: "Interviews", icon: GraduationCap },
  { label: "Assistant", icon: MessageSquareText },
];

export default function App() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [saved, setSaved] = useState<number[]>([2]);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi Soniya! I’m your CareerPilot. What would you like to work on today?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [resumeName, setResumeName] = useState("Soniya_Ukey_Resume.pdf");
  const [interviewStarted, setInterviewStarted] = useState(false);

  const filteredJobs = useMemo(
    () => jobs.filter((job) => `${job.title} ${job.company} ${job.location}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  function sendMessage() {
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setMessages((old) => [...old, { role: "user", text }]);
    setChatInput("");
    window.setTimeout(() => {
      setMessages((old) => [...old, {
        role: "assistant",
        text: text.toLowerCase().includes("job")
          ? "I found 3 strong matches. Frontend Developer at Webline India has the highest match at 92%."
          : "A good next step is to strengthen Spring Boot and REST API skills, then add one measurable project to your resume.",
      }]);
    }, 350);
  }

  function toggleSaved(id: number) {
    setSaved((old) => old.includes(id) ? old.filter((item) => item !== id) : [...old, id]);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setPage("Dashboard")} aria-label="Go to dashboard">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <span>CareerPilot</span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={page === label ? "nav-item active" : "nav-item"} onClick={() => setPage(label as Page)}>
              <Icon size={19} strokeWidth={1.8} /><span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setPage("Profile")}><CircleHelp size={19} /><span>Help & support</span></button>
          <button className="profile-chip" onClick={() => setPage("Profile")}>
            <div className="avatar">SU</div>
            <div><strong>Soniya Ukey</strong><span>Student</span></div>
            <ChevronRight size={16} />
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">Monday, 16 December</span>
            <h1>{page === "Dashboard" ? "Good morning, Soniya" : page}</h1>
          </div>
          <div className="top-actions">
            <label className="search-box">
              <Search size={17} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jobs..." />
            </label>
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button>
            <button className="top-avatar" onClick={() => setPage("Profile")}>SU</button>
          </div>
        </header>

        {page === "Dashboard" && (
          <div className="dashboard-page">
            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-icon purple"><FileText size={20} /></div>
                <div><span>Resume score</span><strong>82<span>/100</span></strong></div>
                <div className="mini-progress"><i style={{ width: "82%" }} /></div>
              </article>
              <article className="stat-card">
                <div className="stat-icon blue"><Bookmark size={20} /></div>
                <div><span>Jobs saved</span><strong>{saved.length + 7}</strong></div>
                <ArrowUpRight className="stat-arrow" size={18} />
              </article>
              <article className="stat-card">
                <div className="stat-icon green"><Trophy size={20} /></div>
                <div><span>Interviews</span><strong>12</strong></div>
                <div className="trend">+4 this month</div>
              </article>
              <article className="stat-card">
                <div className="stat-icon peach"><Target size={20} /></div>
                <div><span>Profile strength</span><strong>74%</strong></div>
                <div className="mini-progress peach-bar"><i style={{ width: "74%" }} /></div>
              </article>
            </section>

            <section className="dashboard-grid">
              <article className="panel assistant-card">
                <div className="panel-heading">
                  <div><span className="panel-kicker">AI CAREER ASSISTANT</span><h2>How can I help you today?</h2></div>
                  <span className="online"><i /> Online</span>
                </div>
                <div className="assistant-preview">
                  <div className="assistant-orb"><Sparkles size={22} /></div>
                  <p>Ask about jobs, prepare for interviews, or build your learning roadmap.</p>
                </div>
                <div className="quick-prompts">
                  <button onClick={() => setPage("Jobs")}>Find matching jobs <ChevronRight size={15} /></button>
                  <button onClick={() => setPage("Resume")}>Improve my resume <ChevronRight size={15} /></button>
                  <button onClick={() => setPage("Interviews")}>Start interview <ChevronRight size={15} /></button>
                </div>
              </article>

              <article className="panel roadmap-card">
                <div className="panel-heading"><div><span className="panel-kicker">YOUR ROADMAP</span><h2>Learning progress</h2></div><button className="text-button" onClick={() => setPage("Profile")}>View all</button></div>
                <div className="roadmap-list">
                  {[
                    ["Spring Boot", "Backend Development", "68%", "#8066d8"],
                    ["REST APIs", "Backend Development", "42%", "#5d89d8"],
                    ["Docker", "DevOps", "21%", "#52a58c"],
                  ].map(([name, category, progress, color]) => (
                    <div className="roadmap-item" key={name}>
                      <div className="roadmap-icon" style={{ background: `${color}18`, color }}><GraduationCap size={17} /></div>
                      <div className="roadmap-info"><strong>{name}</strong><span>{category}</span></div>
                      <div className="circular-progress" style={{ background: `conic-gradient(${color} ${progress}, #edf0f4 0)` }}><b>{progress}</b></div>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="recommended">
              <div className="section-heading"><div><span className="panel-kicker">RECOMMENDED FOR YOU</span><h2>Top job matches</h2></div><button className="text-button" onClick={() => setPage("Jobs")}>View all jobs <ChevronRight size={15} /></button></div>
              <div className="job-grid">
                {jobs.slice(0, 3).map((job) => <JobCard key={job.id} job={job} saved={saved.includes(job.id)} onSave={() => toggleSaved(job.id)} />)}
              </div>
            </section>
          </div>
        )}

        {page === "Jobs" && (
          <section className="page-section">
            <div className="section-heading"><div><span className="panel-kicker">EXPLORE OPPORTUNITIES</span><h2>Recommended jobs</h2></div><button className="primary-button"><Search size={17} /> Find jobs</button></div>
            <div className="job-grid">
              {filteredJobs.map((job) => <JobCard key={job.id} job={job} saved={saved.includes(job.id)} onSave={() => toggleSaved(job.id)} />)}
            </div>
          </section>
        )}

        {page === "Resume" && (
          <section className="page-section resume-layout">
            <article className="panel upload-panel">
              <div className="panel-heading"><div><span className="panel-kicker">YOUR RESUME</span><h2>Resume analyzer</h2></div></div>
              <label className="drop-zone">
                <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => e.target.files?.[0] && setResumeName(e.target.files[0].name)} />
                <div className="upload-icon"><FileText size={28} /></div>
                <strong>{resumeName}</strong>
                <span>Click to replace · PDF or DOCX</span>
                <b>Upload resume</b>
              </label>
            </article>
            <article className="panel analysis-panel">
              <div className="panel-heading"><div><span className="panel-kicker">LATEST ANALYSIS</span><h2>Resume insights</h2></div><span className="score-badge">82%</span></div>
              <h3>Detected skills</h3>
              <div className="skill-tags">{["Java", "Python", "React", "SQL", "Git", "FastAPI"].map((skill) => <span key={skill}>{skill}</span>)}</div>
              <h3>Suggested improvements</h3>
              <ul className="suggestions">
                <li><Check size={15} /> Add measurable project achievements</li>
                <li><Check size={15} /> Include Spring Boot and REST API keywords</li>
                <li><Check size={15} /> Quantify internship contributions</li>
              </ul>
            </article>
          </section>
        )}

        {page === "Interviews" && (
          <section className="page-section">
            <div className="section-heading"><div><span className="panel-kicker">PRACTICE WITH AI</span><h2>Mock interviews</h2></div></div>
            <div className="interview-layout">
              <article className="panel interview-card">
                <div className="interview-visual"><div className="mic-orbit"><Mic size={30} /></div></div>
                <h2>{interviewStarted ? "Tell me about yourself" : "Ready to practise?"}</h2>
                <p>{interviewStarted ? "Take 30–60 seconds. Structure your answer with skills, experience and career goals." : "Choose a topic and start a focused practice session."}</p>
                <div className="topic-tags">{["Java", "HR", "SQL", "Full Stack"].map((topic) => <button key={topic}>{topic}</button>)}</div>
                <button className="primary-button" onClick={() => setInterviewStarted(true)}>{interviewStarted ? "Start recording" : "Start interview"} <Mic size={17} /></button>
              </article>
              <article className="panel history-panel">
                <div className="panel-heading"><div><span className="panel-kicker">RECENT SESSIONS</span><h2>Interview history</h2></div></div>
                {[["Java Fundamentals", "Today, 10:30 AM", "86%"], ["HR Questions", "12 Dec", "78%"], ["SQL Interview", "8 Dec", "82%"]].map(([name, date, score]) => (
                  <div className="history-row" key={name}><div className="history-icon"><CalendarDays size={16} /></div><div><strong>{name}</strong><span>{date}</span></div><b>{score}</b></div>
                ))}
              </article>
            </div>
          </section>
        )}

        {page === "Assistant" && (
          <section className="page-section assistant-page">
            <article className="panel chat-panel">
              <div className="panel-heading chat-heading"><div><span className="panel-kicker">CAREERPILOT AI</span><h2>Personal assistant</h2></div><span className="online"><i /> Online</span></div>
              <div className="chat-messages">
                {messages.map((message, index) => (
                  <div className={`message ${message.role}`} key={index}>
                    {message.role === "assistant" && <div className="message-avatar"><Sparkles size={15} /></div>}
                    <p>{message.text}</p>
                  </div>
                ))}
              </div>
              <div className="chat-compose">
                <button aria-label="Attach file"><Paperclip size={18} /></button>
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Ask anything about your career..." />
                <button className="mic-button" aria-label="Voice input"><Mic size={18} /></button>
                <button className="send-button" onClick={sendMessage} aria-label="Send message"><Send size={17} /></button>
              </div>
            </article>
          </section>
        )}

        {page === "Profile" && (
          <section className="page-section">
            <article className="panel profile-panel">
              <div className="profile-banner" />
              <div className="profile-details">
                <div className="large-avatar">SU</div>
                <div className="profile-name"><h2>Soniya Ukey</h2><p>B.Tech Computer Science · Fresher</p></div>
                <button className="primary-button">Edit profile</button>
              </div>
              <div className="profile-fields">
                <label><span>Skills</span><div className="skill-tags">{["Java", "React", "SQL", "Python"].map((skill) => <b key={skill}>{skill}</b>)}</div></label>
                <label><span>Preferred role</span><strong>Full Stack Developer</strong></label>
                <label><span>Preferred location</span><strong>Bengaluru / Remote</strong></label>
              </div>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}

function JobCard({ job, saved, onSave }: { job: typeof jobs[number]; saved: boolean; onSave: () => void }) {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="company-logo" style={{ background: job.color }}>{job.company.slice(0, 1)}</div>
        <button className={saved ? "save-button saved" : "save-button"} onClick={onSave} aria-label="Save job">{saved ? <Star size={18} fill="currentColor" /> : <Bookmark size={18} />}</button>
      </div>
      <span className="match-badge">{job.match}% match</span>
      <h3>{job.title}</h3>
      <div className="company-name"><Building2 size={14} /> {job.company}</div>
      <div className="job-meta"><span><MapPin size={14} /> {job.location}</span><span><Clock3 size={14} /> {job.mode}</span></div>
      <div className="job-skills">{job.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      <div className="job-footer"><strong>{job.salary}</strong><button>View job <ChevronRight size={15} /></button></div>
    </article>
  );
}
