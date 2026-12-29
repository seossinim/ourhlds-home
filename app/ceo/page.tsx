import VideoPlayer from "../components/video-player";
import Image from "next/image";
import Link from "next/link";
import { officialEmails } from "../executive-contacts";
import { Icon } from "../components/icons";
import { LeadershipSection } from "../components/leadership";

export default function CEOPage() {
  const careers = [
    ["19년 차", "온라인 콘텐츠 창작자"],
    ["SOOP", "1세대 최연소 베스트 스트리머"],
    ["Media", "연예Wa닷컴 창업자 및 발행인·편집인"],
    ["Startup", "홀로(Holo) 개발·출시·운영"],
    ["HOLOALDA", "1인 가구 익명 소통 플랫폼 홀로알다 2.0 출시"],
    ["BERIDUK", "차세대 AI 검색 종합 포털 개발·출시"],
  ];

  const awards = [
    "2021 한국 브랜드 리더 소셜네트워킹 부문 대상",
    "2021 제16회 대한민국 문화경영대상 소셜네트워킹 부문 대상",
    "2022 제3회 스윙투앱 베스트 어워드 홀로 우수상",
    "2022 1인가구 콘퍼런스 초청 강연 연사",
    "2022 제3회 Y-STAR와 꿈꾸라 초청 1인가구 강연 연사",
    "2024 제9회 글로벌 이노베이터 페스타(GIF) 초청 스타트업 강연 연사",
    "2030 힐링 에세이 『그대는 찬란하고 예쁘잖아』 정식 출간",
  ];

  return (
    <main id="main-content" className="inner-page inner-ceo">
      <section className="relative overflow-hidden px-5 pb-20 pt-36">
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#12b76a]/20 blur-3xl" />
        <div className="absolute bottom-[-140px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9f99d]/45 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#12b76a]/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.22em] text-[#099250] shadow-sm">
              FOUNDER & CEO MESSAGE
            </p>

            <h1 className="mt-6 max-w-4xl text-[38px] font-bold leading-[1.12] tracking-[-0.055em] md:text-[66px]">
              콘텐츠와 사람을
              <br />
              연결해온 경험으로
              <br />
              새로운 디지털 세상을 만들어갑니다.
            </h1>

            <p className="mt-7 max-w-2xl text-[16px] leading-8 text-black/55">
              콘텐츠를 만들며 만난 사람들의 일상이 사업의 출발점이었습니다. 혼자 사는 이웃이 이야기를 나누는
              홀로알다와 누구나 궁금한 것을 묻고 찾는 베리덕에 그 경험을 담았습니다.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/business"
                className="rounded-full bg-[#111] px-6 py-3 text-[13px] font-semibold text-white transition hover:-translate-y-0.5"
              >
                비즈니스 보기
              </Link>
              <Link
                href="/history"
                className="rounded-full border border-black/10 bg-white px-6 py-3 text-[13px] font-semibold text-black/65 shadow-sm transition hover:-translate-y-0.5 hover:text-black"
              >
                연혁 보기
              </Link>
            </div>
          </div>

          <div className="relative ceo-hero-portrait">
            <div className="overflow-hidden rounded-[38px] border border-black/10 bg-[#111] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.12)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-black">
                <Image
                  src="/images/executives/ceo.webp"
                  alt="OUR H.L.D.S 서은호 대표(CEO)"
                  fill
                  unoptimized
                  loading="eager"
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-3xl border border-black/10 bg-white px-5 py-4 shadow-xl">
              <p className="text-[11px] font-bold text-black/40">대표(CEO)</p>
              <p className="mt-1 text-[15px] font-bold">서은호 · 학생서씨</p>
            </div>
          </div>
        </div>
      </section>

      <section id="ceo-profile" className="bg-white px-5 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">PROFILE</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[54px]">
              서은호
              <br />
              OUR H.L.D.S 대표(CEO)
            </h2>
            <a
              className="profile-email ceo-email"
              href={"mailto:" + officialEmails.ceo}
              aria-label={"서은호에게 이메일 작성 · " + officialEmails.ceo}
            >
              <Icon name="mail" />
              <span>{officialEmails.ceo}</span>
            </a>
          </div>

          <div>
            <p className="text-[17px] leading-9 text-black/65">
              서은호 대표(CEO)는 SOOP(아프리카TV) 플랫폼 초기 세대부터 활동해 온 1세대 스트리머이자 19년 차
              온라인 콘텐츠 창작자입니다. 언론인으로 활동하며 연예 전문 언론사 연예Wa닷컴을 창업하고 최연소
              발행인 겸 편집인을 지냈습니다. 이후 1인 가구 기반 서비스와 플랫폼 사업을 직접 기획하고 운영해
              왔습니다.
            </p>

            <p className="mt-6 text-[17px] leading-9 text-black/65">
              현재 원아우어(1OUR), 홀로알다 2.0, 베리덕 4.0의 기획과 운영을 총괄합니다.
              베리덕 자체 검색 엔진과 검색 알고리즘 구축을 이끌었으며, 연예Wa닷컴의 디지털 미디어 사업을 총괄합니다.
              기술·전략·행정 분야의 AI 경영진과 함께 사업을 검토하고 최종 결정을 내립니다.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {careers.map(([title, desc]) => (
                <div key={title} className="rounded-[26px] border border-black/10 bg-[#f7f8f6] p-6">
                  <p className="text-[26px] font-bold tracking-[-0.05em]">{title}</p>
                  <p className="mt-3 text-[14px] leading-6 text-black/55">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LeadershipSection onProfilePage />
      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">AWARD & SPEECH</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[54px]">
              브랜드와 콘텐츠로
              <br />
              직접 증명해온 시간.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-black/50">
              수상, 강연, 미디어 활동을 통해 콘텐츠와 플랫폼 기반의 실행력을 꾸준히 증명해왔습니다.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="self-start overflow-hidden rounded-[32px] border border-black/10 bg-[#f1f4f1] shadow-[0_25px_80px_rgba(0,0,0,0.08)]">
              <VideoPlayer id="pC5N6TKoRRQ" title="서은호 대표 수상 영상" />
            </div>

            <div className="rounded-[32px] border border-black/10 bg-white p-7 shadow-sm">
              <p className="text-[13px] font-bold tracking-[0.24em] text-[#099250]">SELECTED HISTORY</p>

              <div className="mt-6 grid gap-3">
                {awards.map((award) => (
                  <div
                    key={award}
                    className="rounded-2xl border border-black/10 bg-[#f7f8f6] px-5 py-4 text-[14px] font-semibold leading-6 text-black/65"
                  >
                    {award}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#8fffc1]">PHILOSOPHY</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
              혼자 사는 삶도
              <br />
              충분히 감각적이고
              <br />
              따뜻할 수 있어야 합니다.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Content", "사람들의 일상과 고민에서 출발하는 콘텐츠"],
              ["Community", "1인 가구가 서로 연결되는 커뮤니티"],
              ["Commerce", "혼자 사는 생활에 필요한 제품 제안"],
              ["Platform", "광고와 마케팅을 쉽게 연결하는 실행 시스템"],
              ["AI & Search", "누구나 필요한 정보를 더 쉽고 편리하게 발견할 수 있는 검색 경험"],
              ["Media", "연예와 스포츠 현장의 이야기를 전하는 기사와 영상"],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-[26px] border border-white/10 bg-white/[0.05] p-6">
                <p className="text-[20px] font-bold tracking-[-0.04em]">{title}</p>
                <p className="mt-4 text-[14px] leading-7 text-white/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
