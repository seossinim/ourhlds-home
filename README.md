# OUR H.L.D.S 공식 홈페이지 · DEV11

2026년 12월 14일 운영본에 12월 29일까지의 사업 현황을 반영했습니다. Next.js App Router를 사용하며 공개 페이지와 자료를 빌드 시 정적으로 생성합니다. 자체 API 키와 별도의 SQL은 필요하지 않습니다.

## 로컬 확인

Node.js 24와 npm 11을 사용합니다. 저장소 루트에서 아래 명령을 실행하고 [로컬 홈페이지](http://localhost:3000)를 엽니다.

```shell
npm ci
npm run dev
```

개발 서버를 종료한 뒤 운영용 빌드를 확인합니다.

```shell
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## 자동 배포

기존 Vercel 프로젝트 `ourhlds-home`에 연결된 GitHub 저장소입니다. 작업 브랜치의 미리보기와 로컬 검증을 마친 뒤 main에 병합하면 운영 배포가 시작됩니다. 배포 상태와 커밋을 대조하고 [메인](https://ourhlds.com), [사업 소개](https://ourhlds.com/business), [PR센터](https://ourhlds.com/pr), [IR](https://ourhlds.com/ir), [문의](https://ourhlds.com/contact)를 확인합니다.

## 콘텐츠와 검수

- `app/business/brands.ts`에서 브랜드명, 준비 단계, 대표 링크, 갤러리 순서와 대체 텍스트를 관리합니다. 첫 이미지가 대표 화면입니다. 베리덕 연말 홈은 시즌 종료 후 갱신합니다. 연예Wa닷컴의 공식 주소는 `app/service-links.ts`에서 관리합니다.
- `app/page.tsx`와 `app/components/site-footer.tsx`의 브랜드 링크, `app/ir/page.tsx`의 현황과 페이지별 공유 설명도 함께 확인합니다. IR 발표 당시 목표와 현재 사업 현황을 구분합니다.
- `app/media.ts`에서 CF 및 공식 공지와 보도 링크를 관리합니다. 새 영상의 로컬 포스터는 `public/images/media`에 YouTube ID를 파일명으로 추가합니다. 재생과 음소거, 화면 이탈 시 정지, 동작 줄이기, 로딩 실패 시 원본 링크를 확인합니다.
- 회사 소식은 메인, PR센터, 연혁에서 대조합니다. 배포일이 확정되지 않은 보도는 언론 보도 목록에서 제외합니다. 소프트웨어 저작권 신청과 등록 완료를 구분합니다.
- `app/executive-contacts.ts`에 공용 문의와 경영진별 이메일을 구분했습니다. 문의 유형별 제목과 주소 복사 기능을 확인합니다.
- 320px부터 데스크톱까지 가로 넘침과 글자 잘림을 확인하고, 사업 소개에서 터치 이동, 썸네일, 확대, 화살표 키, 닫기와 초점 복귀를 확인합니다.
