import Link from "next/link";
import Contour from "../components/contour";
import { Icon } from "../components/icons";
import VideoPlayer from "../components/video-player";
import { advertiserLaunch, beriFilm, holoFilm } from "../media";
import { advertiserLinks } from "../service-links";
import Gallery from "./gallery";
import { brands } from "./brands";
import "./business.css";

const adCenters = [
  ["베리덕 광고주센터", "통합검색·쇼핑·포털 홈", advertiserLinks.beriduk],
  ["홀로알다 광고센터", "커뮤니티·검색 결과", advertiserLinks.holoalda],
  ["연예Wa닷컴 광고센터", "홈·기사·검색 결과·Wa TV", advertiserLinks.enterwa],
] as const;

const protectionSteps = [
  ["클릭 검증", "광고 노출 기록과 클릭 횟수, 클릭 간격을 함께 살핍니다. 같은 IP를 쓴다는 이유만으로 부정클릭으로 판단하지 않습니다."],
  ["과금 보류", "의심스러운 클릭은 판정이 끝날 때까지 광고비를 차감하지 않습니다. 유효한 클릭만 과금 대상에 포함합니다."],
  ["광고비 반환", "과금 후 부정클릭으로 확인되면 해당 클릭 비용 전액을 광고 잔액으로 돌려드립니다. 광고주센터에서 보호 금액과 반환 내역을 확인할 수 있습니다."],
] as const;

const videos = [
  { brand: "BERIDUK", title: beriFilm.title + " · 30초", videoId: beriFilm.id, old: "hEdMAc5fWPk" },
  { brand: "홀로알다", title: holoFilm.title + " · 30초", videoId: holoFilm.id, old: "3OgZoTvQiJs" },
  { brand: "1OUR", title: "원아우어 브랜드 영상", videoId: "8IoI25x7vVI" },
  { brand: "OUR SIGNAL", title: "아우어 시그널 브랜드 영상", videoId: "vfG7zJq-hpU" },
];

