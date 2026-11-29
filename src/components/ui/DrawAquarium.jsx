import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, memo } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  collection,
  query,
  onSnapshot,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import Gato from '../../assets/img/gatito.gif';
import Tortuga from '../../assets/img/Tortuga.png';
import Goldfish from '../../assets/img/Goldfish.png';
import Pececillo from '../../assets/img/Pececillo.png';
import { useLanguage } from '../../context/LanguageContext';

const LOCAL_STORAGE_KEY = 'belen_acuario_local_v3';
const MAX_VISIBLE_ITEMS = 45;
const MOBILE_FRAME_MS = 1000 / 30; // ~30 FPS en móvil para fluidez y bajo consumo
const DESKTOP_FRAME_MS = 1000 / 60; // ~60 FPS en escritorio

const QUICK_COLORS = [
  '#EF4444',
  '#F97316',
  '#FACC15',
  '#22C55E',
  '#06B6D4',
  '#3B82F6',
  '#A855F7',
  '#EC4899',
  '#111827',
];

const PIXEL_COLOR_FISH = new Set(['morado', 'amarillo', 'rojo', 'azul', 'verde']);

const getFishBaseWidth = (item) => {
  const raw = item?.tamano;
  if (item?.categoria === 'pez-dibujado') {
    const adjusted = typeof raw === 'number' && raw > 60 ? raw * 0.56 : raw ?? 48;
    return Math.min(Math.max(adjusted, 40), 56);
  }
  if (PIXEL_COLOR_FISH.has(item?.tipo)) {
    const adjusted = typeof raw === 'number' && raw > 52 ? raw * 0.56 : raw ?? 42;
    return Math.min(Math.max(adjusted, 34), 48);
  }
  if (item?.tipo === 'tortuga') {
    return Math.min(Math.max(raw ?? 118, 104), 136);
  }
  return Math.min(Math.max(raw ?? 84, 74), 102);
};

const DEFAULT_LOCAL_ITEMS = [
  {
    id: 'seed-morado',
    categoria: 'pez',
    tipo: 'morado',
    y: 22,
    velocidad: 22,
    delay: -4,
    tamano: 42,
    createdAt: '2026-01-01T00:00:01.000Z',
  },
  {
    id: 'seed-amarillo',
    categoria: 'pez',
    tipo: 'amarillo',
    y: 44,
    velocidad: 19,
    delay: -13,
    tamano: 40,
    createdAt: '2026-01-01T00:00:02.000Z',
  },
  {
    id: 'seed-goldfish',
    categoria: 'pez',
    tipo: 'goldfish',
    y: 30,
    velocidad: 28,
    delay: -18,
    tamano: 86,
    createdAt: '2026-01-01T00:00:03.000Z',
  },
  {
    id: 'seed-pececillo',
    categoria: 'pez',
    tipo: 'pececillo',
    y: 60,
    velocidad: 25,
    delay: -9,
    tamano: 82,
    createdAt: '2026-01-01T00:00:04.000Z',
  },
  {
    id: 'seed-tortuga',
    categoria: 'pez',
    tipo: 'tortuga',
    y: 50,
    velocidad: 36,
    delay: -26,
    tamano: 118,
    createdAt: '2026-01-01T00:00:05.000Z',
  },
  {
    id: 'seed-alga-1',
    categoria: 'decor',
    tipo: 'alga',
    x: 8,
    y: 0,
    createdAt: '2026-01-01T00:00:06.000Z',
  },
  {
    id: 'seed-coral-1',
    categoria: 'decor',
    tipo: 'coral',
    x: 26,
    y: 0,
    createdAt: '2026-01-01T00:00:06.500Z',
  },
  {
    id: 'seed-alga-2',
    categoria: 'decor',
    tipo: 'alga',
    x: 49,
    y: 0,
    createdAt: '2026-01-01T00:00:07.000Z',
  },
  {
    id: 'seed-cofre-1',
    categoria: 'decor',
    tipo: 'cofre',
    x: 68,
    y: 0,
    createdAt: '2026-01-01T00:00:07.500Z',
  },
  {
    id: 'seed-alga-3',
    categoria: 'decor',
    tipo: 'alga',
    x: 84,
    y: 0,
    createdAt: '2026-01-01T00:00:08.000Z',
  },
  {
    id: 'seed-burbuja-1',
    categoria: 'decor',
    tipo: 'burbuja',
    x: 16,
    y: 10,
    duracion: 7.5,
    delay: 0,
    createdAt: '2026-01-01T00:00:09.000Z',
  },
  {
    id: 'seed-burbuja-2',
    categoria: 'decor',
    tipo: 'burbuja',
    x: 54,
    y: 9,
    duracion: 6.5,
    delay: 2.2,
    createdAt: '2026-01-01T00:00:10.000Z',
  },
  {
    id: 'seed-burbuja-3',
    categoria: 'decor',
    tipo: 'burbuja',
    x: 78,
    y: 11,
    duracion: 8,
    delay: 4.4,
    createdAt: '2026-01-01T00:00:11.000Z',
  },
];

// --- Estilos ligeros del Acuario ---
const EstilosAcuario = memo(() => (
  <style>{`
    .aquarium-tank {
      contain: layout style paint;
      --fish-scale: 0.7;
      background: linear-gradient(
        180deg,
        #36bde0 0%,
        #22a2d4 16%,
        #1885bd 48%,
        #0f6396 80%,
        #0a4168 100%
      );
    }

    .dark .aquarium-tank {
      background: linear-gradient(
        180deg,
        #1b7ca6 0%,
        #136491 18%,
        #0d4d78 55%,
        #083454 85%,
        #052036 100%
      );
    }

    @media (min-width: 640px) {
      .aquarium-tank {
        --fish-scale: 0.86;
      }
    }

    @media (min-width: 1024px) {
      .aquarium-tank {
        --fish-scale: 1;
      }
    }

    @keyframes aquariumWaveDrift {
      0%, 100% {
        transform: translate3d(0, 0, 0);
      }
      50% {
        transform: translate3d(-3%, 0, 0);
      }
    }

    .aquarium-surface-wave {
      animation: aquariumWaveDrift 7s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .aquarium-surface-wave {
        animation: none;
      }
    }

    .pixel-canvas-grid {
      background-image:
        linear-gradient(to right, rgba(128, 128, 128, 0.14) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(128, 128, 128, 0.14) 1px, transparent 1px);
      background-size: calc(100% / 24) calc(100% / 24);
    }
  `}</style>
));

// --- Generador de Pez Pixel Art detallado (16x12), siempre mirando a la DERECHA ---
const PixelFishSprite = ({
  outline,
  dark,
  mid,
  light,
  belly,
  fin,
  finHighlight,
  stripe,
  cheek,
  eye = '#0f172a',
}) => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 16 12"
    shapeRendering="crispEdges"
    className="drop-shadow-sm"
    aria-hidden="true"
  >
    {/* Cola bifurcada (izquierda) */}
    <rect x="0" y="2" width="2" height="1" fill={finHighlight} />
    <rect x="1" y="3" width="2" height="1" fill={fin} />
    <rect x="2" y="4" width="2" height="1" fill={fin} />
    <rect x="2" y="5" width="2" height="2" fill={dark} />
    <rect x="2" y="7" width="2" height="1" fill={fin} />
    <rect x="1" y="8" width="2" height="1" fill={fin} />
    <rect x="0" y="9" width="2" height="1" fill={finHighlight} />

    {/* Aleta dorsal (arriba) */}
    <rect x="6" y="0" width="3" height="1" fill={finHighlight} />
    <rect x="5" y="1" width="5" height="1" fill={fin} />

    {/* Aleta ventral (abajo) */}
    <rect x="6" y="10" width="3" height="1" fill={fin} />
    <rect x="7" y="11" width="2" height="1" fill={finHighlight} />

    {/* Contorno superior e inferior del cuerpo */}
    <rect x="5" y="2" width="6" height="1" fill={outline} />
    <rect x="11" y="3" width="2" height="1" fill={outline} />
    <rect x="4" y="3" width="1" height="1" fill={outline} />
    <rect x="5" y="9" width="6" height="1" fill={outline} />
    <rect x="11" y="8" width="2" height="1" fill={outline} />
    <rect x="4" y="8" width="1" height="1" fill={outline} />

    {/* Relleno del cuerpo (de izquierda a derecha, cabeza en x=11..15) */}
    <rect x="5" y="3" width="6" height="1" fill={light} />
    <rect x="4" y="4" width="9" height="1" fill={mid} />
    <rect x="4" y="5" width="11" height="1" fill={mid} />
    <rect x="4" y="6" width="11" height="1" fill={dark} />
    <rect x="4" y="7" width="9" height="1" fill={dark} />
    <rect x="5" y="8" width="6" height="1" fill={belly} />

    {/* Hocico y boca mirando a la derecha */}
    <rect x="13" y="4" width="1" height="1" fill={light} />
    <rect x="14" y="5" width="2" height="1" fill={mid} />
    <rect x="14" y="6" width="1" height="1" fill={outline} />
    <rect x="13" y="7" width="1" height="1" fill={belly} />

    {/* Brillo superior / escamas */}
    <rect x="6" y="3" width="4" height="1" fill={finHighlight} />
    <rect x="7" y="4" width="3" height="1" fill={light} />

    {/* Franjas decorativas */}
    <rect x="6" y="4" width="1" height="4" fill={stripe} />
    <rect x="8" y="4" width="1" height="4" fill={stripe} />

    {/* Aleta pectoral */}
    <rect x="8" y="6" width="2" height="2" fill={finHighlight} />
    <rect x="7" y="7" width="1" height="1" fill={fin} />

    {/* Mejilla suave */}
    <rect x="11" y="7" width="1" height="1" fill={cheek} />

    {/* Ojo expresivo mirando a la derecha con brillo blanco */}
    <rect x="11" y="4" width="2" height="2" fill="#FFFFFF" />
    <rect x="12" y="4" width="1" height="2" fill={eye} />
    <rect x="11" y="4" width="1" height="1" fill="#FFFFFF" />
  </svg>
);

