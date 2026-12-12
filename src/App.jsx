import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase.js";

let accessToken = "";
async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...(options.headers || {}) }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Connecting…");
  const [memories, setMemories] = useState([]);
  const [memoryDraft, setMemoryDraft] = useState("");
  const [showMemory, setShowMemory] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  async function loadConversations() {
    const rows = await api("/api/conversations");
    setConversations(rows);
    return rows;
  }
  async function loadMemories() { setMemories(await api("/api/memories")); }

  useEffect(() => {
    if (!supabase) { setError("Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the frontend environment."); setAuthReady(true); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session); accessToken = data.session?.access_token || ""; setAuthReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession); accessToken = nextSession?.access_token || "";
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    (async () => {
      try {
        const health = await api("/api/health");
        setStatus(health.configured ? `Online · ${health.model}` : "Needs API key");
        const rows = await loadConversations();
        await loadMemories();
        if (rows.length) await openConversation(rows[0].id);
        else await newConversation();
      } catch (e) { setError(e.message); setStatus("Offline"); }
    })();
  }, [session?.user?.id]);

  async function submitAuth(e) {
    e.preventDefault(); setAuthBusy(true); setError("");
    try {
      const action = authMode === "signup" ? supabase.auth.signUp({ email: email.trim(), password }) : supabase.auth.signInWithPassword({ email: email.trim(), password });
      const { data, error } = await action;
      if (error) throw error;
      if (authMode === "signup" && !data.session) setError("Account created. Check your email to confirm it, then sign in.");
    } catch (e) { setError(e.message); }
    finally { setAuthBusy(false); }
  }

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy]);

  async function newConversation() {
    try {
      const item = await api("/api/conversations", { method: "POST", body: "{}" });
      setActiveId(item.id); setMessages([]); await loadConversations();
      inputRef.current?.focus();
    } catch (e) { setError(e.message); }
  }
  async function openConversation(id) {
    try {
      setActiveId(id);
      setMessages(await api(`/api/conversations/${id}/messages`));
      setError("");
    } catch (e) { setError(e.message); }
  }
  async function sendMessage(e) {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || busy || !activeId) return;
    setDraft(""); setError("");
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setBusy(true);
    try {
      const result = await api("/api/chat", {
        method: "POST", body: JSON.stringify({ conversationId: activeId, message: text })
      });
      setMessages(prev => [...prev, { role: "assistant", content: result.answer }]);
      await loadConversations();
    } catch (e) {
      setError(e.message);
      setMessages(prev => [...prev, { role: "assistant", content: "I couldn't complete that request. Please check the setup and try again." }]);
    } finally { setBusy(false); inputRef.current?.focus(); }
  }
  async function saveMemory(e) {
    e.preventDefault();
    if (!memoryDraft.trim()) return;
    try {
      await api("/api/memories", { method: "POST", body: JSON.stringify({ content: memoryDraft }) });
      setMemoryDraft(""); await loadMemories();
    } catch (e) { setError(e.message); }
  }
  async function deleteMemory(id) {
    await api(`/api/memories/${id}`, { method: "DELETE" });
    await loadMemories();
  }
  async function deleteConversation(id) {
    if (!confirm("Delete this conversation?")) return;
    await api(`/api/conversations/${id}`, { method: "DELETE" });
    const rows = await loadConversations();
    if (activeId === id) {
      if (rows.length) await openConversation(rows[0].id);
      else await newConversation();
    }
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }
  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setError("Speech recognition is not supported in this browser. Try Chrome."); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = event => setDraft(prev => `${prev}${prev ? " " : ""}${event.results[0][0].transcript}`);
    recognition.onerror = () => setError("Voice input was not available. Check microphone permission.");
    recognition.start();
  }

  if (!authReady) return <div className="auth-shell"><section className="auth-card"><div className="brand-mark">C</div><h1>Preparing your private workspace…</h1><p>Checking your secure session.</p></section></div>;
  if (!session) return (
    <div className="auth-shell"><section className="auth-card"><div className="brand-mark">C</div><span className="eyebrow">A CLEARER WAY TO THINK AND BUILD</span><h1>{authMode === "signin" ? "Welcome back." : "Make room for your next idea."}</h1><p>Your personal AI workspace for thoughtful conversations, practical planning, and notes you choose to keep.</p><div className="auth-points"><span>Private account workspace</span><span>Saved notes under your control</span><span>Mobile-friendly chat</span></div>
      <form onSubmit={submitAuth} className="auth-form"><label>Email<input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Password<input type="password" autoComplete={authMode === "signin" ? "current-password" : "new-password"} minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label><button className="send-button" disabled={authBusy}>{authBusy ? "Please wait…" : authMode === "signin" ? "Sign in" : "Create account"}</button></form>
      <button className="auth-switch" onClick={() => { setAuthMode(authMode === "signin" ? "signup" : "signin"); setError(""); }}>{authMode === "signin" ? "New to Candy? Create an account" : "Already registered? Sign in"}</button>{error && <div className="error-banner">{error}</div>}
    </section></div>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">C</div><div><strong>Candy AI</strong><small>Think clearly. Move forward.</small></div></div>
        <button className="new-chat" onClick={newConversation}>＋ New conversation</button>
        <div className="side-label">YOUR CHATS</div>
        <div className="chat-list">
          {conversations.map(c => <div className={`chat-row ${activeId === c.id ? "selected" : ""}`} key={c.id}>
            <button onClick={() => openConversation(c.id)} title={c.title}>{c.title}</button>
            <button className="delete-chat" onClick={() => deleteConversation(c.id)} aria-label="Delete conversation">×</button>
          </div>)}
        </div>
        <div className="sidebar-bottom">
          <button className="memory-toggle" onClick={() => { setShowMemory(!showMemory); loadMemories(); }}>◇ Saved memory <span>{memories.length}</span></button>
          <div className="status"><i className={status.startsWith("Online") ? "online" : ""}></i>{status}</div><button className="auth-switch" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="eyebrow">YOUR PRIVATE AI WORKSPACE</span><h1>What are we moving forward today?</h1></div>
          <button className="icon-button" onClick={() => setShowMemory(!showMemory)} title="Saved memory">◇</button>
        </header>

        {showMemory && <section className="memory-panel">
          <div className="panel-heading"><div><strong>Saved memory</strong><p>Notes you choose to save for future conversations.</p></div><button onClick={() => setShowMemory(false)}>×</button></div>
          <form onSubmit={saveMemory} className="memory-form"><input value={memoryDraft} onChange={e => setMemoryDraft(e.target.value)} placeholder="Add a note for Candy…" maxLength={1000}/><button type="submit">Save</button></form>
          <div className="memory-items">{memories.map(m => <div className="memory-item" key={m.id}><span>{m.content}</span><button onClick={() => deleteMemory(m.id)}>Remove</button></div>)}</div>
        </section>}

        <section className="conversation">
          {messages.length === 0 && <div className="welcome">
            <div className="welcome-orb">C</div><span className="eyebrow">CANDY AI</span><h2>Turn a thought into a next step.</h2>
            <p>Think something through, make a plan, or keep a useful note close at hand.</p>
            <div className="suggestions">
              {["Help me turn an idea into a plan","Explain a difficult idea simply","Help me organize a project"].map(s => <button key={s} onClick={() => setDraft(s)}>{s} <span>↗</span></button>)}
            </div>
          </div>}
          {messages.map((m, i) => <article className={`message ${m.role}`} key={`${i}-${m.role}`}>
            <div className="avatar">{m.role === "assistant" ? "C" : "Y"}</div>
            <div className="message-body"><div className="message-label">{m.role === "assistant" ? "CANDY" : "YOU"}</div><div className="message-text">{m.content}</div>
              {m.role === "assistant" && <button className="speak-button" onClick={() => speak(m.content)}>▶ Read aloud</button>}
            </div>
          </article>)}
          {busy && <article className="message assistant"><div className="avatar">C</div><div className="message-body"><div className="message-label">CANDY</div><div className="typing"><i></i><i></i><i></i></div></div></article>}
          <div ref={bottomRef}/>
        </section>

        <div className="composer-wrap">
          {error && <div className="error-banner">{error}<button onClick={() => setError("")}>×</button></div>}
          <form className="composer" onSubmit={sendMessage}>
            <textarea ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} placeholder="Message Candy…" rows="1" />
            <div className="composer-actions"><span>Enter to send · Shift + Enter for a new line</span><div><button type="button" className="voice-button" onClick={startVoiceInput} title="Voice input">🎙</button><button type="submit" className="send-button" disabled={busy || !draft.trim()}>↑</button></div></div>
          </form>
          <p className="disclaimer">Candy can make mistakes. Check important information. Voice features depend on your browser.</p>
        </div>
      </main>
    </div>
  );
}
