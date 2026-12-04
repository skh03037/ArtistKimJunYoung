// 사이트 전역 설정 및 SEO / 검색엔진 인증 코드
export const siteConfig = {
  siteUrl: 'https://kimjunyoung.kro.kr',
  siteName: '화가 김준영 - 은혜의 단비',
  defaultTitle: '서양화가 김준영 | 은혜의 단비 공식 홈페이지',
  defaultDescription:
    '서양화가 김준영(KIM JUN YOUNG)의 공식 웹사이트입니다. 은혜의 단비 연작 작품 갤러리, 큐티진·로뎀갤러리 미술 칼럼, 미술 평론, 전시 소식과 에제르화실 안내를 확인하세요.',
  defaultKeywords:
    '화가 김준영, 서양화가 김준영, 김준영 작가, 은혜의 단비, 기독교 미술, 성경 속 식물, 에제르화실, 로뎀갤러리, 미술 칼럼, 김준영 초대전',
  defaultOgImage: 'https://kimjunyoung.kro.kr/images/2.jpg',
  author: '김준영',
  // Google Search Console / 네이버 서치어드바이저에서 발급받은 인증 코드의 content 값만 입력하세요.
  // 예: googleSiteVerification: 'abc123...'
  googleSiteVerification: '',
  naverSiteVerification: '',
};

export const navItems = [
  { id: 'gallery', name: '작품', href: '/' },
  { id: 'column', name: '칼럼', href: '/column/' },
  { id: 'review', name: '평론', href: '/review/' },
  { id: 'news', name: '뉴스', href: '/news/' },
  { id: 'about', name: '약력', href: '/about/' },
  { id: 'contact', name: '연락', href: '/contact/' },
];
