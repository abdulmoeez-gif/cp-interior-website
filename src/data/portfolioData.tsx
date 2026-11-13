import React from "react";
import { Project, ServiceItem, HeroSlide } from "@/types";

export const photos = {
  booth1: "https://images.unsplash.com/photo-1711390811443-ae5a33144f7d?auto=format&fit=crop&w=1600&q=86",
  booth2: "https://images.unsplash.com/photo-1698581075105-924b6c70b5d6?auto=format&fit=crop&w=1400&q=84",
  booth3: "https://images.unsplash.com/photo-1711390811937-1b061eaf28ea?auto=format&fit=crop&w=1400&q=84",
  booth4: "https://images.unsplash.com/photo-1752155438634-67402603923b?auto=format&fit=crop&w=1400&q=84",
  gallery: "https://images.unsplash.com/photo-1767507006509-c4987a00ecbd?auto=format&fit=crop&w=1400&q=84",
  display: "https://images.unsplash.com/photo-1767507006455-538274e7be76?auto=format&fit=crop&w=1400&q=84",
  reception: "https://images.unsplash.com/photo-1705909773284-bcbbad9a4023?auto=format&fit=crop&w=1400&q=84",
  lobby: "https://images.unsplash.com/photo-1759462692370-b29317b252d9?auto=format&fit=crop&w=1400&q=84",
  lounge: "https://images.unsplash.com/photo-1758448511255-ac2a24a135d7?auto=format&fit=crop&w=1400&q=84",
  furniture: "https://images.unsplash.com/photo-1661446520690-b92b30acf318?auto=format&fit=crop&w=1400&q=84",
  cnc: "https://images.unsplash.com/photo-1781032040825-04240013c228?auto=format&fit=crop&w=1400&q=84",
  workshop: "https://images.unsplash.com/photo-1789976779733-f2f46ffca726?auto=format&fit=crop&w=1400&q=84",
  wood: "https://images.unsplash.com/photo-1533692336500-b85cd007c172?auto=format&fit=crop&w=1400&q=84",
  printing: "https://images.unsplash.com/photo-1561019503-caec337334a4?auto=format&fit=crop&w=1400&q=84",
};

export const serviceData: ServiceItem[] = [
  {
    title: "Setups & Stalls",
    description: "Creative setups and branded environments designed for events, exhibitions and special occasions.",
    image: photos.booth2,
    icon: "◇",
  },
  {
    title: "Custom Furniture",
    description: "Purpose-built furniture combining practical functionality, thoughtful design and quality finishing.",
    image: photos.reception,
    icon: "▱",
  },
  {
    title: "Mall Activities & Activations",
    description: "Engaging branded installations and promotional environments that bring campaigns to life.",
    image: photos.booth3,
    icon: "◎",
  },
  {
    title: "Expo Stalls",
    description: "Distinctive exhibition spaces designed to present brands, products and ideas with impact.",
    image: photos.booth4,
    icon: "⌂",
  },
  {
    title: "Wood CNC Cutting",
    description: "Precision CNC cutting for custom patterns, decorative panels and bespoke components.",
    image: photos.cnc,
    icon: "✣",
  },
  {
    title: "Wood & Iron Works",
    description: "Custom fabrication and finishing solutions using wood and metal for functional applications.",
    image: photos.wood,
    icon: "△",
  },
  {
    title: "Sticker & Printing",
    description: "High-quality sticker printing and visual graphics for branding, promotional materials and displays.",
    image: photos.printing,
    icon: "◫",
  },
];

export const imageSets: string[][] = [
  [photos.booth1, photos.booth2, photos.booth3, photos.booth4, photos.display, photos.gallery],
  [photos.booth2, photos.booth3, photos.booth4, photos.booth1, photos.gallery, photos.display],
  [photos.reception, photos.lobby, photos.lounge, photos.furniture, photos.gallery, photos.display],
  [photos.cnc, photos.workshop, photos.wood, photos.furniture, photos.display, photos.gallery],
  [photos.furniture, photos.wood, photos.workshop, photos.lounge, photos.reception, photos.cnc],
  [photos.printing, photos.display, photos.gallery, photos.booth2, photos.booth3, photos.booth4],
];

