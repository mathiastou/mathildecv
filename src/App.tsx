import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Bot,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Dumbbell,
  ExternalLink,
  Footprints,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Image,
  Layers3,
  Palette,
  Send,
  Shirt,
  Sparkles,
  Utensils,
  Wheat,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type OrbitDirection = 'clockwise' | 'counter';

type FloatingItem = {
  id: string;
  label: string;
  category: 'life' | 'craft' | 'movement' | 'work' | 'study';
  Icon: LucideIcon;
  orbit: {
    angle: number;
    radius: string;
    duration: string;
    delay: string;
    direction: OrbitDirection;
    y: string;
  };
  motion: 'drift-a' | 'drift-b' | 'drift-c' | 'drift-d';
  text: string;
};

type OrbitStyle = CSSProperties & {
  '--orbit-start': string;
  '--orbit-end': string;
  '--counter-start': string;
  '--counter-end': string;
  '--orbit-radius': string;
  '--orbit-y': string;
  '--orbit-duration': string;
  '--orbit-delay': string;
};

type CeramicDrop = {
  id: string;
  kind: 'cup' | 'pot' | 'vase' | 'bowl';
  style: CSSProperties & {
    '--drop-x': string;
    '--drop-drift': string;
    '--drop-duration': string;
    '--drop-delay': string;
    '--drop-spin': string;
    '--floor-offset': string;
  };
};

type DamAsset = {
  id: string;
  tone: 'rose' | 'blue' | 'green' | 'gold' | 'violet' | 'coral';
  label: string;
  style: CSSProperties & {
    '--asset-x': string;
    '--asset-y': string;
    '--group-x': string;
    '--group-y': string;
    '--send-x': string;
    '--send-y': string;
    '--asset-delay': string;
  };
};