// Pez Morado (mirando a la derecha)
const PezPixelMorado = () => (
  <PixelFishSprite
    outline="#4C1D95"
    dark="#7C3AED"
    mid="#9333EA"
    light="#C084FC"
    belly="#E9D5FF"
    fin="#A855F7"
    finHighlight="#F5D0FE"
    stripe="#6D28D9"
    cheek="#F472B6"
  />
);

// Pez Amarillo (mirando a la derecha)
const PezPixelAmarillo = () => (
  <PixelFishSprite
    outline="#854D0E"
    dark="#EAB308"
    mid="#FACC15"
    light="#FEF08A"
    belly="#FEF9C3"
    fin="#F59E0B"
    finHighlight="#FDE047"
    stripe="#CA8A04"
    cheek="#FB923C"
  />
);

// Pez Rojo coral (mirando a la derecha)
const PezPixelRojo = () => (
  <PixelFishSprite
    outline="#7F1D1D"
    dark="#DC2626"
    mid="#EF4444"
    light="#FCA5A5"
    belly="#FEE2E2"
    fin="#F97316"
    finHighlight="#FDBA74"
    stripe="#FFF7ED"
    cheek="#FDA4AF"
  />
);

// Pez Azul tropical (mirando a la derecha)
const PezPixelAzul = () => (
  <PixelFishSprite
    outline="#1E3A8A"
    dark="#2563EB"
    mid="#3B82F6"
    light="#93C5FD"
    belly="#DBEAFE"
    fin="#06B6D4"
    finHighlight="#67E8F9"
    stripe="#1D4ED8"
    cheek="#38BDF8"
  />
);

// Pez Verde menta (mirando a la derecha)
const PezPixelVerde = () => (
  <PixelFishSprite
    outline="#14532D"
    dark="#16A34A"
    mid="#22C55E"
    light="#86EFAC"
    belly="#DCFCE7"
    fin="#10B981"
    finHighlight="#5EEAD4"
    stripe="#15803D"
    cheek="#4ADE80"
  />
);

const TortugaPNG = () => (
  <img
    src={Tortuga}
    alt="Tortuga"
    className="w-full h-full object-contain drop-shadow-md"
    style={{ imageRendering: 'pixelated' }}
    decoding="async"
  />
);
const GoldfishPNG = () => (
  <img
    src={Goldfish}
    alt="Goldfish"
    className="w-full h-full object-contain drop-shadow-md"
    style={{ imageRendering: 'pixelated' }}
    decoding="async"
  />
);
const PececilloPNG = () => (
  <img
    src={Pececillo}
    alt="Pececillo"
    className="w-full h-full object-contain drop-shadow-md"
    style={{ imageRendering: 'pixelated' }}
    decoding="async"
  />
);

// --- Algas Pixel Art detalladas (3 variantes orgánicas) ---
const AlgaPixel = ({ variant = 0 }) => {
  const v = ((variant % 3) + 3) % 3;

  if (v === 1) {
    // Alga frondosa con dos tallos y brotes turquesa
    return (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 16 28"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Tallo izquierdo principal */}
        <rect x="5" y="2" width="2" height="2" fill="#86EFAC" />
        <rect x="4" y="4" width="2" height="3" fill="#4ADE80" />
        <rect x="5" y="7" width="2" height="4" fill="#22C55E" />
        <rect x="6" y="11" width="2" height="4" fill="#16A34A" />
        <rect x="5" y="15" width="2" height="5" fill="#15803D" />
        <rect x="6" y="20" width="2" height="5" fill="#166534" />
        <rect x="5" y="25" width="3" height="3" fill="#14532D" />

        {/* Hojas laterales tallo izquierdo */}
        <rect x="2" y="5" width="2" height="2" fill="#4ADE80" />
        <rect x="1" y="6" width="1" height="2" fill="#86EFAC" />
        <rect x="7" y="8" width="2" height="2" fill="#4ADE80" />
        <rect x="3" y="12" width="3" height="2" fill="#22C55E" />
        <rect x="2" y="13" width="1" height="2" fill="#4ADE80" />
        <rect x="7" y="17" width="2" height="2" fill="#16A34A" />
        <rect x="3" y="21" width="3" height="2" fill="#15803D" />

        {/* Tallo derecho secundario */}
        <rect x="11" y="8" width="2" height="2" fill="#5EEAD4" />
        <rect x="10" y="10" width="2" height="4" fill="#2DD4BF" />
        <rect x="11" y="14" width="2" height="4" fill="#10B981" />
        <rect x="10" y="18" width="2" height="5" fill="#059669" />
        <rect x="10" y="23" width="3" height="5" fill="#065F46" />
        <rect x="13" y="11" width="2" height="2" fill="#5EEAD4" />
        <rect x="13" y="16" width="2" height="2" fill="#34D399" />
      </svg>
    );
  }

  if (v === 2) {
    // Alga coralina con hojas suaves y perlitas rosadas
    return (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 16 28"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="7" y="1" width="2" height="2" fill="#BEF264" />
        <rect x="6" y="3" width="2" height="3" fill="#4ADE80" />
        <rect x="7" y="6" width="2" height="4" fill="#22C55E" />
        <rect x="8" y="10" width="2" height="4" fill="#16A34A" />
        <rect x="7" y="14" width="2" height="5" fill="#15803D" />
        <rect x="6" y="19" width="2" height="5" fill="#166534" />
        <rect x="6" y="24" width="4" height="4" fill="#14532D" />

        {/* Hojas alternas */}
        <rect x="3" y="4" width="3" height="2" fill="#86EFAC" />
        <rect x="9" y="7" width="3" height="2" fill="#4ADE80" />
        <rect x="12" y="6" width="2" height="2" fill="#86EFAC" />
        <rect x="4" y="11" width="4" height="2" fill="#22C55E" />
        <rect x="3" y="10" width="2" height="1" fill="#4ADE80" />
        <rect x="9" y="15" width="4" height="2" fill="#16A34A" />
        <rect x="3" y="19" width="3" height="2" fill="#15803D" />
        <rect x="9" y="21" width="3" height="2" fill="#166534" />

        {/* Pequeños brotes de coral */}
        <rect x="2" y="12" width="1" height="1" fill="#F472B6" />
        <rect x="13" y="14" width="1" height="1" fill="#F472B6" />
        <rect x="10" y="4" width="1" height="1" fill="#FDE047" />
      </svg>
    );
  }

  // Variante 0: Kelp clásico exuberante
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 16 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Tallo ondulado */}
      <rect x="7" y="0" width="2" height="2" fill="#86EFAC" />
      <rect x="6" y="2" width="2" height="3" fill="#4ADE80" />
      <rect x="7" y="5" width="2" height="3" fill="#22C55E" />
      <rect x="8" y="8" width="2" height="4" fill="#16A34A" />
      <rect x="7" y="12" width="2" height="4" fill="#22C55E" />
      <rect x="6" y="16" width="2" height="4" fill="#15803D" />
      <rect x="7" y="20" width="2" height="4" fill="#166534" />
      <rect x="6" y="24" width="4" height="4" fill="#14532D" />

      {/* Hojas pixel art */}
      <rect x="3" y="3" width="3" height="2" fill="#4ADE80" />
      <rect x="2" y="2" width="2" height="1" fill="#86EFAC" />

      <rect x="9" y="6" width="4" height="2" fill="#4ADE80" />
      <rect x="12" y="5" width="2" height="1" fill="#86EFAC" />

      <rect x="4" y="10" width="4" height="2" fill="#22C55E" />
      <rect x="3" y="9" width="2" height="1" fill="#4ADE80" />

      <rect x="9" y="14" width="4" height="2" fill="#16A34A" />
      <rect x="12" y="13" width="2" height="1" fill="#22C55E" />

      <rect x="3" y="18" width="3" height="2" fill="#15803D" />
      <rect x="2" y="17" width="2" height="1" fill="#16A34A" />

      <rect x="9" y="21" width="3" height="2" fill="#166534" />
    </svg>
  );
};

// --- Burbuja Pixel Art nítida 8x8 ---
const BurbujaPixel = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 8 8"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="2" y="0" width="4" height="1" fill="#BAE6FD" />
    <rect x="1" y="1" width="1" height="1" fill="#BAE6FD" />
    <rect x="6" y="1" width="1" height="1" fill="#BAE6FD" />
    <rect x="0" y="2" width="1" height="4" fill="#7DD3FC" />
    <rect x="7" y="2" width="1" height="4" fill="#7DD3FC" />
    <rect x="1" y="6" width="1" height="1" fill="#7DD3FC" />
    <rect x="6" y="6" width="1" height="1" fill="#7DD3FC" />
    <rect x="2" y="7" width="4" height="1" fill="#38BDF8" />
    {/* Interior translúcido */}
    <rect x="2" y="1" width="4" height="6" fill="#E0F2FE" fillOpacity="0.65" />
    <rect x="1" y="2" width="6" height="4" fill="#E0F2FE" fillOpacity="0.65" />
    {/* Brillo especular */}
    <rect x="2" y="2" width="2" height="1" fill="#FFFFFF" />
    <rect x="2" y="3" width="1" height="1" fill="#FFFFFF" />
    <rect x="5" y="5" width="1" height="1" fill="#BAE6FD" />
  </svg>
);

