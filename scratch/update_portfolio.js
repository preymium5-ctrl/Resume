const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'portfolioData.js');
let content = fs.readFileSync(filePath, 'utf8');

// Define the new LATEST_WORK section
const newLatestWork = `export const LATEST_WORK = [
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
      { name: "LiveKit / WebRTC", color: "#333333" },
      { name: "Tailwind CSS", color: "#38B2AC" }
    ],
    photos: [
      "/projects/vxmusic1.svg",
      "/projects/vxmusic2.svg",
      "/projects/vxmusic3.svg",
      "/projects/vxmusic4.svg",
      "/projects/vxmusic5.svg"
    ],
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#08090d"
    }
  }
];`;

// We will find the export const LATEST_WORK block and replace it.
// The block starts with "export const LATEST_WORK = [" and ends with "];"
const startMarker = "export const LATEST_WORK = [";
const startIndex = content.indexOf(startMarker);

if (startIndex === -1) {
  console.error("Could not find start of LATEST_WORK in portfolioData.js");
  process.exit(1);
}

// Find the closing bracket ]; for LATEST_WORK.
// LATEST_WORK contains multiple nested arrays, so let's match brackets or find the first ]; after the startIndex.
// In the original file, the LATEST_WORK is defined as a top-level array, so let's look for "];\n\nexport const SKILLS_WEB" or simply search for the first "];" at the end of the array.
// Let's find "export const SKILLS_WEB" which immediately follows LATEST_WORK.
const endMarker = "export const SKILLS_WEB";
const endIndex = content.indexOf(endMarker);

if (endIndex === -1) {
  console.error("Could not find export const SKILLS_WEB in portfolioData.js");
  process.exit(1);
}

// Let's find the closing bracket "];" that precedes "export const SKILLS_WEB"
const lastBracketIndex = content.lastIndexOf("];", endIndex);

if (lastBracketIndex === -1 || lastBracketIndex < startIndex) {
  console.error("Could not find the closing bracket for LATEST_WORK");
  process.exit(1);
}

const before = content.substring(0, startIndex);
const after = content.substring(lastBracketIndex + 2); // after the "];"

const newContent = before + newLatestWork + after;

fs.writeFileSync(filePath, newContent, 'utf8');
console.log("Successfully updated LATEST_WORK in portfolioData.js!");
