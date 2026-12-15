import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Compass,
  Sun,
  Moon,
  Home,
  Maximize2,
  Layers,
  Sliders,
  Calculator,
  Calendar,
  Check,
  X,
  Play,
  Pause,
  Sparkles,
  Eye,
  ArrowUpRight,
  MapPin,
  Ruler,
  ShieldCheck,
  Building2,
  IndianRupee,
  DollarSign,
  ChevronRight,
  RefreshCw,
  HelpCircle,
  Download,
} from 'lucide-react';

// ============================================================================
// 1. CURATED ARCHITECTURAL RESIDENCES & SPATIAL FLOORPLAN BLUEPRINTS
// ============================================================================
const SQFT_TO_SQM = 0.092903;
const FT_TO_M = 0.3048;
const USD_TO_INR = 84.2;

const ORIENTATIONS = [
  { id: 'North', label: 'North-Facing', angleDeg: 0, solarBias: 0.92 },
  { id: 'East', label: 'East-Facing', angleDeg: 90, solarBias: 1.04 },
  { id: 'South', label: 'South-Facing', angleDeg: 180, solarBias: 1.12 },
  { id: 'West', label: 'West-Facing', angleDeg: 270, solarBias: 0.98 },
];

const FINISH_CATALOG = {
  flooring: [
    {
      id: 'travertine',
      name: 'Italian Honed Travertine',
      origin: 'Tivoli, Italy',
      price: 0,
      leedBonus: 3,
      swatchDark: '#D8CFC0',
      swatchLight: '#E8E0D2',
      patternTone: 'rgba(226, 199, 153, 0.14)',
      strokeTone: 'rgba(226, 199, 153, 0.32)',
      description:
        'Vein-cut Roman travertine slabs with zero-VOC matte mineral sealer.',
    },
    {
      id: 'smoked-oak',
      name: 'Smoked European Oak',
      origin: 'Black Forest, Germany',
      price: 28000,
      leedBonus: 4,
      swatchDark: '#7C583C',
      swatchLight: '#8E6747',
      patternTone: 'rgba(168, 118, 76, 0.20)',
      strokeTone: 'rgba(196, 146, 98, 0.38)',
      description:
        'FSC-certified wide-plank fumed white oak with brushed natural oil finish.',
    },
    {
      id: 'micro-cement',
      name: 'Micro-Cement Concrete',
      origin: 'Zurich, Switzerland',
      price: 18500,
      leedBonus: 2,
      swatchDark: '#6B7280',
      swatchLight: '#9CA3AF',
      patternTone: 'rgba(148, 163, 184, 0.15)',
      strokeTone: 'rgba(148, 163, 184, 0.32)',
      description:
        'Seamless architectural mineral micro-topping with radiant hydronic heating.',
    },
    {
      id: 'burmese-teak',
      name: 'Burmese Reclaimed Teak',
      origin: 'Chiang Mai Heritage',
      price: 42000,
      leedBonus: 6,
      swatchDark: '#9A6336',
      swatchLight: '#B07442',
      patternTone: 'rgba(194, 128, 68, 0.22)',
      strokeTone: 'rgba(226, 162, 96, 0.42)',
      description:
        'Reclaimed architectural heartwood teak milled with precision shadow gaps.',
    },
  ],
  stone: [
    {
      id: 'calacatta',
      name: 'Calacatta Viola Marble',
      origin: 'Carrara, Italy',
      price: 0,
      leedBonus: 1,
      swatch: '#EDE7E3',
      vein: '#6D3B47',
      description:
        'Book-matched monolithic waterfall islands and spa vanity slabs.',
    },
    {
      id: 'basalt',
      name: 'Brushed Basalt',
      origin: 'Auvergne, France',
      price: 14000,
      leedBonus: 3,
      swatch: '#2D323B',
      vein: '#525A68',
      description:
        'Honed volcanic basalt stone with satin thermal-flamed texture.',
    },
    {
      id: 'limestone',
      name: 'Warm Limestone',
      origin: 'Cotswolds, UK',
      price: 9500,
      leedBonus: 3,
      swatch: '#DFD6C5',
      vein: '#B5A892',
      description:
        'Fossil-flecked oolitic limestone for kitchens, hearths, and bath wet-rooms.',
    },
  ],
  glazing: [
    {
      id: 'solar-low-e',
      name: 'Triple-Pane Solar Low-E',
      origin: 'Saint-Gobain Architectural',
      price: 0,
      leedBonus: 3,
      tintFactor: 0.78,
      glassColor: '#38BDF8',
      description:
        'Argon-filled triple glazing with 0.19 U-value thermal insulation.',
    },
    {
      id: 'bronze-tint',
      name: 'Acoustic Bronze Tint',
      origin: 'Schüco Panorama Series',
      price: 22000,
      leedBonus: 4,
      tintFactor: 0.65,
      glassColor: '#E2C799',
      description:
        '46dB acoustic laminated solar-control bronze glass with slim mullions.',
    },
    {
      id: 'ultra-clear',
      name: 'Ultra-Clear Frameless',
      origin: 'Vitro Starphire Low-Iron',
      price: 34000,
      leedBonus: 5,
      tintFactor: 0.92,
      glassColor: '#7DD3FC',
      description:
        'Motorized floor-to-ceiling low-iron glass walls with flush recessed tracks.',
    },
  ],
  mood: [
    {
      id: 'morning-linen',
      name: 'Morning Linen',
      price: 0,
      leedBonus: 1,
      accentHex: '#E2C799',
      glowRgba: 'rgba(226, 199, 153, 0.16)',
      description:
        'Soft lime-wash plaster walls, brushed nickel hardware, and 3000K cove lighting.',
    },
    {
      id: 'arch-gallery',
      name: 'Architectural Gallery',
      price: 12000,
      leedBonus: 2,
      accentHex: '#38BDF8',
      glowRgba: 'rgba(56, 189, 248, 0.16)',
      description:
        'Museum-grade crisp plaster reveals, recessed trimless spots, and blackened steel.',
    },
    {
      id: 'evening-brass',
      name: 'Warm Evening Brass',
      price: 16500,
      leedBonus: 2,
      accentHex: '#F59E0B',
      glowRgba: 'rgba(245, 158, 11, 0.18)',
      description:
        'Unlacquered champagne brass fixtures, smoked walnut millwork, and 2400K ambiance.',
    },
  ],
};

