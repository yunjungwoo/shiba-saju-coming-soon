"use client";

import { useState } from "react";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
  );
}

const CHARACTERS = [
  { src: "/images/character-gildong.png",  alt: "길동",  name: "길동",  color: "#FF6B6B" },
  { src: "/images/character-seolhee.png",  alt: "설희",  name: "설희",  color: "#FF8FA3" },
  { src: "/images/character-palbok.png",   alt: "팔복",  name: "팔복",  color: "#5D4037" },
  { src: "/images/character-chunsim.png",  alt: "춘심",  name: "춘심",  color: "#7B5EA7" },
  { src: "/images/character-dalgu.png",    alt: "달구",  name: "달구",  color: "#E8922A" },
];

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error" | "dup">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");

    const { error } = await getSupabase()
      .from("pre_signup")
      .insert({ email: email.trim().toLowerCase() });

    if (error) {
      setStatus(error.code === "23505" ? "dup" : "error");
      return;
    }

    setStatus("done");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1.25rem",
        background: "linear-gradient(160deg, #FFF8E7 0%, #FFF0CC 100%)",
      }}
    >
      {/* 로고 */}
      <div style={{ marginBottom: "2rem" }}>
        <Image
          src="/images/logo.png"
          alt="시바사주"
          width={160}
          height={48}
          style={{ width: "auto", height: 44, objectFit: "contain" }}
          priority
        />
      </div>

      {/* 5시바 캐릭터 */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: "0.5rem",
          marginBottom: "2rem",
          flexWrap: "wrap",
        }}
      >
        {CHARACTERS.map((c, i) => (
          <div
            key={c.alt}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.25rem",
              animation: `bobble 2s ease-in-out ${i * 0.18}s infinite`,
            }}
          >
            <Image src={c.src} alt={c.alt} width={60} height={60} />
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: 700,
                color: c.color,
                letterSpacing: "0.02em",
              }}
            >
              {c.name}
            </span>
          </div>
        ))}
      </div>

      {/* 메인 카피 */}
      <h1
        style={{
          fontSize: "clamp(1.5rem, 6vw, 2.25rem)",
          fontWeight: 900,
          color: "#2D2D2D",
          textAlign: "center",
          lineHeight: 1.35,
          marginBottom: "0.625rem",
          letterSpacing: "-0.01em",
        }}
      >
        이 몸들이 니 사주를<br />봐주겠다 멍
      </h1>

      {/* 서브 카피 */}
      <p
        style={{
          fontSize: "1rem",
          fontWeight: 700,
          color: "#C8A86B",
          textAlign: "center",
          marginBottom: "2.5rem",
          letterSpacing: "0.12em",
        }}
      >
        곧 오픈
      </p>

      {/* 알림 신청 폼 */}
      <div
        style={{
          width: "100%",
          maxWidth: 380,
          background: "#fff",
          borderRadius: 20,
          padding: "1.5rem",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          border: "1.5px solid #F0E4C0",
        }}
      >
        {status === "done" ? (
          <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
            <p style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🐾</p>
            <p style={{ fontWeight: 800, fontSize: "0.95rem", color: "#2D2D2D", lineHeight: 1.6 }}>
              알림 신청 완료!
            </p>
            <p style={{ fontSize: "0.82rem", color: "#888", marginTop: "0.3rem" }}>
              정식 오픈 시 메일 보내드립니다
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p style={{ fontSize: "0.82rem", fontWeight: 700, color: "#8B6F2E", textAlign: "center" }}>
              오픈 알림 받기
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              placeholder="이메일 주소"
              required
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: 12,
                border: "1.5px solid #E8D5A3",
                fontSize: "0.9rem",
                color: "#2D2D2D",
                background: "#FAFAFA",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            {status === "dup" && (
              <p style={{ fontSize: "0.75rem", color: "#E8B84B", fontWeight: 600, textAlign: "center" }}>
                이미 신청된 이메일입니다
              </p>
            )}
            {status === "error" && (
              <p style={{ fontSize: "0.75rem", color: "#e57373", fontWeight: 600, textAlign: "center" }}>
                오류가 발생했습니다. 다시 시도해주세요.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              style={{
                width: "100%",
                padding: "0.875rem",
                borderRadius: 12,
                border: "none",
                background: status === "loading" ? "#E8D5A3" : "#E8B84B",
                color: "#fff",
                fontWeight: 800,
                fontSize: "0.95rem",
                cursor: status === "loading" ? "not-allowed" : "pointer",
                transition: "background 0.15s",
                fontFamily: "inherit",
              }}
            >
              {status === "loading" ? "신청 중..." : "오픈 알림 받기"}
            </button>
          </form>
        )}
      </div>

      {/* 하단 */}
      <div
        style={{
          marginTop: "2.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.375rem",
        }}
      >
        <a
          href="https://instagram.com/yungyver"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: "0.78rem", color: "#C8A86B", fontWeight: 600, textDecoration: "none" }}
        >
          📷 @yungyver
        </a>
        <p style={{ fontSize: "0.72rem", color: "#bbb" }}>사이드랩스</p>
      </div>

      <style>{`
        @keyframes bobble {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
      `}</style>
    </main>
  );
}
