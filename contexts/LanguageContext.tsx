import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'kr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any; // Using any for simplicity in nested object structure, but could be typed strictly
}

const translations = {
  en: {
    nav: {
      about: "About Us",
      tech: "Technology",
      products: "Products",
      globalIp: "Global IP Biz",
      ir: "IR Center",
      contact: "Contact",
    },
    hero: {
      badge: "The New Standard of Purity",
      titleLine1: "Transforming Spaces",
      titleLine2: "Driving Growth",
      subtitle: "Innovative NP-Free Salt & Global IP Distribution",
      desc: "Saletoile combines cutting-edge 50nm nano-filtration technology to create the world's purest salt, bridging the gap between advanced science and luxury lifestyle.",
      btnTech: "DISCOVER TECHNOLOGY",
      btnIp: "GLOBAL IP BUSINESS",
    },
    about: {
      badge: "About Saletoile",
      title: "Sel (Salt) + Étoile (Star)",
      subtitle: "The guiding star of culinary purity.",
      desc: "In an era where microplastics threaten our oceans and dining tables, Saletoile creates a sanctuary of purity. We are not just a salt manufacturer; we are a health technology company redefining the standard of what we consume.",
      quote: "\"Our mission is simple: To provide the world's safest, most mineral-rich salt, completely free from the threat of microplastics.\"",
      ceo: "— CEO Message",
      stat1: "NP-Free",
      stat1desc: "0% Microplastics",
      stat2: "Premium",
      stat2desc: "Top 1% Quality",
      stat3: "Mineral Rich",
      stat3desc: "Preserved Nutrients",
    },
    tech: {
      badge: "Our Innovation",
      titleStart: "The Science of",
      titleEnd: "Perfection",
      desc: "Traditional solar salt contains microplastics. Saletoile utilizes the world's first 50nm ceramic membrane technology to ensure absolute purity.",
      step1: "Dissolution",
      step1desc: "Raw sea salt is dissolved in pure water to separate insoluble impurities initially.",
      step1detail: "Preliminary Separation",
      step2: "Active Mixing",
      step2desc: "Zeolite and activated carbon are introduced to adsorb heavy metals and odors.",
      step2detail: "Deep Purification",
      step3: "50nm Filtration",
      step3desc: "Our patented ceramic membrane filters down to 50 nanometers, blocking 100% of microplastics.",
      step3detail: "Core Technology",
      stat1label: "Filter Pore Size",
      stat2label: "Microplastics",
      stat3label: "Purity",
      stat4label: "Patents",
    },
    products: {
      badge: "Our Products",
      title: "Engineered for Excellence",
      btn: "Download Catalog",
      p1title: "Saletoile Spherical Salt",
      p1desc: "Infused with Truffle, Garlic, or Polyphenol. Perfect for fine dining and luxury retail.",
      p1tag: "Premium",
      p2title: "High-Purity Industrial",
      p2desc: "Clean Label solution for food processing. Consistent 99.9% purity for manufacturing.",
      p2tag: "B2B Industrial",
      p3title: "OEM / ODM",
      p3desc: "Customized salt production and branding services for global retail partners.",
      p3tag: "Service",
    },
    globalIp: {
      badge: "New Growth Engine",
      title: "Global K-Culture IP Distribution",
      desc: "Leveraging our robust global network, Saletoile expands beyond biotechnology into cultural distribution. We hold exclusive distribution rights for premium K-Culture products across APAC.",
      item1title: "BTS Hand Drip Coffee",
      item1desc: "Exclusive distribution in Thailand & APAC. Partnership with 7-Eleven retail channels.",
      item2title: "K-Goods Platform",
      item2desc: "Sourcing and distribution of official goods from major entertainment agencies (YG, HYBE).",
      cardTag: "HOT",
      cardTitle: "Premium K-IP Coffee",
      cardDesc: "Experience the taste of Korea's finest coffee culture combined with global superstar branding.",
      cardBtn: "View Partnership Inquiry",
    },
    ir: {
      badge: "Investor Relations",
      title: "Sustainable Growth",
      desc: "Transparent financial management and aggressive global expansion strategies driven by technological monopoly.",
      stat1desc: "Projected Revenue (FY24)",
      stat2desc: "Operating Margin Target",
      stat3desc: "Global Export Markets",
      stat3: "Expansion",
      stat2: "Safe",
      reportTitle: "Fiscal Year 2024 - Q1 Report",
      reportDate: "Updated on April 15, 2024",
      btn: "Download PDF",
    },
    contact: {
      badge: "Get in Touch",
      title: "Partner with Saletoile",
      desc: "We are open for B2B partnerships, distribution inquiries, and investment opportunities. Please leave your inquiry and our team will respond within 24 hours.",
      headquarters: "Headquarters",
      phone: "Phone",
      email: "Email",
      map: "Google Map Embed Area",
      formType: "Inquiry Type",
      opt1: "Salt Purchase (B2B)",
      opt2: "Global IP Business Partnership",
      opt3: "Investor Relations",
      opt4: "Other",
      labelName: "Name",
      labelCompany: "Company",
      labelEmail: "Email",
      labelMsg: "Message",
      phName: "Your Name",
      phCompany: "Company Name",
      phEmail: "email@company.com",
      phMsg: "Tell us about your needs...",
      btnSend: "Send Inquiry",
    },
  },
  kr: {
    nav: {
      about: "회사 소개",
      tech: "기술",
      products: "제품",
      globalIp: "글로벌 IP",
      ir: "IR 센터",
      contact: "문의",
    },
    hero: {
      badge: "순수의 새로운 기준",
      titleLine1: "공간을 변화시키고",
      titleLine2: "성장을 주도하다",
      subtitle: "혁신적인 NP-Free 소금 & 글로벌 IP 유통",
      desc: "살레투알은 최첨단 50nm 나노 여과 기술을 결합하여 세상에서 가장 순수한 소금을 만들며, 첨단 과학과 럭셔리 라이프스타일을 연결합니다.",
      btnTech: "기술 알아보기",
      btnIp: "글로벌 IP 비즈니스",
    },
    about: {
      badge: "살레투알 소개",
      title: "Sel (소금) + Étoile (별)",
      subtitle: "미식 순수의 길잡이 별.",
      desc: "미세플라스틱이 우리의 바다와 식탁을 위협하는 시대, 살레투알은 순수의 성역을 만듭니다. 우리는 단순한 소금 제조사가 아닙니다; 우리는 우리가 섭취하는 것의 기준을 재정의하는 헬스 테크 기업입니다.",
      quote: "\"우리의 사명은 간단합니다: 미세플라스틱의 위협으로부터 완전히 자유로운, 세상에서 가장 안전하고 미네랄이 풍부한 소금을 제공하는 것입니다.\"",
      ceo: "— CEO 메시지",
      stat1: "NP-Free",
      stat1desc: "미세플라스틱 0%",
      stat2: "프리미엄",
      stat2desc: "상위 1% 품질",
      stat3: "미네랄 풍부",
      stat3desc: "영양소 보존",
    },
    tech: {
      badge: "우리의 혁신",
      titleStart: "완벽의",
      titleEnd: "과학",
      desc: "전통적인 천일염은 미세플라스틱을 포함하고 있습니다. 살레투알은 세계 최초의 50nm 세라믹 멤브레인 기술을 사용하여 절대적인 순도를 보장합니다.",
      step1: "용해",
      step1desc: "천일염을 정제수에 용해하여 불용성 불순물을 1차적으로 분리합니다.",
      step1detail: "1차 분리",
      step2: "활성 혼합",
      step2desc: "제올라이트와 활성탄을 투입하여 중금속과 냄새를 흡착합니다.",
      step2detail: "심층 정화",
      step3: "50nm 여과",
      step3desc: "특허 받은 세라믹 멤브레인이 50나노미터까지 여과하여 미세플라스틱을 100% 차단합니다.",
      step3detail: "핵심 기술",
      stat1label: "필터 기공 크기",
      stat2label: "미세플라스틱",
      stat3label: "순도",
      stat4label: "특허",
    },
    products: {
      badge: "제품 소개",
      title: "탁월함을 위한 설계",
      btn: "카탈로그 다운로드",
      p1title: "살레투알 구형 소금",
      p1desc: "트러플, 마늘 또는 폴리페놀 함유. 파인 다이닝과 럭셔리 리테일에 완벽합니다.",
      p1tag: "프리미엄",
      p2title: "고순도 산업용",
      p2desc: "식품 가공을 위한 클린 라벨 솔루션. 제조를 위한 일관된 99.9% 순도.",
      p2tag: "B2B 산업용",
      p3title: "OEM / ODM",
      p3desc: "글로벌 리테일 파트너를 위한 맞춤형 소금 생산 및 브랜딩 서비스.",
      p3tag: "서비스",
    },
    globalIp: {
      badge: "새로운 성장 동력",
      title: "글로벌 K-컬쳐 IP 유통",
      desc: "탄탄한 글로벌 네트워크를 활용하여, 살레투알은 생명공학을 넘어 문화 유통으로 확장합니다. 우리는 APAC 전역에 프리미엄 K-컬쳐 제품에 대한 독점 유통권을 보유하고 있습니다.",
      item1title: "BTS 핸드드립 커피",
      item1desc: "태국 및 APAC 독점 유통. 세븐일레븐 리테일 채널 파트너십.",
      item2title: "K-굿즈 플랫폼",
      item2desc: "주요 엔터테인먼트 기획사(YG, HYBE)의 공식 굿즈 소싱 및 유통.",
      cardTag: "인기",
      cardTitle: "프리미엄 K-IP 커피",
      cardDesc: "글로벌 슈퍼스타 브랜딩과 결합된 한국 최고의 커피 문화를 경험하세요.",
      cardBtn: "파트너십 문의 보기",
    },
    ir: {
      badge: "투자자 정보",
      title: "지속 가능한 성장",
      desc: "기술적 독점력을 바탕으로 한 투명한 재무 관리와 공격적인 글로벌 확장 전략.",
      stat1desc: "예상 매출 (24년)",
      stat2desc: "영업 이익률 목표",
      stat3desc: "글로벌 수출 시장",
      stat3: "확장",
      stat2: "안전",
      reportTitle: "2024 회계연도 1분기 보고서",
      reportDate: "2024년 4월 15일 업데이트",
      btn: "PDF 다운로드",
    },
    contact: {
      badge: "문의하기",
      title: "살레투알과 파트너가 되세요",
      desc: "B2B 파트너십, 유통 문의, 투자 기회를 환영합니다. 문의를 남겨주시면 24시간 이내에 답변 드리겠습니다.",
      headquarters: "본사",
      phone: "전화",
      email: "이메일",
      map: "지도 영역",
      formType: "문의 유형",
      opt1: "소금 구매 (B2B)",
      opt2: "글로벌 IP 비즈니스 파트너십",
      opt3: "투자자 관계",
      opt4: "기타",
      labelName: "이름",
      labelCompany: "회사명",
      labelEmail: "이메일",
      labelMsg: "메시지",
      phName: "이름을 입력하세요",
      phCompany: "회사명을 입력하세요",
      phEmail: "email@company.com",
      phMsg: "문의 내용을 입력하세요...",
      btnSend: "문의 보내기",
    },
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};