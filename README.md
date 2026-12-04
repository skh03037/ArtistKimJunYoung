# 서양화가 김준영 공식 홈페이지 (Astro SSG + Google/NAVER SEO)

기존 단일 `index.html` + 브라우저 Babel 렌더링(CSR) 구조를 **Astro 정적 사이트 생성(SSG)** 구조로 전환하고, Google·NAVER 검색엔진 최적화(SEO) 수정사항을 모두 적용한 소스입니다.

## 주요 변경 및 SEO 개선 사항

1. **긴급 오류 수정**
   - `public/robots.txt`: `Sitemap: https://kimjunyoung.kro.kr/sitemap.xml`로 URL 오타 수정
   - `src/pages/sitemap.xml.ts`: 빌드 시 전체 페이지(메인·약력·평론 3편·칼럼 32편·작품 99점)가 포함된 `https://` 사이트맵 자동 생성
   - `src/layouts/BaseLayout.astro`: `canonical` 태그, 절대경로 `og:image`/`twitter:image`, 한글 키워드가 반영된 `title`/`description`, `WebSite`·`Person`·`Article`·`VisualArtwork` JSON-LD 구조화 데이터 적용
2. **정적 사이트(SSG) 구조 전환**
   - 호스팅(GitHub Pages)과 도메인(`kimjunyoung.kro.kr`)은 그대로 유지하면서, 배포 시점에 완성된 HTML을 미리 생성합니다.
   - 네이버(Yeti)와 구글(Googlebot)이 JavaScript 실행 없이 모든 텍스트·작품·칼럼·평론을 즉시 수집할 수 있습니다.
   - 칼럼(`/column/1/` ~ `/column/32/`), 작품(`/works/[id]/`), 평론(`/review/`, `/review/lee-jaeeon/`, `/review/artist-newspaper/`)이 각각 고유 URL을 가집니다.

---

## 기존 GitHub 저장소에 적용하는 방법

압축 파일 용량을 줄이기 위해 기존 저장소의 대용량 이미지 폴더(`images`, `columns`, `thumb`, 약 573MB)는 제외되어 있습니다. 아래 순서대로 적용하세요.

### 1. 기존 이미지 폴더를 `public/` 안으로 이동

로컬의 `ArtistKimJunYoung` 저장소 폴더에서 기존 `images`, `columns`, `thumb` 폴더를 `public/` 폴더 안으로 옮깁니다.

```bash
mkdir -p public
git mv images public/images
git mv columns public/columns
git mv thumb public/thumb
```

그다음 기존 루트에 있던 옛 파일(`index.html`, `columns.js`, `robots.txt`, `sitemap.xml`, `CNAME`)을 삭제하고, 이 압축 파일 안의 모든 파일(`src/`, `public/`, `.github/`, `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `.gitignore`, `README.md`)을 저장소 루트에 복사합니다.

### 2. 로컬에서 빌드 테스트 (선택)

```bash
npm install
npm run dev    # http://localhost:4321 에서 확인
npm run build  # dist/ 폴더에 정적 사이트 생성 확인
```

### 3. GitHub Pages 배포 설정 변경 (중요)

1. 변경 사항을 `main` 브랜치에 `git push`합니다.
2. GitHub 저장소 상단 **Settings → Pages**로 이동합니다.
3. **Build and deployment → Source**를 `Deploy from a branch`에서 **`GitHub Actions`**로 변경합니다.
4. 잠시 후 **Actions** 탭에서 `Deploy Astro site to GitHub Pages` 워크플로우가 완료되면 `https://kimjunyoung.kro.kr/`에 새 정적 사이트가 자동 배포됩니다.

### 4. Google & NAVER 검색엔진 소유권 인증 코드 입력

- Google Search Console과 네이버 서치어드바이저에서 HTML 태그 인증 코드(`content="..."` 값)를 발급받은 뒤 `src/data/site.js` 파일에 입력하고 푸시하면 모든 페이지 `<head>`에 자동 반영됩니다.
  ```js
  googleSiteVerification: '구글_인증_코드',
  naverSiteVerification: '네이버_인증_코드',
  ```
- 배포 후 각 도구에서 `https://kimjunyoung.kro.kr/sitemap.xml`을 제출하세요.

---

## 앞으로 콘텐츠 추가 방법

- **새 칼럼 추가:** `src/data/columns.js` 배열 맨 위에 새 객체를 추가하고 이미지가 있다면 `public/columns/`에 넣은 뒤 `git push`하면 개별 페이지와 사이트맵이 자동 생성됩니다.
- **새 작품 추가:** `src/data/artworks.js` 배열 맨 위에 새 객체를 추가하고 이미지를 `public/images/`, `public/thumb/`에 넣은 뒤 `git push`하세요.
- **새 뉴스 추가:** `src/data/news.js` 배열 맨 위에 새 객체를 추가하세요.
