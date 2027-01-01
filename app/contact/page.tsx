import Link from "next/link";
import Contour from "../components/contour";
import ContactEmail from "../components/contact-email";
import { contactEmail, contactLink, officialEmails } from "../executive-contacts";

export default function ContactPage() {
  const contactTypes = [
    ["Business Partnership", "사업 제휴", "사업 제휴 및 브랜드·플랫폼 협력 문의"],
    ["Marketing & Commerce", "마케팅 및 커머스", "온라인 광고·마케팅, 커머스 입점 및 상품 협업 문의"],
    ["AI & Technology", "AI 및 기술 협력", "베리덕 검색 기술, AI 서비스 및 플랫폼 개발 협력 제안"],
    ["Media & PR", "미디어 협력", "연예Wa닷컴 콘텐츠 협력 제안, 언론 취재·인터뷰 및 강연 요청"],
  ];

  return (
    <main id="main-content" className="inner-page inner-contact">
      <section className="relative overflow-hidden px-5 pb-20 pt-36">
        <Contour angle={31} />
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#12b76a]/20 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9f99d]/45 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex rounded-full border border-[#12b76a]/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.22em] text-[#099250] shadow-sm">
            CONTACT
          </p>

          <h1 className="mt-6 max-w-4xl text-[40px] font-bold leading-[1.12] tracking-[-0.055em] md:text-[68px]">
            OUR H.L.D.S와 함께할
            <br />
            제안과 문의를 기다립니다.
          </h1>

          <p className="mt-7 max-w-2xl text-[16px] leading-8 text-black/55">
            사업 제휴, 광고·커머스, AI 검색 기술, 미디어 협력 가운데 문의할 분야를 선택해 주세요.
            재창간을 준비 중인 연예Wa닷컴 관련 제안은 미디어 협력으로 보내주세요.
          </p>
        </div>
        <nav aria-label="페이지 내 이동" className="section-index">
          <Link href="/business#advertisers">
            광고주센터 안내<span aria-hidden="true">→</span>
          </Link>
          <a href="#contact-info">
            공식 문의처<span aria-hidden="true">↓</span>
          </a>
        </nav>
      </section>

      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {contactTypes.map(([title, topic, desc], i) => (
            <a
              href={contactLink("[" + topic + "] 문의")}
              key={title}
              className="group flex flex-col rounded-[30px] border border-black/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1"
            >
              <p className="text-[11px] font-bold tracking-[0.24em] text-[#099250]">
                0{i + 1} / {topic}
              </p>

              <h3 className="mt-5 text-[22px] font-bold tracking-[-0.045em]">{title}</h3>

              <p className="mt-4 text-[14px] leading-7 text-black/55">{desc}</p>
              <span className="mt-auto pt-5 text-sm font-bold text-[#176b4d] group-hover:underline">
                {topic} 문의 ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="contact-info" className="bg-white px-5 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">CONTACT INFO</p>

            <h2 className="mt-5 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
              이메일 또는
              <br />
              카카오채널로
              <br />
              문의해 주세요.
            </h2>

            <p className="mt-6 max-w-md text-[15px] leading-8 text-black/55">
              문의하실 분야를 선택하면 메일 제목이 자동으로 입력됩니다. 접수한 문의는 평일에 순서대로
              답변드립니다.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[32px] border border-black/10 bg-[#f7f8f6] p-7">
              <p className="text-sm font-semibold text-black/65">회사 공식 문의</p>
              <ContactEmail address={contactEmail} />
              <p className="mt-5 border-t border-black/10 pt-5 text-sm font-semibold text-black/65">
                대표(CEO) 공식 이메일
              </p>
              <ContactEmail address={officialEmails.ceo} />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[32px] border border-black/10 bg-[#f7f8f6] p-7">
                <p className="text-[12px] font-bold tracking-[0.22em] text-black/40">PHONE</p>

                <a
                  href="tel:050713505806"
                  className="mt-4 block text-[22px] font-bold tracking-[-0.045em] transition hover:text-[#12b76a]"
                >
                  0507-1350-5806
                </a>
              </div>

              <div className="rounded-[32px] border border-black/10 bg-[#f7f8f6] p-7">
                <p className="text-[12px] font-bold tracking-[0.22em] text-black/40">KAKAO CHANNEL</p>

                <p className="mt-4 text-[22px] font-bold tracking-[-0.045em]">@ourhlds</p>
              </div>
            </div>

            <div className="rounded-[32px] border border-black/10 bg-[#111] p-8 text-white">
              <p className="text-[12px] font-bold tracking-[0.22em] text-[#8fffc1]">OPERATING HOURS</p>

              <p className="mt-4 text-[24px] font-bold tracking-[-0.045em]">평일 AM 09:00 - PM 06:00</p>

              <p className="mt-4 text-[14px] leading-7 text-white/55">
                주말 및 공휴일 문의는 순차적으로 확인 후 답변드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