const floatingItems: FloatingItem[] = [
  {
    id: 'knitting',
    label: 'Knitting',
    category: 'craft',
    Icon: Shirt,
    orbit: {
      angle: 222,
      radius: 'clamp(12rem, 27vw, 23rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-1.2rem',
    },
    motion: 'drift-a',
    text: 'Soft craft, texture, patience, tiny details.',
  },
  {
    id: 'ceramics',
    label: 'Ceramics',
    category: 'craft',
    Icon: Palette,
    orbit: {
      angle: 318,
      radius: 'clamp(13rem, 30vw, 25rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '0.8rem',
    },
    motion: 'drift-b',
    text: 'Hands-on creativity with shape and surface.',
  },
  {
    id: 'running',
    label: 'Running',
    category: 'movement',
    Icon: Footprints,
    orbit: {
      angle: 178,
      radius: 'clamp(15rem, 36vw, 31rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '1.4rem',
    },
    motion: 'drift-c',
    text: 'Momentum, fresh air, and clear thoughts.',
  },
  {
    id: 'pilates',
    label: 'Pilates',
    category: 'movement',
    Icon: Dumbbell,
    orbit: {
      angle: 358,
      radius: 'clamp(15rem, 36vw, 31rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-0.7rem',
    },
    motion: 'drift-d',
    text: 'Balance, focus, and steady strength.',
  },
  {
    id: 'sourdough',
    label: 'Sourdough',
    category: 'life',
    Icon: Wheat,
    orbit: {
      angle: 260,
      radius: 'clamp(9.5rem, 20vw, 17rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-0.4rem',
    },
    motion: 'drift-d',
    text: 'Slow mornings, living dough, good crust.',
  },
  {
    id: 'dinners',
    label: 'Social dinners',
    category: 'life',
    Icon: Utensils,
    orbit: {
      angle: 288,
      radius: 'clamp(10.5rem, 22vw, 18.5rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '0.3rem',
    },
    motion: 'drift-a',
    text: 'Long tables, conversation, and generous hosting.',
  },
  {
    id: 'family',
    label: 'Family',
    category: 'life',
    Icon: HandHeart,
    orbit: {
      angle: 140,
      radius: 'clamp(13rem, 31vw, 27rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '0.9rem',
    },
    motion: 'drift-b',
    text: 'Close circles and the people who matter most.',
  },
  {
    id: 'dam',
    label: 'Digital Asset Management',
    category: 'work',
    Icon: Database,
    orbit: {
      angle: 38,
      radius: 'clamp(13rem, 31vw, 27rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '1rem',
    },
    motion: 'drift-c',
    text: 'Working with DAM at BESTSELLER.',
  },
  {
    id: 'bestseller',
    label: 'BESTSELLER',
    category: 'work',
    Icon: BriefcaseBusiness,
    orbit: {
      angle: 70,
      radius: 'clamp(11rem, 24vw, 20.5rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '1.2rem',
    },
    motion: 'drift-a',
    text: 'Digital systems in a large fashion organization.',
  },
  {
    id: 'digitization',
    label: 'Digitization',
    category: 'work',
    Icon: Sparkles,
    orbit: {
      angle: 110,
      radius: 'clamp(12rem, 26vw, 22rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-0.8rem',
    },
    motion: 'drift-d',
    text: 'Curious about how digital work becomes better work.',
  },
  {
    id: 'information-science',
    label: 'Information Science',
    category: 'study',
    Icon: GraduationCap,
    orbit: {
      angle: 124,
      radius: 'clamp(15rem, 36vw, 31rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '0.5rem',
    },
    motion: 'drift-c',
    text: "Finishing her master's this summer.",
  },
  {
    id: 'thesis',
    label: 'AI adoption',
    category: 'study',
    Icon: Bot,
    orbit: {
      angle: 54,
      radius: 'clamp(15rem, 36vw, 31rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-1.1rem',
    },
    motion: 'drift-b',
    text: 'Thesis work around agentic coding and vibe coding.',
  },
  {
    id: 'coding',
    label: 'Vibe coding',
    category: 'study',
    Icon: Code2,
    orbit: {
      angle: 156,
      radius: 'clamp(10.5rem, 23vw, 19rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '-0.9rem',
    },
    motion: 'drift-a',
    text: 'Studying how people adopt AI-assisted coding practices.',
  },
  {
    id: 'people',
    label: 'People & systems',
    category: 'work',
    Icon: HeartHandshake,
    orbit: {
      angle: 18,
      radius: 'clamp(10.5rem, 23vw, 19rem)',
      duration: '118s',
      delay: '0s',
      direction: 'clockwise',
      y: '0.6rem',
    },
    motion: 'drift-d',
    text: 'A human angle on technology, tools, and change.',
  },
];

const ceramicDrops: CeramicDrop[] = [
  {
    id: 'espresso-cup',
    kind: 'cup',
    style: {
      '--drop-x': '8vw',
      '--drop-drift': '5vw',
      '--drop-duration': '3.7s',
      '--drop-delay': '0.05s',
      '--drop-spin': '145deg',
      '--floor-offset': '5rem',
    },
  },
  {
    id: 'blue-vase',
    kind: 'vase',
    style: {
      '--drop-x': '18vw',
      '--drop-drift': '-3vw',
      '--drop-duration': '4.2s',
      '--drop-delay': '0.32s',
      '--drop-spin': '-210deg',
      '--floor-offset': '4.4rem',
    },
  },
  {
    id: 'breakfast-bowl',
    kind: 'bowl',
    style: {
      '--drop-x': '31vw',
      '--drop-drift': '4vw',
      '--drop-duration': '3.9s',
      '--drop-delay': '0.16s',
      '--drop-spin': '190deg',
      '--floor-offset': '5.3rem',
    },
  },
  {
    id: 'coffee-cup',
    kind: 'cup',
    style: {
      '--drop-x': '44vw',
      '--drop-drift': '-5vw',
      '--drop-duration': '4.1s',
      '--drop-delay': '0.44s',
      '--drop-spin': '-155deg',
      '--floor-offset': '4.7rem',
    },
  },
  {
    id: 'clay-pot',
    kind: 'pot',
    style: {
      '--drop-x': '57vw',
      '--drop-drift': '3vw',
      '--drop-duration': '3.6s',
      '--drop-delay': '0.2s',
      '--drop-spin': '240deg',
      '--floor-offset': '5rem',
    },
  },
  {
    id: 'tall-vase',
    kind: 'vase',
    style: {
      '--drop-x': '70vw',
      '--drop-drift': '-4vw',
      '--drop-duration': '4.35s',
      '--drop-delay': '0.02s',
      '--drop-spin': '-190deg',
      '--floor-offset': '4.5rem',
    },
  },
  {
    id: 'serving-bowl',
    kind: 'bowl',
    style: {
      '--drop-x': '82vw',
      '--drop-drift': '3vw',
      '--drop-duration': '3.85s',
      '--drop-delay': '0.55s',
      '--drop-spin': '175deg',
      '--floor-offset': '5.2rem',
    },
  },
];

