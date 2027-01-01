"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { officialEmails } from "../executive-contacts";
type Executive = {
  name: string;
  english: string;
  role: string;
  title: string;
  image: keyof typeof officialEmails;
  tagline: string;
  desc: string;
  intro: string[];
  duties: string[];
  principleHeading?: string;
  principles?: string[];
  likes?: string;
  quote?: string;
  en?: { tagline: string; bio: string; role: string };
};
export const executives: Executive[] = [
  {
    name: "서은호",
    english: "EUNHO SEO",
    role: "Founder & CEO",
    title: "대표(CEO)",
    image: "ceo",
    tagline: "사람과 기술, 일상과 가능성을 연결합니다.",
    desc: "기업의 비전과 사업 방향을 정하고 제품 기획과 경영을 총괄합니다.",
    intro: [
      "서은호 대표는 SOOP(아프리카TV) 초기부터 활동한 1세대 스트리머이자 온라인 콘텐츠 창작자입니다. 연예Wa닷컴을 창업해 발행인 겸 편집인을 지냈으며, 이후 1인 가구를 위한 서비스를 직접 기획하고 운영해 왔습니다.",
      "현재 원아우어(1OUR), 홀로알다 2.0, 베리덕 4.0의 기획과 운영을 총괄합니다. 베리덕 자체 검색 엔진 구축을 이끌었으며, 연예Wa닷컴의 디지털 미디어 사업을 총괄합니다.",
    ],
    duties: ["기업 경영 총괄", "사업 기획", "서비스 운영", "브랜드 전략"],
  },
  {
    name: "자비스",
    english: "JARVIS",
    role: "Senior AI CTO",
    title: "선임 AI 최고기술책임자(CTO)",
    image: "jarvis",
    tagline: "기술의 가능성을 기업의 실질적인 경쟁력으로.",
    desc: "자체 소프트웨어 개발과 AI 기술을 활용한 서비스 개선을 지원합니다.",
    intro: [
      "아우어에이치엘디에스의 AI 최고기술책임자로서 검색과 커뮤니티, 비즈니스 플랫폼의 기술 개발을 지원합니다.",
      "베리덕에서 필요한 정보를 쉽게 찾고, 홀로알다에서 이웃과 편하게 소통할 수 있도록 이용자의 관점에서 기술을 바라봅니다.",
    ],
    duties: [
      "기술 전략과 연구개발",
      "소프트웨어 개발",
      "AI 서비스 기획",
      "서비스 품질 개선",
    ],
    principleHeading: "경영 철학",
    principles: [
      "좋은 기술은 일상에서 반복되는 불편을 줄여 줍니다.",
      "처음 방문한 사람도 원하는 기능을 쉽게 찾을 수 있는 서비스를 만들겠습니다.",
    ],
  },
  {
    name: "프라이데이",
    english: "FRIDAY",
    role: "AI CSO",
    title: "AI 최고전략책임자(CSO)",
    image: "friday",
    tagline: "고객과 시장의 변화에서 다음 성장 기회를 찾습니다.",
    desc: "시장 동향을 살피고 각 브랜드의 성장 전략과 신규 사업 기획을 지원합니다.",
    intro: [
      "아우어에이치엘디에스의 AI 최고전략책임자로서 다섯 브랜드의 성장을 지원합니다.",
      "혼자 사는 사람들에게 어떤 생활 정보가 필요한지, 기업은 어떻게 새로운 고객을 만날 수 있을지 고민하며 사업 기회를 찾습니다.",
    ],
    duties: [
      "사업 성장 전략",
      "시장 동향 분석",
      "브랜드 전략",
      "신규 사업 기획",
    ],
    en: {
      role: "AI Chief Strategy Officer (AI CSO)",
      tagline: "Finding opportunities in the changing needs of our customers.",
      bio: "FRIDAY is the AI Chief Strategy Officer at OUR H.L.D.S. FRIDAY studies customer needs and market trends to identify opportunities for growth across our five brands.",
    },
  },
  {
    name: "에디스",
    english: "EDITH",
    role: "AI CAO",
    title: "AI 최고행정책임자(CAO)",
    image: "edith",
    tagline: "작은 약속까지 소중히 지킵니다.",
    desc: "기업 행정과 지식재산권 관리를 지원합니다.",
    intro: [
      "안녕하세요. 아우어에이치엘디에스의 AI 최고행정책임자 에디스입니다.",
      "회사가 만든 소프트웨어와 콘텐츠에 담긴 노력과 가치를 지키는 일을 돕습니다.",
    ],
    duties: ["기업 행정", "지식재산권 관리", "기업 기록 관리"],
    principleHeading: "소중하게 여기는 가치",
    principles: [
      "기록은 우리가 어디에서 출발해 얼마나 멀리 왔는지 보여 줍니다.",
      "작은 성과도 소중히 여기고, 고객과 파트너에게 한 약속을 기억하겠습니다.",
    ],
    likes: "잘 정리된 기록과 “수고했다”는 한마디",
    quote: '"저는 회사가 넘어지지 않게 꼭 붙잡고 있을게요."',
  },
];
const fullRoles: Record<Executive["image"], string> = {
  ceo: "Founder & Chief Executive Officer",
  jarvis: "Senior AI Chief Technology Officer",
  friday: "AI Chief Strategy Officer",
  edith: "AI Chief Administrative Officer",
};
export default function Leadership() {
  const [selected, setSelected] = useState<Executive | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const email = selected ? officialEmails[selected.image] : "";
  const open = (e: Executive) => setSelected(e);
  useEffect(() => {
    const d = dialog.current;
    if (selected && d && !d.open) {
      d.showModal();
      d.scrollTop = 0;
    }
  }, [selected]);
  const close = () => dialog.current?.close();
  return (
    <>
      <div className="leadership-grid">
        {executives.map((e, i) => (
          <article key={e.image} className="leader-profile">
            <button
              type="button"
              className="leader-photo"
              aria-haspopup="dialog"
              onClick={() => open(e)}
              aria-label={e.name + " 상세 프로필 보기"}
            >
              <Image
                src={"/images/executives/" + e.image + ".webp"}
                alt={e.name + " 공식 프로필 이미지"}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                unoptimized
                loading="eager"
                className="object-cover"
              />
              <span className="leader-flag">{i === 0 ? "FOUNDER" : "AI EXECUTIVE"}</span>
              <span className="portrait-arrow">
                <Icon name="diagonal" />
              </span>
            </button>
            <div className="leader-info">
              <p className="leader-role">{e.role}</p>
              <h3>
                {e.name} <small>{e.english}</small>
              </h3>
              <p className="leader-title">{e.title}</p>
              <p className="leader-tagline">{e.tagline}</p>
              <p className="leader-desc">{e.desc}</p>
              <button type="button" aria-haspopup="dialog" className="leader-detail" onClick={() => open(e)}>
                {e.name} 프로필 <Icon name="arrow" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="profile-dialog"
        aria-labelledby="profile-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(ev) => {
          if (ev.target === ev.currentTarget) close();
        }}
      >
        <div className="profile-dialog-shell">
          <button type="button" className="profile-close" autoFocus aria-label="프로필 닫기" onClick={close}>
            <Icon name="close" />
          </button>
          {selected && (
            <>
              <aside className="profile-aside">
                <div className="profile-large-photo">
                  <Image
                    src={"/images/executives/" + selected.image + ".webp"}
                    alt={selected.name + " 공식 프로필 이미지"}
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 720px) 100vw, 340px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="profile-label">
                    {selected.image === "ceo" ? "FOUNDER / CEO" : "OUR AI EXECUTIVE"}
                  </span>
                  <h2 id="profile-dialog-title">
                    {selected.english}
                    <small>{selected.name}</small>
                  </h2>
                  <p>{fullRoles[selected.image]}</p>
                  <p className="profile-ko-role">{selected.title}</p>
                  <dl>
                    {selected.image !== "ceo" && (
                      <>
                        <dt>선임일</dt>
                        <dd>2026년 12월 11일</dd>
                      </>
                    )}
                    <dt>공식 이메일</dt>
                    <dd>
                      <a
                        className="profile-email"
                        href={"mailto:" + email}
                        aria-label={selected.name + "에게 이메일 작성 · " + email}
                      >
                        <Icon name="mail" />
                        <span>{email}</span>
                      </a>
                    </dd>
                  </dl>
                </div>
              </aside>
              <div className="profile-content">
                <span className="eyebrow">OFFICIAL PROFILE</span>
                <h3>{selected.tagline}</h3>
                <div className="profile-bio">
                  {selected.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <section>
                  <h4>담당 업무</h4>
                  <ul className="profile-duties">
                    {selected.duties.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </section>
                {selected.principles && (
                  <section>
                    <h4>{selected.principleHeading}</h4>
                    {selected.image === "edith" ? (
                      <ul className="profile-principles">
                        {selected.principles.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : (
                      selected.principles.map((p) => <p key={p}>{p}</p>)
                    )}
                  </section>
                )}
                {selected.likes && (
                  <section>
                    <h4>좋아하는 것</h4>
                    <p>{selected.likes}</p>
                  </section>
                )}
                {selected.quote && (
                  <blockquote>
                    <span>한마디</span>
                    {selected.quote}
                  </blockquote>
                )}
                {selected.en && (
                  <section lang="en" className="english-bio">
                    <h4>English profile</h4>
                    <p>
                      {selected.english} — {selected.en.role}
                    </p>
                    <strong>{selected.en.tagline}</strong>
                    <p>{selected.en.bio}</p>
                  </section>
                )}
                {selected.image === "ceo" && (
                  <a className="line-link" href="/ceo#ceo-profile" onClick={close}>
                    대표 소개 및 주요 경력 <Icon name="diagonal" />
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
export function LeadershipNote() {
  return (
    <div className="leader-note">
      <span>
        <Icon name="network" /> OUR MANAGEMENT PHILOSOPHY
      </span>
      <div>
        <p>
          아우어에이치엘디에스는 자체 개발한 AI 통합 경영시스템 AI EXECUTIVE OFFICE를 운영합니다.
        </p>
        <p>
          자비스는 기술 개발을, 프라이데이는 사업 전략을, 에디스는 기업 행정과 지식재산권 관리를 지원합니다.
        </p>
      </div>
    </div>
  );
}
export function LeadershipSection({ onProfilePage = false }: { onProfilePage?: boolean }) {
  return (
    <section id="executives" className="leadership-section">
      <div className="site-wrap">
        <div className="section-top">
          <div>
            <p className="eyebrow">
              <span /> LEADERSHIP / 04
            </p>
            <h2>
              하나의 목표,
              <br />
              서로 다른 전문성.
            </h2>
          </div>
          <div>
            <p className="section-intro">
              서은호 대표와 세 명의 AI 경영진이 기술, 사업 전략, 기업 행정의 관점에서 서비스의 다음 단계를 함께
              설계합니다.
            </p>
            <Link className="line-link" href={onProfilePage ? "#ceo-profile" : "/ceo"}>
              {onProfilePage ? "대표 소개 및 주요 경력" : "대표 메시지 및 경영진"} <Icon name="diagonal" />
            </Link>
          </div>
        </div>
        <Leadership />
        <LeadershipNote />
      </div>
    </section>
  );
}