// --- Coral Pixel Art detallado (3 variantes de color/forma) ---
const CoralPixel = ({ variant = 0 }) => {
  const v = ((variant % 3) + 3) % 3;
  const palette =
    v === 1
      ? {
          outline: '#9A3412',
          dark: '#EA580C',
          mid: '#FB923C',
          light: '#FDBA74',
          tip: '#FEF08A',
        }
      : v === 2
        ? {
            outline: '#5B21B6',
            dark: '#7C3AED',
            mid: '#A855F7',
            light: '#D8B4FE',
            tip: '#F5D0FE',
          }
        : {
            outline: '#9D174D',
            dark: '#DB2777',
            mid: '#F472B6',
            light: '#FBCFE8',
            tip: '#FFF1F2',
          };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 18 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Base anclada */}
      <rect x="6" y="13" width="6" height="3" fill={palette.outline} />
      <rect x="7" y="11" width="4" height="3" fill={palette.dark} />

      {/* Rama izquierda */}
      <rect x="2" y="4" width="2" height="2" fill={palette.tip} />
      <rect x="2" y="6" width="3" height="2" fill={palette.light} />
      <rect x="3" y="8" width="3" height="3" fill={palette.mid} />
      <rect x="5" y="10" width="2" height="2" fill={palette.dark} />
      <rect x="0" y="7" width="2" height="2" fill={palette.light} />
      <rect x="1" y="9" width="2" height="2" fill={palette.mid} />

      {/* Rama central alta */}
      <rect x="8" y="0" width="2" height="2" fill={palette.tip} />
      <rect x="7" y="2" width="3" height="3" fill={palette.light} />
      <rect x="8" y="5" width="3" height="4" fill={palette.mid} />
      <rect x="7" y="9" width="4" height="3" fill={palette.dark} />
      <rect x="10" y="3" width="2" height="2" fill={palette.light} />

      {/* Rama derecha */}
      <rect x="14" y="3" width="2" height="2" fill={palette.tip} />
      <rect x="13" y="5" width="3" height="3" fill={palette.light} />
      <rect x="12" y="8" width="3" height="3" fill={palette.mid} />
      <rect x="11" y="10" width="2" height="2" fill={palette.dark} />
      <rect x="16" y="7" width="2" height="2" fill={palette.mid} />
      <rect x="15" y="9" width="2" height="2" fill={palette.dark} />
    </svg>
  );
};

// --- Cofre del Tesoro Pixel Art (16x14) ---
const CofrePixel = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 16 14"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Tapa entreabierta */}
    <rect x="2" y="1" width="12" height="1" fill="#451A03" />
    <rect x="1" y="2" width="14" height="3" fill="#78350F" />
    <rect x="2" y="2" width="12" height="1" fill="#B45309" />
    {/* Herrajes tapa */}
    <rect x="3" y="2" width="2" height="3" fill="#F59E0B" />
    <rect x="11" y="2" width="2" height="3" fill="#F59E0B" />
    <rect x="3" y="2" width="1" height="1" fill="#FEF08A" />
    <rect x="11" y="2" width="1" height="1" fill="#FEF08A" />

    {/* Interior oscuro con tesoro brillante */}
    <rect x="1" y="5" width="14" height="2" fill="#291205" />
    <rect x="3" y="5" width="3" height="2" fill="#FACC15" />
    <rect x="6" y="4" width="3" height="3" fill="#FDE047" />
    <rect x="9" y="5" width="4" height="2" fill="#F59E0B" />
    {/* Gemas y destellos */}
    <rect x="5" y="5" width="1" height="1" fill="#F43F5E" />
    <rect x="10" y="5" width="1" height="1" fill="#34D399" />
    <rect x="7" y="4" width="1" height="1" fill="#FFFFFF" />

    {/* Cuerpo inferior del cofre */}
    <rect x="1" y="7" width="14" height="6" fill="#92400E" />
    <rect x="1" y="7" width="14" height="1" fill="#451A03" />
    <rect x="1" y="12" width="14" height="2" fill="#451A03" />
    <rect x="0" y="7" width="1" height="6" fill="#451A03" />
    <rect x="15" y="7" width="1" height="6" fill="#451A03" />

    {/* Bandas doradas y cerradura */}
    <rect x="3" y="7" width="2" height="6" fill="#D97706" />
    <rect x="11" y="7" width="2" height="6" fill="#D97706" />
    <rect x="3" y="8" width="1" height="4" fill="#FBBF24" />
    <rect x="11" y="8" width="1" height="4" fill="#FBBF24" />

    {/* Cerradura central */}
    <rect x="6" y="7" width="4" height="3" fill="#FACC15" />
    <rect x="7" y="7" width="2" height="1" fill="#FEF9C3" />
    <rect x="7" y="8" width="2" height="2" fill="#78350F" />
  </svg>
);

// --- Fondo marino y arena pixel art multicapa ---
const FondoMarino = memo(() => (
  <>
    {/* Superficie del agua orgánica con ondas pixel art suaves y cáusticas */}
    <div className="absolute top-0 inset-x-0 h-8 sm:h-11 pointer-events-none z-[1] overflow-hidden">
      {/* Brillo difuso del cielo sobre la superficie */}
      <div
        className="absolute inset-x-0 top-0 h-full"
        style={{
          background:
            'linear-gradient(180deg, rgba(186,244,255,0.34) 0%, rgba(125,211,252,0.14) 48%, transparent 100%)',
        }}
      />
      {/* Olas pixel art onduladas con leve movimiento */}
      <svg
        className="aquarium-surface-wave absolute top-0 left-0 w-[106%] h-full"
        viewBox="0 0 160 22"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Franja superior de superficie (menisco ondulado) */}
        <rect x="0" y="0" width="160" height="2" fill="#BAE6FD" fillOpacity="0.45" />
        <rect x="0" y="2" width="22" height="2" fill="#E0F2FE" fillOpacity="0.5" />
        <rect x="22" y="1" width="18" height="2" fill="#E0F2FE" fillOpacity="0.4" />
        <rect x="40" y="2" width="26" height="2" fill="#E0F2FE" fillOpacity="0.52" />
        <rect x="66" y="3" width="18" height="2" fill="#BAE6FD" fillOpacity="0.42" />
        <rect x="84" y="2" width="24" height="2" fill="#E0F2FE" fillOpacity="0.5" />
        <rect x="108" y="1" width="20" height="2" fill="#E0F2FE" fillOpacity="0.4" />
        <rect x="128" y="2" width="32" height="2" fill="#E0F2FE" fillOpacity="0.48" />

        {/* Destellos de espuma en las crestas */}
        <rect x="6" y="2" width="10" height="1" fill="#FFFFFF" fillOpacity="0.65" />
        <rect x="46" y="2" width="12" height="1" fill="#FFFFFF" fillOpacity="0.65" />
        <rect x="90" y="2" width="11" height="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="136" y="2" width="10" height="1" fill="#FFFFFF" fillOpacity="0.6" />

        {/* Ondulaciones suaves sumergidas */}
        <rect x="12" y="6" width="16" height="1" fill="#E0FCFF" fillOpacity="0.34" />
        <rect x="36" y="8" width="12" height="1" fill="#BAE6FD" fillOpacity="0.28" />
        <rect x="64" y="6" width="20" height="1" fill="#E0FCFF" fillOpacity="0.32" />
        <rect x="96" y="9" width="14" height="1" fill="#BAE6FD" fillOpacity="0.26" />
        <rect x="122" y="6" width="18" height="1" fill="#E0FCFF" fillOpacity="0.3" />
        <rect x="24" y="12" width="10" height="1" fill="#E0FCFF" fillOpacity="0.18" />
        <rect x="78" y="13" width="12" height="1" fill="#E0FCFF" fillOpacity="0.18" />
        <rect x="138" y="12" width="10" height="1" fill="#E0FCFF" fillOpacity="0.16" />
      </svg>
    </div>

    {/* Rayos de sol subacuáticos diagonales */}
    <div
      className="absolute inset-0 pointer-events-none z-[1]"
      style={{
        background:
          'linear-gradient(112deg, transparent 6%, rgba(255,255,255,0.16) 13%, transparent 21%, transparent 34%, rgba(224,252,255,0.13) 41%, transparent 49%, transparent 62%, rgba(255,255,255,0.15) 70%, transparent 79%, transparent 86%, rgba(224,252,255,0.1) 92%, transparent 98%)',
      }}
    />

    {/* Silueta lejana de rocas / arrecife en el fondo (paralaje sutil) */}
    <svg
      className="absolute bottom-5 sm:bottom-6 inset-x-0 w-full h-20 sm:h-24 pointer-events-none z-[1] opacity-40"
      viewBox="0 0 160 36"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Arrecife izquierdo */}
      <rect x="0" y="22" width="28" height="14" fill="#0B4F78" />
      <rect x="4" y="16" width="18" height="6" fill="#0B4F78" />
      <rect x="8" y="12" width="9" height="4" fill="#0D5E8C" />
      {/* Arrecife central bajo */}
      <rect x="42" y="26" width="46" height="10" fill="#0B4F78" />
      <rect x="52" y="21" width="24" height="5" fill="#0D5E8C" />
      <rect x="58" y="18" width="10" height="3" fill="#0F6B9E" />
      {/* Arrecife derecho */}
      <rect x="110" y="20" width="50" height="16" fill="#0B4F78" />
      <rect x="122" y="14" width="26" height="6" fill="#0D5E8C" />
      <rect x="130" y="10" width="12" height="4" fill="#0F6B9E" />
    </svg>

    {/* Duna trasera de arena (detrás de las algas para efecto de profundidad) */}
    <svg
      className="absolute bottom-0 inset-x-0 w-full h-10 sm:h-12 pointer-events-none z-[2]"
      viewBox="0 0 160 22"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="6" width="38" height="16" fill="#C9964C" />
      <rect x="8" y="4" width="22" height="2" fill="#D8A75D" />
      <rect x="38" y="9" width="42" height="13" fill="#C9964C" />
      <rect x="80" y="7" width="46" height="15" fill="#C9964C" />
      <rect x="92" y="5" width="24" height="2" fill="#D8A75D" />
      <rect x="126" y="4" width="34" height="18" fill="#C9964C" />
      <rect x="134" y="2" width="20" height="2" fill="#D8A75D" />
    </svg>
  </>
));