export const projects: Project[] = [
  {
    id: "contemporary-expo-stall",
    title: "Contemporary Expo Stall",
    category: "Exhibition Stalls",
    description: "A refined exhibition environment balancing open hospitality areas, integrated product displays and clear brand visibility.",
    services: ["Concept development", "Custom fabrication", "On-site installation"],
    images: imageSets[0],
  },
  {
    id: "retail-brand-activation",
    title: "Retail Brand Activation",
    category: "Mall Activations",
    description: "A compact, high-impact retail activation created to encourage interaction and put the campaign identity at the centre.",
    services: ["Spatial planning", "Brand application", "Production"],
    images: imageSets[1],
  },
  {
    id: "custom-reception-furniture",
    title: "Custom Reception Furniture",
    category: "Furniture",
    description: "A made-to-measure reception environment with warm material detailing and a practical, welcoming layout.",
    services: ["Furniture design", "Joinery", "Finishing"],
    images: imageSets[2],
  },
  {
    id: "precision-cnc-feature-wall",
    title: "Precision CNC Feature Wall",
    category: "CNC & Fabrication",
    description: "An intricate architectural feature produced with accurate CNC routing and careful hand finishing.",
    services: ["Digital preparation", "CNC cutting", "Installation"],
    images: imageSets[3],
  },
  {
    id: "bespoke-wood-metal-display",
    title: "Bespoke Wood & Metal Display",
    category: "CNC & Fabrication",
    description: "A modular display system combining timber warmth with a precise powder-coated metal structure.",
    services: ["Technical detailing", "Wood and iron works", "Assembly"],
    images: imageSets[4],
  },
  {
    id: "branded-promotional-installation",
    title: "Branded Promotional Installation",
    category: "Printing & Branding",
    description: "A vibrant promotional installation built around consistent graphics and durable display components.",
    services: ["Artwork preparation", "Large-format printing", "Application"],
    images: imageSets[5],
  },
];

// Add any number of image/video slides here; the carousel reads this list dynamically.\nexport const filters = [
  "All Projects",
  "Exhibition Stalls",
  "Mall Activations",
  "Furniture",
  "CNC & Fabrication",
  "Printing & Branding",
];

export const heroSlides: HeroSlide[] = [
  {
    type: "image",
    src: photos.booth1,
    eyebrow: "Creative Production Interior",
    title: (
      <>
        From Concepts
        <br />
        to Impactful Spaces
      </>
    ),
    copy: "We design, build and deliver creative setups, custom furniture, mall activities, expo stalls, wood & iron works, CNC cutting, and sticker printing — all under one roof.",
  },
  {
    type: "image",
    src: photos.booth4,
    eyebrow: "Exhibitions & Brand Experiences",
    title: (
      <>
        Make Your Brand
        <br />
        Stand Out
      </>
    ),
    copy: "Distinctive expo stalls and branded environments, shaped around your vision and built to make an impression.",
  },
  {
    type: "video",
    src: "https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4",
    eyebrow: "Designed to Engage",
    title: (
      <>
        Spaces That
        <br />
        Bring Ideas to Life
      </>
    ),
    copy: "From mall activations to custom installations, we turn creative ideas into memorable experiences.",
  },
  {
    type: "image",
    src: photos.reception,
    eyebrow: "Craftsmanship & Detail",
    title: (
      <>
        Made Around
        <br />
        Your Vision
      </>
    ),
    copy: "Custom furniture, precision CNC cutting and wood & iron works — thoughtfully produced from concept to completion.",
  },
];

export const benefits = [
  ["Diverse Capabilities", "Multiple creative production and fabrication services."],
  ["Tailored Solutions", "Work adapted to the needs of each project."],
  ["Attention to Detail", "Focus on material, finishing and execution."],
  ["Coordinated Delivery", "A practical approach from preparation through installation."],
];
