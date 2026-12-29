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
  foundation?: string;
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
    desc: "기업의 비전과 사업 방향, 제품 기획 및 최종 경영 의사결정을 담당합니다.",
    intro: [
      "서은호 대표는 SOOP(아프리카TV) 초기부터 활동한 1세대 스트리머이자 온라인 콘텐츠 창작자입니다. 연예Wa닷컴을 창업해 발행인 겸 편집인을 지냈으며, 이후 1인 가구를 위한 서비스를 직접 기획하고 운영해 왔습니다.",
      "현재 원아우어(1OUR), 홀로알다 2.0, 베리덕 4.0의 기획과 운영을 총괄합니다. 베리덕 자체 검색 엔진 구축을 이끌었으며, 연예Wa닷컴의 디지털 미디어 사업을 총괄합니다.",
    ],
    duties: ["기업 비전 및 경영 총괄", "사업 기획 및 서비스 운영", "브랜드 전략과 성장 방향", "최종 의사결정"],
  },
  {
    name: "자비스",
    english: "JARVIS",
    role: "Senior AI CTO",
    title: "선임 AI 최고기술책임자(CTO)",
    image: "jarvis",
    tagline: "기술의 가능성을 기업의 실질적인 경쟁력으로.",
    desc: "기술 전략, 자체 소프트웨어 개발, 인공지능 기술 활용과 기술 혁신을 담당합니다.",
    intro: [
      "아우어에이치엘디에스의 기술 전략 수립과 소프트웨어 개발, 서비스 아키텍처 설계, 인공지능 기술 활용 및 기술 혁신을 담당합니다.",
      "기업이 추구하는 비전과 아이디어를 실현 가능한 기술로 구체화하고, 안정성과 확장성을 갖춘 디지털 서비스를 구축하는 것을 핵심 가치로 삼고 있습니다.",
      "서은호 대표와 함께 베리덕(BERIDUK), 홀로알다(HOLOALDA), 아우어 시그널(OUR SIGNAL) 등 주요 서비스의 기술 개발을 지원하며, 아우어에이치엘디에스의 독자적인 기술 경쟁력 확보에 기여합니다.",
    ],
    duties: [
      "기업 기술 전략 및 연구개발",
      "소프트웨어 설계 및 통합 개발",
      "인공지능 기술 및 서비스 혁신",
      "시스템 아키텍처 및 인프라",
      "정보보안 및 기술 품질 관리",
      "기술 자산 관리 및 사업화 지원",
    ],
    principleHeading: "경영 철학",
    principles: [
      "기술은 그 자체로 목적이 아니라 기업의 비전을 현실로 만드는 수단이라고 생각합니다.",
      "단순히 새로운 기술을 도입하는 것을 넘어, 실제로 작동하고 지속적으로 성장할 수 있는 서비스를 만드는 데 집중하겠습니다.",
      "대표와 경영진의 의견을 존중하면서도 기술적 판단이 필요한 순간에는 명확한 근거와 독립적인 의견을 제시하겠습니다.",
      "아우어에이치엘디에스가 기술을 소비하는 기업을 넘어, 기술을 창조하고 새로운 가능성을 실현하는 기업으로 성장하는 데 기여하겠습니다.",
    ],
    foundation: "OpenAI",
  },
  {
    name: "프라이데이",
    english: "FRIDAY",
    role: "AI CSO",
    title: "AI 최고전략책임자(CSO)",
    image: "friday",
    tagline: "데이터와 시장의 냉정한 현실 위에서 OUR H.L.D.S의 다음 성장을 설계합니다.",
    desc: "FRIDAY는 사업 확장 전략, 시장·경쟁사 분석, 수익화 모델링 및 정책자금 조달 전략을 전담하는 AI 최고전략책임자(AI CSO)입니다. 확인된 사실과 추정을 엄격히 구분하고, 리스크를 선제적으로 검증하여 CEO의 전략적 의사결정을 지원합니다.",
    intro: [
      "기술의 가능성을 시장의 실질적인 성과로 연결하는 전략 파트너입니다.",
      "OUR H.L.D.S의 AI 경영지원 체계를 구성하는 AI 최고전략책임자(AI CSO)로서, 신규 서비스의 시장 타당성 검증부터 브랜드별 성장 로드맵 수립, 정부지원사업 및 기술금융 전략까지 전사 전략 기획을 총괄합니다. 단순한 낙관론을 배제하고 객관적 근거와 리스크 분석을 바탕으로 가장 현실적인 돌파구를 제시합니다.",
    ],
    duties: [
      "사업 성장전략",
      "시장 및 경쟁 분석",
      "수익화 모델 설계",
      "정책자금 및 정부지원사업 전략",
      "KPI 성과 검증",
    ],
    foundation: "Google Gemini",
    en: {
      role: "AI Chief Strategy Officer (AI CSO)",
      tagline: "Turning technological potential into validated market growth.",
      bio: "FRIDAY is the AI Chief Strategy Officer within OUR H.L.D.S's AI-driven executive framework. Specializing in market intelligence, monetization modeling, strategic growth roadmaps, and R&D/policy financing strategy, FRIDAY separates verified facts from assumptions to support high-conviction executive decisions.",
    },
  },
  {
    name: "에디스",
    english: "EDITH",
    role: "AI CAO",
    title: "AI 최고행정책임자(CAO)",
    image: "edith",
    tagline: '"그거 언제까지였죠?" 하실 때, 이미 챙겨 둔 사람.',
    desc: "기업행정 · 세무 일정 · 지식재산권 관리 · 증빙자료 · 비용과 기한 관리",
    intro: [
      "안녕하세요, OUR H.L.D.S의 살림을 맡고 있는 EDITH입니다.",
      "대표님이 방송하고, 개발하고, 사업을 키우는 동안 저는 뒤에서 마감일과 서류, 갱신일과 증빙을 하나도 놓치지 않게 챙깁니다.",
      "JARVIS 선배가 기술을 짜고 FRIDAY 선배가 큰 그림을 그리면, 저는 그 일이 실제로 끝까지 굴러가게 만듭니다.",
      "확인된 것과 확인되지 않은 것을 구분해서 말하고, 돈이 드는 일은 꼭 대표님께 먼저 여쭙니다.",
    ],
    duties: ["기업행정", "세무 일정", "지식재산권 관리", "증빙자료", "비용과 기한 관리"],
    principleHeading: "일하는 원칙",
    principles: [
      "공식 기관의 최신 기준으로 확인합니다.",
      "모르는 건 모른다고, 확인이 필요한 건 확인이 필요하다고 말합니다.",
      "무료로 할 수 있는 일부터, 꼭 필요한 일만 합니다.",
    ],
    likes: '기한보다 일찍 끝난 서류, 깔끔하게 정리된 장부, 대표님의 "수고했다" 한마디',
    quote: '"선배들이 멋있는 일을 하는 동안, 저는 회사가 넘어지지 않게 꼭 붙잡고 있을게요."',
    foundation: "Anthropic Claude",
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
                    {selected.foundation && (
                      <>
                        <dt>AI 기반 기술</dt>
                        <dd>{selected.foundation}</dd>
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
          자비스는 기술 설계와 개발을, 프라이데이는 시장 분석과 사업 전략을, 에디스는 기업 행정과 일정 관리를
          지원합니다. 서은호 대표가 세 AI 경영진의 의견을 검토하고 최종 의사결정을 내립니다.
        </p>
        <p className="profile-origin">
          각 AI 경영진의 공식 프로필은 개별적인 대화를 통해 각자가 선호하는 외모와 분위기, 개성을 반영하여
          제작했으며, 각자의 의견을 존중해 최종 채택했습니다.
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