const RESIDENCES = [
  {
    id: 'res-malibu',
    label: '01. The Cliffside Glass Villa',
    location: 'Malibu, CA',
    architect: 'Elena Vance, FAIA',
    totalSqft: 4250,
    bedsBaths: '4 Bed / 4.5 Bath',
    basePrice: 3850000,
    baseLeed: 86,
    overallWidthFt: 82,
    overallDepthFt: 52,
    defaultOrientation: 'South',
    defaultTime: 13.5,
    rentalNightlyUsd: 2650,
    annualAppreciationPct: 6.4,
    summary:
      'Cantilevered coastal glass pavilion engineered for uninterrupted Pacific horizon views and passive solar gain.',
    footprint: { x: 155, y: 120, w: 510, h: 310 },
    glassWalls: [
      { x1: 155, y1: 120, x2: 665, y2: 120 },
      { x1: 295, y1: 195, x2: 525, y2: 195 },
      { x1: 665, y1: 195, x2: 665, y2: 310 },
    ],
    doorSwings: [
      { cx: 295, cy: 260, r: 22, startAngle: 0, endAngle: 90 },
      { cx: 525, cy: 250, r: 22, startAngle: 90, endAngle: 180 },
      { cx: 350, cy: 365, r: 20, startAngle: 180, endAngle: 270 },
      { cx: 460, cy: 365, r: 20, startAngle: 270, endAngle: 360 },
    ],
    rooms: [
      {
        id: 'living',
        name: 'Grand Living Pavilion',
        x: 295,
        y: 195,
        w: 230,
        h: 130,
        sqft: 1240,
        widthFt: 34,
        depthFt: 24,
        ceilingFt: 14.5,
        baseDaylight: 94,
        acoustic: 'STC 58 Studio-Grade',
        solarSide: 'South',
        isExteriorDeck: false,
        furnitureType: 'living-ocean',
      },
      {
        id: 'kitchen',
        name: "Chef's Island Kitchen",
        x: 525,
        y: 195,
        w: 140,
        h: 115,
        sqft: 680,
        widthFt: 22,
        depthFt: 18,
        ceilingFt: 12.0,
        baseDaylight: 88,
        acoustic: 'STC 54 Acoustic',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'kitchen-island',
      },
      {
        id: 'master',
        name: 'Primary Master Suite',
        x: 155,
        y: 195,
        w: 140,
        h: 140,
        sqft: 840,
        widthFt: 24,
        depthFt: 20,
        ceilingFt: 12.5,
        baseDaylight: 91,
        acoustic: 'STC 62 Sanctuary',
        solarSide: 'West',
        isExteriorDeck: false,
        furnitureType: 'master-king',
      },
      {
        id: 'deck',
        name: 'Infinity Deck & Pool',
        x: 155,
        y: 120,
        w: 510,
        h: 75,
        sqft: 720,
        widthFt: 68,
        depthFt: 12,
        ceilingFt: 0,
        baseDaylight: 99,
        acoustic: 'Open Coastal Breeze',
        solarSide: 'South',
        isExteriorDeck: true,
        furnitureType: 'pool-linear',
      },
      {
        id: 'library',
        name: 'Private Library / Study',
        x: 155,
        y: 335,
        w: 195,
        h: 95,
        sqft: 360,
        widthFt: 18,
        depthFt: 14,
        ceilingFt: 11.0,
        baseDaylight: 79,
        acoustic: 'STC 64 Whisper-Quiet',
        solarSide: 'North',
        isExteriorDeck: false,
        furnitureType: 'library-study',
      },
      {
        id: 'guest',
        name: 'Guest Wing',
        x: 460,
        y: 310,
        w: 205,
        h: 120,
        sqft: 410,
        widthFt: 21,
        depthFt: 16,
        ceilingFt: 11.0,
        baseDaylight: 84,
        acoustic: 'STC 56 Quiet',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'guest-twin',
      },
    ],
  },
  {
    id: 'res-kyoto',
    label: '02. Kyoto Cedar Courtyard House',
    location: 'Kyoto, Japan',
    architect: 'Kenji Takahashi, JIA',
    totalSqft: 2980,
    bedsBaths: '3 Bed / 3 Bath',
    basePrice: 2420000,
    baseLeed: 89,
    overallWidthFt: 68,
    overallDepthFt: 48,
    defaultOrientation: 'East',
    defaultTime: 10.5,
    rentalNightlyUsd: 1850,
    annualAppreciationPct: 5.8,
    summary:
      'Hinoki cedar post-and-beam residence wrapped around an internal Tsubo-niwa reflection pool and engawa gallery.',
    footprint: { x: 170, y: 125, w: 480, h: 300 },
    glassWalls: [
      { x1: 325, y1: 205, x2: 495, y2: 205 },
      { x1: 325, y1: 335, x2: 495, y2: 335 },
      { x1: 325, y1: 205, x2: 325, y2: 335 },
      { x1: 495, y1: 205, x2: 495, y2: 335 },
    ],
    doorSwings: [
      { cx: 280, cy: 205, r: 20, startAngle: 0, endAngle: 90 },
      { cx: 530, cy: 205, r: 20, startAngle: 90, endAngle: 180 },
      { cx: 410, cy: 365, r: 20, startAngle: 270, endAngle: 360 },
    ],
    rooms: [
      {
        id: 'living',
        name: 'Grand Living Pavilion',
        x: 170,
        y: 125,
        w: 480,
        h: 80,
        sqft: 860,
        widthFt: 42,
        depthFt: 16,
        ceilingFt: 13.0,
        baseDaylight: 92,
        acoustic: 'STC 56 Cedar-Baffled',
        solarSide: 'North',
        isExteriorDeck: false,
        furnitureType: 'living-ocean',
      },
      {
        id: 'deck',
        name: 'Infinity Deck & Pool',
        x: 325,
        y: 205,
        w: 170,
        h: 130,
        sqft: 480,
        widthFt: 22,
        depthFt: 18,
        ceilingFt: 0,
        baseDaylight: 97,
        acoustic: 'Tranquil Water Courtyard',
        solarSide: 'South',
        isExteriorDeck: true,
        furnitureType: 'pool-courtyard',
      },
      {
        id: 'kitchen',
        name: "Chef's Island Kitchen",
        x: 170,
        y: 205,
        w: 155,
        h: 130,
        sqft: 440,
        widthFt: 18,
        depthFt: 16,
        ceilingFt: 10.5,
        baseDaylight: 85,
        acoustic: 'STC 54 Acoustic',
        solarSide: 'West',
        isExteriorDeck: false,
        furnitureType: 'kitchen-island',
      },
      {
        id: 'library',
        name: 'Private Library / Study',
        x: 495,
        y: 205,
        w: 155,
        h: 130,
        sqft: 380,
        widthFt: 17,
        depthFt: 15,
        ceilingFt: 10.5,
        baseDaylight: 89,
        acoustic: 'STC 63 Tea-Room Quiet',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'library-study',
      },
      {
        id: 'master',
        name: 'Primary Master Suite',
        x: 170,
        y: 335,
        w: 240,
        h: 90,
        sqft: 460,
        widthFt: 24,
        depthFt: 15,
        ceilingFt: 11.0,
        baseDaylight: 87,
        acoustic: 'STC 60 Sanctuary',
        solarSide: 'South',
        isExteriorDeck: false,
        furnitureType: 'master-king',
      },
      {
        id: 'guest',
        name: 'Guest Wing',
        x: 410,
        y: 335,
        w: 240,
        h: 90,
        sqft: 360,
        widthFt: 22,
        depthFt: 14,
        ceilingFt: 10.5,
        baseDaylight: 83,
        acoustic: 'STC 55 Quiet',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'guest-twin',
      },
    ],
  },
  {
    id: 'res-goa',
    label: '03. Coastal Laterite & Teak Retreat',
    location: 'Assagao, Goa',
    architect: 'Aarav Menon, COA',
    totalSqft: 3640,
    bedsBaths: '4 Bed / 4 Bath',
    basePrice: 1680000,
    baseLeed: 88,
    overallWidthFt: 76,
    overallDepthFt: 50,
    defaultOrientation: 'West',
    defaultTime: 16.5,
    rentalNightlyUsd: 1350,
    annualAppreciationPct: 8.2,
    summary:
      'Monsoon-resilient hand-cut Goan laterite masonry paired with reclaimed Burma teak louvers and a lap pool.',
    footprint: { x: 155, y: 125, w: 510, h: 300 },
    glassWalls: [
      { x1: 530, y1: 125, x2: 530, y2: 425 },
      { x1: 295, y1: 125, x2: 530, y2: 125 },
      { x1: 295, y1: 425, x2: 530, y2: 425 },
    ],
    doorSwings: [
      { cx: 295, cy: 215, r: 22, startAngle: 0, endAngle: 90 },
      { cx: 295, cy: 325, r: 22, startAngle: 270, endAngle: 360 },
      { cx: 410, cy: 275, r: 20, startAngle: 0, endAngle: 90 },
    ],
    rooms: [
      {
        id: 'living',
        name: 'Grand Living Pavilion',
        x: 295,
        y: 125,
        w: 235,
        h: 150,
        sqft: 1020,
        widthFt: 30,
        depthFt: 22,
        ceilingFt: 15.0,
        baseDaylight: 93,
        acoustic: 'STC 55 Cross-Ventilated',
        solarSide: 'North',
        isExteriorDeck: false,
        furnitureType: 'living-ocean',
      },
      {
        id: 'kitchen',
        name: "Chef's Island Kitchen",
        x: 295,
        y: 275,
        w: 235,
        h: 85,
        sqft: 540,
        widthFt: 24,
        depthFt: 15,
        ceilingFt: 12.0,
        baseDaylight: 86,
        acoustic: 'STC 54 Acoustic',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'kitchen-island',
      },
      {
        id: 'master',
        name: 'Primary Master Suite',
        x: 155,
        y: 125,
        w: 140,
        h: 150,
        sqft: 680,
        widthFt: 22,
        depthFt: 19,
        ceilingFt: 12.5,
        baseDaylight: 89,
        acoustic: 'STC 60 Laterite-Shielded',
        solarSide: 'West',
        isExteriorDeck: false,
        furnitureType: 'master-king',
      },
      {
        id: 'deck',
        name: 'Infinity Deck & Pool',
        x: 530,
        y: 125,
        w: 135,
        h: 300,
        sqft: 640,
        widthFt: 48,
        depthFt: 14,
        ceilingFt: 0,
        baseDaylight: 98,
        acoustic: 'Palm Canopy & Pool',
        solarSide: 'East',
        isExteriorDeck: true,
        furnitureType: 'pool-vertical',
      },
      {
        id: 'library',
        name: 'Private Library / Study',
        x: 295,
        y: 360,
        w: 235,
        h: 65,
        sqft: 320,
        widthFt: 20,
        depthFt: 12,
        ceilingFt: 11.0,
        baseDaylight: 84,
        acoustic: 'STC 61 Garden Loggia',
        solarSide: 'South',
        isExteriorDeck: false,
        furnitureType: 'library-study',
      },
      {
        id: 'guest',
        name: 'Guest Wing',
        x: 155,
        y: 275,
        w: 140,
        h: 150,
        sqft: 440,
        widthFt: 20,
        depthFt: 18,
        ceilingFt: 11.5,
        baseDaylight: 82,
        acoustic: 'STC 57 Quiet',
        solarSide: 'West',
        isExteriorDeck: false,
        furnitureType: 'guest-twin',
      },
    ],
  },
  {
    id: 'res-zermatt',
    label: '04. Alpine Timber & Stone Chalet',
    location: 'Zermatt, Switzerland',
    architect: 'Lukas Meyer, SIA',
    totalSqft: 4890,
    bedsBaths: '5 Bed / 5 Bath',
    basePrice: 4490000,
    baseLeed: 91,
    overallWidthFt: 86,
    overallDepthFt: 54,
    defaultOrientation: 'South',
    defaultTime: 12.5,
    rentalNightlyUsd: 3200,
    annualAppreciationPct: 5.9,
    summary:
      'Triple-glazed alpine larch and Valser quartzite chalet featuring a south-facing heated thermal deck overlooking the Matterhorn.',
    footprint: { x: 155, y: 120, w: 510, h: 310 },
    glassWalls: [
      { x1: 155, y1: 355, x2: 665, y2: 355 },
      { x1: 285, y1: 430, x2: 535, y2: 430 },
      { x1: 155, y1: 120, x2: 360, y2: 120 },
    ],
    doorSwings: [
      { cx: 285, cy: 265, r: 22, startAngle: 0, endAngle: 90 },
      { cx: 535, cy: 265, r: 22, startAngle: 90, endAngle: 180 },
      { cx: 360, cy: 195, r: 20, startAngle: 90, endAngle: 180 },
    ],
    rooms: [
      {
        id: 'living',
        name: 'Grand Living Pavilion',
        x: 285,
        y: 195,
        w: 250,
        h: 160,
        sqft: 1460,
        widthFt: 36,
        depthFt: 26,
        ceilingFt: 16.5,
        baseDaylight: 95,
        acoustic: 'STC 61 Triple-Acoustic',
        solarSide: 'South',
        isExteriorDeck: false,
        furnitureType: 'living-ocean',
      },
      {
        id: 'kitchen',
        name: "Chef's Island Kitchen",
        x: 155,
        y: 195,
        w: 130,
        h: 160,
        sqft: 690,
        widthFt: 22,
        depthFt: 19,
        ceilingFt: 12.0,
        baseDaylight: 85,
        acoustic: 'STC 56 Acoustic',
        solarSide: 'West',
        isExteriorDeck: false,
        furnitureType: 'kitchen-island',
      },
      {
        id: 'master',
        name: 'Primary Master Suite',
        x: 155,
        y: 120,
        w: 205,
        h: 75,
        sqft: 820,
        widthFt: 26,
        depthFt: 18,
        ceilingFt: 12.0,
        baseDaylight: 88,
        acoustic: 'STC 64 Alpine Sanctuary',
        solarSide: 'North',
        isExteriorDeck: false,
        furnitureType: 'master-king',
      },
      {
        id: 'library',
        name: 'Private Library / Study',
        x: 360,
        y: 120,
        w: 305,
        h: 75,
        sqft: 540,
        widthFt: 24,
        depthFt: 14,
        ceilingFt: 11.5,
        baseDaylight: 86,
        acoustic: 'STC 65 Timber-Lined',
        solarSide: 'North',
        isExteriorDeck: false,
        furnitureType: 'library-study',
      },
      {
        id: 'guest',
        name: 'Guest Wing',
        x: 535,
        y: 195,
        w: 130,
        h: 160,
        sqft: 640,
        widthFt: 22,
        depthFt: 18,
        ceilingFt: 11.5,
        baseDaylight: 87,
        acoustic: 'STC 58 Quiet',
        solarSide: 'East',
        isExteriorDeck: false,
        furnitureType: 'guest-twin',
      },
      {
        id: 'deck',
        name: 'Infinity Deck & Pool',
        x: 155,
        y: 355,
        w: 510,
        h: 75,
        sqft: 740,
        widthFt: 72,
        depthFt: 12,
        ceilingFt: 0,
        baseDaylight: 99,
        acoustic: 'Matterhorn Panorama',
        solarSide: 'South',
        isExteriorDeck: true,
        furnitureType: 'pool-linear',
      },
    ],
  },
];

// ============================================================================
// 2. SPATIAL FORMATTING & SOLAR SIMULATION UTILITIES
// ============================================================================
function formatClockTime(decimalHour) {
  const hrs24 = Math.floor(decimalHour);
  const mins = Math.round((decimalHour - hrs24) * 60);
  const suffix = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${hrs12}:${String(mins).padStart(2, '0')} ${suffix}`;
}

function formatLinearDim(ftVal, unit) {
  if (unit === 'sqm') {
    return `${(ftVal * FT_TO_M).toFixed(1)} m`;
  }
  return `${ftVal}'0"`;
}

function formatArea(sqftVal, unit) {
  if (unit === 'sqm') {
    return `${Math.round(sqftVal * SQFT_TO_SQM).toLocaleString()} m²`;
  }
  return `${Math.round(sqftVal).toLocaleString()} sq.ft`;
}

function formatMoney(usdVal, currency = 'USD') {
  if (currency === 'INR') {
    const inr = usdVal * USD_TO_INR;
    if (inr >= 10_000_000) {
      return `₹${(inr / 10_000_000).toFixed(2)} Cr`;
    }
    return `₹${Math.round(inr).toLocaleString('en-IN')}`;
  }
  return `$${Math.round(usdVal).toLocaleString('en-US')}`;
}

