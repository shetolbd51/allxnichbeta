import { useState } from "react";

const TOPICS = [
  { label: "Bitcoin ₿", value: "Bitcoin", color: "#F7931A" },
  { label: "Web3 🌐", value: "Web3", color: "#627EEA" },
  { label: "Web2 vs Web3 ⚡", value: "Web2 vs Web3", color: "#00D4AA" },
  { label: "L0 Protocol 🏗️", value: "L0 Protocol", color: "#06B6D4" },
  { label: "L1 Blockchain 🔗", value: "L1 Blockchain", color: "#E84142" },
  { label: "L2 Scaling ⚡", value: "L2 Scaling", color: "#8B5CF6" },
  { label: "L3 AppChain 🚀", value: "L3 AppChain", color: "#10B981" },
  { label: "NFT 🎨", value: "NFT", color: "#EC4899" },
  { label: "DeFi 💰", value: "DeFi", color: "#F59E0B" },
  { label: "DEX 🔄", value: "DEX", color: "#3B82F6" },
  { label: "CEX 🏦", value: "CEX Exchange", color: "#6366F1" },
  { label: "Crypto Market 📊", value: "Crypto Market", color: "#EF4444" },
  { label: "Tokenomics 🪙", value: "Tokenomics", color: "#FBBF24" },
  { label: "DAO 🏛️", value: "DAO", color: "#A78BFA" },
  { label: "ZK Proofs 🔐", value: "Zero Knowledge Proofs", color: "#34D399" },
];

const FORMATS = [
  { label: "🧵 Viral Thread", value: "thread", desc: "8-10 tweets · Max dwell+reply" },
  { label: "💥 Single Tweet", value: "single", desc: "1 scroll-stopping tweet" },
  { label: "📚 Educational", value: "educational", desc: "P(follow)×30 optimize" },
  { label: "🔥 Hot Take", value: "hottake", desc: "P(reply)×27 maximize" },
  { label: "📰 Alpha Drop", value: "alpha", desc: "P(share)×18 maximize" },
];

const LANGS = [
  { label: "🇬🇧 English", value: "English" },
  { label: "🇧🇩 বাংলা", value: "Bengali" },
  { label: "⚡ Banglish", value: "Banglish" },
];

const SIGNALS = [
  { label: "P(reply)", weight: 27, color: "#F59E0B" },
  { label: "P(follow)", weight: 30, color: "#EC4899" },
  { label: "P(repost)", weight: 20, color: "#10B981" },
  { label: "P(share)", weight: 18, color: "#3B82F6" },
  { label: "P(dwell)", weight: 10, color: "#8B5CF6" },
  { label: "P(report)", weight: -369, color: "#EF4444" },
];

