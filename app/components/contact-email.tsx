"use client";

import { useRef, useState } from "react";

export default function ContactEmail({ address }: { address: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setNotice("주소를 복사했습니다.");
    } catch {
      const selection = window.getSelection();
      if (link.current && selection) {
        selection.selectAllChildren(link.current);
      }
      setNotice("자동 복사가 차단됐습니다. 이메일 주소를 직접 복사해 주세요.");
    }
  }
  return (
    <div className="contact-mail">
      <a ref={link} href={"mailto:" + address}>
        {address}
      </a>
      <button type="button" aria-label={address + " 주소 복사"} onClick={copy}>
        주소 복사
      </button>
      <span role="status">{notice}</span>
    </div>
  );
}