// --- Duna frontal de arena pixel art con piedritas, concha y estrella de mar ---
const ArenaFrontal = memo(() => (
  <svg
    className="absolute bottom-0 inset-x-0 w-full h-8 sm:h-10 pointer-events-none z-[4]"
    viewBox="0 0 160 20"
    preserveAspectRatio="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Cresta iluminada de la arena */}
    <rect x="0" y="4" width="26" height="2" fill="#FEF3C7" />
    <rect x="26" y="6" width="34" height="2" fill="#FEF3C7" />
    <rect x="60" y="3" width="44" height="2" fill="#FEF3C7" />
    <rect x="104" y="5" width="32" height="2" fill="#FEF3C7" />
    <rect x="136" y="3" width="24" height="2" fill="#FEF3C7" />

    {/* Cuerpo principal arena dorada */}
    <rect x="0" y="6" width="26" height="14" fill="#F5D78A" />
    <rect x="26" y="8" width="34" height="12" fill="#F5D78A" />
    <rect x="60" y="5" width="44" height="15" fill="#F5D78A" />
    <rect x="104" y="7" width="32" height="13" fill="#F5D78A" />
    <rect x="136" y="5" width="24" height="15" fill="#F5D78A" />

    {/* Banda media y sombra inferior */}
    <rect x="0" y="12" width="160" height="4" fill="#E6BC69" />
    <rect x="0" y="16" width="160" height="4" fill="#CFA04E" />

    {/* Granulado pixel art */}
    <rect x="10" y="9" width="2" height="1" fill="#D9A852" />
    <rect x="22" y="14" width="2" height="1" fill="#FEF3C7" />
    <rect x="38" y="11" width="2" height="1" fill="#D9A852" />
    <rect x="54" y="15" width="2" height="1" fill="#B8863B" />
    <rect x="74" y="9" width="2" height="1" fill="#D9A852" />
    <rect x="90" y="13" width="2" height="1" fill="#FEF3C7" />
    <rect x="116" y="11" width="2" height="1" fill="#D9A852" />
    <rect x="144" y="10" width="2" height="1" fill="#D9A852" />
    <rect x="150" y="15" width="2" height="1" fill="#B8863B" />

    {/* Piedritas marinas */}
    <rect x="28" y="13" width="5" height="3" fill="#94A3B8" />
    <rect x="29" y="12" width="3" height="1" fill="#CBD5E1" />
    <rect x="34" y="14" width="3" height="2" fill="#64748B" />

    <rect x="122" y="13" width="6" height="3" fill="#78716C" />
    <rect x="123" y="12" width="4" height="1" fill="#A8A29E" />

    {/* Concha rosa pixel art */}
    <rect x="68" y="12" width="4" height="3" fill="#F9A8D4" />
    <rect x="69" y="11" width="2" height="1" fill="#FCE7F3" />
    <rect x="69" y="13" width="1" height="2" fill="#EC4899" />

    {/* Estrellita de mar coral */}
    <rect x="98" y="10" width="1" height="5" fill="#FB7185" />
    <rect x="96" y="12" width="5" height="1" fill="#FB7185" />
    <rect x="97" y="11" width="3" height="3" fill="#FDA4AF" />
    <rect x="98" y="12" width="1" height="1" fill="#FFE4E6" />
  </svg>
));

const TIPOS_DE_PEZ = {
  morado: { Component: PezPixelMorado, label: 'Morado', labelEn: 'Purple' },
  amarillo: { Component: PezPixelAmarillo, label: 'Amarillo', labelEn: 'Yellow' },
  rojo: { Component: PezPixelRojo, label: 'Rojo', labelEn: 'Red' },
  azul: { Component: PezPixelAzul, label: 'Azul', labelEn: 'Blue' },
  verde: { Component: PezPixelVerde, label: 'Verde', labelEn: 'Green' },
  goldfish: { Component: GoldfishPNG, label: 'Goldfish', labelEn: 'Goldfish' },
  pececillo: { Component: PececilloPNG, label: 'Pececillo', labelEn: 'Minnow' },
  tortuga: { Component: TortugaPNG, label: 'Tortuga', labelEn: 'Turtle' },
};

const TIPOS_DE_DECOR = {
  alga: AlgaPixel,
  burbuja: BurbujaPixel,
  coral: CoralPixel,
  cofre: CofrePixel,
};

const getVariantFromId = (id) => {
  if (!id) return 0;
  let hash = 0;
  const str = String(id);
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 3;
};

// --- Elementos Memoizados del Acuario (una sola capa GPU por elemento) ---
const Pez = memo(({ pez, registerNode }) => {
  const { id, categoria, tipo, dataURL, y } = pez;
  const clampedY = Math.min(Math.max(y ?? 40, 12), 70);
  const baseWidth = getFishBaseWidth(pez);

  const entry = TIPOS_DE_PEZ[tipo];
  const PezComponent = entry ? entry.Component : null;

  const setRef = useCallback(
    (node) => {
      registerNode(id, node);
    },
    [id, registerNode]
  );

  return (
    <div
      ref={setRef}
      className="absolute h-auto select-none pointer-events-none z-10"
      style={{
        top: `${clampedY}%`,
        left: 0,
        width: `calc(${baseWidth}px * var(--fish-scale, 1))`,
        willChange: 'transform',
      }}
    >
      {categoria === 'pez-dibujado' && dataURL ? (
        <img
          src={dataURL}
          alt="Pez dibujado"
          className="w-full h-auto object-contain drop-shadow-md"
          style={{
            imageRendering: 'pixelated',
            maxHeight: 'calc(54px * var(--fish-scale, 1))',
          }}
          decoding="async"
        />
      ) : PezComponent ? (
        <div className="w-full h-full">
          <PezComponent />
        </div>
      ) : null}
    </div>
  );
});

const Decoracion = memo(({ decor, registerNode }) => {
  const { id, tipo, x, y } = decor;
  const DecorComponent = TIPOS_DE_DECOR[tipo];

  const setRef = useCallback(
    (node) => {
      if (tipo === 'burbuja' || tipo === 'alga') {
        registerNode(id, node);
      }
    },
    [id, tipo, registerNode]
  );

  if (!DecorComponent) return null;

  const clampedX = Math.min(Math.max(x ?? 50, 4), 84);

  if (tipo === 'alga') {
    const variant = getVariantFromId(id);
    const heightScale =
      variant === 1
        ? 'clamp(56px, 26%, 106px)'
        : variant === 2
          ? 'clamp(48px, 22%, 92px)'
          : 'clamp(52px, 24%, 100px)';
    return (
      <div
        ref={setRef}
        className="absolute bottom-[10px] sm:bottom-[14px] select-none pointer-events-none z-[3]"
        style={{
          left: `${clampedX}%`,
          height: heightScale,
          width: 'clamp(30px, 7.5%, 54px)',
          transformOrigin: 'bottom center',
          willChange: 'transform',
        }}
      >
        <DecorComponent variant={variant} />
      </div>
    );
  }

  if (tipo === 'coral') {
    const variant = getVariantFromId(id);
    return (
      <div
        className="absolute bottom-[11px] sm:bottom-[15px] select-none pointer-events-none z-[3]"
        style={{
          left: `${clampedX}%`,
          width: 'clamp(36px, 8.5%, 64px)',
          height: 'clamp(32px, 14%, 56px)',
        }}
      >
        <DecorComponent variant={variant} />
      </div>
    );
  }

  if (tipo === 'cofre') {
    return (
      <div
        className="absolute bottom-[10px] sm:bottom-[14px] select-none pointer-events-none z-[3]"
        style={{
          left: `${clampedX}%`,
          width: 'clamp(36px, 8.5%, 62px)',
          height: 'clamp(32px, 13%, 54px)',
        }}
      >
        <DecorComponent />
      </div>
    );
  }

  return (
    <div
      ref={setRef}
      className="absolute select-none pointer-events-none z-[6]"
      style={{
        left: `${Math.min(Math.max(x ?? 50, 4), 92)}%`,
        bottom: `${Math.min(Math.max(y ?? 8, 6), 18)}%`,
        width: '16px',
        height: '16px',
        willChange: 'transform, opacity',
      }}
    >
      <DecorComponent />
    </div>
  );
});