function computeSolarMetrics(timeHour, orientationId, glazingItem) {
  // Normalized progress t in [0..1] from 6:00 AM (6.0) to 8:00 PM (20.0)
  const t = Math.max(0, Math.min(1, (timeHour - 6.0) / 14.0));
  const orientMeta =
    ORIENTATIONS.find((o) => o.id === orientationId) || ORIENTATIONS[2];

  // Solar azimuth sweeps from ~72° ENE at 6:00 AM through 180° S at 1:00 PM to ~288° WNW at 8:00 PM
  const azimuthDeg = Math.round(72 + t * 216);
  const compassDirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const dirLabel = compassDirs[Math.round(azimuthDeg / 45) % 8];

  // Elevation curve peaks around 1:00 PM (t = 0.5)
  const elevationFactor = Math.sin(t * Math.PI);
  const naturalLux = Math.round(
    (220 + elevationFactor * 1460) * orientMeta.solarBias * glazingItem.tintFactor
  );
  const thermalGainPct = Math.min(
    98,
    Math.max(54, Math.round(64 + elevationFactor * 28 * orientMeta.solarBias))
  );
  const glazingTintPct = Math.min(
    85,
    Math.max(10, Math.round(12 + elevationFactor * 54))
  );

  // Orbit position around the blueprint center (410, 278)
  const orbitAngleRad = Math.PI * (1.08 - t * 1.16);
  const rx = 348;
  const ry = 212;
  const sunX = 410 + rx * Math.cos(orbitAngleRad);
  const sunY = 278 - ry * Math.sin(orbitAngleRad);

  // Beam vector pointing from sun toward residence center (410, 275)
  const dx = 410 - sunX;
  const dy = 275 - sunY;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  let activeSolarSide = 'South';
  if (t < 0.32) activeSolarSide = 'East';
  else if (t > 0.68) activeSolarSide = 'West';
  else activeSolarSide = orientationId === 'North' ? 'North' : 'South';

  return {
    t,
    azimuthDeg,
    dirLabel,
    elevationFactor,
    naturalLux,
    thermalGainPct,
    glazingTintPct,
    sunX,
    sunY,
    ux,
    uy,
    activeSolarSide,
  };
}

// ============================================================================
// 3. ARCHITECTURAL FURNITURE SILHOUETTE RENDERER (SVG PLAN-VIEW)
// ============================================================================
function RoomFurnitureLayer({ room, strokeColor, accentColor, stoneColor }) {
  const { x, y, w, h, furnitureType } = room;
  const cx = x + w / 2;
  const cy = y + h / 2;

  if (furnitureType === 'pool-linear') {
    const poolW = Math.min(w - 90, 320);
    const poolH = Math.max(28, h - 28);
    const px = cx - poolW / 2;
    const py = cy - poolH / 2;
    return (
      <g pointerEvents="none" opacity="0.88">
        <rect
          x={px}
          y={py}
          width={poolW}
          height={poolH}
          rx={4}
          fill="rgba(56, 189, 248, 0.16)"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <path
          d={`M ${px + 18} ${py + poolH * 0.38} Q ${px + poolW * 0.25} ${
            py + poolH * 0.25
          }, ${px + poolW * 0.5} ${py + poolH * 0.38} T ${px + poolW - 18} ${
            py + poolH * 0.38
          }`}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
        {/* Deck Loungers */}
        <rect
          x={px - 34}
          y={py + 4}
          width={22}
          height={10}
          rx={2}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <rect
          x={px - 34}
          y={py + poolH - 14}
          width={22}
          height={10}
          rx={2}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <rect
          x={px + poolW + 12}
          y={py + 4}
          width={22}
          height={10}
          rx={2}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <rect
          x={px + poolW + 12}
          y={py + poolH - 14}
          width={22}
          height={10}
          rx={2}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </g>
    );
  }

  if (furnitureType === 'pool-courtyard') {
    return (
      <g pointerEvents="none" opacity="0.9">
        <rect
          x={x + 18}
          y={y + 18}
          width={w - 36}
          height={h - 36}
          rx={6}
          fill="rgba(56, 189, 248, 0.16)"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <circle
          cx={cx}
          cy={cy}
          r={18}
          fill="none"
          stroke={accentColor}
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx={cx} cy={cy} r={6} fill={accentColor} opacity="0.45" />
      </g>
    );
  }

  if (furnitureType === 'pool-vertical') {
    const poolW = Math.max(42, w - 42);
    const poolH = Math.max(120, h - 56);
    const px = cx - poolW / 2;
    const py = cy - poolH / 2;
    return (
      <g pointerEvents="none" opacity="0.9">
        <rect
          x={px}
          y={py}
          width={poolW}
          height={poolH}
          rx={5}
          fill="rgba(56, 189, 248, 0.16)"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <line
          x1={cx}
          y1={py + 14}
          x2={cx}
          y2={py + poolH - 14}
          stroke="#38BDF8"
          strokeWidth="0.9"
          strokeDasharray="5 5"
        />
      </g>
    );
  }

  if (furnitureType === 'living-ocean') {
    return (
      <g pointerEvents="none" opacity="0.82">
        <rect
          x={cx - 58}
          y={cy - 24}
          width={116}
          height={54}
          rx={3}
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.8"
          strokeDasharray="3 2"
        />
        <path
          d={`M ${cx - 48} ${cy - 16} H ${cx + 38} V ${cy + 18} H ${
            cx + 22
          } V ${cy - 2} H ${cx - 48} Z`}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <rect
          x={cx - 28}
          y={cy + 6}
          width={40}
          height={16}
          rx={2}
          fill={stoneColor}
          fillOpacity="0.28"
          stroke={accentColor}
          strokeWidth="1"
        />
      </g>
    );
  }

  if (furnitureType === 'kitchen-island') {
    const islandW = Math.min(w - 34, 78);
    const islandH = Math.min(h - 42, 30);
    return (
      <g pointerEvents="none" opacity="0.85">
        <rect
          x={cx - islandW / 2}
          y={cy - islandH / 2}
          width={islandW}
          height={islandH}
          rx={3}
          fill={stoneColor}
          fillOpacity="0.34"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <circle
          cx={cx - islandW * 0.22}
          cy={cy}
          r={4}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <rect
          x={cx + islandW * 0.08}
          y={cy - 6}
          width={14}
          height={12}
          rx={1.5}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </g>
    );
  }

  if (furnitureType === 'master-king') {
    return (
      <g pointerEvents="none" opacity="0.84">
        <rect
          x={cx - 26}
          y={cy - 22}
          width={52}
          height={46}
          rx={3}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <rect
          x={cx - 21}
          y={cy - 18}
          width={18}
          height={9}
          rx={1.5}
          fill="none"
          stroke={accentColor}
          strokeWidth="1"
        />
        <rect
          x={cx + 3}
          y={cy - 18}
          width={18}
          height={9}
          rx={1.5}
          fill="none"
          stroke={accentColor}
          strokeWidth="1"
        />
        <rect
          x={cx - 38}
          y={cy - 20}
          width={9}
          height={10}
          rx={1}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <rect
          x={cx + 29}
          y={cy - 20}
          width={9}
          height={10}
          rx={1}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </g>
    );
  }

  if (furnitureType === 'library-study') {
    return (
      <g pointerEvents="none" opacity="0.82">
        <rect
          x={cx - 28}
          y={cy - 10}
          width={56}
          height={18}
          rx={2}
          fill="none"
          stroke={accentColor}
          strokeWidth="1.1"
        />
        <circle
          cx={cx}
          cy={cy + 15}
          r={6}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </g>
    );
  }

  return (
    <g pointerEvents="none" opacity="0.82">
      <rect
        x={cx - 32}
        y={cy - 16}
        width={26}
        height={34}
        rx={2}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <rect
        x={cx + 6}
        y={cy - 16}
        width={26}
        height={34}
        rx={2}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
    </g>
  );
}

