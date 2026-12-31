"use client";
import { useState, useRef, useId } from "react";
import { Icon } from "./icons";
import Link from "next/link";
const areas = [
  {
    id: "01",
    ko: "제품 기획",
    en: "Product Planning",
    icon: "idea",
    href: "/business#1our",
    desc: "생활의 문제를 발견하고 제품과 서비스로 설계합니다.",
    detail:
      "1인 가구의 생활 방식에 맞춘 아이디어 발굴, 사용 경험과 상품 기획을 통해 일상의 가치를 구체화합니다.",
  },
  {
    id: "02",
    ko: "유통 · 판매",
    en: "Distribution & Commerce",
    icon: "commerce",
    href: "/business#1our",
    desc: "상품의 기획에서 판매까지 소비자와 연결합니다.",
    detail: "라이프스타일 커머스 브랜드 1OUR를 중심으로 상품 발굴, 유통 및 소비자 접점을 연결합니다.",
  },
  {
    id: "03",
    ko: "플랫폼",
    en: "Digital Platform",
    icon: "platform",
    href: "/business#holoalda",
    desc: "소통과 편의를 결합한 디지털 서비스를 구축합니다.",
    detail:
      "커뮤니티와 개인의 일상에 필요한 기능을 결합하여 지속적으로 이용할 수 있는 생활밀착형 서비스를 설계합니다.",
  },
  {
    id: "04",
    ko: "광고·마케팅·IT 개발",
    en: "Marketing & IT",
    icon: "marketing",
    href: "/business#our-signal",
    desc: "비즈니스에 필요한 모든 기술과 마케팅을 한곳에서.",
    detail:
      "아우어 시그널은 광고 기획과 디자인, 웹서비스 개발, AI·데이터 솔루션 구축을 한곳에서 의뢰하는 플랫폼입니다. 운영사가 직접 수행하거나 전문 마케터·개발자와 협업해 견적부터 검수와 납품까지 관리합니다.",
  },
  {
    id: "05",
    ko: "AI 검색 & 기술",
    en: "AI Search & Technology",
    icon: "tech",
    href: "/business#beriduk",
    desc: "사람들이 쓰는 말에 맞춰 검색 기술을 개발합니다.",
    detail:
      "베리덕에 자체 검색 엔진과 검색 알고리즘을 구축했습니다. 텍스트, 음성, 사진으로 검색하고 AI에 후속 질문을 할 수 있습니다.",
  },
  {
    id: "06",
    ko: "디지털 미디어 · 언론",
    en: "Digital Media & Press",
    icon: "file",
    href: "/business#enterwa",
    desc: "연예Wa닷컴에서 대중문화와 스포츠를 다룹니다.",
    detail:
      "스타의 이야기부터 무대에 첫발을 내딛는 사람들의 도전까지, ‘우리는 ING’와 영상 채널 Wa TV를 통해 다양한 목소리를 담습니다.",
  },
] as const;
export default function BusinessAreas() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const a = areas[active];
  return (
    <section className="areas-section site-wrap" id="business-areas">
      <div className="section-top">
        <div>
          <p className="eyebrow">
            <span /> WHAT WE DO / 03
          </p>
          <h2>
            기획에서 실행까지.
            <br />
            하나의 연결된 경험.
          </h2>
        </div>
        <p className="section-intro">
          제품 기획부터 AI 검색과 디지털 미디어까지, 여섯 가지 사업 영역에서 우리가 하는 일을 소개합니다.
        </p>
      </div>
      <div className="area-workspace">
        <div className="areas-list" role="tablist" aria-label="사업 영역 선택" aria-orientation="vertical">
          {areas.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              id={uid + "-tab-" + i}
              aria-controls={uid + "-panel"}
              role="tab"
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                let n = i;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % areas.length;
                else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
                  n = (i - 1 + areas.length) % areas.length;
                else if (e.key === "Home") n = 0;
                else if (e.key === "End") n = areas.length - 1;
                else return;
                e.preventDefault();
                setActive(n);
                tabRefs.current[n]?.focus();
              }}
            >
              <span className="area-number">{item.id}</span>
              <span className="area-icon">
                <Icon name={item.icon} />
              </span>
              <span>
                <strong>{item.ko}</strong>
                <small>{item.en}</small>
              </span>
              <Icon className="area-arrow" name="diagonal" />
            </button>
          ))}
        </div>
        <div
          id={uid + "-panel"}
          role="tabpanel"
          aria-labelledby={uid + "-tab-" + active}
          tabIndex={0}
          className="area-panel"
        >
          <div key={a.id} className="area-panel-content">
            <span className="panel-num">FIELD NO. {a.id} / {String(areas.length).padStart(2, "0")}</span>
            <div className="area-art" aria-hidden="true">
              <div />
              <div />
              <div />
              <Icon name={a.icon} />
            </div>
            <h3>{a.en}</h3>
            <h4>{a.ko}</h4>
            <p className="area-lead">{a.desc}</p>
            <p>{a.detail}</p>
            <Link href={a.href} className="area-more">
              사업 소개 보기 <Icon name="diagonal" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
