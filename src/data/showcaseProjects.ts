// Hero "work transition" showcase. Projects and images mirror the Work section:
// same projects (in Work order) and the same latest screenshots used in each case study.
import goDaikinOne from "../../showcase_landing/daikin-acson/go-daikin-p4-1.png";
import goDaikinTwo from "../../showcase_landing/daikin-acson/go-daikin-p4-2.png";
import goDaikinThree from "../../showcase_landing/daikin-acson/go-daikin-p4-3.png";
import goDaikinFav from "../content/projects/go-daikin-phase-4/02-Fav.PNG";
import goDaikinSchedule from "../content/projects/go-daikin-phase-4/02-Schedule.PNG";
import goDaikinWidget from "../content/projects/go-daikin-phase-4/02-Widget.jpg";
import myAcsonOne from "../../showcase_landing/daikin-acson/my-acson-1.PNG";
import kamiOne from "../../showcase_landing/kami-inventory-demo/kami-inventory-demo-1.png";
import kamiTwo from "../../showcase_landing/kami-inventory-demo/kami-inventory-demo-2.png";
import docsChat from "../content/projects/docs-to-data/01-chat.png";
import docsTools from "../content/projects/docs-to-data/02-tools.png";
import docsLibrary from "../content/projects/docs-to-data/04-library.png";
import docsProjects from "../content/projects/docs-to-data/07-projectboard.png";
import shibaOne from "../../showcase_landing/shiba-watch-tracker/shiba-watch-tracker-1.png";
import shibaTwo from "../../showcase_landing/shiba-watch-tracker/shiba-watch-tracker-2.png";
import shibaThree from "../../showcase_landing/shiba-watch-tracker/shiba-watch-tracker-3.png";
import shibaWatchOne from "../../showcase_landing/shiba-watch-tracker/shiba-watch-tracker-watch-1.png";
import shibaWatchTwo from "../../showcase_landing/shiba-watch-tracker/shiba-watch-tracker-watch-2.png";
import cArotOne from "../../showcase_landing/c-arot/c-arot-1.png";
import cArotTwo from "../../showcase_landing/c-arot/c-arot-2.png";
import cArotThree from "../../showcase_landing/c-arot/c-arot-3.png";
import cArotFour from "../../showcase_landing/c-arot/c-arot-4.png";

export type ShowcaseDevice = "phone" | "laptop";

export type ShowcaseImage = {
  src: string;
  alt: string;
  frameRatio?: number;
};

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  device: ShowcaseDevice;
  images: ShowcaseImage[];
  watchImages?: string[];
};

const IPHONE_RATIO = 1170 / 2532;

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "go-daikin-phase-4",
    title: "Go Daikin Phase 4",
    description: "App redesign + LLM wiki",
    device: "phone",
    images: [
      { src: goDaikinOne, alt: "Go Daikin home screen", frameRatio: 1179 / 2556 },
      { src: goDaikinTwo, alt: "Go Daikin unit control with AI Mode", frameRatio: 1179 / 2556 },
      { src: goDaikinThree, alt: "Go Daikin weekly energy usage", frameRatio: 1179 / 2556 },
      { src: goDaikinFav, alt: "Go Daikin favourite devices", frameRatio: IPHONE_RATIO },
      { src: goDaikinSchedule, alt: "Go Daikin weekly timer schedule", frameRatio: IPHONE_RATIO },
      { src: goDaikinWidget, alt: "Go Daikin home-screen widgets", frameRatio: IPHONE_RATIO },
    ],
  },
  {
    id: "my-acson",
    title: "My Acson",
    description: "Smart AC control for Acson",
    device: "phone",
    images: [{ src: myAcsonOne, alt: "My Acson mobile app screen", frameRatio: 1170 / 2532 }],
  },
  {
    id: "kami-inventory",
    title: "KAMI Inventory",
    description: "Real-time restaurant inventory",
    device: "phone",
    images: [
      { src: kamiOne, alt: "KAMI Inventory mobile interface", frameRatio: 988 / 1738 },
      { src: kamiTwo, alt: "KAMI Inventory mobile inventory screen", frameRatio: 994 / 1658 },
    ],
  },
  {
    id: "docs-to-data",
    title: "DocsToData",
    description: "Local-first RAG document agent",
    device: "laptop",
    images: [
      { src: docsChat, alt: "DocsToData new chat screen" },
      { src: docsTools, alt: "DocsToData tool picker in chat" },
      { src: docsLibrary, alt: "DocsToData document library" },
      { src: docsProjects, alt: "DocsToData projects board" },
    ],
  },
  {
    id: "shiba-watch-tracker",
    title: "Shiba Watch Tracker",
    description: "Life RPG for iPhone + Apple Watch",
    device: "phone",
    images: [
      { src: shibaOne, alt: "Shiba Watch Tracker buddy and growth stats", frameRatio: 1206 / 2622 },
      { src: shibaTwo, alt: "Shiba Watch Tracker daily claim streak", frameRatio: 1206 / 2622 },
      { src: shibaThree, alt: "Shiba Watch Tracker quest calendar", frameRatio: 1206 / 2622 },
    ],
    watchImages: [shibaWatchOne, shibaWatchTwo, shibaWatchTwo],
  },
  {
    id: "c-arot",
    title: "C-arot",
    description: "AI tarot and astrology experience",
    device: "laptop",
    images: [
      { src: cArotOne, alt: "C-arot tarot and astrology landing page" },
      { src: cArotTwo, alt: "C-arot tarot experience screen" },
      { src: cArotThree, alt: "C-arot astrology experience screen" },
      { src: cArotFour, alt: "C-arot interpretation screen" },
    ],
  },
];
