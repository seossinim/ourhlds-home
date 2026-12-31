import Link from "next/link";
import Contour from "../components/contour";
import { Icon } from "../components/icons";
import VideoPlayer from "../components/video-player";
import { beriFilm, holoFilm } from "../media";
import Gallery from "./gallery";
import { brands } from "./brands";
import "./business.css";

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