export default function App() {
  const [topic, setTopic] = useState("");
  const [custom, setCustom] = useState("");
  const [format, setFormat] = useState("thread");
  const [lang, setLang] = useState("English");
  const [loading, setLoading] = useState(false);
  const [tweets, setTweets] = useState([]);
  const [imagePrompt, setImagePrompt] = useState("");
  const [error, setError] = useState("");
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [tab, setTab] = useState("generate");

  const finalTopic = topic || custom;

  const copy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const generate = async () => {
    if (!finalTopic) { setError("⚠️ Topic বেছে নিন বা লিখুন"); return; }
    setError("");
    setLoading(true);
    setTweets([]);
    setImagePrompt("");

    const formatGuide = {
      thread: `Create a viral Twitter/X THREAD of 8-10 tweets.
- Tweet 1: Ultra-powerful hook. Bold claim or shocking stat. Makes people STOP scrolling.
- Tweet 2: Context — why this matters NOW
- Tweets 3-7: Each reveals ONE key insight. Short lines. White space for dwell time.
- Tweet 8: The surprising truth / aha moment
- Tweet 9: One-line credibility statement ("I've been in crypto since X" or "I've researched this for weeks") — boosts P(follow_author)×30
- Tweet 10: Direct question to maximize P(reply)×27
Separate tweets with: |||SPLIT|||`,

      single: `Create ONE viral tweet. Max 260 chars.
Line 1: Scroll-stopping hook
Lines 2-3: The insight (short lines, dwell-optimized)
Final line: Question or bold statement for P(reply)×27
Output only the tweet.`,

      educational: `Create an educational thread of 7-8 tweets explaining ${finalTopic}.
Start: "Most people don't understand [topic]. Here's what they're missing: 🧵"
Each tweet: One clear lesson, simply explained. Use analogies.
Second-to-last: "Who I am" credibility line — boosts P(follow_author)×30
Last: "Follow me for more [topic] breakdowns every week."
Separate tweets with: |||SPLIT|||`,

      hottake: `Create a controversial but smart hot take thread of 5-6 tweets.
Take ONE clear bold position on ${finalTopic}.
Back it up with logic and specific data.
Tweet 4: Acknowledge the counterargument fairly.
End: Direct debate question for maximum P(reply)×27.
Separate tweets with: |||SPLIT|||`,

      alpha: `Create an alpha drop thread of 6-7 tweets.
Start: "I've been deep in the ${finalTopic} rabbit hole for weeks. Here's what nobody is talking about:"
Include specific metrics, project names, or data points.
Create urgency. Short punchy lines for dwell.
End: "RT if you found this valuable" — boosts P(repost)×20
Separate tweets with: |||SPLIT|||`,
    };

    const langMap = {
      English: "Write entirely in English.",
      Bengali: "Write entirely in Bengali (বাংলা ভাষায় লিখুন).",
      Banglish: "Write in Banglish — Bengali meaning but written in English script. Example: 'Bhai, eta ekta massive opportunity. Amra ekhon early stage-e achi.'"
    };

    const prompt = `You are the world's best Crypto Twitter content strategist. You deeply understand the X Phoenix/Grok algorithm (open-sourced January 2026 at xai-org/x-algorithm).

PHOENIX ALGORITHM INTELLIGENCE:
The algorithm predicts 15 signals. Final Score = Σ(weight × P(action)):
POSITIVE: P(reply)×27, P(follow_author)×30, P(repost)×20, P(quote)×15, P(share)×18, P(dwell)×10, P(profile_click)×8, P(favorite)×1
NEGATIVE: P(not_interested)×-74, P(mute)×-74, P(block)×-74, P(report)×-369

YOUR CONTENT MUST:
1. NO external links (kills reach 50% — Phoenix pre-scoring filter removes link-heavy content)
2. DWELL optimization: Short lines. White space. Scannable. People must STOP and READ.
3. REPLY maximization: Every tweet ends with implicit hook that forces response
4. FOLLOW trigger: Include credibility signal in second-to-last tweet
5. SHARE worthy: Include one surprising insight nobody else is saying
6. NEGATIVE avoidance: Respectful, accurate, educational tone — never triggers report/mute
7. Candidate Isolation: Each tweet must score independently (Phoenix architecture)
8. Max 2 hashtags total in entire thread (Grok reads content directly)
9. Author Diversity: Vary sentence structure — don't repeat same pattern

TOPIC: ${finalTopic}
LANGUAGE: ${langMap[lang]}
FORMAT: ${formatGuide[format]}

After the content, add this separator: |||IMAGE|||
Then write ONE image generation prompt for this content. Format:
"Cinematic, high-quality digital art: [describe a visual that represents ${finalTopic}]. Style: dark crypto aesthetic, neon accents, professional. No text. 16:9 ratio."

OUTPUT: Only tweet content + image prompt. No explanations. No "Here's your thread:". Sound like a real human expert.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      if (!res.ok) throw new Error(`API Error: ${res.status}`);
      const data = await res.json();
      const text = data?.content?.[0]?.text || "";
      if (!text) throw new Error("Empty response");

      const parts = text.split("|||IMAGE|||");
      const tweetText = parts[0] || "";
      const imgPrompt = parts[1]?.trim() || "";

      const result = format === "single"
        ? [tweetText.trim()]
        : tweetText.split("|||SPLIT|||").map(t => t.trim()).filter(t => t.length > 5);

      if (result.length === 0) throw new Error("No content generated");
      setTweets(result);
      setImagePrompt(imgPrompt);
    } catch (e) {
      setError(`সমস্যা হয়েছে: ${e.message}. আবার try করুন।`);
    } finally {
      setLoading(false);
    }
  };

  const scoreEstimate = () => {
    const base = { thread: 85, single: 45, educational: 78, hottake: 90, alpha: 72 };
    return base[format] || 70;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080812", color: "#E0E0E0", fontFamily: "system-ui, -apple-system, sans-serif", padding: "20px 14px" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ display: "inline-block", background: "rgba(247,147,26,0.1)", border: "1px solid rgba(247,147,26,0.25)", borderRadius: "20px", padding: "3px 12px", marginBottom: "10px" }}>
            <span style={{ fontSize: "10px", color: "#F7931A", letterSpacing: "2px", fontWeight: "700" }}>⚡ PHOENIX/GROK ALGORITHM 2026</span>
          </div>
          <h1 style={{ fontSize: "28px", fontWeight: "900", margin: "0 0 4px", background: "linear-gradient(135deg, #F7931A 0%, #FFD700 50%, #627EEA 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Crypto X Content Engine
          </h1>
          <p style={{ color: "#444", fontSize: "12px", margin: 0 }}>15-Signal Phoenix Optimization · Web3 · Bitcoin · NFT · DeFi · L0/L1/L2/L3</p>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: "4px", background: "#0F0F1A", borderRadius: "10px", padding: "3px", marginBottom: "16px" }}>
          {[["generate", "⚡ Generate"], ["signals", "📊 Signals"], ["guide", "📖 Guide"]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: "8px", background: tab === t ? "rgba(247,147,26,0.15)" : "transparent",
              border: `1px solid ${tab === t ? "rgba(247,147,26,0.3)" : "transparent"}`,
              color: tab === t ? "#F7931A" : "#444", borderRadius: "7px",
              fontSize: "12px", fontWeight: "700", cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>

        {/* TAB: SIGNALS */}
        {tab === "signals" && (
          <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "14px", padding: "18px" }}>
            <h3 style={{ color: "#F7931A", margin: "0 0 4px", fontSize: "14px" }}>Phoenix Grok-Transformer — ১৫টি Signal</h3>
            <p style={{ color: "#444", fontSize: "11px", margin: "0 0 16px" }}>xai-org/x-algorithm official README থেকে · Final Score = Σ(weight × P(action))</p>
            <div style={{ marginBottom: "12px" }}>
              <div style={{ fontSize: "11px", color: "#10B981", fontWeight: "700", marginBottom: "8px" }}>✅ POSITIVE — বাড়ান</div>
              {[
                ["P(follow_author)", 30, "#EC4899", "সবচেয়ে বেশি weight"],
                ["P(reply)", 27, "#F59E0B", "Reply = Like × ২৭"],
                ["P(repost)", 20, "#10B981", "Viral reach"],
                ["P(quote)", 15, "#06B6D4", "Quote tweet"],
                ["P(share)", 18, "#3B82F6", "External share"],
                ["P(dwell)", 10, "#8B5CF6", "কতক্ষণ পড়লেন"],
                ["P(profile_click)", 8, "#F7931A", "Profile visit"],
                ["P(favorite)", 1, "#EF4444", "Like — সবচেয়ে কম"],
              ].map(([label, w, color, desc]) => (
                <div key={label} style={{ marginBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                    <span style={{ fontSize: "11px", color: "#888", fontFamily: "monospace" }}>{label}</span>
                    <span style={{ fontSize: "11px", color, fontFamily: "monospace" }}>×{w} — {desc}</span>
                  </div>
                  <div style={{ height: "4px", background: "#1A1A2E", borderRadius: "2px" }}>
                    <div style={{ height: "100%", width: `${Math.min(100, w * 3)}%`, background: color, borderRadius: "2px" }} />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#EF4444", fontWeight: "700", marginBottom: "8px" }}>❌ NEGATIVE — এড়ান</div>
              {[
                ["P(not_interested)", -74, "Feed-এ আর দেখাবে না"],
                ["P(mute_author)", -74, "আপনাকে mute করবে"],
                ["P(block_author)", -74, "Block করবে"],
                ["P(report)", -369, "সবচেয়ে বিপজ্জনক!"],
              ].map(([label, w, desc]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.1)", borderRadius: "6px", marginBottom: "5px" }}>
                  <span style={{ fontSize: "11px", color: "#666", fontFamily: "monospace" }}>{label}</span>
                  <span style={{ fontSize: "11px", color: "#EF4444" }}>{w} · {desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: GUIDE */}
        {tab === "guide" && (
          <div>
            {[
              { icon: "⚡", title: "Thunder — In-Network", color: "#F7931A", desc: "আপনাকে যারা follow করেন তাদের কাছে পৌঁছানো। Kafka-based realtime। Sub-millisecond lookup।" },
              { icon: "🔍", title: "Phoenix — Out-of-Network", color: "#627EEA", desc: "Two-Tower ML model। আপনার engagement history → embedding। Global corpus → embedding। Dot-product similarity দিয়ে relevant posts খুঁজে বের করে। এখানেই viral হওয়ার সুযোগ।" },
              { icon: "🔒", title: "Candidate Isolation", color: "#10B981", desc: "প্রতিটি post আলাদাভাবে score হয়। Same batch-এ অন্য posts কী আছে তাতে আপনার score পরিবর্তন হয় না।" },
              { icon: "🧠", title: "No Hand-Engineered Features", color: "#8B5CF6", desc: "Hashtag, timestamp সরাসরি rank করে না। Grok transformer user behavior থেকে নিজেই শেখে।" },
              { icon: "👥", title: "Author Diversity Penalty", color: "#EC4899", desc: "একই account-এর posts বারবার দিলে score কমে। দিনে ২-৩টি quality post করুন।" },
            ].map(item => (
              <div key={item.title} style={{ background: "#0F0F1A", border: `1px solid ${item.color}18`, borderLeft: `3px solid ${item.color}`, borderRadius: "10px", padding: "12px 14px", marginBottom: "8px" }}>
                <div style={{ color: item.color, fontWeight: "800", fontSize: "13px", marginBottom: "4px" }}>{item.icon} {item.title}</div>
                <div style={{ color: "#555", fontSize: "12px", lineHeight: "1.6" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: GENERATE */}
        {tab === "generate" && (
          <>
            {/* TOPIC */}
            <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "14px", padding: "14px", marginBottom: "10px" }}>
              <div style={{ fontSize: "10px", color: "#444", letterSpacing: "2px", marginBottom: "10px" }}>TOPIC</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                {TOPICS.map(t => (
                  <button key={t.value} onClick={() => { setTopic(t.value); setCustom(""); }} style={{
                    background: topic === t.value ? `${t.color}18` : "#080812",
                    border: `1px solid ${topic === t.value ? t.color : "#1A1A2E"}`,
                    color: topic === t.value ? t.color : "#555",
                    padding: "5px 10px", borderRadius: "20px", fontSize: "11px",
                    cursor: "pointer", fontWeight: topic === t.value ? "700" : "400",
                  }}>{t.label}</button>
                ))}
              </div>
              <input
                placeholder="Custom topic লিখুন... (e.g. Ethereum restaking, Solana DePIN)"
                value={custom}
                onChange={e => { setCustom(e.target.value); setTopic(""); }}
                style={{ width: "100%", background: "#080812", border: "1px solid #1A1A2E", borderRadius: "8px", padding: "9px 12px", color: "#DDD", fontSize: "13px", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            {/* FORMAT + LANG */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
              <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "14px", padding: "14px" }}>
                <div style={{ fontSize: "10px", color: "#444", letterSpacing: "2px", marginBottom: "8px" }}>FORMAT</div>
                {FORMATS.map(f => (
                  <button key={f.value} onClick={() => setFormat(f.value)} style={{
                    width: "100%", background: format === f.value ? "rgba(247,147,26,0.1)" : "transparent",
                    border: `1px solid ${format === f.value ? "#F7931A" : "#1A1A2E"}`,
                    color: format === f.value ? "#F7931A" : "#555",
                    padding: "8px 10px", borderRadius: "8px", fontSize: "12px",
                    cursor: "pointer", textAlign: "left", marginBottom: "5px",
                    fontWeight: format === f.value ? "700" : "400",
                  }}>
                    <div>{f.label}</div>
                    <div style={{ fontSize: "9px", opacity: 0.6, marginTop: "1px" }}>{f.desc}</div>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "14px", padding: "14px" }}>
                  <div style={{ fontSize: "10px", color: "#444", letterSpacing: "2px", marginBottom: "8px" }}>LANGUAGE</div>
                  {LANGS.map(l => (
                    <button key={l.value} onClick={() => setLang(l.value)} style={{
                      width: "100%", background: lang === l.value ? "rgba(0,212,170,0.1)" : "transparent",
                      border: `1px solid ${lang === l.value ? "#00D4AA" : "#1A1A2E"}`,
                      color: lang === l.value ? "#00D4AA" : "#555",
                      padding: "8px 10px", borderRadius: "8px", fontSize: "12px",
                      cursor: "pointer", textAlign: "left", marginBottom: "5px", fontWeight: lang === l.value ? "700" : "400",
                    }}>{l.label}</button>
                  ))}
                </div>

                {/* Score Preview */}
                <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "14px", padding: "14px" }}>
                  <div style={{ fontSize: "10px", color: "#444", letterSpacing: "2px", marginBottom: "8px" }}>PHOENIX SCORE</div>
                  {SIGNALS.filter(s => s.weight > 0).map(s => (
                    <div key={s.label} style={{ marginBottom: "6px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2px" }}>
                        <span style={{ fontSize: "10px", color: "#555" }}>{s.label}</span>
                        <span style={{ fontSize: "10px", color: s.color }}>×{s.weight}</span>
                      </div>
                      <div style={{ height: "3px", background: "#1A1A2E", borderRadius: "2px" }}>
                        <div style={{ height: "100%", width: `${Math.min(100, s.weight * 3)}%`, background: s.color, borderRadius: "2px" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Algorithm Tips */}
            <div style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "12px", padding: "12px", marginBottom: "12px" }}>
              <div style={{ fontSize: "10px", color: "#444", letterSpacing: "2px", marginBottom: "8px" }}>⚡ BUILT-IN ALGORITHM RULES</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {[
                  ["🔗", "No external links", "#EF4444"],
                  ["💬", "Reply bait every tweet", "#F59E0B"],
                  ["⏱️", "Dwell-optimized lines", "#8B5CF6"],
                  ["👤", "Follow trigger built-in", "#EC4899"],
                  ["📤", "Share-worthy insight", "#3B82F6"],
                  ["🚫", "Negative signal avoid", "#10B981"],
                ].map(([icon, text, color]) => (
                  <div key={text} style={{ background: "#080812", border: `1px solid ${color}18`, borderLeft: `2px solid ${color}`, borderRadius: "6px", padding: "6px 8px", fontSize: "10px", color: "#666" }}>
                    {icon} {text}
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "8px", padding: "10px 14px", color: "#EF4444", fontSize: "12px", marginBottom: "10px" }}>
                {error}
              </div>
            )}

            {/* GENERATE BUTTON */}
            <button onClick={generate} disabled={loading} style={{
              width: "100%", padding: "15px",
              background: loading ? "#0F0F1A" : "linear-gradient(135deg, #F7931A, #FFB347)",
              border: loading ? "1px solid #F7931A" : "none",
              borderRadius: "12px", color: loading ? "#F7931A" : "#000",
              fontSize: "15px", fontWeight: "900", cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "1px", marginBottom: "20px",
              boxShadow: loading ? "none" : "0 0 25px rgba(247,147,26,0.2)",
            }}>
              {loading ? "⏳ Phoenix AI Generating..." : "🚀 Generate Algorithm-Optimized Content"}
            </button>

            {/* RESULTS */}
            {tweets.length > 0 && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <span style={{ fontSize: "10px", color: "#F7931A", letterSpacing: "2px", fontWeight: "700" }}>✓ {tweets.length} TWEETS READY</span>
                  <button onClick={() => copy(tweets.join("\n\n---\n\n"), "all")} style={{
                    background: "rgba(247,147,26,0.12)", border: "1px solid rgba(247,147,26,0.3)",
                    color: "#F7931A", padding: "6px 14px", borderRadius: "8px", fontSize: "12px", cursor: "pointer", fontWeight: "700",
                  }}>{copiedIdx === "all" ? "✓ Done!" : "📋 সব Copy"}</button>
                </div>

                {tweets.map((tweet, i) => (
                  <div key={i} style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "12px", padding: "14px", marginBottom: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                      <span style={{
                        background: i === 0 ? "rgba(247,147,26,0.15)" : i === tweets.length - 1 ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                        color: i === 0 ? "#F7931A" : i === tweets.length - 1 ? "#10B981" : "#444",
                        fontSize: "10px", fontWeight: "800", padding: "2px 8px", borderRadius: "20px",
                      }}>
                        {i === 0 ? "🎯 HOOK" : i === tweets.length - 1 ? "🏁 CTA" : `${i + 1}/${tweets.length}`}
                      </span>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <span style={{ fontSize: "10px", color: tweet.length > 260 ? "#EF4444" : "#333", fontFamily: "monospace" }}>{tweet.length}/280</span>
                        <button onClick={() => copy(tweet, i)} style={{
                          background: copiedIdx === i ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${copiedIdx === i ? "#10B981" : "#1A1A2E"}`,
                          color: copiedIdx === i ? "#10B981" : "#555",
                          padding: "3px 10px", borderRadius: "6px", fontSize: "11px", cursor: "pointer",
                        }}>{copiedIdx === i ? "✓" : "Copy"}</button>
                      </div>
                    </div>
                    <p style={{ color: "#D0D0D0", lineHeight: "1.7", fontSize: "13px", margin: 0, whiteSpace: "pre-wrap" }}>{tweet}</p>
                    <div style={{ display: "flex", gap: "14px", marginTop: "10px", paddingTop: "8px", borderTop: "1px solid #1A1A2E" }}>
                      {[["💬", "×27"], ["🔁", "×20"], ["❤️", "×1"], ["📤", "×18"]].map(([ic, w]) => (
                        <span key={w} style={{ color: "#2A2A3A", fontSize: "10px" }}>{ic} {w}</span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* IMAGE PROMPT */}
                {imagePrompt && (
                  <div style={{ background: "rgba(98,126,234,0.05)", border: "1px solid rgba(98,126,234,0.2)", borderRadius: "12px", padding: "14px", marginTop: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{ fontSize: "11px", color: "#627EEA", fontWeight: "700", letterSpacing: "1px" }}>🎨 IMAGE PROMPT (Midjourney/DALL-E)</span>
                      <button onClick={() => copy(imagePrompt, "img")} style={{
                        background: "rgba(98,126,234,0.12)", border: "1px solid rgba(98,126,234,0.3)",
                        color: "#627EEA", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", cursor: "pointer",
                      }}>{copiedIdx === "img" ? "✓ Copied" : "Copy"}</button>
                    </div>
                    <p style={{ color: "#888", fontSize: "12px", margin: 0, lineHeight: "1.6", fontStyle: "italic" }}>{imagePrompt}</p>
                  </div>
                )}

                {/* POSTING TIPS */}
                <div style={{ background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.12)", borderRadius: "12px", padding: "14px", marginTop: "8px" }}>
                  <div style={{ color: "#10B981", fontWeight: "700", fontSize: "11px", marginBottom: "8px", letterSpacing: "1px" }}>📈 POST করার পর — MAX REACH</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                    {[
                      ["⏰", "সকাল ৮-১০ / রাত ৭-৯"],
                      ["💬", "৩০ মিনিট reply করুন"],
                      ["🔗", "Link → reply-তে দিন"],
                      ["👥", "বড় accounts-এ comment"],
                      ["📺", "Thread পরে Spaces খুলুন"],
                      ["🔄", "দিনে max ৩টি post"],
                    ].map(([icon, text]) => (
                      <div key={text} style={{ background: "#080812", borderRadius: "6px", padding: "6px 8px", fontSize: "11px", color: "#555" }}>
                        {icon} {text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        <div style={{ textAlign: "center", marginTop: "28px", color: "#1A1A2E", fontSize: "9px", letterSpacing: "2px" }}>
          PHOENIX · GROK TRANSFORMER · xai-org/x-algorithm · 15-SIGNAL OPTIMIZATION
        </div>
      </div>
    </div>
  );
}