// ============================================================================
// 4. MAIN APPLICATION COMPONENT — ARCHVISTA STUDIO
// ============================================================================
export default function App() {
  // Persistent Theme ('dark' Warm Architectural Obsidian default, 'light' Architectural Blueprint)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('archvista_theme_v1');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('archvista_theme_v1', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  // Persistent Selected Residence ID
  const [selectedResId, setSelectedResId] = useState(() => {
    try {
      return localStorage.getItem('archvista_res_v1') || RESIDENCES[0].id;
    } catch {
      return RESIDENCES[0].id;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('archvista_res_v1', selectedResId);
    } catch {
      // Ignore
    }
  }, [selectedResId]);

  const residence = useMemo(
    () => RESIDENCES.find((r) => r.id === selectedResId) || RESIDENCES[0],
    [selectedResId]
  );

  // Persistent Spatial Unit Preference ('sqft' | 'sqm')
  const [unit, setUnit] = useState(() => {
    try {
      const saved = localStorage.getItem('archvista_unit_v1');
      return saved === 'sqm' ? 'sqm' : 'sqft';
    } catch {
      return 'sqft';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('archvista_unit_v1', unit);
    } catch {
      // Ignore
    }
  }, [unit]);

  // Persistent Interior Material & Finish Selections
  const [finishes, setFinishes] = useState(() => {
    try {
      const raw = localStorage.getItem('archvista_finishes_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.flooring && parsed.stone && parsed.glazing && parsed.mood) {
          return parsed;
        }
      }
    } catch {
      // Ignore
    }
    return {
      flooring: 'travertine',
      stone: 'calacatta',
      glazing: 'solar-low-e',
      mood: 'morning-linen',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('archvista_finishes_v1', JSON.stringify(finishes));
    } catch {
      // Ignore
    }
  }, [finishes]);

  // Workspace Sub-Views ('spatial' | 'materials' | 'finance')
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState('spatial');
  const [displayCurrency, setDisplayCurrency] = useState('USD'); // 'USD' | 'INR'

  // Floorplan & Room Inspector State
  const [selectedRoomId, setSelectedRoomId] = useState('living');
  const [showFurniture, setShowFurniture] = useState(true);
  const [expandedBlueprint, setExpandedBlueprint] = useState(false);

  // Sun-Path & Daylight Orientation Simulator State
  const [timeOfDay, setTimeOfDay] = useState(residence.defaultTime);
  const [orientation, setOrientation] = useState(residence.defaultOrientation);
  const [autoPlaySun, setAutoPlaySun] = useState(false);

  // Sync defaults cleanly when switching between the 4 residences
  const handleSelectResidence = (nextId) => {
    const nextRes = RESIDENCES.find((r) => r.id === nextId);
    if (!nextRes) return;
    setSelectedResId(nextRes.id);
    setSelectedRoomId(nextRes.rooms[0]?.id || 'living');
    setTimeOfDay(nextRes.defaultTime);
    setOrientation(nextRes.defaultOrientation);
  };

  // Auto-Play Sun Cycle Loop (6:00 AM -> 8:00 PM)
  useEffect(() => {
    if (!autoPlaySun) return;
    const timer = setInterval(() => {
      setTimeOfDay((prev) => {
        const next = prev + 0.15;
        return next > 20.0 ? 6.0 : Number(next.toFixed(2));
      });
    }, 90);
    return () => clearInterval(timer);
  }, [autoPlaySun]);

  // Mortgage / EMI & Investment ROI Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [interestRate, setInterestRate] = useState(6.2);
  const [loanTenureYears, setLoanTenureYears] = useState(25);
  const [rentalOccupancyPct, setRentalOccupancyPct] = useState(68);

  // Private Architect Walkthrough Modal & Quick Guide Modal
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [walkthroughMode, setWalkthroughMode] = useState('In-Person Site Visit');
  const [walkthroughDate, setWalkthroughDate] = useState('2026-12-22');
  const [walkthroughSlot, setWalkthroughSlot] = useState(
    '10:30 AM Golden Morning'
  );
  const [visitorName, setVisitorName] = useState('Aarav Kapoor');
  const [visitorEmail, setVisitorEmail] = useState('aarav@ateliercapital.io');
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const [guideOpen, setGuideOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  const notify = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  // ==========================================================================
  // 5. DERIVED ARCHITECTURAL, SOLAR, COST & MORTGAGE CALCULATIONS
  // ==========================================================================
  const selectedFlooring = useMemo(
    () =>
      FINISH_CATALOG.flooring.find((f) => f.id === finishes.flooring) ||
      FINISH_CATALOG.flooring[0],
    [finishes.flooring]
  );

  const selectedStone = useMemo(
    () =>
      FINISH_CATALOG.stone.find((s) => s.id === finishes.stone) ||
      FINISH_CATALOG.stone[0],
    [finishes.stone]
  );

  const selectedGlazing = useMemo(
    () =>
      FINISH_CATALOG.glazing.find((g) => g.id === finishes.glazing) ||
      FINISH_CATALOG.glazing[0],
    [finishes.glazing]
  );

  const selectedMood = useMemo(
    () =>
      FINISH_CATALOG.mood.find((m) => m.id === finishes.mood) ||
      FINISH_CATALOG.mood[0],
    [finishes.mood]
  );

  const buildEconomics = useMemo(() => {
    const upgradesTotal =
      selectedFlooring.price +
      selectedStone.price +
      selectedGlazing.price +
      selectedMood.price;
    const totalPrice = residence.basePrice + upgradesTotal;
    const pricePerSqft = Math.round(totalPrice / residence.totalSqft);
    const pricePerSqm = Math.round(
      totalPrice / (residence.totalSqft * SQFT_TO_SQM)
    );
    const leedScore = Math.min(
      99,
      residence.baseLeed +
        selectedFlooring.leedBonus +
        selectedStone.leedBonus +
        selectedGlazing.leedBonus +
        selectedMood.leedBonus
    );
    const leedRating = leedScore >= 92 ? 'A+ Platinum' : 'A Gold';

    return {
      upgradesTotal,
      totalPrice,
      pricePerSqft,
      pricePerSqm,
      leedScore,
      leedRating,
    };
  }, [
    residence,
    selectedFlooring,
    selectedStone,
    selectedGlazing,
    selectedMood,
  ]);

  const solar = useMemo(
    () => computeSolarMetrics(timeOfDay, orientation, selectedGlazing),
    [timeOfDay, orientation, selectedGlazing]
  );

  const activeRoom = useMemo(
    () =>
      residence.rooms.find((r) => r.id === selectedRoomId) ||
      residence.rooms[0],
    [residence, selectedRoomId]
  );

  const activeRoomLiveDaylight = useMemo(() => {
    if (!activeRoom) return 90;
    const sideMatch = activeRoom.solarSide === solar.activeSolarSide ? 6 : -3;
    const sunLift = Math.round((solar.elevationFactor - 0.5) * 10);
    return Math.min(
      99,
      Math.max(64, activeRoom.baseDaylight + sideMatch + sunLift)
    );
  }, [activeRoom, solar]);

  // Mortgage / EMI & Investment ROI Calculations
  const financeMetrics = useMemo(() => {
    const P = buildEconomics.totalPrice * (1 - downPaymentPct / 100);
    const r = interestRate / 100 / 12;
    const n = loanTenureYears * 12;
    const monthlyEmi =
      r === 0
        ? P / n
        : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const occupiedNights = Math.round(365 * (rentalOccupancyPct / 100));
    const grossAnnualRental = occupiedNights * residence.rentalNightlyUsd;
    const netAnnualRental = grossAnnualRental * 0.78;
    const annualRentalYieldPct = Number(
      ((netAnnualRental / buildEconomics.totalPrice) * 100).toFixed(2)
    );

    const growthRate = residence.annualAppreciationPct / 100;
    const projection5Yr = Array.from({ length: 5 }).map((_, idx) => {
      const yr = idx + 1;
      const propertyVal = Math.round(
        buildEconomics.totalPrice * Math.pow(1 + growthRate, yr)
      );
      const cumulativeNetRent = Math.round(netAnnualRental * yr);
      return {
        year: `Year ${yr}`,
        propertyVal,
        cumulativeNetRent,
        totalWealth: propertyVal + cumulativeNetRent,
      };
    });

    return {
      loanPrincipal: Math.round(P),
      downPaymentAmount: Math.round(
        buildEconomics.totalPrice * (downPaymentPct / 100)
      ),
      monthlyEmi: Math.round(monthlyEmi),
      netAnnualRental: Math.round(netAnnualRental),
      annualRentalYieldPct,
      valueYear5: projection5Yr[4].propertyVal,
      fiveYearGain: projection5Yr[4].propertyVal - buildEconomics.totalPrice,
      projection5Yr,
    };
  }, [
    buildEconomics.totalPrice,
    downPaymentPct,
    interestRate,
    loanTenureYears,
    rentalOccupancyPct,
    residence,
  ]);

  const handleExportSpecSheet = () => {
    const spec = {
      studio: 'ArchVista Studio — Spatial & Architectural Configurator',
      residence: residence.label,
      location: residence.location,
      architect: residence.architect,
      area: `${residence.totalSqft} sq.ft (${Math.round(
        residence.totalSqft * SQFT_TO_SQM
      )} m²)`,
      orientation,
      simulated_solar_time: formatClockTime(timeOfDay),
      finishes: {
        flooring: selectedFlooring.name,
        stone: selectedStone.name,
        glazing: selectedGlazing.name,
        mood: selectedMood.name,
      },
      configured_price_usd: buildEconomics.totalPrice,
      leed_rating: `${buildEconomics.leedRating} (${buildEconomics.leedScore}/100)`,
      exported_at: new Date().toISOString(),
    };
    navigator.clipboard?.writeText(JSON.stringify(spec, null, 2));
    notify('Architectural Specification JSON copied to clipboard.');
  };

  // ==========================================================================
  // 6. THEME TOKENS (WARM OBSIDIAN DARK VS. ARCHITECTURAL BLUEPRINT LIGHT)
  // ==========================================================================
  const isDark = theme === 'dark';

  const ui = isDark
    ? {
        page: 'bg-[#0B0D10] text-[#F3EFEA]',
        header: 'bg-[#0E1116]/95 border-[#262A34] backdrop-blur-md',
        card: 'bg-[#13161C] border-[#262A34] shadow-[0_14px_36px_rgba(0,0,0,0.45)]',
        subCard: 'bg-[#181C24] border-[#2C313D]',
        muted: 'text-[#9CA3AF]',
        brassText: 'text-[#E2C799]',
        brassBorder: 'border-[#E2C799]/50',
        brassBg: 'bg-[#E2C799] text-[#0B0D10]',
        input:
          'bg-[#0B0D10] border-[#2F3542] text-[#F3EFEA] placeholder-[#6B7280]',
        hover: 'hover:bg-[#1D222C]',
        blueprintBg: '#0E1117',
        blueprintGrid: 'rgba(226, 199, 153, 0.06)',
        wallStroke: '#E2C799',
        partitionStroke: '#94A3B8',
      }
    : {
        page: 'bg-[#F7F5F0] text-[#1C1917]',
        header: 'bg-[#FBF9F5]/95 border-[#DCD6C8] backdrop-blur-md',
        card: 'bg-white border-[#DCD6C8] shadow-[0_12px_30px_rgba(28,25,23,0.06)]',
        subCard: 'bg-[#F4F1EA] border-[#DCD6C8]',
        muted: 'text-[#57534E]',
        brassText: 'text-[#8C6226]',
        brassBorder: 'border-[#8C6226]/50',
        brassBg: 'bg-[#8C6226] text-white',
        input:
          'bg-white border-[#CFC7B6] text-[#1C1917] placeholder-[#78716C]',
        hover: 'hover:bg-[#EFECE4]',
        blueprintBg: '#FAF8F3',
        blueprintGrid: 'rgba(2, 132, 199, 0.08)',
        wallStroke: '#1E293B',
        partitionStroke: '#475569',
      };

  const activeOrientationObj =
    ORIENTATIONS.find((o) => o.id === orientation) || ORIENTATIONS[2];

  // ==========================================================================
  // 7. RENDER CLEAN, WIDE, UNCLIPPED ARCHITECTURAL STUDIO
  // ==========================================================================
  return (
    <div className={`min-h-dvh w-full flex flex-col ${ui.page}`}>
      {/* TOP ARCHITECTURAL STUDIO HEADER */}
      <header className={`sticky top-0 z-30 border-b ${ui.header}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Identity + 4-Residence Property Switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E2C799] via-[#C8A46B] to-[#8C6226] flex items-center justify-center text-[#0B0D10] shadow-md shrink-0">
              <Building2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-base">
                  ArchVista Studio
                </span>
                <span
                  className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${ui.subCard} ${ui.brassText}`}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  Spatial BIM v4
                </span>
              </div>

              {/* Property Switcher Dropdown */}
              <select
                value={selectedResId}
                onChange={(e) => handleSelectResidence(e.target.value)}
                aria-label="Select Architectural Residence"
                className={`mt-0.5 text-xs font-semibold bg-transparent focus:outline-none cursor-pointer truncate max-w-[235px] sm:max-w-sm ${ui.brassText}`}
              >
                {RESIDENCES.map((res) => (
                  <option
                    key={res.id}
                    value={res.id}
                    className={
                      isDark
                        ? 'bg-[#13161C] text-[#F3EFEA]'
                        : 'bg-white text-[#1C1917]'
                    }
                  >
                    {res.label} — {res.location} ({formatMoney(res.basePrice)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3 Clean Studio Workspace Tabs */}
          <nav
            aria-label="Studio Workspace Modules"
            className={`order-3 xl:order-2 w-full xl:w-auto flex items-center gap-1 p-1 rounded-xl border overflow-x-auto ${ui.subCard}`}
          >
            {[
              { id: 'spatial', label: '01. Floorplan & Sun-Path' },
              { id: 'materials', label: '02. Material & Finish Studio' },
              { id: 'finance', label: '03. Mortgage, EMI & Yield ROI' },
            ].map((tab) => {
              const active = activeWorkspaceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveWorkspaceTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    active ? ui.brassBg : `${ui.muted} ${ui.hover}`
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Top Bar Controls: Unit Switcher, Theme Toggle, Walkthrough CTA & Guide */}
          <div className="order-2 xl:order-3 flex items-center gap-2 shrink-0">
            {/* sq.ft / m² Unit Switcher */}
            <div
              className={`flex items-center p-0.5 rounded-lg border text-[11px] font-mono ${ui.subCard}`}
            >
              <button
                type="button"
                onClick={() => setUnit('sqft')}
                className={`px-2 py-1 rounded-md font-semibold transition-colors ${
                  unit === 'sqft' ? ui.brassBg : ui.muted
                }`}
              >
                sq.ft
              </button>
              <button
                type="button"
                onClick={() => setUnit('sqm')}
                className={`px-2 py-1 rounded-md font-semibold transition-colors ${
                  unit === 'sqm' ? ui.brassBg : ui.muted
                }`}
              >
                m²
              </button>
            </div>

            {/* Schedule Private Architect Walkthrough CTA */}
            <button
              type="button"
              onClick={() => {
                setBookingConfirmed(null);
                setWalkthroughOpen(true);
              }}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg text-xs font-bold shadow-sm transition-all ${ui.brassBg} hover:opacity-95`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Walkthrough</span>
            </button>

            {/* Architectural Blueprint Light / Obsidian Dark Toggle */}
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle Architectural Blueprint Light or Obsidian Dark Mode"
              title={
                isDark
                  ? 'Switch to Architectural Blueprint Light Mode'
                  : 'Switch to Warm Obsidian Dark Mode'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors ${ui.subCard} ${ui.hover}`}
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Blueprint</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#8C6226]" />
                  <span className="hidden sm:inline">Obsidian</span>
                </>
              )}
            </button>

            {/* Guide Button */}
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Open Studio Guide"
              className={`p-2 rounded-lg border transition-colors ${ui.subCard} ${ui.hover}`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
            </button>
          </div>
        </div>
      </header>

      {/* FLOATING NOTIFICATION BANNER */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border border-[#E2C799]/50 bg-[#13161C]/95 text-[#F3EFEA] shadow-2xl backdrop-blur-md flex items-center gap-2.5 text-xs">
          <Check className="w-4 h-4 text-[#E2C799] shrink-0" />
          <span className="font-medium">{toastMsg}</span>
        </div>
      )}

      {/* MAIN STUDIO WORKSPACE */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* TOP RESIDENCE PROPERTY SUMMARY & LIVE CONFIGURED VALUATION BAR */}
        <section
          aria-label="Selected Residence Summary"
          className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${ui.card}`}
        >
          <div className="space-y-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${ui.brassText}`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {residence.location}
              </span>
              <span className={`text-xs ${ui.muted}`}>
                • Principal Architect: <strong>{residence.architect}</strong>
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                LEED {buildEconomics.leedRating} ({buildEconomics.leedScore}/100)
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">
              {residence.label}
            </h1>
            <p className={`text-xs leading-relaxed ${ui.muted}`}>
              {residence.summary}
            </p>
          </div>

          {/* Live Key Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            <div className={`px-3.5 py-2.5 rounded-xl border ${ui.subCard}`}>
              <p className={`text-[10px] uppercase tracking-wider ${ui.muted}`}>
                Total Area
              </p>
              <p className="text-sm font-bold font-mono mt-0.5">
                {formatArea(residence.totalSqft, unit)}
              </p>
              <p className={`text-[10px] ${ui.muted}`}>{residence.bedsBaths}</p>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl border ${ui.subCard}`}>
              <p className={`text-[10px] uppercase tracking-wider ${ui.muted}`}>
                Configured Price
              </p>
              <p
                className={`text-sm font-bold font-mono mt-0.5 ${ui.brassText}`}
              >
                {formatMoney(buildEconomics.totalPrice, displayCurrency)}
              </p>
              <p className={`text-[10px] font-mono ${ui.muted}`}>
                {buildEconomics.upgradesTotal > 0
                  ? `+${formatMoney(
                      buildEconomics.upgradesTotal,
                      displayCurrency
                    )} finishes`
                  : 'Signature Base Spec'}
              </p>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl border ${ui.subCard}`}>
              <p className={`text-[10px] uppercase tracking-wider ${ui.muted}`}>
                Unit Rate
              </p>
              <p className="text-sm font-bold font-mono mt-0.5 text-sky-400">
                {unit === 'sqm'
                  ? `${formatMoney(buildEconomics.pricePerSqm, displayCurrency)}/m²`
                  : `${formatMoney(
                      buildEconomics.pricePerSqft,
                      displayCurrency
                    )}/sq.ft`}
              </p>
              <p className={`text-[10px] ${ui.muted}`}>Turnkey Delivery</p>
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl border ${ui.subCard}`}>
              <p className={`text-[10px] uppercase tracking-wider ${ui.muted}`}>
                Solar Daylight
              </p>
              <p className="text-sm font-bold font-mono mt-0.5 text-amber-400">
                {solar.naturalLux.toLocaleString()} lx
              </p>
              <p className={`text-[10px] ${ui.muted}`}>
                {formatClockTime(timeOfDay)} ({solar.dirLabel})
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            VIEW 01: INTERACTIVE SPATIAL FLOORPLAN & SUN-PATH SIMULATOR
           ==================================================================== */}
        {activeWorkspaceTab === 'spatial' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMNS: HIGH-DPI SVG ARCHITECTURAL BLUEPRINT + SUN-PATH BAR */}
            <div
              className={`${
                expandedBlueprint ? 'lg:col-span-12' : 'lg:col-span-8'
              } space-y-4`}
            >
              {/* Interactive Sun-Path & Orientation Control Bar */}
              <div className={`rounded-2xl border p-4 space-y-3 ${ui.card}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold tracking-tight">
                      Real-Time Sun-Path &amp; Daylight Orientation Simulator
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-400">
                      {formatClockTime(timeOfDay)} • Azimuth {solar.azimuthDeg}°{' '}
                      {solar.dirLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Auto-Play Sun Cycle Button */}
                    <button
                      type="button"
                      onClick={() => setAutoPlaySun((p) => !p)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                        autoPlaySun
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : `${ui.subCard} ${ui.hover}`
                      }`}
                    >
                      {autoPlaySun ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause Sun Cycle</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-amber-400" />
                          <span>Auto-Play Sun Cycle</span>
                        </>
                      )}
                    </button>

                    {/* Plot Orientation Selector */}
                    <div className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-sky-400" />
                      <select
                        value={orientation}
                        onChange={(e) => setOrientation(e.target.value)}
                        aria-label="Plot Orientation"
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium focus:outline-none ${ui.input}`}
                      >
                        {ORIENTATIONS.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Time-of-Day Slider (6:00 AM to 8:00 PM) */}
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-amber-400 whitespace-nowrap">
                    6:00 AM
                  </span>
                  <input
                    type="range"
                    min="6"
                    max="20"
                    step="0.25"
                    value={timeOfDay}
                    onChange={(e) => {
                      setAutoPlaySun(false);
                      setTimeOfDay(parseFloat(e.target.value));
                    }}
                    aria-label="Solar Time of Day"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                  <span className="text-[11px] font-mono text-indigo-400 whitespace-nowrap">
                    8:00 PM
                  </span>
                </div>

                {/* Live Solar Telemetry Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                  <div className={`px-2.5 py-1.5 rounded-lg border ${ui.subCard}`}>
                    <span className={ui.muted}>Solar Azimuth: </span>
                    <strong className="font-mono">
                      {solar.azimuthDeg}° {solar.dirLabel}
                    </strong>
                  </div>
                  <div className={`px-2.5 py-1.5 rounded-lg border ${ui.subCard}`}>
                    <span className={ui.muted}>Natural Lux: </span>
                    <strong className="font-mono text-amber-400">
                      {solar.naturalLux.toLocaleString()} lx
                    </strong>
                  </div>
                  <div className={`px-2.5 py-1.5 rounded-lg border ${ui.subCard}`}>
                    <span className={ui.muted}>Thermal Gain: </span>
                    <strong className="font-mono text-emerald-400">
                      {solar.thermalGainPct}% Optimal
                    </strong>
                  </div>
                  <div className={`px-2.5 py-1.5 rounded-lg border ${ui.subCard}`}>
                    <span className={ui.muted}>Smart Glazing Tint: </span>
                    <strong className="font-mono text-sky-400">
                      {solar.glazingTintPct}% Auto-Tint
                    </strong>
                  </div>
                </div>
              </div>

              {/* High-DPI SVG Architectural Blueprint Canvas */}
              <div
                className={`rounded-2xl border p-3 sm:p-4 overflow-hidden ${ui.card}`}
              >
                {/* Blueprint Top Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs">
                    <Ruler className={`w-4 h-4 ${ui.brassText}`} />
                    <span className="font-bold">
                      Interactive Spatial Floorplan
                    </span>
                    <span className={`hidden sm:inline ${ui.muted}`}>
                      • Click any room to inspect dimensions &amp; daylight
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowFurniture((f) => !f)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                        showFurniture
                          ? `${ui.brassBorder} ${ui.brassText} bg-[#E2C799]/10`
                          : `${ui.subCard} ${ui.muted}`
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Furniture: {showFurniture ? 'ON' : 'OFF'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedBlueprint((e) => !e)}
                      className={`hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${ui.subCard} ${ui.hover}`}
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>{expandedBlueprint ? 'Split View' : 'Wide Plan'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleExportSpecSheet}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${ui.subCard} ${ui.hover}`}
                    >
                      <Download className="w-3.5 h-3.5 text-sky-400" />
                      <span className="hidden sm:inline">Spec JSON</span>
                    </button>
                  </div>
                </div>

                {/* Responsive Architectural SVG Blueprint */}
                <div
                  style={{ backgroundColor: ui.blueprintBg }}
                  className="w-full rounded-xl border border-[#262A34]/40 overflow-hidden"
                >
                  <svg
                    viewBox="0 0 820 540"
                    className={`w-full h-auto ${
                      expandedBlueprint ? 'max-h-[640px]' : 'max-h-[540px]'
                    } select-none block`}
                    role="img"
                    aria-label={`Architectural floorplan of ${residence.label}`}
                  >
                    <defs>
                      {/* Architectural Drafting Grid Pattern */}
                      <pattern
                        id="arch-grid"
                        width="24"
                        height="24"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke={ui.blueprintGrid}
                          strokeWidth="1"
                        />
                      </pattern>

                      {/* Dynamic Flooring Material Texture Pattern */}
                      <pattern
                        id="flooring-tex"
                        width="28"
                        height="14"
                        patternUnits="userSpaceOnUse"
                      >
                        <rect
                          width="28"
                          height="14"
                          fill={selectedFlooring.patternTone}
                        />
                        <path
                          d="M 0 14 H 28 M 14 0 V 14"
                          fill="none"
                          stroke={selectedFlooring.strokeTone}
                          strokeWidth="0.75"
                        />
                      </pattern>

                      {/* Directional Sunlight Beam Gradient */}
                      <radialGradient id="sun-beam-grad" cx="50%" cy="50%" r="55%">
                        <stop
                          offset="0%"
                          stopColor="#F59E0B"
                          stopOpacity={0.22 + solar.elevationFactor * 0.16}
                        />
                        <stop
                          offset="65%"
                          stopColor="#E2C799"
                          stopOpacity={0.07 + solar.elevationFactor * 0.08}
                        />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </radialGradient>

                      {/* Glowing Sun Orb Filter */}
                      <filter
                        id="sun-glow"
                        x="-60%"
                        y="-60%"
                        width="220%"
                        height="220%"
                      >
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Background Blueprint Drafting Grid */}
                    <rect width="820" height="540" fill="url(#arch-grid)" />

                    {/* Elliptical Solar Orbit Path */}
                    <ellipse
                      cx="410"
                      cy="278"
                      rx="348"
                      ry="212"
                      fill="none"
                      stroke="#F59E0B"
                      strokeOpacity="0.28"
                      strokeWidth="1.25"
                      strokeDasharray="6 6"
                    />

                    {/* Warm Directional Sunlight Sweep Cone Across Floorplan */}
                    <polygon
                      points={`${solar.sunX},${solar.sunY} ${
                        residence.footprint.x
                      },${residence.footprint.y} ${
                        residence.footprint.x + residence.footprint.w
                      },${residence.footprint.y + residence.footprint.h}`}
                      fill="url(#sun-beam-grad)"
                      pointerEvents="none"
                    />
                    <circle
                      cx={410 - solar.ux * 52}
                      cy={275 - solar.uy * 38}
                      r={235}
                      fill="url(#sun-beam-grad)"
                      pointerEvents="none"
                    />

                    {/* Building Cast Shadow Offset Opposite Sun Direction */}
                    <rect
                      x={residence.footprint.x + solar.ux * 14}
                      y={residence.footprint.y + solar.uy * 14}
                      width={residence.footprint.w}
                      height={residence.footprint.h}
                      fill={
                        isDark
                          ? 'rgba(0, 0, 0, 0.45)'
                          : 'rgba(15, 23, 42, 0.10)'
                      }
                      pointerEvents="none"
                    />

                    {/* Interactive Clickable Rooms */}
                    {residence.rooms.map((room) => {
                      const isSelected = room.id === activeRoom?.id;
                      const roomFill = room.isExteriorDeck
                        ? 'rgba(56, 189, 248, 0.06)'
                        : 'url(#flooring-tex)';

                      return (
                        <g
                          key={room.id}
                          onClick={() => setSelectedRoomId(room.id)}
                          className="cursor-pointer group"
                        >
                          {/* Room Surface Fill */}
                          <rect
                            x={room.x}
                            y={room.y}
                            width={room.w}
                            height={room.h}
                            fill={roomFill}
                            stroke={
                              isSelected
                                ? selectedMood.accentHex
                                : ui.partitionStroke
                            }
                            strokeWidth={isSelected ? 3 : 1.75}
                          />

                          {/* Active Room Selection Highlight Glow */}
                          {isSelected && (
                            <rect
                              x={room.x + 2}
                              y={room.y + 2}
                              width={room.w - 4}
                              height={room.h - 4}
                              fill={selectedMood.glowRgba}
                              stroke="#38BDF8"
                              strokeWidth="1"
                              strokeDasharray="4 3"
                              pointerEvents="none"
                            />
                          )}

                          {/* Optional Architectural Furniture Layer */}
                          {showFurniture && (
                            <RoomFurnitureLayer
                              room={room}
                              strokeColor={isDark ? '#CBD5E1' : '#334155'}
                              accentColor={selectedMood.accentHex}
                              stoneColor={selectedStone.swatch}
                            />
                          )}

                          {/* Room Name & Area Label Pill */}
                          <g pointerEvents="none">
                            <rect
                              x={room.x + room.w / 2 - 64}
                              y={room.y + 8}
                              width={128}
                              height={28}
                              rx={5}
                              fill={
                                isDark
                                  ? 'rgba(11, 13, 16, 0.84)'
                                  : 'rgba(255, 255, 255, 0.90)'
                              }
                              stroke={
                                isSelected
                                  ? selectedMood.accentHex
                                  : 'rgba(148, 163, 184, 0.25)'
                              }
                              strokeWidth="1"
                            />
                            <text
                              x={room.x + room.w / 2}
                              y={room.y + 20}
                              textAnchor="middle"
                              fill={isDark ? '#F3EFEA' : '#1C1917'}
                              fontSize="9.5"
                              fontWeight="700"
                            >
                              {room.name}
                            </text>
                            <text
                              x={room.x + room.w / 2}
                              y={room.y + 31}
                              textAnchor="middle"
                              fill={isDark ? '#E2C799' : '#8C6226'}
                              fontSize="8.5"
                              fontFamily="monospace"
                            >
                              {formatArea(room.sqft, unit)}
                            </text>
                          </g>
                        </g>
                      );
                    })}

                    {/* Heavy Exterior Architectural Load-Bearing Walls */}
                    <rect
                      x={residence.footprint.x}
                      y={residence.footprint.y}
                      width={residence.footprint.w}
                      height={residence.footprint.h}
                      fill="none"
                      stroke={ui.wallStroke}
                      strokeWidth="5"
                      pointerEvents="none"
                    />

                    {/* Glass Sliding Facades (Double-Glazed Architectural Lines) */}
                    {residence.glassWalls.map((gw, idx) => (
                      <g key={idx} pointerEvents="none">
                        <line
                          x1={gw.x1}
                          y1={gw.y1}
                          x2={gw.x2}
                          y2={gw.y2}
                          stroke={selectedGlazing.glassColor}
                          strokeWidth="6"
                        />
                        <line
                          x1={gw.x1}
                          y1={gw.y1}
                          x2={gw.x2}
                          y2={gw.y2}
                          stroke={ui.blueprintBg}
                          strokeWidth="1.5"
                          strokeDasharray="10 4"
                        />
                      </g>
                    ))}

                    {/* Architectural Door Swing Arcs */}
                    {residence.doorSwings.map((ds, idx) => {
                      const rad1 = (ds.startAngle * Math.PI) / 180;
                      const rad2 = (ds.endAngle * Math.PI) / 180;
                      const x1 = ds.cx + ds.r * Math.cos(rad1);
                      const y1 = ds.cy + ds.r * Math.sin(rad1);
                      const x2 = ds.cx + ds.r * Math.cos(rad2);
                      const y2 = ds.cy + ds.r * Math.sin(rad2);
                      return (
                        <g key={idx} pointerEvents="none" opacity="0.8">
                          <line
                            x1={ds.cx}
                            y1={ds.cy}
                            x2={x1}
                            y2={y1}
                            stroke={selectedMood.accentHex}
                            strokeWidth="1.5"
                          />
                          <path
                            d={`M ${x1} ${y1} A ${ds.r} ${ds.r} 0 0 1 ${x2} ${y2}`}
                            fill="none"
                            stroke={selectedMood.accentHex}
                            strokeWidth="1"
                            strokeDasharray="3 2"
                          />
                        </g>
                      );
                    })}

                    {/* Outer Architectural Dimension Lines */}
                    <g pointerEvents="none" opacity="0.85">
                      <line
                        x1={residence.footprint.x}
                        y1={residence.footprint.y + residence.footprint.h + 24}
                        x2={residence.footprint.x + residence.footprint.w}
                        y2={residence.footprint.y + residence.footprint.h + 24}
                        stroke={isDark ? '#94A3B8' : '#475569'}
                        strokeWidth="1"
                      />
                      <line
                        x1={residence.footprint.x}
                        y1={residence.footprint.y + residence.footprint.h + 18}
                        x2={residence.footprint.x}
                        y2={residence.footprint.y + residence.footprint.h + 30}
                        stroke={isDark ? '#94A3B8' : '#475569'}
                        strokeWidth="1"
                      />
                      <line
                        x1={residence.footprint.x + residence.footprint.w}
                        y1={residence.footprint.y + residence.footprint.h + 18}
                        x2={residence.footprint.x + residence.footprint.w}
                        y2={residence.footprint.y + residence.footprint.h + 30}
                        stroke={isDark ? '#94A3B8' : '#475569'}
                        strokeWidth="1"
                      />
                      <rect
                        x={410 - 44}
                        y={residence.footprint.y + residence.footprint.h + 15}
                        width={88}
                        height={18}
                        rx={4}
                        fill={ui.blueprintBg}
                      />
                      <text
                        x={410}
                        y={residence.footprint.y + residence.footprint.h + 28}
                        textAnchor="middle"
                        fill={isDark ? '#E2C799' : '#8C6226'}
                        fontSize="10.5"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {formatLinearDim(residence.overallWidthFt, unit)}
                      </text>

                      <line
                        x1={residence.footprint.x - 24}
                        y1={residence.footprint.y}
                        x2={residence.footprint.x - 24}
                        y2={residence.footprint.y + residence.footprint.h}
                        stroke={isDark ? '#94A3B8' : '#475569'}
                        strokeWidth="1"
                      />
                      <text
                        x={residence.footprint.x - 32}
                        y={residence.footprint.y + residence.footprint.h / 2}
                        textAnchor="middle"
                        fill={isDark ? '#E2C799' : '#8C6226'}
                        fontSize="10.5"
                        fontFamily="monospace"
                        fontWeight="700"
                        transform={`rotate(-90 ${
                          residence.footprint.x - 32
                        } ${residence.footprint.y + residence.footprint.h / 2})`}
                      >
                        {formatLinearDim(residence.overallDepthFt, unit)}
                      </text>
                    </g>

                    {/* Dynamic Rotating Architectural Compass Rose (Top-Right) */}
                    <g
                      transform={`translate(756, 58) rotate(${activeOrientationObj.angleDeg})`}
                      pointerEvents="none"
                    >
                      <circle
                        r="28"
                        fill={
                          isDark
                            ? 'rgba(19, 22, 28, 0.92)'
                            : 'rgba(255, 255, 255, 0.92)'
                        }
                        stroke={ui.wallStroke}
                        strokeWidth="1.25"
                      />
                      <polygon
                        points="0,-21 5,0 0,-4 -5,0"
                        fill="#F59E0B"
                      />
                      <polygon
                        points="0,21 5,0 0,4 -5,0"
                        fill="#64748B"
                      />
                      <text
                        x="0"
                        y="-32"
                        textAnchor="middle"
                        fill="#F59E0B"
                        fontSize="10"
                        fontWeight="800"
                      >
                        N
                      </text>
                      <text
                        x="35"
                        y="3"
                        textAnchor="middle"
                        fill={isDark ? '#94A3B8' : '#475569'}
                        fontSize="9"
                        fontWeight="700"
                      >
                        E
                      </text>
                      <text
                        x="0"
                        y="39"
                        textAnchor="middle"
                        fill={isDark ? '#94A3B8' : '#475569'}
                        fontSize="9"
                        fontWeight="700"
                      >
                        S
                      </text>
                      <text
                        x="-35"
                        y="3"
                        textAnchor="middle"
                        fill={isDark ? '#94A3B8' : '#475569'}
                        fontSize="9"
                        fontWeight="700"
                      >
                        W
                      </text>
                    </g>

                    {/* Animated Sun Orb & Ray Vector Traveling Along Solar Arc */}
                    <g filter="url(#sun-glow)" pointerEvents="none">
                      <line
                        x1={solar.sunX}
                        y1={solar.sunY}
                        x2={solar.sunX + solar.ux * 44}
                        y2={solar.sunY + solar.uy * 44}
                        stroke="#F59E0B"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <circle
                        cx={solar.sunX}
                        cy={solar.sunY}
                        r="14"
                        fill="rgba(245, 158, 11, 0.28)"
                      />
                      <circle
                        cx={solar.sunX}
                        cy={solar.sunY}
                        r="8"
                        fill="#F59E0B"
                        stroke="#FFFBEB"
                        strokeWidth="1.5"
                      />
                    </g>
                  </svg>
                </div>

                {/* Blueprint Legend Footer */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-4 h-1.5 inline-block rounded-xs"
                        style={{ backgroundColor: ui.wallStroke }}
                      />
                      Load-Bearing Masonry
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-4 h-1.5 inline-block rounded-xs"
                        style={{ backgroundColor: selectedGlazing.glassColor }}
                      />
                      {selectedGlazing.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                      Solar Path ({formatClockTime(timeOfDay)})
                    </span>
                  </div>
                  <span className={ui.muted}>
                    Flooring: <strong>{selectedFlooring.name}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLUMNS: LIVE ROOM TELEMETRY CARD + QUICK FINISH SWATCHES */}
            <div
              className={`${
                expandedBlueprint
                  ? 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4'
                  : 'lg:col-span-4 space-y-4'
              }`}
            >
              {/* Live Room Telemetry Card */}
              <section className={`rounded-2xl border p-5 space-y-4 ${ui.card}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider ${ui.brassText}`}
                    >
                      Active Spatial Zone • {activeRoom.solarSide} Exposure
                    </span>
                    <h2 className="text-base font-bold mt-0.5">
                      {activeRoom.name}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Daylight {activeRoomLiveDaylight}/100
                  </span>
                </div>

                {/* Room Quick-Select Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {residence.rooms.map((rm) => (
                    <button
                      key={rm.id}
                      type="button"
                      onClick={() => setSelectedRoomId(rm.id)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${
                        rm.id === activeRoom.id
                          ? ui.brassBg
                          : `${ui.subCard} ${ui.muted} ${ui.hover}`
                      }`}
                    >
                      {rm.name}
                    </button>
                  ))}
                </div>

                {/* Room Telemetry Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className={`p-3 rounded-xl border ${ui.subCard}`}>
                    <p className={`text-[10px] uppercase ${ui.muted}`}>
                      Dimensions (W × D)
                    </p>
                    <p className="font-mono font-bold mt-1">
                      {activeRoom.widthFt}&apos;0&quot; × {activeRoom.depthFt}
                      &apos;0&quot;
                    </p>
                    <p className={`text-[10px] font-mono ${ui.muted}`}>
                      {(activeRoom.widthFt * FT_TO_M).toFixed(2)}m ×{' '}
                      {(activeRoom.depthFt * FT_TO_M).toFixed(2)}m
                    </p>
                  </div>

                  <div className={`p-3 rounded-xl border ${ui.subCard}`}>
                    <p className={`text-[10px] uppercase ${ui.muted}`}>
                      Flooring Area
                    </p>
                    <p className={`font-mono font-bold mt-1 ${ui.brassText}`}>
                      {formatArea(activeRoom.sqft, unit)}
                    </p>
                    <p className={`text-[10px] ${ui.muted}`}>
                      {Math.round(
                        (activeRoom.sqft / residence.totalSqft) * 100
                      )}
                      % of total footprint
                    </p>
                  </div>

                  <div className={`p-3 rounded-xl border ${ui.subCard}`}>
                    <p className={`text-[10px] uppercase ${ui.muted}`}>
                      Ceiling Clear Height
                    </p>
                    <p className="font-mono font-bold mt-1">
                      {activeRoom.ceilingFt > 0
                        ? `${activeRoom.ceilingFt.toFixed(1)} ft (${(
                            activeRoom.ceilingFt * FT_TO_M
                          ).toFixed(2)}m)`
                        : 'Open Sky / Cantilever'}
                    </p>
                  </div>

                  <div className={`p-3 rounded-xl border ${ui.subCard}`}>
                    <p className={`text-[10px] uppercase ${ui.muted}`}>
                      Acoustic Rating
                    </p>
                    <p className="font-semibold mt-1 text-sky-400">
                      {activeRoom.acoustic}
                    </p>
                  </div>
                </div>
              </section>

              {/* Quick Live Material Swatches Card */}
              <section className={`rounded-2xl border p-5 space-y-4 ${ui.card}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sliders className={`w-4 h-4 ${ui.brassText}`} />
                    <h3 className="text-sm font-bold">
                      Live Interior Finish Swatches
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveWorkspaceTab('materials')}
                    className={`text-xs font-semibold inline-flex items-center gap-0.5 ${ui.brassText} hover:underline`}
                  >
                    <span>Full Studio</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Flooring Quick Swatches */}
                <div>
                  <p className={`text-[11px] font-medium mb-2 ${ui.muted}`}>
                    Flooring:{' '}
                    <strong className={ui.brassText}>
                      {selectedFlooring.name}
                    </strong>
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {FINISH_CATALOG.flooring.map((fl) => {
                      const active = finishes.flooring === fl.id;
                      return (
                        <button
                          key={fl.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, flooring: fl.id }))
                          }
                          className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                            active
                              ? `${ui.brassBorder} bg-[#E2C799]/10`
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-white/20 shrink-0 shadow-xs"
                            style={{
                              backgroundColor: isDark
                                ? fl.swatchDark
                                : fl.swatchLight,
                            }}
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold truncate">
                              {fl.name}
                            </p>
                            <p className={`text-[10px] font-mono ${ui.muted}`}>
                              {fl.price === 0
                                ? 'Included'
                                : `+${formatMoney(fl.price)}`}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interior Mood Preset Pills */}
                <div>
                  <p className={`text-[11px] font-medium mb-2 ${ui.muted}`}>
                    Interior Mood Preset
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {FINISH_CATALOG.mood.map((md) => {
                      const active = finishes.mood === md.id;
                      return (
                        <button
                          key={md.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, mood: md.id }))
                          }
                          className={`p-2 rounded-xl border text-center transition-all ${
                            active
                              ? `${ui.brassBorder} bg-[#E2C799]/10`
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full mx-auto block mb-1"
                            style={{ backgroundColor: md.accentHex }}
                          />
                          <p className="text-[10px] font-semibold leading-tight">
                            {md.name}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Configured Build Summary Footer */}
                <div
                  className={`p-3.5 rounded-xl border flex items-center justify-between ${ui.subCard}`}
                >
                  <div>
                    <p className={`text-[10px] uppercase ${ui.muted}`}>
                      Total Configured Value
                    </p>
                    <p
                      className={`text-base font-bold font-mono ${ui.brassText}`}
                    >
                      {formatMoney(buildEconomics.totalPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveWorkspaceTab('finance')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold ${ui.brassBg}`}
                  >
                    Calculate EMI
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 02: LIVE INTERIOR MATERIAL & FINISH STUDIO
           ==================================================================== */}
        {activeWorkspaceTab === 'materials' && (
          <div className="space-y-5">
            <section className={`rounded-2xl border p-5 sm:p-6 ${ui.card}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-700/30">
                <div>
                  <h2 className="text-base sm:text-lg font-bold tracking-tight">
                    Architectural Material, Stone &amp; Glazing Atelier
                  </h2>
                  <p className={`text-xs mt-0.5 ${ui.muted}`}>
                    Every finish updates the live spatial floorplan textures,
                    turnkey build cost, price per{' '}
                    {unit === 'sqm' ? 'm²' : 'sq.ft'}, and LEED sustainability
                    rating
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setFinishes({
                        flooring: 'travertine',
                        stone: 'calacatta',
                        glazing: 'solar-low-e',
                        mood: 'morning-linen',
                      })
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${ui.subCard} ${ui.hover}`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Base Spec</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportSpecSheet}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold ${ui.brassBg}`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export Architectural Spec</span>
                  </button>
                </div>
              </div>

              {/* 4 Finish Categories Grid */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category 1: Flooring Finish */}
                <div className="space-y-3">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider ${ui.brassText}`}
                  >
                    01. Primary Architectural Flooring
                  </h3>
                  <div className="space-y-2.5">
                    {FINISH_CATALOG.flooring.map((item) => {
                      const active = finishes.flooring === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, flooring: item.id }))
                          }
                          className={`w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
                            active
                              ? `${ui.brassBorder} bg-[#E2C799]/10`
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="w-9 h-9 rounded-lg border border-white/20 shrink-0 mt-0.5 shadow-sm"
                              style={{
                                backgroundColor: isDark
                                  ? item.swatchDark
                                  : item.swatchLight,
                              }}
                            />
                            <div>
                              <p className="text-xs font-bold">{item.name}</p>
                              <p className={`text-[10px] font-mono ${ui.muted}`}>
                                Quarry / Mill: {item.origin} • +{item.leedBonus}{' '}
                                LEED pts
                              </p>
                              <p className={`text-[11px] mt-1 ${ui.muted}`}>
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`font-mono text-xs font-bold whitespace-nowrap ${ui.brassText}`}
                          >
                            {item.price === 0
                              ? '+$0'
                              : `+$${item.price.toLocaleString()}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category 2: Kitchen & Bath Stone */}
                <div className="space-y-3">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider ${ui.brassText}`}
                  >
                    02. Kitchen &amp; Bath Monolithic Stone
                  </h3>
                  <div className="space-y-2.5">
                    {FINISH_CATALOG.stone.map((item) => {
                      const active = finishes.stone === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, stone: item.id }))
                          }
                          className={`w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
                            active
                              ? `${ui.brassBorder} bg-[#E2C799]/10`
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="w-9 h-9 rounded-lg border border-white/20 shrink-0 mt-0.5 shadow-sm"
                              style={{
                                background: `linear-gradient(135deg, ${item.swatch} 60%, ${item.vein} 100%)`,
                              }}
                            />
                            <div>
                              <p className="text-xs font-bold">{item.name}</p>
                              <p className={`text-[10px] font-mono ${ui.muted}`}>
                                Origin: {item.origin} • +{item.leedBonus} LEED
                                pts
                              </p>
                              <p className={`text-[11px] mt-1 ${ui.muted}`}>
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`font-mono text-xs font-bold whitespace-nowrap ${ui.brassText}`}
                          >
                            {item.price === 0
                              ? '+$0'
                              : `+$${item.price.toLocaleString()}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category 3: Facade & Glazing */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    03. Facade &amp; High-Performance Glazing
                  </h3>
                  <div className="space-y-2.5">
                    {FINISH_CATALOG.glazing.map((item) => {
                      const active = finishes.glazing === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, glazing: item.id }))
                          }
                          className={`w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
                            active
                              ? 'border-sky-400/60 bg-sky-500/10'
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="w-9 h-9 rounded-lg border border-white/20 shrink-0 mt-0.5 flex items-center justify-center"
                              style={{ backgroundColor: `${item.glassColor}33` }}
                            >
                              <Eye
                                className="w-4 h-4"
                                style={{ color: item.glassColor }}
                              />
                            </span>
                            <div>
                              <p className="text-xs font-bold">{item.name}</p>
                              <p className={`text-[10px] font-mono ${ui.muted}`}>
                                Spec: {item.origin} • +{item.leedBonus} LEED pts
                              </p>
                              <p className={`text-[11px] mt-1 ${ui.muted}`}>
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold whitespace-nowrap text-sky-400">
                            {item.price === 0
                              ? '+$0'
                              : `+$${item.price.toLocaleString()}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category 4: Interior Mood Preset */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    04. Architectural Lighting &amp; Interior Mood
                  </h3>
                  <div className="space-y-2.5">
                    {FINISH_CATALOG.mood.map((item) => {
                      const active = finishes.mood === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setFinishes((f) => ({ ...f, mood: item.id }))
                          }
                          className={`w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all ${
                            active
                              ? 'border-amber-400/60 bg-amber-500/10'
                              : `${ui.subCard} ${ui.hover}`
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="w-9 h-9 rounded-lg border border-white/20 shrink-0 mt-0.5"
                              style={{ backgroundColor: item.accentHex }}
                            />
                            <div>
                              <p className="text-xs font-bold">{item.name}</p>
                              <p className={`text-[11px] mt-1 ${ui.muted}`}>
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold whitespace-nowrap text-amber-400">
                            {item.price === 0
                              ? '+$0'
                              : `+$${item.price.toLocaleString()}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====================================================================
            VIEW 03: MORTGAGE / EMI & INVESTMENT ROI CALCULATOR
           ==================================================================== */}
        {activeWorkspaceTab === 'finance' && (
          <div className="space-y-5">
            <section className={`rounded-2xl border p-5 sm:p-6 ${ui.card}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-700/30">
                <div>
                  <div className="flex items-center gap-2">
                    <Calculator className={`w-4 h-4 ${ui.brassText}`} />
                    <h2 className="text-base sm:text-lg font-bold tracking-tight">
                      Private Wealth Mortgage, EMI &amp; Luxury Yield Studio
                    </h2>
                  </div>
                  <p className={`text-xs mt-0.5 ${ui.muted}`}>
                    Model acquisition financing, seasonal luxury rental yield,
                    and 5-year capital appreciation on your configured{' '}
                    {residence.label}
                  </p>
                </div>

                {/* USD / INR Currency Switcher */}
                <div
                  className={`flex items-center p-1 rounded-xl border text-xs font-semibold ${ui.subCard}`}
                >
                  <button
                    type="button"
                    onClick={() => setDisplayCurrency('USD')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                      displayCurrency === 'USD' ? ui.brassBg : ui.muted
                    }`}
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>USD ($)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisplayCurrency('INR')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                      displayCurrency === 'INR' ? ui.brassBg : ui.muted
                    }`}
                  >
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span>INR (₹)</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 5 Columns: 4 Interactive Sliders */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Slider 1: Down Payment */}
                  <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold">Down Payment</span>
                      <span className={`font-mono font-bold ${ui.brassText}`}>
                        {downPaymentPct}% (
                        {formatMoney(
                          financeMetrics.downPaymentAmount,
                          displayCurrency
                        )}
                        )
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      step="5"
                      value={downPaymentPct}
                      onChange={(e) =>
                        setDownPaymentPct(Number(e.target.value))
                      }
                      className="w-full accent-[#E2C799] cursor-pointer"
                    />
                    <div
                      className={`flex justify-between text-[10px] font-mono mt-1 ${ui.muted}`}
                    >
                      <span>10%</span>
                      <span>25% Standard</span>
                      <span>50%</span>
                    </div>
                  </div>

                  {/* Slider 2: Interest Rate */}
                  <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold">Annual Interest Rate</span>
                      <span className="font-mono font-bold text-sky-400">
                        {interestRate.toFixed(1)}% p.a.
                      </span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="10"
                      step="0.2"
                      value={interestRate}
                      onChange={(e) =>
                        setInterestRate(parseFloat(e.target.value))
                      }
                      className="w-full accent-sky-400 cursor-pointer"
                    />
                    <div
                      className={`flex justify-between text-[10px] font-mono mt-1 ${ui.muted}`}
                    >
                      <span>4.0% Private Bank</span>
                      <span>6.2% Prime</span>
                      <span>10.0%</span>
                    </div>
                  </div>

                  {/* Slider 3: Loan Tenure */}
                  <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold">Loan Tenure</span>
                      <span className="font-mono font-bold text-indigo-400">
                        {loanTenureYears} Years
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="30"
                      step="5"
                      value={loanTenureYears}
                      onChange={(e) =>
                        setLoanTenureYears(Number(e.target.value))
                      }
                      className="w-full accent-indigo-400 cursor-pointer"
                    />
                    <div
                      className={`flex justify-between text-[10px] font-mono mt-1 ${ui.muted}`}
                    >
                      <span>10 Yrs</span>
                      <span>20 Yrs</span>
                      <span>30 Yrs</span>
                    </div>
                  </div>

                  {/* Slider 4: Est. Luxury Rental Occupancy */}
                  <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold">
                        Est. Luxury Rental Occupancy
                      </span>
                      <span className="font-mono font-bold text-emerald-400">
                        {rentalOccupancyPct}% (
                        {formatMoney(
                          residence.rentalNightlyUsd,
                          displayCurrency
                        )}
                        /night)
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="95"
                      step="2"
                      value={rentalOccupancyPct}
                      onChange={(e) =>
                        setRentalOccupancyPct(Number(e.target.value))
                      }
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                    <div
                      className={`flex justify-between text-[10px] font-mono mt-1 ${ui.muted}`}
                    >
                      <span>20% Personal</span>
                      <span>68% Managed</span>
                      <span>95% Peak</span>
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: Live EMI, Rental Yield & 5-Year Appreciation Chart */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  {/* 3 Output Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                      <p className={`text-[11px] ${ui.muted}`}>Monthly EMI</p>
                      <p
                        className={`text-xl font-bold font-mono mt-1 ${ui.brassText}`}
                      >
                        {formatMoney(
                          financeMetrics.monthlyEmi,
                          displayCurrency
                        )}
                        <span className="text-xs font-normal">/mo</span>
                      </p>
                      <p className={`text-[10px] font-mono mt-1 ${ui.muted}`}>
                        Loan:{' '}
                        {formatMoney(
                          financeMetrics.loanPrincipal,
                          displayCurrency
                        )}
                      </p>
                    </div>

                    <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                      <p className={`text-[11px] ${ui.muted}`}>
                        Annual Rental Yield
                      </p>
                      <p className="text-xl font-bold font-mono mt-1 text-emerald-400">
                        {financeMetrics.annualRentalYieldPct}%
                      </p>
                      <p className={`text-[10px] font-mono mt-1 ${ui.muted}`}>
                        Net:{' '}
                        {formatMoney(
                          financeMetrics.netAnnualRental,
                          displayCurrency
                        )}
                        /yr
                      </p>
                    </div>

                    <div className={`p-4 rounded-xl border ${ui.subCard}`}>
                      <p className={`text-[11px] ${ui.muted}`}>
                        5-Year Appreciation
                      </p>
                      <p className="text-xl font-bold font-mono mt-1 text-sky-400">
                        +
                        {formatMoney(
                          financeMetrics.fiveYearGain,
                          displayCurrency
                        )}
                      </p>
                      <p className={`text-[10px] font-mono mt-1 ${ui.muted}`}>
                        Est. Val:{' '}
                        {formatMoney(
                          financeMetrics.valueYear5,
                          displayCurrency
                        )}
                      </p>
                    </div>
                  </div>

                  {/* 5-Year Equity & Appreciation Bar Visual */}
                  <div
                    className={`p-5 rounded-xl border flex-1 flex flex-col justify-between ${ui.subCard}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-sm font-bold">
                          5-Year Capital Appreciation &amp; Cumulative Rental
                          Cashflow
                        </h3>
                        <p className={`text-xs ${ui.muted}`}>
                          Projected at {residence.annualAppreciationPct}%
                          regional luxury compound growth
                        </p>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 font-semibold">
                        +{residence.annualAppreciationPct}% CAGR
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-3 items-end h-48 pt-4">
                      {financeMetrics.projection5Yr.map((item) => {
                        const maxWealth =
                          financeMetrics.projection5Yr[4].totalWealth;
                        const propPct = Math.round(
                          (item.propertyVal / maxWealth) * 100
                        );
                        const rentPct = Math.max(
                          6,
                          Math.round(
                            (item.cumulativeNetRent / maxWealth) * 100
                          )
                        );
                        return (
                          <div
                            key={item.year}
                            className="flex flex-col items-center h-full justify-end gap-1.5"
                          >
                            <span className="text-[10px] font-mono font-bold text-sky-400 text-center">
                              {formatMoney(item.totalWealth, displayCurrency)}
                            </span>
                            <div className="w-full max-w-[54px] flex flex-col justify-end rounded-t-lg overflow-hidden bg-slate-800/30 h-32">
                              <div
                                style={{ height: `${rentPct}%` }}
                                className="w-full bg-emerald-400"
                                title={`Cumulative Net Rental: ${formatMoney(
                                  item.cumulativeNetRent,
                                  displayCurrency
                                )}`}
                              />
                              <div
                                style={{ height: `${propPct}%` }}
                                className="w-full bg-gradient-to-t from-[#8C6226] to-[#E2C799]"
                                title={`Projected Property Value: ${formatMoney(
                                  item.propertyVal,
                                  displayCurrency
                                )}`}
                              />
                            </div>
                            <span
                              className={`text-[11px] font-mono font-semibold ${ui.muted}`}
                            >
                              {item.year}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-700/30 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#E2C799]" />
                          Appreciated Asset Value
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-emerald-400" />
                          Cumulative Net Rental Income
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setBookingConfirmed(null);
                          setWalkthroughOpen(true);
                        }}
                        className={`inline-flex items-center gap-1 font-bold ${ui.brassText} hover:underline`}
                      >
                        <span>Reserve Private Acquisition Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ======================================================================
          SCHEDULE PRIVATE ARCHITECT WALKTHROUGH MODAL
         ====================================================================== */}
      {walkthroughOpen && (
        <div
          onClick={() => setWalkthroughOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl space-y-5 ${ui.card}`}
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-700/40">
              <div>
                <span
                  className={`text-[10px] font-mono uppercase ${ui.brassText}`}
                >
                  Private Architectural Advisory
                </span>
                <h2 className="text-lg font-bold mt-0.5">
                  Schedule Private Architect Walkthrough
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWalkthroughOpen(false)}
                aria-label="Close Walkthrough Modal"
                className={`p-1.5 rounded-lg ${ui.hover}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="space-y-4">
                <div
                  className={`p-4 rounded-xl border ${ui.brassBorder} bg-[#E2C799]/10 space-y-2`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      Walkthrough Confirmed
                    </span>
                    <span className="font-mono text-xs font-bold">
                      PASS #{bookingConfirmed.refCode}
                    </span>
                  </div>
                  <p className="text-sm font-bold">{residence.label}</p>
                  <p className={`text-xs ${ui.muted}`}>
                    {bookingConfirmed.mode} • {bookingConfirmed.date} (
                    {bookingConfirmed.slot})
                  </p>
                  <p className={`text-xs ${ui.muted}`}>
                    Host Architect: <strong>{residence.architect}</strong> •
                    Configured Spec:{' '}
                    <strong>{formatMoney(buildEconomics.totalPrice)}</strong>
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(false)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold ${ui.brassBg}`}
                  >
                    Return to Studio
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingConfirmed({
                    refCode: `AV-${Math.floor(10000 + Math.random() * 89999)}`,
                    mode: walkthroughMode,
                    date: walkthroughDate,
                    slot: walkthroughSlot,
                  });
                }}
                className="space-y-4 text-xs"
              >
                {/* Tour Format Selector */}
                <div className="grid grid-cols-2 gap-2.5">
                  {['In-Person Site Visit', 'Live 3D LiDAR Video Tour'].map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setWalkthroughMode(mode)}
                        className={`p-3 rounded-xl border font-semibold text-center transition-all ${
                          walkthroughMode === mode
                            ? ui.brassBg
                            : `${ui.subCard} ${ui.hover}`
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block font-medium mb-1 ${ui.muted}`}>
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={walkthroughDate}
                      onChange={(e) => setWalkthroughDate(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none ${ui.input}`}
                    />
                  </div>
                  <div>
                    <label className={`block font-medium mb-1 ${ui.muted}`}>
                      Solar Lighting Window
                    </label>
                    <select
                      value={walkthroughSlot}
                      onChange={(e) => setWalkthroughSlot(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none ${ui.input}`}
                    >
                      <option>09:00 AM Sunrise Horizon</option>
                      <option>10:30 AM Golden Morning</option>
                      <option>01:00 PM Zenith Daylight</option>
                      <option>05:45 PM Sunset Golden Hour</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block font-medium mb-1 ${ui.muted}`}>
                      Client / Principal Name
                    </label>
                    <input
                      type="text"
                      required
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none ${ui.input}`}
                    />
                  </div>
                  <div>
                    <label className={`block font-medium mb-1 ${ui.muted}`}>
                      Private Email
                    </label>
                    <input
                      type="email"
                      required
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border focus:outline-none ${ui.input}`}
                    />
                  </div>
                </div>

                <div
                  className={`p-3 rounded-xl border flex items-center justify-between ${ui.subCard}`}
                >
                  <span className={ui.muted}>Attached Configuration:</span>
                  <span className={`font-mono font-bold ${ui.brassText}`}>
                    {residence.label} • {formatMoney(buildEconomics.totalPrice)}
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(false)}
                    className={`px-4 py-2 rounded-lg border font-medium ${ui.subCard} ${ui.hover}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`px-4 py-2 rounded-lg font-bold ${ui.brassBg}`}
                  >
                    Confirm Private Walkthrough
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ======================================================================
          STUDIO QUICK GUIDE MODAL
         ====================================================================== */}
      {guideOpen && (
        <div
          onClick={() => setGuideOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl space-y-4 ${ui.card}`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-700/40">
              <div className="flex items-center gap-2">
                <Home className={`w-4 h-4 ${ui.brassText}`} />
                <h2 className="text-base font-bold">
                  ArchVista Studio — Spatial Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className={`p-1.5 rounded-lg ${ui.hover}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-2.5 text-xs leading-relaxed">
              <li>
                <strong className={ui.brassText}>
                  01. Switch 4 Architectural Residences:
                </strong>{' '}
                Use the top-left residence switcher to inspect Malibu, Kyoto,
                Goa, and Zermatt architectural floorplans with live{' '}
                <strong>sq.ft / m²</strong> conversion.
              </li>
              <li>
                <strong className="text-amber-400">
                  02. Interactive Sun-Path &amp; Orientation:
                </strong>{' '}
                Scrub the <strong>6:00 AM – 8:00 PM</strong> solar slider or
                click <strong>Auto-Play Sun Cycle</strong> to watch directional
                sunlight beams and room daylight scores update in real time.
              </li>
              <li>
                <strong className="text-sky-400">
                  03. Interior Material &amp; Finish Studio:
                </strong>{' '}
                Customize flooring, stone, glazing, and lighting mood to update
                floorplan textures, configured price, and LEED Platinum rating.
              </li>
              <li>
                <strong className="text-emerald-400">
                  04. Mortgage, EMI &amp; Yield ROI:
                </strong>{' '}
                Model down payment, interest rate, rental occupancy, and 5-year
                capital appreciation in USD or INR.
              </li>
            </ul>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className={`px-4 py-2 rounded-lg text-xs font-bold ${ui.brassBg}`}
              >
                Explore ArchVista Studio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}