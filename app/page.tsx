import { coreDevelopment, enterwaDevelopment, totalDays } from "./development";
import { advertiserLaunch, beridukUpdatePress } from "./media";
import { enterwaUrl, ourSignalUrl } from "./service-links";
import Link from "next/link";
import Image from "next/image";
import BrandFilm from "./components/brand-film";
import OurMotion from "./components/our-motion";
import { LeadershipSection } from "./components/leadership";
import BusinessAreas from "./components/business-areas";
import { Icon } from "./components/icons";
import "./home11.css";

const brands = [
  {
    name: "BERIDUK",
    version: "4.0",
    kr: "베리덕",
    tag: "AI SEARCH & DISCOVERY",
    desc: "자체 검색 엔진으로 웹 문서와 커뮤니티 글을 찾고, AI에 이어서 질문할 수 있는 차세대 AI 검색 종합 포털입니다.",
    image: "/images/beriduk/mark.webp",
    href: "https://www.beriduk.com",
    style: "beriduk",
  },
  {
    name: "HOLOALDA",
    version: "2.0",
    kr: "홀로알다",
    tag: "COMMUNITY & LIFE",
    desc: "혼자 사는 이웃과 익명으로 일상을 나누고, 생활비 관리부터 한 끼 식사까지 생활에 필요한 도움을 받습니다.",
    image: "/images/holoalda/full-logo.webp",
    href: "https://holoalda.com",
    style: "holoalda",
  },
  {
    name: "ENTERWA",
    version: "",
    kr: "연예Wa닷컴",
    tag: "DIGITAL MEDIA",
    desc: "스타와 신인의 이야기, 대중문화와 스포츠 현장을 다루는 디지털 미디어입니다.",
    image: "/images/enterwa/logo.svg",
    href: enterwaUrl,
    style: "enterwa",
  },
  {
    name: "1OUR",
    version: "",
    kr: "원아우어",
    tag: "LIFESTYLE COMMERCE",
    desc: "혼자 사는 사람에게 필요한 생활용품을 기획하고 판매합니다.",
    image: "/images/1our/mark.webp",
    href: "/business#1our",
    style: "oneour",
  },
  {
    name: "OUR SIGNAL",
    version: "",
    kr: "아우어 시그널",
    tag: "MARKETING & IT",
    desc: "광고·마케팅·IT 개발 통합 플랫폼입니다. 브랜드 홍보부터 웹서비스 구축, AI·데이터 솔루션까지 한곳에서 의뢰할 수 있습니다.",
    image: "/images/oursignal/mark.webp",
    href: ourSignalUrl,
    style: "oursignal",
  },
];
const partners = [
  ["ksf", "코리아스타트업포럼"],
  ["nextunicorn", "넥스트유니콘"],
  ["squares", "스퀘어스"],
  ["innovforest", "혁신의숲"],
];
export default function Home() {
  return (
    <main id="main-content" className="home-page">
      <section className="signature-hero" id="top">
        <div className="hero-layout site-wrap">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span /> INDEPENDENT TECHNOLOGY &amp; LIFESTYLE <i /> EST. 2024
            </div>
            <h1>
              Lifestyle
              <br />
              beyond
              <br />
              <em>
                borders<span>.</span>
              </em>
            </h1>
            <h2>
              일상의 경계를 넘어,
              <br />
              새로운 가능성을 연결합니다.
            </h2>
            <p>아우어에이치엘디에스는 AI 검색과 커뮤니티, 커머스와 미디어, 광고·마케팅과 IT 개발로 사람과 브랜드를 잇습니다.</p>
            <div className="hero-actions">
              <Link className="hero-cta" href="/business">
                비즈니스 알아보기 <Icon name="diagonal" />
              </Link>
              <Link className="hero-secondary" href="#identity">
                OUR 이야기 <Icon name="down" />
              </Link>
            </div>
          </div>
          <OurMotion />
        </div>
        <div className="hero-bottom site-wrap">
          <span>
            OUR H.L.D.S <i /> GWANGJU, KOREA
          </span>
          <a href="#identity">
            SCROLL TO EXPLORE <Icon name="down" />
          </a>
        </div>
      </section>
      <section id="identity" className="identity-section site-wrap">
        <div className="identity-aside">
          <p className="eyebrow">
            <span /> WHO WE ARE / 01
          </p>
          <div className="identity-date">
            <small>ESTABLISHED IN</small>
            <strong>
              2024<span>.</span>
            </strong>
            <span>JULY 19 · GWANGJU</span>
          </div>
        </div>
        <div className="identity-content">
          <h2>
            일상에서 찾은 질문에
            <br />
            <em>서비스로 답합니다.</em>
          </h2>
          <p>
            혼자 사는 이웃들은 한 끼를 어떻게 해결할까? 궁금한 것을 내 말로 물으면 얼마나 쉽게 답을 찾을 수 있을까?
            아우어에이치엘디에스는 사람들이 매일 마주하는 질문에서 시작합니다.
          </p>
          <p>
            2024년 7월 19일 설립 이후 1인 가구를 위한 커머스와 커뮤니티에서 베리덕의 AI 검색,
            연예Wa닷컴의 디지털 미디어, 아우어 시그널의 광고·마케팅과 IT 개발까지 사업을 넓혔습니다.
          </p>
          <Link className="line-link" href="/history">
            우리의 발자취 <Icon name="diagonal" />
          </Link>
        </div>
      </section>
      <section className="portfolio-section">
        <div className="site-wrap">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> OUR BRANDS / 02
              </p>
              <h2>
                다섯 개의 브랜드.
                <br />
                연결되는 일상.
              </h2>
            </div>
            <p className="section-intro">
              궁금한 것을 검색하고 이웃과 경험을 나누는 일부터 비즈니스에 필요한 기술과 마케팅까지, 다섯 브랜드를 소개합니다.
            </p>
          </div>
          <div className="brand-grid">
            {brands.map((b, i) => (
              <Link
                key={b.name}
                className={"brand-tile " + b.style}
                href={b.href}
                target={b.href.startsWith("https") ? "_blank" : undefined}
                rel={b.href.startsWith("https") ? "noopener noreferrer" : undefined}
                aria-label={b.kr + (b.href.startsWith("https") ? " 서비스 방문 (새 창)" : " 사업 소개")}
              >
                <div className="brand-visual">
                  <span className="brand-tag">{b.tag}</span>
                  <span className="brand-index">0{i + 1}</span>
                  <div className="brand-logo">
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 760px) 78vw, 35vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="brand-ornament" aria-hidden="true" />
                </div>
                <div className="brand-body">
                  <p className="brand-kr">{b.kr}</p>
                  <h3>
                    {b.name}{b.version && <> <sup>{b.version}</sup></>}
                  </h3>
                  <p>{b.desc}</p>
                  <span className="brand-arrow">
                    <Icon name="diagonal" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/business" className="line-link">
            전체 사업 소개 <Icon name="diagonal" />
          </Link>
        </div>
      </section>
      <BusinessAreas />
      <section id="technology" className="technology-section">
        <div className="site-wrap">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> BUILT BY OUR / ENGINEERING
              </p>
              <h2>
                기획에서 운영까지,
                <br />
                직접 만드는 기술.
              </h2>
            </div>
            <p className="section-intro">
              베리덕과 홀로알다, 연예Wa닷컴, AI 통합 경영시스템의 핵심 기능을 직접 개발했습니다.
              베리덕에서는 웹 문서를 수집하고 색인을 만들어 검색 결과의 순서를 정하는 기술까지 자체 개발했습니다.
            </p>
          </div>
          <div className="tech-dashboard">
            <div className="tech-total">
              <span>COMBINED CORE DEVELOPMENT</span>
              <strong>
                {totalDays}<small>일</small>
              </strong>
              <p>4개 시스템의 핵심 개발 기간 합계</p>
            </div>
            <div className="tech-breakdown">
              <div className="tech-metrics">
                {coreDevelopment.map(({ name, days, color }) => (
                  <div key={name}>
                    <p><i aria-hidden="true" style={{ backgroundColor: color }} />{name}</p>
                    <strong>
                      {days}<small>일</small>
                    </strong>
                  </div>
                ))}
              </div>
              <div
                className="tech-bar"
                role="img"
                aria-label={coreDevelopment.map(({ name, days }) => `${name} ${days}일`).join(", ")}
              >
                {coreDevelopment.map(({ name, days, color }) => (
                  <span key={name} style={{ flex: days, backgroundColor: color }} />
                ))}
              </div>
            </div>
          </div>
          <p className="tech-note">
            회사 자체 집계로, 서비스별 핵심 개발 일수를 합산했습니다.
          </p>
          <div className="tech-detail">
            <div>
              <Icon name="tech" />
              <div>
                <h3>베리덕 자체 검색 엔진</h3>
                <p>한국어의 띄어쓰기와 조사 차이를 고려해 검색어를 분석하고, 관련 문서의 순서를 정하는 알고리즘을 개발했습니다.</p>
                <Link className="tech-link" href="/pr#beriduk-update">
                  검색 기술 소식 <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div>
              <Icon name="globe" />
              <div>
                <h3>웹마스터센터</h3>
                <p>웹사이트 운영자는 사이트 소유권을 확인한 뒤 사이트맵을 제출하고 페이지별 수집과 색인 상태를 확인할 수 있습니다.</p>
                <a className="tech-link" href="https://www.beriduk.com/webmaster" target="_blank" rel="noopener noreferrer">
                  웹마스터센터 방문 <Icon name="diagonal" />
                </a>
              </div>
            </div>
            <div>
              <Icon name="marketing" />
              <div>
                <h3>광고주센터</h3>
                <p>광고주센터를 직접 개발해 {advertiserLaunch.services}에 적용했습니다. 광고주는 지면과 예산, 노출 시간대를 정하고 소재 심사를 신청할 수 있습니다.</p>
                <Link className="tech-link" href="/business#advertisers">
                  매체별 광고주센터 <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div>
              <Icon name="shield" />
              <div>
                <h3>CPC 부정클릭 방지 시스템</h3>
                <p>의심 클릭은 과금을 보류합니다. 부정클릭으로 확인되면 해당 클릭으로 차감된 광고비 전액을 광고 잔액으로 돌려드립니다.</p>
                <Link className="tech-link" href="/business#click-protection">
                  광고비 보호 절차 <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div>
              <Icon name="file" />
              <div>
                <h3>프로그램 저작권 등록</h3>
                <p>{enterwaDevelopment.agency} · 등록 신청</p>
                <dl className="tech-filing">
                  <div>
                    <dt>2027년 1월 1일</dt>
                    <dd>AI 통합 경영시스템</dd>
                  </div>
                  <div>
                    <dt>2026년 {enterwaDevelopment.applicationDate}</dt>
                    <dd>{enterwaDevelopment.name}</dd>
                  </div>
                  <div>
                    <dt>2026년 12월 11일</dt>
                    <dd>베리덕 4.0 · 홀로알다 2.0</dd>
                  </div>
                </dl>
                <Link className="tech-link" href="/ir">
                  기업 소개와 IR 자료 <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div>
              <Icon name="network" />
              <div>
                <h3>AI EXECUTIVE OFFICE</h3>
                <p>대표와 AI 경영진이 기술, 전략, 행정 업무를 함께 검토할 수 있도록 사내 통합 경영시스템을 직접 개발해 운영하고 있습니다.</p>
                <Link className="tech-link" href="/ceo#executives">
                  AI 경영진 소개 <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LeadershipSection />
      <section id="news" className="news-section">
        <div className="site-wrap">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> NEWS &amp; MEDIA / 05
              </p>
              <h2>기업 소식과 영상</h2>
            </div>
            <Link href="/pr" className="line-link">
              소식 전체 보기 <Icon name="diagonal" />
            </Link>
          </div>
          <div className="news-layout">
            <div className="news-video">
              <BrandFilm />
            </div>
            <div className="news-list">
              <Link href="/pr#advertiser-launch">
                <span><time dateTime={advertiserLaunch.date}>{advertiserLaunch.date.replaceAll("-", ".")}</time> / COMPANY UPDATE</span>
                <h3>{advertiserLaunch.title}</h3>
                <p>{advertiserLaunch.services}에 자체 개발한 광고 기술 적용</p>
                <Icon name="arrow" />
              </Link>
              {beridukUpdatePress.map((article) => (
                <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer">
                  <span>{article.date} / PRESS</span>
                  <h3>{article.shortTitle}</h3>
                  <p>{article.media} · 기사 원문 보기<span className="sr-only"> (새 창)</span></p>
                  <Icon name="diagonal" />
                </a>
              ))}
              <Link href="/pr#ai-development-coverage">
                <span>2026.12.14 / PRESS</span>
                <h3>AI 경영진 선임과 두 플랫폼의 개발 이야기</h3>
                <p>한국목재신문 · 하이뉴스</p>
                <Icon name="diagonal" />
              </Link>
              <Link href="/pr#holoalda-launch">
                <span>2026.12.03 / PRESS</span>
                <h3>홀로알다 2.0 정식 출시</h3>
                <p>1인 가구의 일상과 소통을 담은 플랫폼 · 경상일보, SWTV</p>
                <Icon name="diagonal" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="network-section site-wrap">
        <div className="section-top">
          <div>
            <p className="eyebrow">
              <span /> NETWORK / 06
            </p>
            <h2>함께 성장하는 연결.</h2>
          </div>
          <p className="section-intro">
            기업·스타트업 생태계에서 이어온 네트워크. 관계별 세부 정보는 기업 네트워크에서 확인할 수 있습니다.
          </p>
        </div>
        <div className="network-logos">
          {partners.map(([n, alt]) => (
            <div key={n}>
              <Image
                src={"/images/partners/" + n + "-v2.png"}
                alt={alt}
                width={220}
                height={120}
                unoptimized
                loading="eager"
                className="object-contain"
              />
            </div>
          ))}
        </div>
        <Link href="/partners" className="line-link">
          기업 네트워크 <Icon name="diagonal" />
        </Link>
      </section>
    </main>
  );
}