const informationScienceUrl = 'https://kandidat.au.dk/informationsvidenskab';

const damAssets: DamAsset[] = [
  {
    id: 'lookbook-01',
    tone: 'rose',
    label: 'look',
    style: {
      '--asset-x': '-10rem',
      '--asset-y': '-5.6rem',
      '--group-x': '-8.3rem',
      '--group-y': '-0.8rem',
      '--send-x': '10rem',
      '--send-y': '-6.2rem',
      '--asset-delay': '0ms',
    },
  },
  {
    id: 'product-01',
    tone: 'blue',
    label: 'prod',
    style: {
      '--asset-x': '-4.8rem',
      '--asset-y': '-7.1rem',
      '--group-x': '0rem',
      '--group-y': '-1rem',
      '--send-x': '11.4rem',
      '--send-y': '-1.1rem',
      '--asset-delay': '90ms',
    },
  },
  {
    id: 'campaign-01',
    tone: 'gold',
    label: 'camp',
    style: {
      '--asset-x': '1.2rem',
      '--asset-y': '-6.4rem',
      '--group-x': '8.4rem',
      '--group-y': '-0.7rem',
      '--send-x': '9.2rem',
      '--send-y': '5.1rem',
      '--asset-delay': '180ms',
    },
  },
  {
    id: 'social-01',
    tone: 'green',
    label: 'social',
    style: {
      '--asset-x': '7.4rem',
      '--asset-y': '-4.8rem',
      '--group-x': '-8.3rem',
      '--group-y': '2.5rem',
      '--send-x': '10rem',
      '--send-y': '-6.2rem',
      '--asset-delay': '270ms',
    },
  },
  {
    id: 'product-02',
    tone: 'violet',
    label: 'sku',
    style: {
      '--asset-x': '-8.2rem',
      '--asset-y': '1.4rem',
      '--group-x': '0rem',
      '--group-y': '2.5rem',
      '--send-x': '11.4rem',
      '--send-y': '-1.1rem',
      '--asset-delay': '360ms',
    },
  },
  {
    id: 'campaign-02',
    tone: 'coral',
    label: 'hero',
    style: {
      '--asset-x': '-2.2rem',
      '--asset-y': '4.8rem',
      '--group-x': '8.4rem',
      '--group-y': '2.5rem',
      '--send-x': '9.2rem',
      '--send-y': '5.1rem',
      '--asset-delay': '450ms',
    },
  },
  {
    id: 'social-02',
    tone: 'rose',
    label: 'post',
    style: {
      '--asset-x': '4.2rem',
      '--asset-y': '4.2rem',
      '--group-x': '-8.3rem',
      '--group-y': '5.7rem',
      '--send-x': '10rem',
      '--send-y': '-6.2rem',
      '--asset-delay': '540ms',
    },
  },
  {
    id: 'archive-01',
    tone: 'blue',
    label: 'meta',
    style: {
      '--asset-x': '9.6rem',
      '--asset-y': '0.8rem',
      '--group-x': '0rem',
      '--group-y': '5.7rem',
      '--send-x': '11.4rem',
      '--send-y': '-1.1rem',
      '--asset-delay': '630ms',
    },
  },
];