export default function BusinessPage() {
  return (
    <main id="main-content" className="inner-page inner-business">
      <section className="relative overflow-hidden px-5">
        <Contour angle={-25} />
        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex text-[11px] font-bold tracking-[0.22em]">BUSINESS AREA</p>
          <h1 className="mt-6 font-bold">
            각자의 일상을 잇는
            <br />
            다섯 개의 브랜드.
          </h1>
          <p className="mt-6">
            궁금한 것을 찾고, 경험을 나누고, 새로운 소식을 만나는 순간.
            <br className="hidden md:block" />
            OUR H.L.D.S의 검색, 커뮤니티, 미디어, 커머스, 광고·마케팅·IT 개발 사업을 소개합니다.
          </p>
        </div>
        <nav aria-label="브랜드 바로가기" className="section-index">
          {brands.map((b) => (
            <a key={b.id} href={"#" + b.id}>
              {b.name}
              <span aria-hidden="true">↓</span>
            </a>
          ))}
          <a href="#advertisers">
            광고주센터<span aria-hidden="true">↓</span>
          </a>
          <a href="#films">
            브랜드 영상<span aria-hidden="true">↓</span>
          </a>
        </nav>
      </section>
      <section className="biz-list px-5" aria-label="사업 소개">
        <div className="mx-auto max-w-7xl">
          {brands.map((b, i) => (
            <article key={b.id} id={b.id} className="biz-feature">
              <div className="biz-copy">
                <p className="biz-category">
                  <span>0{i + 1}</span>
                  {b.type}
                </p>
                <h2 className="biz-name">
                  <span aria-hidden="true" className={"biz-symbol sym-" + b.id} />
                  <span>
                    {b.name}
                    {b.version && <small> {b.version}</small>}
                  </span>
                </h2>
                <h3>{b.title}</h3>
                <p className="biz-desc">{b.desc}</p>
                {b.process && <p className="biz-desc">{b.process}</p>}
                {b.points && (
                  <ul className="biz-points">
                    {b.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {b.links && (
                  <div className="biz-links">
                    {b.links.map(([text, url]) =>
                      url.startsWith("/") ? (
                        <Link key={url} href={url}>
                          {text}
                          <Icon name="arrow" />
                        </Link>
                      ) : (
                        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                          {text}
                          <Icon name="diagonal" />
                          <span className="sr-only">새 창</span>
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
              <Gallery brand={b.name} slides={b.slides} first={i === 0} />
              {b.areas && (
                <div className="biz-areas">
                  {b.areas.map(({ title, items }, index) => (
                    <section key={title}>
                      <h4>
                        <span>{String(index + 1).padStart(2, "0")}.</span>{" "}
                        {title}
                      </h4>
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="advertisers" aria-labelledby="advertisers-title" className="mx-auto mt-16 max-w-[1320px] px-5 pt-6 md:mt-24">
        <div className="grid gap-10 border-y border-[#cddace] py-10 md:py-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#176b4d]">ADVERTISER CENTER</p>
            <h2 id="advertisers-title" className="mt-3 text-[34px] font-bold leading-tight tracking-[-0.05em] md:text-[48px]">
              매체별 광고주센터
            </h2>
            <p className="mt-5 text-[16px] leading-7 text-[#435c4b]">
              {advertiserLaunch.services}에 자체 개발한 광고주센터를 적용했습니다.
              광고주는 지면과 예산, 노출 요일과 시간대를 정할 수 있습니다. 광고 소재와 연결 페이지는 집행 전에 심사합니다.
            </p>
            <div className="mt-7 divide-y divide-[#d6e1d6] border-y border-[#d6e1d6]">
              {adCenters.map(([label, placements, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-4 text-[#13462e]">
                  <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <strong className="text-[17px] font-bold group-hover:underline">{label}</strong>
                    <span className="text-sm text-[#526659]">{placements}</span>
                  </span>
                  <Icon name="diagonal" className="size-5 shrink-0" />
                  <span className="sr-only">새 창</span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-[#526659]">
              {advertiserLaunch.payment}{" "}
              <Link className="font-semibold text-[#17603d] underline" href="/pr#advertiser-launch">오픈 공지 보기</Link>
            </p>
          </div>
          <div id="click-protection" className="rounded-2xl bg-[#eaf3ea] p-6 sm:p-9">
            <div className="flex items-center gap-3 text-[#165235]">
              <Icon name="shield" className="size-8 shrink-0" />
              <h3 className="text-[23px] font-bold leading-tight tracking-[-0.04em] sm:text-[28px]">CPC 부정클릭 방지 시스템</h3>
            </div>
            <p className="mt-4 text-[15px] leading-7 text-[#395846]">
              세 매체의 클릭당 과금(CPC) 광고에 같은 보호 기준을 적용합니다.
            </p>
            <ol className="mt-6 grid gap-5">
              {protectionSteps.map(([title, description], index) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 text-sm font-bold text-[#267048]" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h4 className="text-[17px] font-bold text-[#173725]">{title}</h4>
                    <p className="mt-1 text-[15px] leading-6 text-[#395846]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="films" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">BRAND VIDEO</p>
              <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[54px]">
                브랜드를 보여주는
                <br />네 개의 짧은 장면.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-7 text-black/50">
              베리덕, 홀로알다, 원아우어, 아우어 시그널의 이야기를 영상으로 만나보세요.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {videos.map((video) => (
              <article
                key={video.videoId}
                className="overflow-hidden rounded-[32px] border border-black/10 bg-white shadow-sm"
              >
                <VideoPlayer id={video.videoId} title={video.title} />
                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.24em] text-[#099250]">{video.brand}</p>
                  <h3 className="mt-3 text-[21px] font-bold tracking-[-0.04em]">{video.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#176b4d]">
                    {video.old && (
                      <a
                        href={"https://www.youtube.com/watch?v=" + video.old}
                        aria-label={video.brand + " 이전 영상 보기"}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        이전 영상 보기 ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#8fffc1]">BUSINESS PORTFOLIO</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
              우리는 직접 운영하고,
              <br />
              직접 연결합니다.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Commerce Operation", "스마트스토어와 브랜드 상품 운영"],
              ["Community Building", "1인 가구 커뮤니티와 AI 기반 감정·음성 서비스"],
              ["Content IP", "대표 IP와 브랜드 콘텐츠 제작"],
              ["Marketing & IT", "아우어 시그널 · 광고·마케팅·IT 개발 통합 플랫폼"],
              ["AI Search & Technology", "베리덕 자체 검색 엔진과 웹마스터센터 운영"],
              ["Digital Media", "연예Wa닷컴 · 우리는 ING · Wa TV"],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-[26px] border border-white/10 bg-white/[0.05] p-6">
                <p className="text-[18px] font-bold tracking-[-0.04em]">{title}</p>
                <p className="mt-4 text-[14px] leading-7 text-white/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
