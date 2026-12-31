// Core development only. Operational setup, QA and migration are excluded.
export const enterwaDevelopment = {
  name: "연예Wa닷컴",
  title: "연예Wa닷컴 통합 뉴스룸 시스템 자체 개발",
  days: 5,
  color: "#ffbc7c",
  period: "12월 25~29일",
  applicationDate: "12월 30일",
  application: "연예Wa닷컴 프로그램 저작권 등록 신청",
  agency: "한국저작권위원회",
};

export const coreDevelopment = [
  { name: "베리덕 4.0", days: 8, color: "#efa3af" },
  { name: "홀로알다 2.0", days: 37, color: "#b1b5ec" },
  enterwaDevelopment,
  { name: "AI 오피스", days: 7, color: "#7bd8b1" },
];

export const totalDays = coreDevelopment.reduce((total, project) => total + project.days, 0);