// --- Tanque con bucle requestAnimationFrame centralizado y throttled ---
const AquariumTank = memo(({ items, isInteractingRef }) => {
  const tankRef = useRef(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const nodesRef = useRef(new Map());
  const lastTransformRef = useRef(new Map());
  const lastOpacityRef = useRef(new Map());

  const metricsRef = useRef({
    width: 640,
    height: 320,
    fishScale: 0.88,
    isMobile: false,
  });

  const simTimeRef = useRef(0);
  const isVisibleRef = useRef(true);
  const rafIdRef = useRef(null);

  const registerNode = useCallback((id, node) => {
    if (node) {
      nodesRef.current.set(id, node);
    } else {
      nodesRef.current.delete(id);
      lastTransformRef.current.delete(id);
      lastOpacityRef.current.delete(id);
    }
  }, []);

  const renderFrame = useCallback((simTime, forceWrite = false) => {
    const { width, height, fishScale, isMobile } = metricsRef.current;
    const nodes = nodesRef.current;
    const lastTransforms = lastTransformRef.current;
    const lastOpacities = lastOpacityRef.current;
    const currentItems = itemsRef.current;

    for (let i = 0; i < currentItems.length; i += 1) {
      const item = currentItems[i];
      const node = nodes.get(item.id);
      if (!node) continue;

      if (item.categoria === 'pez' || item.categoria === 'pez-dibujado') {
        const baseWidth = getFishBaseWidth(item);
        const fishW = baseWidth * fishScale;
        const duration =
          item.tipo === 'tortuga' ? (item.velocidad || 26) + 12 : item.velocidad || 24;
        const delay = item.delay || 0;

        // Nado continuo de izquierda a derecha: todos los peces miran a la derecha
        const raw = ((simTime - delay) % duration + duration) % duration;
        const progress = raw / duration;

        const startX = -fishW * 1.15;
        const endX = width + 24;
        const span = endX - startX;
        const x = startX + span * progress;

        const bobPeriod = 2.8 + (Math.abs(delay || 1) % 2.4);
        const bobY = Math.sin((simTime / bobPeriod) * Math.PI * 2) * 5.5;
        const tilt = Math.cos((simTime / bobPeriod) * Math.PI * 2) * 2.2;

        // Cuantizar en móvil para reducir escrituras subpíxel innecesarias
        const rx = isMobile ? Math.round(x * 2) / 2 : Math.round(x * 10) / 10;
        const ry = isMobile ? Math.round(bobY * 2) / 2 : Math.round(bobY * 10) / 10;
        const rt = Math.round(tilt * 10) / 10;

        const nextTransform = `translate3d(${rx}px, ${ry}px, 0) rotate(${rt}deg)`;
        if (forceWrite || lastTransforms.get(item.id) !== nextTransform) {
          node.style.transform = nextTransform;
          lastTransforms.set(item.id, nextTransform);
        }
      } else if (item.categoria === 'decor' && item.tipo === 'alga') {
        // Balanceo suave de las algas con la corriente marina
        const phase = (item.x || 50) * 0.14 + i * 0.9;
        const swayPeriod = 3.4 + ((i * 0.67) % 2.0);
        const wave = Math.sin((simTime / swayPeriod) * Math.PI * 2 + phase);
        const skew = Math.round(wave * 7.5 * 10) / 10;
        const rot = Math.round(wave * 3.8 * 10) / 10;

        const nextTransform = `skewX(${skew}deg) rotate(${rot}deg)`;
        if (forceWrite || lastTransforms.get(item.id) !== nextTransform) {
          node.style.transform = nextTransform;
          lastTransforms.set(item.id, nextTransform);
        }
      } else if (item.categoria === 'decor' && item.tipo === 'burbuja') {
        const dur = item.duracion || 7;
        const delay = item.delay || 0;
        const raw = ((simTime - delay) % dur + dur) % dur;
        const p = raw / dur;

        const travel = height + 24;
        const dy = -(p * travel);
        const dx = Math.sin(p * Math.PI * 4) * 5;
        const scale = 0.8 + p * 0.35;

        let opacity;
        if (p < 0.15) {
          opacity = (p / 0.15) * 0.85;
        } else if (p < 0.8) {
          opacity = 0.85 - ((p - 0.15) / 0.65) * 0.2;
        } else {
          opacity = 0.65 * (1 - (p - 0.8) / 0.2);
        }

        const rx = Math.round(dx * 2) / 2;
        const ry = Math.round(dy * 2) / 2;
        const rScale = Math.round(scale * 100) / 100;
        const nextTransform = `translate3d(${rx}px, ${ry}px, 0) scale(${rScale})`;
        const nextOpacity = (Math.round(opacity * 50) / 50).toFixed(2);

        if (forceWrite || lastTransforms.get(item.id) !== nextTransform) {
          node.style.transform = nextTransform;
          lastTransforms.set(item.id, nextTransform);
        }
        if (forceWrite || lastOpacities.get(item.id) !== nextOpacity) {
          node.style.opacity = nextOpacity;
          lastOpacities.set(item.id, nextOpacity);
        }
      }
    }
  }, []);

  // Sincroniza posición inmediata al añadir nuevos elementos
  useLayoutEffect(() => {
    renderFrame(simTimeRef.current, true);
  }, [items, renderFrame]);

  useEffect(() => {
    const tankEl = tankRef.current;
    if (!tankEl || typeof window === 'undefined') return;

    const updateMetrics = () => {
      const rect = tankEl.getBoundingClientRect();
      const width = rect.width || 320;
      const height = rect.height || 240;
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      const isMobile = isCoarse || window.innerWidth < 768;
      let fishScale = 1;
      if (window.innerWidth < 640) fishScale = 0.7;
      else if (window.innerWidth < 1024) fishScale = 0.86;

      metricsRef.current = { width, height, fishScale, isMobile };
      renderFrame(simTimeRef.current, true);
    };

    updateMetrics();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateMetrics);
      resizeObserver.observe(tankEl);
    } else {
      window.addEventListener('resize', updateMetrics, { passive: true });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return () => {
        if (resizeObserver) resizeObserver.disconnect();
        else window.removeEventListener('resize', updateMetrics);
      };
    }

    let lastTick = 0;

    const loop = (now) => {
      rafIdRef.current = null;

      if (!isVisibleRef.current || document.hidden) {
        lastTick = 0;
        return;
      }

      // Pausar escrituras DOM en el acuario mientras el usuario dibuja en el lienzo
      if (isInteractingRef.current) {
        lastTick = now;
        rafIdRef.current = requestAnimationFrame(loop);
        return;
      }

      const frameInterval = metricsRef.current.isMobile ? MOBILE_FRAME_MS : DESKTOP_FRAME_MS;

      if (!lastTick) {
        lastTick = now;
      }

      const elapsed = now - lastTick;
      if (elapsed >= frameInterval) {
        const clampedDt = Math.min(elapsed, 100) / 1000;
        simTimeRef.current += clampedDt;
        lastTick = now - (elapsed % frameInterval);
        renderFrame(simTimeRef.current, false);
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafIdRef.current == null && isVisibleRef.current && !document.hidden) {
        lastTick = 0;
        rafIdRef.current = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafIdRef.current != null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    let intersectionObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) startLoop();
          else stopLoop();
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(tankEl);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (intersectionObserver) intersectionObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', updateMetrics);
    };
  }, [renderFrame, isInteractingRef]);

  return (
    <div
      ref={tankRef}
      className="aquarium-tank relative h-[225px] sm:h-[310px] lg:h-[390px] w-full overflow-hidden"
    >
      {/* Fondo marino: superficie, rayos de sol, arrecife y duna trasera */}
      <FondoMarino />

      {/* Elementos dinámicos: peces (z-10), algas (z-3), burbujas (z-6) */}
      {items.map((item) =>
        item.categoria === 'pez' || item.categoria === 'pez-dibujado' ? (
          <Pez key={item.id} pez={item} registerNode={registerNode} />
        ) : (
          <Decoracion key={item.id} decor={item} registerNode={registerNode} />
        )
      )}

      {/* Arena frontal con piedritas, concha y estrella de mar (z-4, delante de las bases de algas) */}
      <ArenaFrontal />

      {/* Sutil borde interior de cristal */}
      <div className="absolute inset-0 pointer-events-none z-[12] shadow-[inset_0_0_24px_rgba(6,32,48,0.28)]" />
    </div>
  );
});

// --- Lienzo de Dibujo Pixel Art (24x24 nativo + Pointer Events seguros + Cero bloqueos) ---
const GRID_SIZE = 24;
const EXPORT_PIXEL_SCALE = 4;

const hasOpaquePixels = (imageData) => {
  if (!imageData || !imageData.data) return false;
  const data = imageData.data;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 0) return true;
  }
  return false;
};

