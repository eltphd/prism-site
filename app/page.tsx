"use client";

import { useState } from "react";

const INK = "#0d0b12";
const PANEL = "#1a1622";
const BORDER = "#2c2638";
const TEXT = "#f2eefa";
const TEXT_SECONDARY = "#cfc8de";
const MUTED = "#9c92b0";
const MUTED2 = "#574f66";
const LILAC = "#b8a6d9";
const GOLD = "#d9b96a";
const BEAM = ["#a05656", "#a5804f", "#9aa055", "#5a9070", "#5a7ba0", "#8a64a8"];

const archivo = "var(--font-archivo-black), sans-serif";
const courier = "var(--font-courier-prime), ui-monospace, monospace";

const STATS = [
  { value: "16", label: "teens reached, ages 13–19. the goal was 10." },
  { value: "10+", label: "came through the doors at David's UCC at least once." },
  { value: "2", label: "cohorts, June and July 2026." },
  { value: "0", label: "came from a flyer. every one came through a person." },
];

const NEEDS = [
  { title: "other teens, in person", text: "not an activity. each other. they described their towns as empty and their friendships as all online.", quote: "I didn't see anybody at the park. Barely anybody is at the pool. Nobody's walking around outside." },
  { title: "a way through the door", text: "the hard part was not the activity. it was showing up and being seen.", quote: "But then I have to show up and everybody has to see me — and what am I going to wear?" },
  { title: "words for what they feel", text: "negative words came easily. positive ones did not.", quote: "It's nice to have a word that fits what you're feeling." },
  { title: "to be seen as capable", text: "skills the adults around them did not know they had.", quote: "What if it's impossible for them to even notice?" },
  { title: "permission to have a preference", text: "direct questions set off a search for the expected answer instead of the true one.", quote: "My brain when people ask me questions just goes into — what do they want to hear? Nothing happens." },
  { title: "words to hold a boundary", text: "the most useful thing we did all summer. they wrote a script and used it in their own lives.", quote: "Thank you for caring about me. I'll take time to think and decide what's best for me." },
  { title: "to be listened to, not questioned", text: "a place to process, not a place to get advice.", quote: "A safe space to talk about things in a way I don't feel like I have anywhere else." },
];

const WORKED = [
  "watercolor",
  "leatherworking",
  "journaling",
  "emotion mapping",
  "boundary scripts",
  "walks to the coffee shop",
];

function Beam() {
  return (
    <div style={{ height: 8, display: "flex", flexShrink: 0 }}>
      {BEAM.map((c) => (
        <div key={c} style={{ flex: 1, background: c }} />
      ))}
    </div>
  );
}

function InterestForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <p style={{ color: GOLD, fontWeight: 700, fontSize: 20, margin: 0 }}>
          ✧ you&apos;re on our radar ✧
        </p>
        <p style={{ color: MUTED, marginTop: 8, fontSize: 15 }}>
          we&apos;ll write when there&apos;s news.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}
    >
      <input
        required
        type="text"
        placeholder="name (first is fine)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${BORDER}`,
          padding: "14px 16px",
          color: TEXT,
          fontSize: 16,
          fontFamily: courier,
          outline: "none",
        }}
      />
      <input
        required
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${BORDER}`,
          padding: "14px 16px",
          color: TEXT,
          fontSize: 16,
          fontFamily: courier,
          outline: "none",
        }}
      />
      {status === "error" && (
        <p style={{ color: "#c96a6a", fontSize: 14, margin: 0 }}>
          something went wrong — text us instead → 614-647-4554
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        style={{
          background: LILAC,
          border: "none",
          padding: "14px 26px",
          color: INK,
          fontSize: 16,
          fontWeight: 700,
          fontFamily: courier,
          cursor: status === "loading" ? "not-allowed" : "pointer",
          opacity: status === "loading" ? 0.7 : 1,
        }}
      >
        {status === "loading" ? "sending…" : "keep me posted →"}
      </button>
    </form>
  );
}

export default function PrismPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: INK,
        fontFamily: courier,
        color: TEXT,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Beam />

      {/* nav */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px clamp(20px, 6vw, 64px)",
          fontSize: 14,
          letterSpacing: "0.12em",
          color: MUTED,
        }}
      >
        <div style={{ fontFamily: archivo, fontSize: 20, color: TEXT, letterSpacing: "0.02em" }}>
          PRISM
        </div>
        <div>by FeelingsUnplugged</div>
      </div>

      {/* hero */}
      <div
        style={{
          padding: "clamp(24px,6vw,40px) clamp(20px,6vw,64px) clamp(48px,8vw,80px)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          maxWidth: 900,
        }}
      >
        <div style={{ fontSize: 15, color: LILAC, letterSpacing: "0.2em" }}>
          ✧ THAT&apos;S A WRAP · SUMMER 2026 ✧
        </div>
        <div
          style={{
            fontFamily: archivo,
            fontSize: "clamp(64px, 14vw, 160px)",
            lineHeight: 0.88,
            color: TEXT,
          }}
        >
          PRISM
        </div>
        <div style={{ fontSize: "clamp(18px,3vw,26px)", fontStyle: "italic", color: MUTED }}>
          we did <span style={{ textDecoration: "line-through" }}>nothing</span> art this summer.
        </div>
        <div
          style={{
            fontSize: "clamp(16px,2.4vw,20px)",
            color: TEXT_SECONDARY,
            lineHeight: 1.6,
            marginTop: 6,
          }}
        >
          TWO COHORTS · JUNE + JULY 2026
          <br />
          David&apos;s UCC · Canal Winchester
        </div>
        <div style={{ fontSize: 16, color: MUTED, lineHeight: 1.7, marginTop: 6, maxWidth: 620 }}>
          PRISM was a free, drop-in summer program for teens 13–19, built on the Feelings
          Unplugged journal. it&apos;s done for this year — thank you to everyone who showed up
          and made something. here&apos;s what happened.
        </div>
      </div>

      {/* results */}
      <div style={{ padding: "40px clamp(20px,6vw,64px)", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 14, color: "#8f86a0", letterSpacing: "0.18em", marginBottom: 20 }}>
          BY THE NUMBERS
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {STATS.map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                minWidth: 200,
                background: PANEL,
                border: `1px solid ${BORDER}`,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ fontFamily: archivo, fontSize: 48, lineHeight: 1, color: GOLD }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.5 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* how they got here */}
      <div style={{ padding: "40px clamp(20px,6vw,64px)", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 14, color: "#8f86a0", letterSpacing: "0.18em", marginBottom: 16 }}>
          HOW THEY GOT HERE
        </div>
        <div style={{ fontFamily: archivo, fontSize: "clamp(26px,4.4vw,44px)", lineHeight: 1, color: TEXT, maxWidth: 760 }}>
          the teens opened the door themselves.
        </div>
        <p style={{ color: TEXT_SECONDARY, fontSize: 16, lineHeight: 1.7, maxWidth: 680, margin: "18px 0 0" }}>
          we put up a billboard, flyers, a QR code and social posts. none of them can be shown to
          have brought in a single person. what worked, every time, was a person: the teens already
          in the room went out to the parks, the library and the coffee shops and brought other
          teens back.
        </p>
      </div>

      {/* needs */}
      <div style={{ padding: "40px clamp(20px,6vw,64px)", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 14, color: "#8f86a0", letterSpacing: "0.18em", marginBottom: 20 }}>
          WHAT TEENS TOLD US THEY NEED
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
          {NEEDS.map((need, i) => (
            <div key={need.title} style={{ display: "flex", gap: 16, marginBottom: 6 }}>
              <div style={{ color: LILAC, fontSize: 15, minWidth: 28 }}>0{i + 1}</div>
              <div>
                <div style={{ fontSize: "clamp(17px,2.4vw,21px)", color: TEXT, fontWeight: 700 }}>
                  {need.title}
                </div>
                <div style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, marginTop: 4 }}>
                  {need.text}
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontStyle: "italic",
                    color: TEXT_SECONDARY,
                    lineHeight: 1.6,
                    marginTop: 10,
                    paddingLeft: 14,
                    borderLeft: `2px solid ${LILAC}`,
                  }}
                >
                  &ldquo;{need.quote}&rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* what worked */}
      <div style={{ padding: "40px clamp(20px,6vw,64px)", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 14, color: "#8f86a0", letterSpacing: "0.18em", marginBottom: 20 }}>
          WHAT WORKED IN THE ROOM
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 34px", maxWidth: 820 }}>
          {WORKED.map((item) => (
            <span key={item} style={{ fontSize: "clamp(17px,2.4vw,22px)" }}>
              ☑ {item}
            </span>
          ))}
        </div>
        <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.7, maxWidth: 680, margin: "22px 0 0" }}>
          the sessions with the most talk were the ones where everyone made something and the
          adult was the beginner. journals stayed private. sharing was always optional.
        </p>
      </div>

      {/* fine print + journal */}
      <div
        style={{
          padding: "40px clamp(20px,6vw,64px)",
          borderTop: `1px solid ${BORDER}`,
          display: "flex",
          flexWrap: "wrap",
          gap: 28,
        }}
      >
        <div
          style={{
            flex: 2,
            minWidth: 260,
            background: PANEL,
            border: `1px solid ${BORDER}`,
            padding: 26,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ fontSize: 15, color: "#8f86a0", letterSpacing: "0.16em" }}>THE FINE PRINT</div>
          <div style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7 }}>
            these numbers come from the program director&apos;s count, checked against session
            recordings. there was no sign-in sheet. no before-and-after survey was given, so we
            are not claiming measured change in anyone. evaluation by Measurement Ally,
            September 2026. the quotes are teens&apos; own words, lightly cleaned up. no young person is named or
            identifiable here.
          </div>
        </div>
        <a
          href="https://www.feelingsunplugged.com/the-book"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            minWidth: 260,
            background: PANEL,
            border: `1px solid ${BORDER}`,
            padding: 26,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div style={{ fontSize: 15, color: "#8f86a0", letterSpacing: "0.16em" }}>
            BUILT ON THE FEELINGSUNPLUGGED JOURNAL
          </div>
          <div style={{ fontSize: 24, color: TEXT }}>
            <span style={{ background: GOLD, color: INK, fontWeight: 700, padding: "2px 10px" }}>
              get the book →
            </span>
          </div>
        </a>
      </div>

      {/* stay in the loop */}
      <div style={{ padding: "40px clamp(20px,6vw,64px)", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 14, color: "#8f86a0", letterSpacing: "0.18em", marginBottom: 16 }}>
          THE NEXT ONE
        </div>
        <p style={{ color: MUTED, fontSize: 15, margin: "0 0 20px", maxWidth: 420, lineHeight: 1.6 }}>
          want to hear if PRISM comes back? drop your name and email — we&apos;ll only write when there are dates. zero commitment.
        </p>
        <InterestForm />
      </div>

      {/* footer */}
      <div
        style={{
          marginTop: "auto",
          padding: "28px clamp(20px,6vw,64px)",
          borderTop: `1px solid ${BORDER}`,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 12,
          fontSize: 13,
          color: MUTED2,
        }}
      >
        <div>PRISM · a FeelingsUnplugged program</div>
        <div>David&apos;s UCC · Canal Winchester, OH · 614-647-4554</div>
      </div>
    </div>
  );
}