function getOrbitStyle(item: FloatingItem): OrbitStyle {
  const turn = item.orbit.direction === 'clockwise' ? 360 : -360;
  const orbitEnd = item.orbit.angle + turn;

  return {
    '--orbit-start': `${item.orbit.angle}deg`,
    '--orbit-end': `${orbitEnd}deg`,
    '--counter-start': `${-item.orbit.angle}deg`,
    '--counter-end': `${-orbitEnd}deg`,
    '--orbit-radius': item.orbit.radius,
    '--orbit-y': item.orbit.y,
    '--orbit-duration': item.orbit.duration,
    '--orbit-delay': item.orbit.delay,
  };
}

function App() {
  const [activeItemId, setActiveItemId] = useState<string | null>('thesis');
  const [runLapKey, setRunLapKey] = useState(0);
  const [isRunningLapVisible, setIsRunningLapVisible] = useState(false);
  const [ceramicRainKey, setCeramicRainKey] = useState(0);
  const [isCeramicRainVisible, setIsCeramicRainVisible] = useState(false);
  const [knitBurstKey, setKnitBurstKey] = useState(0);
  const [isKnitBurstVisible, setIsKnitBurstVisible] = useState(false);
  const [dinnerShowKey, setDinnerShowKey] = useState(0);
  const [isDinnerShowVisible, setIsDinnerShowVisible] = useState(false);
  const [sourdoughKey, setSourdoughKey] = useState(0);
  const [isSourdoughVisible, setIsSourdoughVisible] = useState(false);
  const [isEducationPromptVisible, setIsEducationPromptVisible] = useState(false);
  const [damFlowKey, setDamFlowKey] = useState(0);
  const [isDamFlowVisible, setIsDamFlowVisible] = useState(false);
  const activeItem = floatingItems.find((item) => item.id === activeItemId);

  function handleCloudClick(item: FloatingItem, isActive: boolean) {
    setActiveItemId(isActive ? null : item.id);

    if (item.id === 'running') {
      setRunLapKey((currentKey) => currentKey + 1);
      setIsRunningLapVisible(true);
    }

    if (item.id === 'ceramics') {
      setCeramicRainKey((currentKey) => currentKey + 1);
      setIsCeramicRainVisible(true);
    }

    if (item.id === 'knitting') {
      setKnitBurstKey((currentKey) => currentKey + 1);
      setIsKnitBurstVisible(true);
    }

    if (item.id === 'dinners') {
      setDinnerShowKey((currentKey) => currentKey + 1);
      setIsDinnerShowVisible(true);
    }

    if (item.id === 'sourdough') {
      setSourdoughKey((currentKey) => currentKey + 1);
      setIsSourdoughVisible(true);
    }

    if (item.id === 'information-science') {
      setIsEducationPromptVisible(true);
    }

    if (item.id === 'dam') {
      setDamFlowKey((currentKey) => currentKey + 1);
      setIsDamFlowVisible(true);
    }
  }

  return (
    <main className="cv-sky" aria-label="Animated CV for Mathilde Berg Hansen">
      <div className="atmosphere day" />
      <div className="atmosphere night" />
      <div className="horizon-glow" />

      {isDamFlowVisible && (
        <div
          key={damFlowKey}
          className="dam-scene"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.currentTarget === event.target) {
              setIsDamFlowVisible(false);
            }
          }}
        >
          <div className="dam-stage">
            <div className="dam-panel dam-inbox">
              <Image size={22} strokeWidth={1.9} />
              <span>Unsorted assets</span>
            </div>
            <div className="dam-panel dam-group group-campaign">
              <Layers3 size={20} strokeWidth={1.9} />
              <span>Campaign</span>
            </div>
            <div className="dam-panel dam-group group-product">
              <Layers3 size={20} strokeWidth={1.9} />
              <span>Product</span>
            </div>
            <div className="dam-panel dam-group group-social">
              <Layers3 size={20} strokeWidth={1.9} />
              <span>Social</span>
            </div>
            <div className="dam-systems">
              <div className="dam-system system-commerce">
                <Send size={18} strokeWidth={2} />
                <span>E-com</span>
              </div>
              <div className="dam-system system-pim">
                <Send size={18} strokeWidth={2} />
                <span>PIM</span>
              </div>
              <div className="dam-system system-archive">
                <Send size={18} strokeWidth={2} />
                <span>Archive</span>
              </div>
            </div>
            <span className="dam-beam beam-one" />
            <span className="dam-beam beam-two" />
            <span className="dam-beam beam-three" />
            {damAssets.map((asset) => (
              <div
                key={asset.id}
                className={`dam-asset ${asset.tone}`}
                style={asset.style}
              >
                <Image size={21} strokeWidth={1.8} />
                <span>{asset.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {isEducationPromptVisible && (
        <div className="education-prompt" role="dialog" aria-modal="false" aria-labelledby="education-title">
          <button
            type="button"
            className="education-close"
            onClick={() => setIsEducationPromptVisible(false)}
            aria-label="Close education prompt"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
          <div className="education-orb" aria-hidden="true">
            <GraduationCap size={30} strokeWidth={1.8} />
          </div>
          <p className="education-kicker">Information Science</p>
          <h2 id="education-title">Want to know more about Mathilde's education?</h2>
          <p>
            Mathilde is finishing her master's in Information Science this summer,
            with a thesis around AI adoption in agentic coding and vibe coding.
          </p>
          <a className="education-link" href={informationScienceUrl} target="_blank" rel="noreferrer">
            <span>Open AU programme page</span>
            <ExternalLink size={18} strokeWidth={2.2} />
          </a>
        </div>
      )}

      {isSourdoughVisible && (
        <div
          key={sourdoughKey}
          className="sourdough-scene"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.currentTarget === event.target) {
              setIsSourdoughVisible(false);
            }
          }}
        >
          <div className="fridge">
            <div className="fridge-door">
              <span className="fridge-handle" />
              <span className="fridge-note">starter</span>
            </div>
            <div className="fridge-inside">
              <span className="fridge-light" />
              <div className="starter-jar">
                <span className="jar-lid" />
                <div className="happy-dough">
                  <span className="dough-eye eye-left" />
                  <span className="dough-eye eye-right" />
                  <span className="dough-smile" />
                  <span className="dough-bubble bubble-one" />
                  <span className="dough-bubble bubble-two" />
                  <span className="dough-bubble bubble-three" />
                </div>
              </div>
              <span className="cool-spark spark-one" />
              <span className="cool-spark spark-two" />
              <span className="cool-spark spark-three" />
            </div>
          </div>
        </div>
      )}

      {isDinnerShowVisible && (
        <div
          key={dinnerShowKey}
          className="dinner-scene"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.currentTarget === event.target) {
              setIsDinnerShowVisible(false);
            }
          }}
        >
          <div className="dinner-stage">
            <div className="dinner-table">
              <span className="plate plate-one" />
              <span className="plate plate-two" />
              <span className="plate plate-three" />
              <span className="plate plate-four" />
              <span className="plate plate-five" />
              <span className="plate plate-six" />
              <span className="sharing-dish dish-one" />
              <span className="sharing-dish dish-two" />
              <span className="passing-bowl" />
              <span className="passing-bread" />
            </div>
            <div className="dinner-person person-one teller">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="speech-bubble">
                Why did the sourdough come to dinner? It kneaded company.
              </span>
            </div>
            <div className="dinner-person person-two">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="laugh-lines" />
            </div>
            <div className="dinner-person person-three">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="laugh-lines" />
            </div>
            <div className="dinner-person person-four">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="laugh-lines" />
            </div>
            <div className="dinner-person person-five">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="laugh-lines" />
            </div>
            <div className="dinner-person person-six">
              <span className="chair" />
              <span className="head" />
              <span className="body" />
              <span className="fork" />
              <span className="food-bite" />
              <span className="laugh-lines" />
            </div>
          </div>
        </div>
      )}

      {isKnitBurstVisible && (
        <div
          key={knitBurstKey}
          className="knit-scene"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.currentTarget === event.target) {
              setIsKnitBurstVisible(false);
            }
          }}
        >
          <div className="knit-stage">
            <div className="yarn-ball" />
            <div className="knit-needle needle-one" />
            <div className="knit-needle needle-two" />
            <div className="stitch-row">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="knit-burst">
              <span className="knit-piece sweater" />
              <span className="knit-piece dress" />
              <span className="knit-piece skirt" />
              <span className="knit-piece scarf" />
              <span className="knit-piece mitten" />
              <span className="knit-piece vest" />
            </div>
          </div>
        </div>
      )}

      {isCeramicRainVisible && (
        <div
          key={ceramicRainKey}
          className="ceramic-rain"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.currentTarget === event.target) {
              setIsCeramicRainVisible(false);
            }
          }}
        >
          {ceramicDrops.map((drop) => (
            <div key={drop.id} className="ceramic-drop" style={drop.style}>
              <div className={`ceramic-object ceramic-${drop.kind}`} />
              <div className="ceramic-shards">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="sky-markers" aria-hidden="true">
        <span className="star star-one" />
        <span className="star star-two" />
        <span className="star star-three" />
        <span className="star star-four" />
      </div>

      <section className="solar-center" aria-labelledby="mathilde-title">
        <div className="sun-aura" aria-hidden="true" />
        {isRunningLapVisible && (
          <div
            key={runLapKey}
            className="runner-orbit"
            aria-hidden="true"
            onAnimationEnd={(event) => {
              if (event.currentTarget === event.target) {
                setIsRunningLapVisible(false);
              }
            }}
          >
            <div className="runner-keeper">
              <div className="runner-mathilde">
                <img src="/assets/mathilde-berg-hansen.jpg" alt="" />
                <span className="runner-stride">
                  <Footprints size={19} strokeWidth={2.1} />
                </span>
              </div>
            </div>
          </div>
        )}
        <div className="portrait-shell">
          <img
            src="/assets/mathilde-berg-hansen.jpg"
            alt="Mathilde Berg Hansen"
            className="portrait"
          />
        </div>
        <div className="nameplate">
          <p className="eyebrow">Digital Asset Management | Information Science</p>
          <h1 id="mathilde-title">Mathilde Berg Hansen</h1>
          <p className="intro">
            A warm orbit of digital systems, AI adoption, craft, movement, and
            the people gathered around the table.
          </p>
        </div>
      </section>

      <section className="floating-field" aria-label="Mathilde's life and work">
        {floatingItems.map((item) => {
          const isActive = item.id === activeItemId;
          const Icon = item.Icon;

          return (
            <div
              key={item.id}
              className={`orbit-track ${item.orbit.direction} ${
                isActive ? 'active-orbit' : ''
              }`}
              style={getOrbitStyle(item)}
            >
              <div className="orbit-keeper">
                <button
                  type="button"
                  className={`cloud-card ${item.category} ${item.motion} ${
                    isActive ? 'active' : ''
                  }`}
                  onClick={() => handleCloudClick(item, isActive)}
                  aria-pressed={isActive}
                  aria-label={`${item.label}: ${item.text}`}
                >
                  <span className="cloud-puff cloud-puff-one" />
                  <span className="cloud-puff cloud-puff-two" />
                  <span className="cloud-puff cloud-puff-three" />
                  <span className="cloud-content">
                    <span className="cloud-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <span className="cloud-label">{item.label}</span>
                    <span className="cloud-text">{item.text}</span>
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <aside className="detail-comet" aria-live="polite">
        <Cloud size={18} aria-hidden="true" />
        <span>{activeItem ? activeItem.text : 'Click a cloud to let a detail drift forward.'}</span>
      </aside>
    </main>
  );
}

export default App;