const exportTrimmedFishDataURL = (canvas, ctx) => {
  if (!canvas || !ctx) return null;
  const { data } = ctx.getImageData(0, 0, GRID_SIZE, GRID_SIZE);

  let minX = GRID_SIZE;
  let minY = GRID_SIZE;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (data[(y * GRID_SIZE + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) return null;

  const trimW = maxX - minX + 1;
  const trimH = maxY - minY + 1;

  const offscreen = document.createElement('canvas');
  offscreen.width = trimW * EXPORT_PIXEL_SCALE;
  offscreen.height = trimH * EXPORT_PIXEL_SCALE;
  const offCtx = offscreen.getContext('2d');
  if (!offCtx) return canvas.toDataURL('image/png');

  offCtx.imageSmoothingEnabled = false;
  offCtx.drawImage(
    canvas,
    minX,
    minY,
    trimW,
    trimH,
    0,
    0,
    offscreen.width,
    offscreen.height
  );

  return offscreen.toDataURL('image/png');
};

const LienzoDibujo = memo(({ onAddItem, isInteractingRef, isEn }) => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const canvasRectRef = useRef(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const strokeDirtyRef = useRef(false);
  const hasDrawingRef = useRef(false);
  const lastCellRef = useRef(null);
  const historyRef = useRef([]);
  const historyIdxRef = useRef(-1);

  const [color, setColor] = useState('#A855F7');
  const [brushSize, setBrushSize] = useState(2);
  const [tool, setTool] = useState('pen'); // 'pen' | 'eraser'
  const [canUndo, setCanUndo] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const colorRef = useRef(color);
  const brushSizeRef = useRef(brushSize);
  const toolRef = useRef(tool);
  colorRef.current = color;
  brushSizeRef.current = brushSize;
  toolRef.current = tool;

  const pushHistory = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const snapshot = ctx.getImageData(0, 0, GRID_SIZE, GRID_SIZE);
    const next = historyRef.current.slice(0, historyIdxRef.current + 1);
    next.push(snapshot);
    if (next.length > 30) next.shift();
    historyRef.current = next;
    historyIdxRef.current = next.length - 1;
    setCanUndo(historyIdxRef.current > 0);
    const pixelsPresent = hasOpaquePixels(snapshot);
    hasDrawingRef.current = pixelsPresent;
    setHasDrawing(pixelsPresent);
  }, []);

  const reset = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    isDrawingRef.current = false;
    activePointerIdRef.current = null;
    strokeDirtyRef.current = false;
    lastCellRef.current = null;
    canvasRectRef.current = null;
    isInteractingRef.current = false;

    ctx.clearRect(0, 0, GRID_SIZE, GRID_SIZE);
    const blank = ctx.getImageData(0, 0, GRID_SIZE, GRID_SIZE);
    historyRef.current = [blank];
    historyIdxRef.current = 0;
    setCanUndo(false);
    hasDrawingRef.current = false;
    setHasDrawing(false);
  }, [isInteractingRef]);

  const undo = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || historyIdxRef.current <= 0) return;
    historyIdxRef.current -= 1;
    const prev = historyRef.current[historyIdxRef.current];
    ctx.clearRect(0, 0, GRID_SIZE, GRID_SIZE);
    ctx.putImageData(prev, 0, 0);
    setCanUndo(historyIdxRef.current > 0);
    const pixelsPresent = hasOpaquePixels(prev);
    hasDrawingRef.current = pixelsPresent;
    setHasDrawing(pixelsPresent);
  }, []);

  const finishStroke = useCallback(
    (e) => {
      if (!isDrawingRef.current) return;
      if (
        e &&
        typeof e.pointerId === 'number' &&
        activePointerIdRef.current !== null &&
        e.pointerId !== activePointerIdRef.current
      ) {
        return;
      }

      const canvas = canvasRef.current;
      const pointerId = activePointerIdRef.current;
      if (canvas && pointerId !== null && canvas.hasPointerCapture) {
        try {
          if (canvas.hasPointerCapture(pointerId)) {
            canvas.releasePointerCapture(pointerId);
          }
        } catch {
          // ignore if capture was already released
        }
      }

      const wasDirty = strokeDirtyRef.current;
      isDrawingRef.current = false;
      activePointerIdRef.current = null;
      strokeDirtyRef.current = false;
      isInteractingRef.current = false;
      lastCellRef.current = null;
      canvasRectRef.current = null;

      if (wasDirty) {
        pushHistory();
      }
    },
    [isInteractingRef, pushHistory]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = GRID_SIZE;
    canvas.height = GRID_SIZE;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctxRef.current = ctx;
    reset();

    const handleGlobalEnd = () => {
      if (isDrawingRef.current) {
        finishStroke();
      }
    };

    window.addEventListener('pointerup', handleGlobalEnd, { passive: true });
    window.addEventListener('pointercancel', handleGlobalEnd, { passive: true });
    window.addEventListener('blur', handleGlobalEnd);

    return () => {
      window.removeEventListener('pointerup', handleGlobalEnd);
      window.removeEventListener('pointercancel', handleGlobalEnd);
      window.removeEventListener('blur', handleGlobalEnd);
      isDrawingRef.current = false;
      activePointerIdRef.current = null;
      isInteractingRef.current = false;
    };
  }, [reset, finishStroke, isInteractingRef]);

  const getCellFromClient = useCallback((clientX, clientY) => {
    let rect = canvasRectRef.current;
    if (!rect || !rect.width || !rect.height) {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      rect = canvas.getBoundingClientRect();
      canvasRectRef.current = rect;
    }
    if (!rect.width || !rect.height) return null;
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    const gx = Math.min(Math.max(Math.floor(nx * GRID_SIZE), 0), GRID_SIZE - 1);
    const gy = Math.min(Math.max(Math.floor(ny * GRID_SIZE), 0), GRID_SIZE - 1);
    return { gx, gy };
  }, []);

  const paintCell = useCallback((gx, gy) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const size = brushSizeRef.current;
    const offset = Math.floor((size - 1) / 2);
    const x0 = Math.max(0, gx - offset);
    const y0 = Math.max(0, gy - offset);
    const x1 = Math.min(GRID_SIZE, gx - offset + size);
    const y1 = Math.min(GRID_SIZE, gy - offset + size);
    const w = x1 - x0;
    const h = y1 - y0;
    if (w <= 0 || h <= 0) return;

    if (toolRef.current === 'eraser') {
      ctx.clearRect(x0, y0, w, h);
    } else {
      ctx.fillStyle = colorRef.current;
      ctx.fillRect(x0, y0, w, h);
    }
    strokeDirtyRef.current = true;
  }, []);

  const paintLine = useCallback(
    (from, to) => {
      let x0 = from.gx;
      let y0 = from.gy;
      const x1 = to.gx;
      const y1 = to.gy;
      const dx = Math.abs(x1 - x0);
      const dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1;
      const sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;

      while (true) {
        paintCell(x0, y0);
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e2 < dx) {
          err += dx;
          y0 += sy;
        }
      }
    },
    [paintCell]
  );

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (isDrawingRef.current && activePointerIdRef.current !== null && activePointerIdRef.current !== e.pointerId) {
      return;
    }

    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvasRectRef.current = canvas.getBoundingClientRect();

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // fallback safely to window listeners
    }

    const cell = getCellFromClient(e.clientX, e.clientY);
    if (!cell) return;

    isDrawingRef.current = true;
    activePointerIdRef.current = e.pointerId;
    strokeDirtyRef.current = false;
    isInteractingRef.current = true;
    lastCellRef.current = cell;
    paintCell(cell.gx, cell.gy);

    if (!hasDrawingRef.current && toolRef.current === 'pen') {
      hasDrawingRef.current = true;
      setHasDrawing(true);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;

    // Si el botón del ratón ya no está pulsado (p.ej. se soltó fuera del iframe), cerramos el trazo
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      finishStroke(e);
      return;
    }

    const nativeEvent = e.nativeEvent;
    const samples =
      nativeEvent && typeof nativeEvent.getCoalescedEvents === 'function'
        ? nativeEvent.getCoalescedEvents()
        : null;
    const points = samples && samples.length > 0 ? samples : [e];

    for (let i = 0; i < points.length; i += 1) {
      const pt = points[i];
      const cell = getCellFromClient(pt.clientX, pt.clientY);
      if (!cell) continue;
      const prev = lastCellRef.current;
      if (prev && prev.gx === cell.gx && prev.gy === cell.gy) continue;

      if (prev) {
        paintLine(prev, cell);
      } else {
        paintCell(cell.gx, cell.gy);
      }
      lastCellRef.current = cell;
    }
  };

  const handleAddDibujo = async () => {
    if (!canvasRef.current || !ctxRef.current || !hasDrawing || isSubmitting) return;
    if (isDrawingRef.current) {
      finishStroke();
    }
    setIsSubmitting(true);
    try {
      const dataURL = exportTrimmedFishDataURL(canvasRef.current, ctxRef.current);
      if (!dataURL) {
        reset();
        return;
      }
      await onAddItem({
        categoria: 'pez-dibujado',
        dataURL,
        y: Math.random() * 54 + 14,
        velocidad: Math.random() * 12 + 18,
        delay: -(Math.random() * 12),
        tamano: Math.random() * 12 + 42,
      });
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row w-full gap-4 p-3 sm:p-4 items-center lg:items-stretch justify-center">
      {/* Lienzo cuadrado responsive */}
      <div className="w-full max-w-[268px] sm:max-w-[310px] flex flex-col items-center shrink-0">
        <div className="relative w-full aspect-square rounded-xl overflow-hidden border-2 border-accent bg-background pixel-canvas-grid shadow-inner">
          <canvas
            ref={canvasRef}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            onLostPointerCapture={finishStroke}
            className="w-full h-full touch-none select-none block cursor-crosshair"
            style={{ imageRendering: 'pixelated' }}
          />
          {!hasDrawing && (
            <div className="absolute inset-x-2 bottom-2 text-center pointer-events-none">
              <span className="inline-block px-2.5 py-0.5 rounded bg-background border border-black/10 dark:border-white/15 text-xs sm:text-sm font-bit text-text opacity-85">
                {isEn ? 'Draw facing right →' : 'Dibuja mirando a la derecha →'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Controles ergonómicos para móvil y desktop */}
      <div className="w-full max-w-[340px] lg:max-w-xs flex flex-col justify-between gap-3.5 bg-black/[0.03] dark:bg-white/[0.04] border border-black/15 dark:border-white/15 rounded-xl p-3 sm:p-3.5">
        {/* Colores rápidos + selector personalizado */}
        <div>
          <span className="block text-xs font-bit tracking-wider text-text opacity-75 mb-2">
            Color
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {QUICK_COLORS.map((swatch) => {
              const isSelected = tool === 'pen' && color.toLowerCase() === swatch.toLowerCase();
              return (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Color ${swatch}`}
                  onClick={() => {
                    setColor(swatch);
                    setTool('pen');
                  }}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg transition-transform active:scale-95 ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-accent ring-offset-background scale-105'
                      : 'border border-black/20 dark:border-white/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              );
            })}
            <label
              title={isEn ? 'Custom color' : 'Color personalizado'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border-2 border-dashed border-black/30 dark:border-white/30 flex items-center justify-center cursor-pointer overflow-hidden relative"
            >
              <input
                type="color"
                value={color}
                onChange={(e) => {
                  setColor(e.target.value);
                  setTool('pen');
                }}
                aria-label={isEn ? 'Pick custom color' : 'Elegir color personalizado'}
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
              />
              <span className="font-bit text-sm text-text leading-none">+</span>
            </label>
          </div>
        </div>

        {/* Herramienta + Grosor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <span className="block text-xs font-bit tracking-wider text-text opacity-75 mb-1.5">
              {isEn ? 'Mode' : 'Modo'}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setTool('pen')}
                className={`min-h-[40px] rounded-lg font-bit text-sm border transition-colors ${
                  tool === 'pen'
                    ? 'bg-accent text-[#062016] border-accent font-bold'
                    : 'bg-background text-text border-black/20 dark:border-white/20 hover:border-accent'
                }`}
              >
                {isEn ? 'Pen' : 'Lápiz'}
              </button>
              <button
                type="button"
                onClick={() => setTool('eraser')}
                className={`min-h-[40px] rounded-lg font-bit text-sm border transition-colors ${
                  tool === 'eraser'
                    ? 'bg-accent text-[#062016] border-accent font-bold'
                    : 'bg-background text-text border-black/20 dark:border-white/20 hover:border-accent'
                }`}
              >
                {isEn ? 'Eraser' : 'Goma'}
              </button>
            </div>
          </div>

          <div>
            <span className="block text-xs font-bit tracking-wider text-text opacity-75 mb-1.5">
              {isEn ? 'Size' : 'Tamaño'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[1, 2, 3].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setBrushSize(size)}
                  aria-label={isEn ? `Brush size ${size}` : `Tamaño de pincel ${size}`}
                  className={`min-h-[40px] rounded-lg font-bit text-sm border flex items-center justify-center transition-colors ${
                    brushSize === size
                      ? 'bg-primary text-[#062016] border-primary font-bold'
                      : 'bg-background text-text border-black/20 dark:border-white/20 hover:border-primary'
                  }`}
                >
                  {size}px
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Deshacer / Limpiar + Enviar */}
        <div className="flex flex-col gap-2 pt-1">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              className="min-h-[44px] rounded-xl border border-black/20 dark:border-white/20 bg-background text-text font-bit text-sm sm:text-base flex items-center justify-center gap-1.5 disabled:opacity-40 hover:border-accent transition-colors"
            >
              {isEn ? '↩ Undo' : '↩ Deshacer'}
            </button>
            <button
              type="button"
              onClick={reset}
              disabled={!hasDrawing}
              className="min-h-[44px] rounded-xl border border-black/20 dark:border-white/20 bg-background text-text font-bit text-sm sm:text-base flex items-center justify-center gap-1.5 disabled:opacity-40 hover:border-red-400 transition-colors"
            >
              {isEn ? '✕ Clear' : '✕ Limpiar'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddDibujo}
            disabled={!hasDrawing || isSubmitting}
            className="min-h-[48px] w-full rounded-xl bg-primary text-[#062016] font-bit text-lg font-bold tracking-wide shadow-sm hover:brightness-105 active:translate-y-0.5 disabled:opacity-45 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting
              ? isEn
                ? 'Releasing...'
                : 'Soltando...'
              : isEn
                ? '+ Release fish into tank'
                : '+ Soltar pez al acuario'}
          </button>
        </div>
      </div>
    </div>
  );
});

// --- Paleta de Peces (todos mirando a la derecha, rejilla simétrica 2x4 / 4x2) ---
const PaletaPeces = memo(({ onAddItem, isEn }) => {
  const handleAdd = (tipo) => {
    let tamano;
    if (PIXEL_COLOR_FISH.has(tipo)) {
      tamano = Math.random() * 12 + 36;
    } else if (tipo === 'tortuga') {
      tamano = Math.random() * 24 + 108;
    } else {
      tamano = Math.random() * 18 + 78;
    }
    onAddItem({
      categoria: 'pez',
      tipo,
      y: Math.random() * 54 + 14,
      velocidad: PIXEL_COLOR_FISH.has(tipo)
        ? Math.random() * 10 + 18
        : Math.random() * 14 + 22,
      delay: -(Math.random() * 18),
      tamano,
    });
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 p-2.5 sm:p-4 w-full">
      {Object.entries(TIPOS_DE_PEZ).map(([tipo, { Component, label, labelEn }]) => {
        const isSmallPixelFish = PIXEL_COLOR_FISH.has(tipo);
        return (
          <button
            key={tipo}
            type="button"
            onClick={() => handleAdd(tipo)}
            className="group flex flex-col items-center justify-center gap-1.5 p-2 sm:p-3 rounded-xl border-2 border-black/15 dark:border-white/15 bg-background hover:border-accent hover:bg-hoveraccent active:scale-95 transition-all min-h-[82px] sm:min-h-[98px]"
          >
            <div
              className={`flex items-center justify-center ${
                isSmallPixelFish
                  ? 'w-11 h-9 sm:w-12 sm:h-10'
                  : 'w-14 h-11 sm:w-16 sm:h-12'
              }`}
            >
              <Component />
            </div>
            <span className="font-bit text-xs sm:text-sm text-text leading-none">
              {isEn ? labelEn : label}
            </span>
          </button>
        );
      })}
    </div>
  );
});

// --- Paleta de Decoración ---
const PaletaDecor = memo(({ onAddItem, isEn }) => {
  const handleAdd = (tipo) => {
    const data = {
      categoria: 'decor',
      tipo,
      x: Math.random() * 78 + 6,
      y: tipo === 'burbuja' ? Math.random() * 10 + 8 : 0,
    };
    if (tipo === 'burbuja') {
      data.duracion = Math.random() * 4 + 5;
      data.delay = Math.random() * 3;
    }
    onAddItem(data);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 p-2.5 sm:p-4 w-full">
      <button
        type="button"
        onClick={() => handleAdd('alga')}
        className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl border-2 border-black/15 dark:border-white/15 bg-background hover:border-accent hover:bg-hoveraccent active:scale-95 transition-all min-h-[104px] sm:min-h-[116px]"
      >
        <div className="w-9 h-14 sm:w-10 sm:h-14 flex items-center justify-center">
          <AlgaPixel variant={0} />
        </div>
        <span className="font-bit text-sm sm:text-base text-green-700 dark:text-green-400">
          {isEn ? 'Seaweed' : 'Alga'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => handleAdd('burbuja')}
        className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl border-2 border-black/15 dark:border-white/15 bg-background hover:border-accent hover:bg-hoveraccent active:scale-95 transition-all min-h-[104px] sm:min-h-[116px]"
      >
        <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center">
          <BurbujaPixel />
        </div>
        <span className="font-bit text-sm sm:text-base text-sky-700 dark:text-sky-300">
          {isEn ? 'Bubble' : 'Burbuja'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => handleAdd('coral')}
        className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl border-2 border-black/15 dark:border-white/15 bg-background hover:border-accent hover:bg-hoveraccent active:scale-95 transition-all min-h-[104px] sm:min-h-[116px]"
      >
        <div className="w-12 h-11 sm:w-14 sm:h-12 flex items-center justify-center">
          <CoralPixel variant={0} />
        </div>
        <span className="font-bit text-sm sm:text-base text-pink-600 dark:text-pink-300">
          {isEn ? 'Coral' : 'Coral'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => handleAdd('cofre')}
        className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl border-2 border-black/15 dark:border-white/15 bg-background hover:border-accent hover:bg-hoveraccent active:scale-95 transition-all min-h-[104px] sm:min-h-[116px]"
      >
        <div className="w-12 h-11 sm:w-14 sm:h-12 flex items-center justify-center">
          <CofrePixel />
        </div>
        <span className="font-bit text-sm sm:text-base text-amber-700 dark:text-amber-300">
          {isEn ? 'Treasure' : 'Cofre'}
        </span>
      </button>
    </div>
  );
});

// --- COMPONENTE PRINCIPAL ---
export default function AcuarioPixel2() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState('peces');
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState('local-guest');
  const [collectionPath, setCollectionPath] = useState('');
  const [feedback, setFeedback] = useState('');

  const feedbackTimerRef = useRef(null);
  const isInteractingRef = useRef(false);

  const loadLocalItems = useCallback(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed.slice(-MAX_VISIBLE_ITEMS));
          return;
        }
      }
    } catch {
      // ignore storage read issues
    }
    setItems(DEFAULT_LOCAL_ITEMS);
  }, []);

  const showFeedback = useCallback((msg) => {
    setFeedback(msg);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setFeedback(''), 1800);
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  // Inicializa Firebase si hay configuración; si no, usa modo local inmediatamente
  useEffect(() => {
    try {
      const firebaseConfig = {
        apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
        authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
        storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.REACT_APP_FIREBASE_APP_ID,
        measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
      };

      if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        loadLocalItems();
        return;
      }

      const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      const dbInstance = getFirestore(app);
      const auth = getAuth(app);
      const appIdValue = firebaseConfig.appId || 'default-app-id';

      setDb(dbInstance);
      setCollectionPath(`/artifacts/${appIdValue}/public/data/acuario-v2`);

      const unsubAuth = onAuthStateChanged(auth, (u) => {
        if (u) setUserId(u.uid);
        else signInAnonymously(auth).catch(() => {});
      });

      return () => unsubAuth();
    } catch (e) {
      console.error(e);
      loadLocalItems();
    }
  }, [loadLocalItems]);

  // Suscripción en tiempo real a Firestore (con fallback si hay error de permisos/red)
  useEffect(() => {
    if (!db || !collectionPath) return;
    const unsub = onSnapshot(
      query(collection(db, collectionPath)),
      (snap) => {
        const loaded = [];
        snap.forEach((d) => loaded.push({ id: d.id, ...d.data() }));
        loaded.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
        setItems(loaded.slice(-MAX_VISIBLE_ITEMS));
      },
      () => {
        setDb(null);
        loadLocalItems();
      }
    );
    return () => unsub();
  }, [db, collectionPath, loadLocalItems]);

  // Limpieza semanal en Firestore
  const limpiarElementosAntiguos = useCallback(async () => {
    if (!db || !collectionPath) return;
    const cleanIntervalMs = 7 * 24 * 60 * 60 * 1000;
    const lastCleanKey = 'lastClean_Weekly';
    const ultimaLimpieza = localStorage.getItem(lastCleanKey);
    const haceLimiteTiempo = new Date(Date.now() - cleanIntervalMs);

    if (ultimaLimpieza && new Date(ultimaLimpieza) > haceLimiteTiempo) return;

    try {
      const targets = [
        {
          categoria: 'pez',
          tipos: ['morado', 'amarillo', 'rojo', 'azul', 'verde', 'tortuga', 'goldfish', 'pececillo'],
          minToKeep: 2,
        },
        { categoria: 'decor', tipos: ['burbuja'], minToKeep: 10 },
        { categoria: 'decor', tipos: ['alga'], minToKeep: 10 },
        { categoria: 'decor', tipos: ['coral', 'cofre'], minToKeep: 8 },
      ];

      const snapshot = await getDocs(query(collection(db, collectionPath)));
      const allItems = snapshot.docs.map((d) => ({ id: d.id, data: d.data() }));

      for (const target of targets) {
        const filteredItems = allItems
          .filter(
            (item) =>
              item.data.categoria === target.categoria && target.tipos.includes(item.data.tipo)
          )
          .sort((a, b) => new Date(b.data.createdAt || 0) - new Date(a.data.createdAt || 0));

        if (filteredItems.length > target.minToKeep) {
          const docsToDelete = filteredItems.slice(target.minToKeep);
          await Promise.all(
            docsToDelete.map((d) => deleteDoc(doc(db, collectionPath, d.id)))
          );
        }
      }

      localStorage.setItem(lastCleanKey, new Date().toISOString());
    } catch (error) {
      console.error('Error al limpiar elementos del acuario:', error);
    }
  }, [db, collectionPath]);

  useEffect(() => {
    if (db && collectionPath) {
      limpiarElementosAntiguos();
    }
  }, [db, collectionPath, limpiarElementosAntiguos]);

  // Añadir elemento (Firestore si está disponible, o localStorage instantáneo)
  const handleAddItem = useCallback(
    async (itemData) => {
      const payload = {
        ...itemData,
        createdAt: new Date().toISOString(),
        ownerId: userId,
      };

      const decorFeedback = isEn
        ? {
            alga: 'Seaweed planted!',
            burbuja: 'Bubble added!',
            coral: 'Coral added!',
            cofre: 'Treasure placed!',
          }
        : {
            alga: '¡Alga plantada!',
            burbuja: '¡Burbuja añadida!',
            coral: '¡Coral añadido!',
            cofre: '¡Cofre colocado!',
          };

      const labelMap = isEn
        ? {
            pez: 'Fish added!',
            'pez-dibujado': 'Your fish is now swimming!',
            decor: decorFeedback[itemData.tipo] || 'Decor added!',
          }
        : {
            pez: '¡Pez añadido!',
            'pez-dibujado': '¡Tu pez ya está nadando!',
            decor: decorFeedback[itemData.tipo] || '¡Decoración añadida!',
          };

      if (db && collectionPath) {
        try {
          await Promise.race([
            addDoc(collection(db, collectionPath), payload),
            new Promise((_, reject) =>
              setTimeout(() => reject(new Error('Firestore write timeout')), 2500)
            ),
          ]);
          showFeedback(labelMap[itemData.categoria] || (isEn ? 'Added!' : '¡Añadido!'));
          return;
        } catch (err) {
          console.error('Firestore write fallback to local:', err);
        }
      }

      const localItem = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...payload,
      };
      setItems((prev) => {
        const next = [...prev, localItem].slice(-MAX_VISIBLE_ITEMS);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore quota errors
        }
        return next;
      });
      showFeedback(labelMap[itemData.categoria] || (isEn ? 'Added!' : '¡Añadido!'));
    },
    [db, collectionPath, userId, showFeedback, isEn]
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-0 sm:px-2">
      <EstilosAcuario />

      {/* Cabecera compacta visible en móvil y desktop */}
      <div className="flex items-end justify-between gap-2 sm:gap-3 px-1.5 sm:px-2 mb-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3 pb-1 min-w-0">
          <p className="text-sm sm:text-xl font-bold font-bit text-text leading-tight">
            {isEn ? (
              <>Bored? Add something to the <strong>aquarium</strong>:</>
            ) : (
              <>Si te aburres, colabora en el <strong>acuario</strong>:</>
            )}
          </p>
          {feedback && (
            <span className="text-xs sm:text-sm font-bit text-primary font-bold">
              {feedback}
            </span>
          )}
        </div>
        <img
          src={Gato}
          alt={isEn ? 'Pixel art cat watching the aquarium' : 'Gato pixel art mirando el acuario'}
          className="h-11 sm:h-16 w-auto object-contain shrink-0 drop-shadow-md pointer-events-none select-none"
        />
      </div>

      {/* Tarjeta principal del Acuario */}
      <div className="w-full rounded-2xl overflow-hidden border-2 border-accent bg-background shadow-md">
        {/* TANQUE DE AGUA (bucle RAF centralizado y throttled) */}
        <AquariumTank items={items} isInteractingRef={isInteractingRef} />

        {/* PANEL DE CONTROLES */}
        <div className="w-full bg-background border-t-2 border-accent">
          {/* Pestañas */}
          <div
            role="tablist"
            aria-label={isEn ? 'Aquarium options' : 'Opciones del acuario'}
            className="grid grid-cols-3 gap-1.5 sm:gap-2 p-2 sm:p-3 bg-black/[0.03] dark:bg-white/[0.04] border-b border-black/10 dark:border-white/10"
          >
            {[
              { id: 'peces', label: isEn ? 'Fish' : 'Peces' },
              { id: 'decor', label: isEn ? 'Decor' : 'Decoración' },
              { id: 'dibujar', label: isEn ? 'Draw' : 'Dibujar' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] px-2 py-2 rounded-xl font-bit text-sm sm:text-lg tracking-wide whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-accent text-[#062016] font-bold shadow-sm'
                      : 'bg-background text-text opacity-85 border border-black/15 dark:border-white/15 hover:border-accent hover:opacity-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Contenido de la pestaña activa */}
          <div className="w-full">
            {activeTab === 'peces' && <PaletaPeces onAddItem={handleAddItem} isEn={isEn} />}
            {activeTab === 'decor' && <PaletaDecor onAddItem={handleAddItem} isEn={isEn} />}
            {activeTab === 'dibujar' && (
              <LienzoDibujo
                onAddItem={handleAddItem}
                isInteractingRef={isInteractingRef}
                isEn={isEn}
              />
            )}
          </div>
        </div>
      </div>

      {/* Crédito */}
      <div className="flex flex-wrap items-center justify-center text-center gap-1 mt-3 px-2 text-sm sm:text-base">
        <p className="text-text opacity-80">{isEn ? 'Inspired by:' : 'Inspirado por:'}</p>
        <a
          href="https://annasgarden.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-text font-bit hover:underline hover:text-accent px-1"
        >
          Anna&apos;s Garden ❀
        </a>
      </div>
    </div>
  );
}