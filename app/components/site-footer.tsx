import { enterwaUrl, ourSignalUrl } from "../service-links";
import Link from "next/link";
import Image from "next/image";
import { contactEmail, contactLink } from "../executive-contacts";
import { Icon } from "./icons";
import Contour from "./contour";
import "./footer11.css";
const groups = [
  {
    label: "Company",
    links: [
      ["기업 소개", "/#identity"],
      ["대표 · 경영진", "/ceo"],
      ["기업 연혁", "/history"],
      ["기업 아이덴티티", "/ci"],
      ["파트너 · 네트워크", "/partners"],
    ],
  },
  {
    label: "Business",
    links: [
      ["사업 소개", "/business"],
      ["베리덕", "https://www.beriduk.com"],
      ["홀로알다", "https://holoalda.com"],
      ["연예Wa닷컴", enterwaUrl],
      ["원아우어", "/business#1our"],
      ["아우어 시그널", ourSignalUrl],
    ],
  },
  {
    label: "Connect",
    links: [
      ["미디어 · 소식", "/pr"],
      ["기업 정보 · IR", "/ir"],
      ["광고주센터", "/business#advertisers"],
      ["비즈니스 문의", "/contact"],
      ["공식 블로그", "https://blog.naver.com/ourhldscompany"],
      ["대표 유튜브", "https://www.youtube.com/@seossinim"],
    ],
  },
  {
    label: "BERIDUK",
    links: [
      ["웹마스터센터", "https://www.beriduk.com/webmaster"],
      ["공식 베리로그", "https://www.beriduk.com/berilog/beriduk0607"],
      ["공식 베리클럽", "https://www.beriduk.com/bericlub/beriduk0607"],
      ["네이버 블로그", "https://blog.naver.com/beriduk"],
      ["공식 X", "https://x.com/beriduk0607"],
    ],
  },
];
const channels = [
  ["베리덕", "https://www.youtube.com/@beriduk0607", "https://www.instagram.com/beriduk0607/"],
  ["홀로알다", "https://www.youtube.com/@holo4200", "https://www.instagram.com/hologadese0629_official/"],
  ["연예Wa닷컴", "https://www.youtube.com/@enterwanews", "https://www.instagram.com/enterwaofficial/"],
  [
    "원아우어",
    "https://www.youtube.com/@1%EC%9D%B8%EA%B0%80%EA%B5%AC%EC%9D%B4%EC%BB%A4%EB%A8%B8%EC%8A%A41OUR",
    "https://www.instagram.com/1our0607_official/",
  ],
  [
    "아우어 시그널",
    "https://www.youtube.com/@%EC%95%84%EC%9A%B0%EC%96%B4%EC%8B%9C%EA%B7%B8%EB%84%90OURSIGNAL",
    "https://www.instagram.com/oursignal1003_official/",
  ],
];
export default function SiteFooter() {
  return (
    <footer className="closing">
      <div className="closing-invite">
        <Contour angle={22} />
        <div className="site-wrap">
          <p className="eyebrow">
            <span /> GET IN TOUCH
          </p>
          <h2>함께할 이야기를 기다립니다.</h2>
          <a className="closing-mail" href={contactLink()}>
            {contactEmail}
            <Icon name="diagonal" />
          </a>
          <Link className="closing-link" href="/contact#contact-info">
            문의 안내 <Icon name="diagonal" />
          </Link>
        </div>
      </div>
      <div className="site-wrap">
        <div className="closing-nav">
          <div>
            <Link href="/" className="closing-logo">
              <Image src="/images/ci/our-mark.png" alt="" width={85} height={51} unoptimized />
              <span>
                OUR H.L.D.S<small>아우어에이치엘디에스</small>
              </span>
            </Link>
            <p className="closing-tag">Lifestyle beyond borders.</p>
            <a className="closing-phone" href="tel:050713505806">
              0507-1350-5806
            </a>
            <p>평일 오전 9시 – 오후 6시</p>
            <p>카카오채널 @ourhlds</p>
          </div>
          <nav aria-label="하단 메뉴">
            {groups.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                {group.links.map(([label, url]) =>
                  url.startsWith("https") ? (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                      {label}
                      <Icon name="diagonal" />
                    </a>
                  ) : (
                    <Link key={url} href={url}>
                      {label}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className="channel-row">
          <h3>Brand channels</h3>
          {channels.map(([brand, yt, ig]) => (
            <div key={brand}>
              <span>{brand}</span>
              <a href={yt} aria-label={brand + " YouTube"} target="_blank" rel="noopener noreferrer">
                YouTube <Icon name="diagonal" />
              </a>
              <a href={ig} aria-label={brand + " Instagram"} target="_blank" rel="noopener noreferrer">
                Instagram <Icon name="diagonal" />
              </a>
            </div>
          ))}
        </div>
        <div className="closing-info">
          <div>
            <p>
              <span>대표(CEO) 서은호</span>
              <span>사업자등록번호 697-36-01404</span>
              <span>통신판매업 신고번호 제 2024-광주동구-0363호</span>
            </p>
            <p>전남광주통합특별시 동구 백서로125번길 34-2 5층 아이27호</p>
          </div>
          <details>
            <summary>계좌 및 물류 정보</summary>
            <p>예금주 아우어에이치엘디에스</p>
            <p>카카오뱅크 3333-31-2546318</p>
            <p>국민은행 773901-01-613735</p>
            <p>물류 창고 소재지 계약 예정</p>
          </details>
        </div>
        <div className="closing-end">
          <span>© OUR H.L.D.S. All rights reserved.</span>
          <span>GWANGJU, REPUBLIC OF KOREA</span>
          <a href="#main-content" aria-label="맨 위로">
            BACK TO TOP <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
