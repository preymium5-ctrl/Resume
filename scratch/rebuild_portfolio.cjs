const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '..', 'src', 'data', 'portfolioData.js');

const code = `// Rocky Jake Santos's Portfolio Data & Translations

import vtokImage from '../../Mobile/Vtok.png';
import vortexImage from '../../Mobile/Vortex.png';

export const HERO_DATA = {
  title: {
    jp: "こんにちは、ロッキーです",
    en: "Hi, I'm Rocky"
  },
  subtitle: "Fullstack Mobile & Web Developer ",
  description: {
    jp: "こんにちは、ロッキー・ジェイク・サントスです。フィリピン出身のフルスタック開発者で、Web開発、モバイルアプリ開発、AIの統合を専門としています。クリーンなデザインと強力な機能を組み合わせた、モダンで高性能なデジタルソリューションを作成します。レスポンシブWebサイトからクロスプラットフォームのモバイルアプリ、インテリジェントなAIアプリケーションまで、永続的なインパクトを与える製品の提供に努めています。私の作品を探索し、一緒に素晴らしいものを生み出しましょう。",
    en: "Hi, I'm Rocky Jake Santos, a Full-Stack Developer from the Philippines specializing in web development, mobile app development, and AI integration. I create modern, high-performance digital solutions that combine clean design with powerful functionality. From responsive websites to cross-platform mobile apps and intelligent AI applications, I'm committed to delivering products that make a lasting impact. Explore my work, and let's create something exceptional together."
  },
  buttons: [
    {
      name: "Projects",
      label: {
        jp: "私のプロジェクト",
        en: "My Projects"
      },
      color: "secondary-btn"
    }
  ],
  profilepicture: "/image/Portrait.png"
};

export const MOBILE_PROJECTS = [
  {
    title: "Fishing in Denmark",
    category: "mobile",
    description: "With the Fishing in Denmark app, you can plan your next fishing trip or find inspiration for adventure in the Danish angling country. Our map of over 3,000 punks with over 1,600 detailed fishing spots provides inspiration to explore.",
    description_EN: "With the Fishing in Denmark app, you can plan your next fishing trip or find inspiration for adventure in the Danish angling country. Our map of over 3,000 punks with over 1,600 detailed fishing spots provides inspiration to explore.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Swift", color: "#FA7343" },
      { name: "Google Maps SDK", color: "#4285F4" },
      { name: "REST Api" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Node.js", color: "#339933" }
    ],
    image: "https://rikusato.org/assets/fishing_app-6ac07d5f.png",
    appstoreurl: "https://apps.apple.com/us/app/fishing-in-denmark/id1574456738",
    playstoreurl: "https://play.google.com/store/apps/details?id=fishing.in.denmark",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#70B9BE"
    }
  },
  {
    title: "BoxHero",
    category: "mobile",
    description: "Inventory Management Simplified: BoxHero makes inventory management easier than ever. A powerful app that boasts a simple, intuitive user interface, BoxHero suits all businesses and industries for inventory tracking. Here’s a comprehensive overview of all the features to manage your stock and optimize your inventory.",
    description_EN: "Inventory Management Simplified: BoxHero makes inventory management easier than ever. A powerful app that boasts a simple, intuitive user interface, BoxHero suits all businesses and industries for inventory tracking. Here’s a comprehensive overview of all the features to manage your stock and optimize your inventory.",
    technologies: [
      { name: "Flutter", color: "#02569B" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Node.js", color: "#339933" },
      { name: "REST Api" },
      { name: "Cloud", color: "#1A73E8" },
      { name: "LiveKit / WebRTC", color: "#333333" }
    ],
    image: "https://rikusato.org/assets/box-hero-app-5dd5f194.png",
    appstoreurl: "https://apps.apple.com/us/app/inventory-management-boxhero/id1325512157",
    playstoreurl: "https://play.google.com/store/apps/details?id=com.bgpworks.boxhero",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FFD5BD"
    }
  },
  {
    title: "Kasookoo",
    category: "mobile",
    description: "Kasookoo - the business phone system that runs through an app on your smartphone. Liberate yourself from the costs and constraints of physical phone lines, desk phones, and business mobiles.",
    description_EN: "Kasookoo - the business phone system that runs through an app on your smartphone. Liberate yourself from the costs and constraints of physical phone lines, desk phones, and business mobiles.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Swift", color: "#FA7343" },
      { name: "LiveKit / WebRTC", color: "#333333" },
      { name: "REST Api" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Cloud Hosting", color: "#1A73E8" }
    ],
    image: "https://rikusato.org/assets/kasokoo-ea280ef8.png",
    appstoreurl: "https://apps.apple.com/us/app/kasookoo/id1451964697",
    playstoreurl: "https://play.google.com/store/apps/details?id=com.kasookoo.android",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#E3964A"
    }
  },
  {
    title: "Vtok - Video Downloader",
    category: "mobile",
    description: "A powerful Android video downloader for saving, managing, and watching HD videos offline. Vtok supports fast downloads, watermark-free saving, and a built-in media experience for enjoying downloaded content.",
    description_EN: "A powerful Android video downloader for saving, managing, and watching HD videos offline. Vtok supports fast downloads, watermark-free saving, and a built-in media experience for enjoying downloaded content.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Java", color: "#007396" },
      { name: "Android Studio", color: "#3DDC84" },
      { name: "Node.js", color: "#339933" },
      { name: "REST Api" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Cloud Hosting", color: "#1A73E8" }
    ],
    image: vtokImage,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#151722"
    }
  },
  {
    title: "Vortex - Video Downloader",
    category: "mobile",
    description: "A fast and smooth HD video downloader for popular platforms, with support for high-quality downloads up to 4K. Vortex combines automatic downloading, offline playback, and simple media management in one Android app.",
    description_EN: "A fast and smooth HD video downloader for popular platforms, with support for high-quality downloads up to 4K. Vortex combines automatic downloading, offline playback, and simple media management in one Android app.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Java", color: "#007396" },
      { name: "Android Studio", color: "#3DDC84" },
      { name: "Node.js", color: "#339933" },
      { name: "REST Api" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Cloud Hosting", color: "#1A73E8" }
    ],
    image: vortexImage,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#101010"
    }
  },
  {
    title: "V2VPN",
    category: "mobile",
    description: "V2VPN is a lightning and fast app provide fast, free VPN proxy service.You don't need any configuration, just click the 'connect' button, you can access the Internet securely and anonymously.",
    description_EN: "V2VPN is a lightning and fast app provide fast, free VPN proxy service.You don't need any configuration, just click the 'connect' button, you can access the Internet securely and anonymously.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Swift", color: "#FA7343" },
      { name: "Java", color: "#007396" },
      { name: "Node.js", color: "#339933" },
      { name: "REST Api" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Cloud Hosting", color: "#1A73E8" }
    ],
    image: "https://rikusato.org/assets/vpn-9ca52cf9.png",
    playstoreurl: "https://play.google.com/store/apps/details?id=com.wrongchao.v2vpn",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FCE2CE"
    }
  },
  {
    title: "ChatSwap",
    category: "mobile",
    description: "チャットやオンデマンドメッセージでメンバーとつながり、ストーリーやショート動画、写真でスキルや趣味を共有できます。相談や対話のためのビデオ／音声通話、ライブ配信でのステッカーやギフトなど、コミュニティ向けのソーシャル機能を備えています。",
    description_EN: "chat 💬 and message members on-demand. share stories, short videos, pictures of your talents, skills, passion, hobbies, interests, career. video calling or audio calls for consultation, deeper insight , advice, one-on-one virtual interaction and exchange / learning with talented sharing members. send stickers, gifts, awards to live-streaming members or earn through virtual awards and gifts by building your own following and audience via top notch curated live-streaming content and recordings.",
    technologies: [
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Swift", color: "#FA7343" },
      { name: "Node.js", color: "#339933" },
      { name: "Mapbox", color: "#000000" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Cloud Hosting", color: "#1A73E8" }
    ],
    image: "https://rikusato.org/assets/chatswap-9de53e8f.png",
    playstoreurl: "https://play.google.com/store/apps/details?id=com.globalnetwork.chatswop&hl=en",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FCE2CE"
    }
  },
  {
    title: "TransitPay",
    category: "mobile",
    description: "Transit Pay はモバイルファーストの決済プラットフォームで、個人〜小規模事業が抱える共通の課題 —— 対面でのカード決済がまだ高コストで複雑であること —— を解消することを目的にしています。タクシー運転手からマーケットの出店者まで、多くが現金や旧来の手段に頼っているのは、従来の POS には高い端末コストや契約、運用負荷が伴うためです。Transit Pay はスマートフォンと軽量な決済端末だけで、シンプルで信頼性が高く安全なカード決済をどこでも受け付けられるようにします。MVP はスピード、信頼性、現場での使いやすさにフォーカスしています。（ストア公開前のプロジェクトです。）",
    description_EN: "TransitPay is a mobile-first payments platform built to solve a simple but widespread problem: accepting in-person payments is still too expensive and complex for small businesses and independent operators. From taxi drivers to market vendors, many rely on cash or outdated systems because traditional POS infrastructure comes with high hardware costs, contracts, and friction. TransitPay changes that by delivering a simple, reliable, and secure way to accept card payments anywhere using a smartphone and lightweight payment device. The MVP focuses on speed, reliability, and real-world usability.",
    technologies: [
      { name: "React Native", color: "#61DAFB" },
      { name: "Supabase", color: "#3ECF8E" },
      { name: "OpenAI", color: "#412991" },
      { name: "PostgreSQL", color: "#4169E1" }
    ],
    image: "https://rikusato.org/assets/transitpay-45140e91.jpg",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#0B2A57"
    }
  }
];

export const WEB_PROJECTS = [
  {
    title: "ScribeAI — Intelligent Knowledge Base & Search Engine",
    category: "web",
    description: "ScribeAIは、複数形式のドキュメントを取り込み、ベクトル化し、セマンティック検索と対話型チャット機能を提供するAIネイティブな企業向けナレッジベースです。高度なLLMとの統合により、組織内のドキュメントから的確な回答を瞬時に生成します。",
    description_EN: "ScribeAI is an AI-native corporate knowledge base that ingests multi-format documents, vectorizes them, and provides semantic search and interactive chat capabilities. Integrated with advanced LLMs, it instantly generates accurate answers from your organization's documentation.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "OpenAI", color: "#412991" },
      { name: "Node.js", color: "#339933" },
      { name: "MongoDB", color: "#449C45" }
    ],
    image: "/projects/scribeai.png",
    deploymenturl: "https://scribeai.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#0f172a"
    }
  },
  {
    title: "HyperFlow — Real-Time DevOps Pipelines & Visual Orchestrator",
    category: "web",
    description: "HyperFlowは、CI/CDパイプライン、コンテナの監視、およびイベント駆動型オートメーションのためのローコードなビジュアルワークフローエディタおよびオーケストレーターです。WebSocketsによるリアルタイムのログ更新と進捗表示に対応しています。",
    description_EN: "HyperFlow is a low-code visual workflow editor and orchestrator for CI/CD pipelines, container monitoring, and event-driven automation. It supports real-time log streaming and progress visualization powered by WebSockets.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Go", color: "#00ADD8" },
      { name: "WebSocket", color: "#4B5563" },
      { name: "Redis", color: "#DC382D" },
      { name: "Docker", color: "#2496ED" }
    ],
    image: "/projects/hyperflow.png",
    deploymenturl: "https://hyperflow.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#022c22"
    }
  },
  {
    title: "Paws & Claws — Modern Pet Adoption & Welfare Platform",
    category: "web",
    description: "Paws & Clawsは、保護犬や保護猫と里親をつなぐ次世代のペット里親募集プラットフォームです。動物保護施設の管理ダッシュボード、スマートマッチングシステム、予防接種の追跡機能を備え、リアルタイムで里親の申請手続きを行えます。",
    description_EN: "Paws & Claws is a next-generation pet adoption and rescue platform connecting shelter dogs and cats with prospective owners. Features shelter management dashboards, smart matching algorithms, medical tracking, and real-time application processing.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#38B2AC" },
      { name: "Node.js", color: "#339933" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Firebase", color: "#FFCA28" }
    ],
    image: "/projects/pawsclaws.png",
    deploymenturl: "https://pawsclaws.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#2d1a12"
    }
  },
  {
    title: "ComicVerse — Interactive Comics Reading & Publishing Ecosystem",
    category: "web",
    description: "ComicVerseは、クリエイターと読者をつなぐインタラクティブな漫画・コミック閲覧プラットフォームです。PostgreSQLとRedisによる高速な読み込み、Next.jsとVite、Tailwind CSSによる滑らかなUI、MongoDBによる動的なコメント管理を統合しています。",
    description_EN: "ComicVerse is an immersive digital comics reader and publishing platform. Uses PostgreSQL and Redis for low-latency content delivery, Tailwind CSS, Vite, and Next.js for a fluid responsive reader UI, and MongoDB for dynamic comment threads.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Vite", color: "#646CFF" },
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#38B2AC" },
      { name: "PostgreSQL", color: "#4169E1" },
      { name: "Redis", color: "#DC382D" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Node.js", color: "#339933" }
    ],
    image: "/projects/comicverse.png",
    deploymenturl: "https://comicverse.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#311042"
    }
  },
  {
    title: "GeoWild — Geography & Wildlife Habitats Explorer Map",
    category: "web",
    description: "GeoWildは、世界各地の野生動物の生息地や調査拠点、店舗の所在地をインタラクティブな地図上で探索できる地理情報プラットフォームです。生物種の生息環境データ、環境保護活動ステータス、および高度な地理空間検索機能を提供します。",
    description_EN: "GeoWild is an interactive geospatial mapping platform to explore wildlife sanctuaries, store locations, and animal habitats globally. It features detailed biome data, species tracking lists, and Mapbox-based geo-lookups.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#38B2AC" },
      { name: "Mapbox", color: "#000000" },
      { name: "PostgreSQL", color: "#4169E1" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#000000" },
      { name: "REST API" }
    ],
    image: "/projects/geowild.png",
    deploymenturl: "https://geowild.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#052e16"
    }
  },
  {
    title: "BiteSpeed — Fast-Food Delivery & Digital Menu Storefront",
    category: "web",
    description: "BiteSpeedは、リアルタイム注文追跡、メニューカスタマイズ、および決済処理に対応した超高速ファストフードEコマースストアです。Next.js、Redis、Express、MongoDB、Stripe決済連携を駆使し、瞬時の応答性能を実現しています。",
    description_EN: "BiteSpeed is a high-speed fastfood ordering and delivery storefront. Integrates Stripe payments, Next.js page generation, Redis-based cart caching, Express backend API, MongoDB datastores, and a real-time order tracking dashboard.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#38B2AC" },
      { name: "Stripe", color: "#008CDD" },
      { name: "Redis", color: "#DC382D" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#000000" },
      { name: "REST API" }
    ],
    image: "/projects/bitespeed.png",
    deploymenturl: "https://bitespeed.example.com",
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#450a0a"
    }
  }
];

export const LATEST_WORK = [
  {
    title: "CSE Reviewer — Civil Service Exam Practice Hub",
    category: "mobile",
    description: "CSE Reviewerは、公務員試験（Civil Service Exam）の合格を目指す受験生のための総合学習モバイルアプリです。本番同様の模擬テスト、分野別問題（数値処理、言語能力、論理分析、一般知識）、パーソナライズされた学習履歴統計、お気に入り問題の保存機能を備えています。",
    description_EN: "CSE Reviewer is a comprehensive mobile exam preparation app designed for Civil Service Exam candidates. Features realistic mock tests, subject-wise practice modules (Numerical, Verbal, Analytical, General Info), detailed study analytics, and a saved questions bank.",
    technologies: [
      { name: "React Native", color: "#61DAFB" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#000000" },
      { name: "PostgreSQL", color: "#4169E1" },
      { name: "Redis", color: "#DC382D" },
      { name: "Tailwind CSS", color: "#38B2AC" }
    ],
    photos: [
      "/projects/csereviewer1.png",
      "/projects/csereviewer2.png",
      "/projects/csereviewer3.png",
      "/projects/csereviewer4.png",
      "/projects/csereviewer5.png"
    ],
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#0a2540"
    }
  },
  {
    title: "VX Music — Premium Audio Streaming Player",
    category: "mobile",
    description: "VX Musicは、YouTube Music Premiumのインターフェースと機能を忠実に再現した、洗練されたダークテーマの音楽ストリーミングモバイルアプリです。おすすめ曲の動的フィード、同期歌詞表示付きのフル機能プレイヤー、探索タブ、オフラインライブラリを統合しています。",
    description_EN: "VX Music is a high-fidelity dark-themed audio streaming app built to replicate the YouTube Music Premium experience. Includes dynamic recommendation feeds, a full-featured music player with synced lyrics, explore page tabs, and offline library playback.",
    technologies: [
      { name: "React Native", color: "#61DAFB" },
      { name: "Swift", color: "#FA7343" },
      { name: "Kotlin", color: "#7F52FF" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "MongoDB", color: "#449C45" },
      { name: "Redis", color: "#DC382D" },
      { name: "Tailwind CSS", color: "#38B2AC" }
    ],
    photos: [
      "/projects/vxmusic1.png",
      "/projects/vxmusic2.png",
      "/projects/vxmusic3.png",
      "/projects/vxmusic4.png",
      "/projects/vxmusic5.png"
    ],
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#08090d"
    }
  }
];

export const SKILLS_WEB = [
  {
    skillsTitle: "Web Development",
    skills: [
      { title: "HTML5", hash: "#HTML5", color: "#F1662A" },
      { title: "CSS3", hash: "#CSS3", color: "#1572B6" },
      { title: "JavaScript", hash: "#JavaScript", color: "#F7DF1E" },
      { title: "TypeScript", hash: "#TypeScript", color: "#007ACC" },
      { title: "React", hash: "#React", color: "#61DAFB" },
      { title: "Next.js", hash: "#Next.js", color: "#000000" },
      { title: "Vite", hash: "#Vite", color: "#646CFF" },
      { title: "Node.js", hash: "#Node.js", color: "#339933" },
      { title: "Express", hash: "#Express", color: "#000000" },
      { title: "MongoDB", hash: "#MongoDB", color: "#449C45" },
      { title: "MySQL", hash: "#MySQL", color: "#4479A1" },
      { title: "Tailwind CSS", hash: "#TailwindCSS", color: "#38B2AC" },
      { title: "Git", hash: "#Git", color: "#F05032" },
      { title: "GitHub", hash: "#GitHub", color: "#181717" },
      { title: "Rust", hash: "#Rust", color: "#000000" },
      { title: "AWS", hash: "#AWS", color: "#FF9900" },
      { title: "Cloudflare", hash: "#Cloudflare", color: "#F38020" }
    ]
  }
];

export const SKILLS_MOBILE = [
  {
    skillsTitle: "Mobile Development",
    skills: [
      { title: "Flutter", hash: "#Flutter", color: "#02569B" },
      { title: "React Native", hash: "#ReactNative", color: "#61DAFB" },
      { title: "Firebase", hash: "#Firebase", color: "#FFCA28" },
      { title: "Swift", hash: "#Swift", color: "#FA7343" },
      { title: "Kotlin", hash: "#Kotlin", color: "#7F52FF" },
      { title: "Supabase", hash: "#Supabase", color: "#3ECF8E" },
      { title: "GraphQL", hash: "#GraphQL", color: "#E10098" },
      { title: "Android Studio", hash: "#AndroidStudio", color: "#3DDC84" },
      { title: "Xcode", hash: "#Xcode", color: "#147EFB" }
    ]
  }
];

export const NAVIGATION_LINKS = [
  { jp: "ホーム", en: "Home", hash: "#home" },
  { jp: "スキル", en: "Skills", hash: "#skills" },
  { jp: "プロジェクト", en: "Projects", hash: "#projects" },
  { jp: "ブログ", en: "Blog", hash: "#blog" },
  { jp: "私について", en: "About me", hash: "#about-me" }
];

export const COLLABORATION_INTRO = {
  heading: {
    jp: "協業のストーリー",
    en: "Stories from collaborations"
  },
  kicker: {
    jp: "クライアントの声と、私の仕事への向き合い方",
    en: "Client voices and how I approach the work"
  },
  intro: {
    jp: "大型のフルスタック案件を軸にしつつ、小さなスコープの依頼にも同じ誠実さで向き合います。予算や期間がコンパクトでも、コミュニケーション・品質・スピードのバランスは変えません。以下では実際のフィードバックと、テキストだけでつづる仕事の考え方を並べています。",
    en: "Large, full-stack engagements anchor my practice — and I invest just as seriously in smaller scopes. A compact budget or timeline does not mean compact care: communication, quality, and speed stay balanced. Below are real client feedback snapshots alongside short essays on how I think across the stack, with people, and under pressure."
  }
};

export const COLLABORATION_ITEMS = [
  {
    id: "upwork-dry-eye-platform",
    kind: "screenshot",
    scale: "large",
    title: {
      jp: "フルスタックストアの再構築 (Next.js & PostgreSQL)",
      en: "Full-Stack Store Rebuild (Next.js & PostgreSQL)"
    },
    meta: {
      jp: "2025年9月9日〜10月27日 · 固定価格 · 5.0",
      en: "Sep 9 – Oct 27, 2025 · Fixed price · 5.0"
    },
    body: {
      jp: "高トラフィックなEコマースストアの完全な再構築。レガシーシステムをモダンなNext.js App Routerフロントエンド、PostgreSQLデータベース、Redisキャッシュレイヤーに移行し、読み込み速度を60%向上、リアルタイムの注文追跡を実現しました。",
      en: "A complete ground-up rebuild of a high-traffic e-commerce storefront. We migrated the legacy system to a modern Next.js app router frontend with a PostgreSQL database and Redis caching layer, improving page load speeds by 60% and enabling real-time order tracking."
    },
    clientQuote: {
      jp: "ロッキーは私たちのECストアの再構築において素晴らしい仕事をしてくれました。非常に高速なショッピング体験と堅牢なバックエンドを届けてくれました。心からお勧めします！",
      en: "Rocky did an amazing job rebuilding our e-commerce store. He delivered a blazing-fast shopping experience and a robust backend. Highly recommended!"
    },
    image: "/projects/collab_store_rebuild.png",
    tags: ["Collaborative", "Committed to Quality", "Clear Communicator", "Reliable", "Detail Oriented"]
  },
  {
    id: "upwork-flutter-api",
    kind: "screenshot",
    scale: "small",
    title: {
      jp: "AI統合モバイルアプリ (観賞魚ペットストア)",
      en: "Flutter Mobile App with AI Integration (Fish Pets Store)"
    },
    meta: {
      jp: "2025年9月2日 · 固定価格 · 5.0",
      en: "Sep 2, 2025 · Fixed price · 5.0"
    },
    body: {
      jp: "高級観賞魚ペットストア向けのインテリジェントなモバイルアプリ。Google Geminiとローカル機械学習モデルを統合し、カメラによるスマートな魚種識別、水質画像分析、アクアリスト向けのパーソナライズされた商品推薦機能を実装しました。",
      en: "An intelligent mobile app for a premium fish pet store. Integrated Google Gemini and local machine learning models to enable interactive features like smart fish species detection via camera, visual water quality analysis, and personalized product recommendations for aquarists."
    },
    clientQuote: {
      jp: "ロッキーは私たちのFlutter観賞魚ショップアプリに魚種識別などのAI機能をうまく統合してくれました。非常にスマートで、ユーザーエンゲージメントを大きく高めてくれました！",
      en: "Rocky successfully integrated AI features like species detection into our Flutter fish shop app. It's incredibly smart and has greatly boosted our user engagement!"
    },
    image: "/projects/collab_flutter_ai.png",
    tags: ["Reliable", "Professional", "Clear Communicator"]
  },
  {
    id: "essay-stack",
    kind: "text",
    textTheme: "stack",
    title: {
      jp: "ひとつのフレームワークを越えて",
      en: "Beyond a single framework"
    },
    subtitle: {
      jp: "モバイル、Web、バックエンド、データ、インフラまで",
      en: "Mobile, web, backends, data, and infra touchpoints"
    },
    body: {
      jp: "Flutter や React Native だけでなく、Web では React / Vite、サーバでは Node や Python、データは MongoDB や PostgreSQL、必要ならクラウドやキャッシュまで —— 道具は課題に合わせて選びます。大事なのは「何がユーザー価値と運用コストに効くか」を先に決め、そのために複数レイヤーをつなぐ想像力と経験を持つことです。",
      en: "I work across Flutter and React Native, React and Vite on the web, Node and Python on the server, MongoDB and PostgreSQL (and peers) for data, plus cloud and caching when the problem calls for it. The through-line is choosing tools for user value and operability — then stitching layers together with judgment earned from shipped work."
    }
  },
  {
    id: "essay-communication",
    kind: "text",
    textTheme: "communication",
    title: {
      jp: "見えないリスクを、共有する言葉に変える",
      en: "Making invisible risks visible — together"
    },
    subtitle: {
      jp: "期待のすり合わせと非同期での安心感",
      en: "Alignment, async updates, and calm timelines"
    },
    body: {
      jp: "要件が変わるのは自然なことです。私は早期にトレードオフを文章と図で示し、優先順位と代替案をセットで出すようにしています。技術的な不確実性を正直に共有しつつ、次の一歩が常に分かる状態をつくる —— それが長期的な信頼につながると信じています。",
      en: "Requirements evolve, surprises are normal. I try to name trade-offs early — in writing, with options — so priorities stay shared across time zones. Honest notes about technical risk plus a clear “what happens next” beat silent heroics every time."
    }
  },
  {
    id: "essay-quality",
    kind: "text",
    textTheme: "quality",
    title: {
      jp: "品質は、派手さより先に積み上げる",
      en: "Quality before flash"
    },
    subtitle: {
      jp: "保守性、エッジケース、体験の一貫性",
      en: "Maintainability, edge cases, and consistent UX"
    },
    body: {
      jp: "読み手のあるコード、予測可能な状態管理、失敗時の挙動、そしてアクセシビリティに近い配慮 —— 完成品の写真より、日々の細部に品質があります。レビューしやすさとテストしやすさを意識し、「あとで直す」を減らす設計を心がけています。",
      en: "Quality shows up in readable modules, predictable state and failure modes, and UX that still makes sense on bad networks. I bias toward review-friendly, test-friendly structures so “we’ll fix it later” does not become structural debt."
    }
  },
  {
    id: "essay-speed",
    kind: "text",
    textTheme: "speed",
    title: {
      jp: "速さは、秩序があって初めて価値になる",
      en: "Speed that stays disciplined"
    },
    subtitle: {
      jp: "スコープの線引きと再利用で加速する",
      en: "Scope discipline, reuse, and crisp handoffs"
    },
    body: {
      jp: "速く返すことと雑に返すことは別です。MVP の境界を明示し、既存のパターンを再利用し、ブロッカーを即座にエスカレーションする —— この運用がスピードを生みます。クライアントには早いフィードバックループと短いデモで安心感を返すことを大切にしています。",
      en: "Fast feedback is not careless shipping. I keep MVP boundaries explicit, reuse proven patterns, and escalate blockers immediately. Short demo loops and predictable check-ins let stakeholders feel velocity without losing control."
    }
  }
];

export const FAMILY_INTRO = {
  heading: {
    jp: "家族と、歩いてきた時間",
    en: "Family and the years that shaped me"
  },
  kicker: {
    jp: "かけがえのない人たちへ、感謝を込めて",
    en: "Grateful for the people who anchor my life"
  }
};

export const FAMILY_ITEMS = [
  {
    id: "fam-1",
    image: "https://rikusato.org/assets/Fam_1-397b6572.png",
    title: {
      jp: "両親と私",
      en: "My parents and me"
    },
    story: {
      jp: "ここに立てるのは、最初に私を信じ、背中を押してくれたふたりのおかげです。幼い頃からの小さな好奇心を笑わずに育ててくれ、対等な大人になってからも静かに見守ってくれました。今の仕事への誠実さは、このふたりから受け取った温かさの延長だと感じています。心からありがとう。",
      en: "I stand where I am because two people believed in me before I knew how to believe in myself. They nurtured even my smallest curiosities without ridicule, and they keep a steady, quiet presence now that I am grown. The integrity I bring to client work is an extension of the warmth they gave me first — thank you, always."
    }
  },
  {
    id: "fam-2",
    image: "https://rikusato.org/assets/Fam_2-c1cac161.png",
    title: {
      jp: "兄と私",
      en: "My brother and me"
    },
    story: {
      jp: "同じ屋根の下で育った仲間であり、いちばん長く知る味方です。幼いころのふたり遊びから、今の大人同士の会話まで、言葉にしなくても通じる空気があります。遠くにいても、故郷のようでいてくれる存在に、いつも支えられています。",
      en: "He is the witness to my childhood and still the teammate who reads me without a long explanation. From games we invented as kids to the conversations we have now, there is a shorthand only siblings share. Distance never really weakens that — it feels like home every time we reconnect."
    }
  },
  {
    id: "fam-3",
    image: "https://rikusato.org/assets/Fam_3-53d607df.png",
    title: {
      jp: "大学の仲間たちと私",
      en: "University friends and me"
    },
    story: {
      jp: "試行錯誤の夜、雑談の昼、人生観が動いた瞬間 —— キャンパスで交わした時間は、いまでも創造性と挑戦心の燃料です。あの頃の仲間が教えてくれたのは、知識だけでなく「一緒に笑いながら前に進む」という姿勢でした。",
      en: "Late nights of trial and error, daylight laughter, the moments worldviews shifted — university friends supplied fuel I still burn today. They taught me progress does not have to be lonely — ambition feels lighter when you learn beside people who cheer honestly."
    }
  },
  {
    id: "fam-4",
    image: "https://rikusato.org/assets/Fam_4-050e0bba.png",
    title: {
      jp: "子どもたち、妻と私",
      en: "Our children, my wife, and me"
    },
    story: {
      jp: "ふたりの小さな手が握る未来は、私に責任の大きさと喜びの大きさを同時に教えてくれます。パートナーである妻と支え合いながら、家族というチームで日々を組み立てていく —— それが、画面の向こうのクライアントにも誠実でありたいと思う根っこになっています。",
      en: "Our children remind me how large responsibility can feel and how bright gratitude can be. Building days together with my partner — a family as a small, devoted team — is the emotional root of why I want to be trustworthy for clients, too: show up, commit, carry the load."
    }
  },
  {
    id: "fam-5",
    image: "https://rikusato.org/assets/Fam_5-0677d595.png",
    title: {
      jp: "子どもたちと私",
      en: "My children and me"
    },
    story: {
      jp: "話を聞く時間、ふざけ合う時間、ちょっとした教えの時間 —— どれもかけがえのないカケラです。父としてそばにいることは、仕事での忍耐と創造性の訓練でもあると感じます。小さな歩みの隣を歩けることに、毎日感謝しています。",
      en: "Listening, laughing, teaching in miniature lessons — each fragment matters. Being a present father trains the same patience and imagination I lean on when shipping hard things professionally. I am grateful for every small step I get to walk beside them."
    }
  },
  {
    id: "fam-6",
    image: "https://rikusato.org/assets/Fam_6-1e579eab.png",
    title: {
      jp: "妻と私",
      en: "My wife and me"
    },
    story: {
      jp: "人生の荒波でも晴天でも、そばで呼吸を合わせてくれる人です。夢を語り、現実を受け止め、次の地図を一緒に描いてくれるパートナーに、言い尽くせないほど感謝しています。これからの季節も、並んで歩いていきたいです。",
      en: "She meets storms and clear skies beside me — the person who helps me name dreams, absorb reality, and redraw the map together. I am unspeakably grateful for a partner who chooses the dailiness of love with me. I want every season ahead, still shoulder to shoulder."
    }
  }
];

export const QUOTES = [
  {
    jp: '"ソフトウェアが本当に完成することはありません。私たちが創造する未来のように、継続的な改善によって形作られるのです。"',
    en: '"Software is never truly finished; it\\\'s shaped by continuous improvement, just like the future we create."',
    author: "Rocky Jake Santos"
  },
  {
    jp: '"すべてのウェブサイトはストーリーを語っています。人生と同じように、それはクリエイターの選択、創造性、そして情熱によって絶えず形作られていくのです。"',
    en: '"Every website tells a story. Like life, it\\\'s continuously shaped by the choices, creativity, and passion of its creator."',
    author: "Rocky Jake Santos"
  }
];

export const ABOUT_SECTIONS = {
  title: "私について",
  title_EN: "About me",
  description: "私についてのコードスニペット",
  description_EN: "A few code snippets about me",
  paragraphs_JP: [
    {
      title: "好奇心に突き動かされて",
      description: "テクノロジーは常に進化しており、私も同じです。モダンなフレームワーク、AI、新たなツールを探索し、より速く、よりスマートで、より価値のあるデジタル体験を構築することを楽しんでいます。",
      icon: "compass"
    },
    {
      title: "コードの外の人生",
      description: "コーディングは私の情熱ですが、バランスこそが創造性を刺激します。バスケットボールを観戦したり、バドミントンをしたり、静かな日に釣りをしたり、自然を探索したりすることを楽しんでいます。これらの趣味は自分をリフレッシュさせ、構築するすべてのプロジェクトに新しい視点をもたらしてくれます。",
      icon: "trees"
    },
    {
      title: "未来を築く",
      description: "私にとってソフトウェア開発は、単にコードを書くことではなく、違いを生み出すソリューションを創造することです。永続的なインパクトを与えるテクノロジーを構築するために、学び続け、適応し、限界を超えて挑戦し続けることを目指しています。",
      icon: "rocket"
    }
  ],
  paragraphs_EN: [
    {
      title: "Driven by Curiosity",
      description: "Technology is constantly evolving, and so am I. I enjoy exploring modern frameworks, AI, and emerging tools that help me build faster, smarter, and more meaningful digital experiences.",
      icon: "compass"
    },
    {
      title: "Life Beyond Coding",
      description: "Coding is my passion, but balance fuels creativity. I enjoy watching basketball, playing badminton, spending quiet days fishing, and exploring nature. These hobbies help me recharge and bring fresh perspectives to every project I build.",
      icon: "trees"
    },
    {
      title: "Building the Future",
      description: "For me, software development is more than writing code—it's about creating solutions that make a difference. I strive to keep learning, adapting, and pushing beyond my limits to build technology that has a lasting impact.",
      icon: "rocket"
    }
  ]
};

export const ROTATING_BANNER_TEXT = {
  jp: "GitHubで他のプロジェクトを見る",
  en: "More Projects on Github"
};
`;

fs.writeFileSync(targetPath, code, 'utf8');
console.log("Successfully rebuilt portfolioData.js!");
