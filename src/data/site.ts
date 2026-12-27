import type { ImageMetadata } from 'astro';

import cateringManager from '../assets/projects/catering-manager.webp';
import mateMundo from '../assets/projects/mate-mundo.webp';
import kitaAdventure from '../assets/projects/kita-adventure.webp';
import whatsappClone from '../assets/projects/whatsapp-clone.webp';
import prm from '../assets/projects/prm.webp';
import notitasNadja from '../assets/projects/notitas-nadja.webp';
import beChef from '../assets/projects/be-chef.webp';
import saborLatino from '../assets/projects/sabor-latino.webp';
import alfayataMasonica from '../assets/projects/alfayata-masonica.webp';
import trabibi from '../assets/projects/trabibi.webp';
import personalTrainer from '../assets/projects/personal-trainer.webp';
import caminoVivo from '../assets/projects/camino-vivo.webp';
import dresscode from '../assets/projects/dresscode.webp';
import padelCrew from '../assets/projects/4padel-crew.webp';
import padelTeamChallenge from '../assets/projects/padel-team-challenge.webp';
import padelAmericano from '../assets/projects/padel-americano.webp';
import saveOliver from '../assets/projects/save-oliver.webp';
import trucoCounter from '../assets/projects/truco-counter.webp';

export const profile = {
  name: 'Pablo Cigoy',
  role: 'Software Developer',
  location: 'Berlin, Germany',
  email: 'pablocigoy@gmail.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pablo-cigoy' },
    { label: 'GitHub', href: 'https://github.com/Pablo-Mdz' },
    { label: 'Medium', href: 'https://medium.com/@pablocigoy' },
  ],
};

export type Category = 'web' | 'mobile' | 'uxui' | 'ai';

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'uxui', label: 'UX/UI' },
  { id: 'ai', label: 'AI' },
];

export interface Project {
  title: string;
  kind: string;
  categories: Category[];
  stack: string[];
  /** One or two lines shown on the card. */
  summary?: string;
  cardText?: string;
  cardTech?: string;
  detailTitle?: string;
  detailText?: string;
  cover?: 'crew' | 'dresscode';
  image: ImageMetadata;
  href?: string;
  demoHref?: string;
}

export const projects: Project[] = [
  {
    title: '4PADEL Crew',
    kind: 'Club operations platform',
    stack: [
      'Next.js',
      'TypeScript',
      'Claude API',
      'Supabase',
      'Gmail API',
      'Google Drive API',
      'Vercel',
    ],
    cardText:
      'I built this app on my own. At 4PADEL Berlin, 10 people use it daily for shifts, emails and events.',
    cardTech: 'Next.js · Supabase · Claude API',
    detailTitle: 'Running a club from one app',
    summary:
      'I designed and built 4PADEL Crew independently. Ten people at our Berlin club use it daily to coordinate shifts, reply to customers in three languages and prepare event quotes. Managers can also review staff reports and track court occupancy.',
    detailText:
      'For event quotes, I separated pricing from text generation. The app calculates amounts from the club’s rates. Claude drafts the email in the customer’s language, and staff review it before sending.',
    cover: 'crew',
    demoHref: '/demo/4padel-crew/',
    categories: ['ai', 'web', 'uxui'],
    image: padelCrew,
  },
  {
    title: 'DressCode',
    kind: 'AI personal stylist · wardrobe PWA',
    stack: [
      'React',
      'TypeScript',
      'Firebase',
      'Cloud Functions',
      'Claude API',
      'PWA',
      'ONNX Runtime Web',
    ],
    cardText:
      'A mobile stylist that builds outfits from your own wardrobe and plans what to pack for the weather.',
    cardTech: 'React · Firebase · ONNX Runtime',
    detailTitle: 'Outfits from clothes you already own',
    summary:
      'I built a mobile web app that turns wardrobe photos into an inventory. It removes the background on the device, then tags each piece by color, season and formality.',
    detailText:
      'An outfit recommendation has to match items in the user’s wardrobe. For travel, I combined those items with the destination forecast to create daily looks and a packing list without duplicates.',
    cover: 'dresscode',
    href: 'https://github.com/Pablo-Mdz/DressCode',
    categories: ['ai', 'web', 'uxui'],
    image: dresscode,
  },
  {
    title: 'Personal Trainer',
    kind: 'Gym logger with AI coach',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Claude API'],
    cardText:
      'A workout tracker with an AI coach that adapts its advice to your goals and recent training sessions.',
    cardTech: 'React · PostgreSQL · Supabase',
    detailTitle: 'Workout history that informs the next session',
    summary:
      'I built a mobile-first workout tracker that preserves an active session across screens. I can log a full exercise in one tap and review progress over time.',
    detailText:
      'A Supabase Edge Function sends the coach a profile, routines and the five most recent sessions. PostgreSQL row-level security keeps each account’s training data separate.',
    categories: ['ai', 'web', 'mobile'],
    image: personalTrainer,
  },
  {
    title: 'Padel Tournaments',
    kind: 'Live tournament scoring · 4PADEL Berlin',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Vitest', 'PWA', 'BroadcastChannel API'],
    cardText:
      'Staff enter scores on a tablet. Players see live standings on their phones and the club TV.',
    cardTech: 'React · TypeScript · Vitest',
    detailTitle: 'One scorekeeper, three screens',
    summary:
      'I built this live scoring app for tournaments at 4PADEL Berlin. Staff enter scores on a tablet, players follow standings on their phones and the club TV shows a dedicated display.',
    detailText:
      'I isolated scoring and tie-break rules in a TypeScript engine with Vitest tests. The app saves changes locally so the scorekeeper can keep working without a connection.',
    href: 'https://github.com/Pablo-Mdz/padel-Tournaments',
    categories: ['web', 'uxui'],
    image: padelTeamChallenge,
  },
  {
    title: 'Camino Vivo',
    kind: 'Personal journey · travels & recipes',
    stack: [
      'React',
      'TypeScript',
      'Firebase',
      'Netlify Functions',
      'Claude API',
      'Puppeteer',
      'i18next',
    ],
    cardText: 'A travel site in three languages that turns handwritten recipes into editable drafts.',
    cardTech: 'React · Firebase · Claude API',
    detailTitle: 'From handwritten recipes to editable drafts',
    summary:
      'I designed a trilingual travel and cooking site with a custom publishing tool. An editor can upload a handwritten recipe, review the extracted ingredients and steps, then publish it.',
    detailText:
      'I put image processing behind a serverless function that verifies the user’s token and requests structured recipe data from Claude. I prerendered the public pages for search engines.',
    href: 'https://caminovivo.es',
    categories: ['ai', 'web'],
    image: caminoVivo,
  },
  {
    title: 'Arreos Masónicos',
    kind: 'AI-powered catalog & CMS',
    stack: ['React 19', 'Vite', 'Firebase', 'Vercel Functions', 'Claude API', 'Gemini', 'Tailwind'],
    cardText:
      'A tailor’s catalog that uses AI to create product images and compare them with the originals.',
    cardTech: 'React · Claude API · Gemini',
    detailTitle: 'A catalog for a specialist tailor',
    summary:
      'I built Alfayata Masónica for a maker of handcrafted Masonic regalia in Mendoza. The admin panel turns phone photos into consistent catalog images.',
    detailText:
      'I connected two models in a review process. Claude prepares a shot description, Gemini produces the image, and Claude compares it with the original before publication.',
    href: 'https://alfayatamasonicamdz.vercel.app/',
    categories: ['ai', 'web'],
    image: alfayataMasonica,
  },
  {
    title: 'Trabibi',
    kind: 'AI travel interpreter · Egyptian Arabic',
    categories: ['ai', 'web'],
    stack: ['React', 'Vite', 'Tailwind', 'Claude API', 'Web Speech API'],
    summary:
      'A pocket interpreter for travelling in Egypt. Speak Spanish and get Egyptian Arabic in script, phonetics and audio; let the other person answer in Arabic and read it back in Spanish. Includes a turn-based conversation mode and an offline phrasebook.',
    image: trabibi,
    href: 'https://github.com/Pablo-Mdz/trabibi',
  },
  {
    title: 'Catering Manager',
    kind: 'iOS App',
    categories: ['mobile'],
    stack: ['Swift', 'Firebase', 'REST API', 'MVVM'],
    image: cateringManager,
    href: 'https://medium.com/@pablocigoy/catering-manager-a-catering-event-management-tool-developed-with-swiftui-dd5fe95964cc',
  },
  {
    title: 'Mate Mundo',
    kind: 'iOS App',
    categories: ['mobile'],
    stack: ['Swift', 'Firebase', 'Xcode', 'MVVM'],
    image: mateMundo,
    href: 'https://medium.com/@pablocigoy/matemundo-your-ultimate-yerba-mate-marketplace-app-for-ios-50226025e514',
  },
  {
    title: 'Kita Adventure',
    kind: 'Android App',
    categories: ['mobile'],
    stack: ['Kotlin', 'Android Studio', 'Figma', 'MVVM'],
    image: kitaAdventure,
    href: 'https://medium.com/@pablocigoy/case-study-abenteuer-kita-facilitating-communication-and-engagement-in-early-childhood-education-e14857209862',
  },
  {
    title: 'WhatsApp Clone',
    kind: 'Android App',
    categories: ['mobile'],
    stack: ['Android'],
    image: whatsappClone,
    href: 'https://github.com/Pablo-Mdz/WhatsSyntax',
  },
  {
    title: 'PRM',
    kind: 'UX/UI App Design',
    categories: ['uxui'],
    stack: ['Figma', 'UX Research'],
    image: prm,
    href: 'https://medium.com/@pablocigoy/project-resources-management-ein-ux-ui-designprojekt-zur-f%C3%B6rderung-der-effektiven-zusammenarbeit-3a2b3dae2836',
  },
  {
    title: 'Notitas von Nadja',
    kind: 'UX/UI App Design',
    categories: ['uxui'],
    stack: ['Figma', 'iOS vs Android'],
    image: notitasNadja,
    href: 'https://medium.com/@pablocigoy/ux-ui-design-comparison-android-vs-ios-9c2559f5c3d1',
  },
  {
    title: 'Be Chef',
    kind: 'Website',
    categories: ['web'],
    stack: ['JavaScript', 'React'],
    image: beChef,
    href: 'https://be-chef.netlify.app/',
  },
  {
    title: 'Sabor Latino',
    kind: 'Website',
    categories: ['web'],
    stack: ['JavaScript', 'Handlebars'],
    image: saborLatino,
  },
  {
    title: 'Padel Americano',
    kind: 'Website',
    categories: ['web'],
    stack: ['JavaScript'],
    image: padelAmericano,
    href: 'https://padel-americano.netlify.app/',
  },
  {
    title: 'Save Oliver from His Fears',
    kind: 'Browser Game',
    categories: ['web'],
    stack: ['JavaScript', 'P5.js'],
    image: saveOliver,
    href: 'https://pablo-mdz.github.io/Game-P5-Shooting/',
  },
  {
    title: 'Truco Counter',
    kind: 'Website',
    categories: ['web'],
    stack: ['JavaScript'],
    image: trucoCounter,
    href: 'https://dulcet-pudding-105e47.netlify.app/',
  },
];

export interface TimelineItem {
  date: string;
  title: string;
  place: string;
  text: string;
}

export const experience: TimelineItem[] = [
  {
    title: 'Deputy Manager',
    place: '4PADEL Berlin Reinickendorf',
    text: 'I oversee the club’s day-to-day operations and manage the team. I also develop internal software that automates reporting and helps staff handle customer requests and event bookings.',
    date: 'Aug 2025 – Present',
  },
  {
    title: 'Volunteer Front-End Teacher',
    place: 'ReDI School of Digital Integration',
    text: 'I teach HTML and CSS through hands-on projects in a multicultural classroom.',
    date: 'May 2023 – Present',
  },
  {
    title: 'Head Chef',
    place: 'Restaurants and private catering',
    text: 'I led kitchen teams in Germany, Brazil, Mexico, France and Argentina.',
    date: '2009 – 2021',
  },
];
export const education: TimelineItem[] = [
  {
    title: 'Mobile Developer',
    place: 'IHK Südthüringen',
    text: 'Professional qualification awarded after a project presentation and technical interview.',
    date: 'Sep 2024',
  },
  {
    title: 'Mobile App Development',
    place: 'Syntax Institut',
    text: 'One year of full-time training in iOS and Android development. I designed interfaces in Figma and built native apps with Swift and Kotlin.',
    date: 'Aug 2023 – Aug 2024',
  },
  {
    title: 'Web Development Bootcamp',
    place: 'Ironhack',
    text: 'Full-time bootcamp focused on building full-stack web applications with React, Node.js, Express and MongoDB.',
    date: 'Oct 2022 – Dec 2022',
  },
];

export const services = [
  {
    title: 'Mobile App Development',
    text: 'Certified mobile developer building intuitive, efficient apps for Android and iOS. User-centric design and seamless functionality with Kotlin and Swift.',
    tags: ['Swift', 'SwiftUI', 'Kotlin', 'MVVM'],
  },
  {
    title: 'Full Stack Web Development',
    text: 'Dynamic, responsive websites and web apps with the MERN stack, RESTful APIs and UI/UX best practices.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'UI/UX Design',
    text: 'Visually clear, user-friendly interfaces grounded in research — so people enjoy using the product and find it easy to navigate.',
    tags: ['Figma', 'Research', 'Prototyping'],
  },
  {
    title: 'AI-Powered Applications',
    text: 'Custom applications built with AI, shaped to each need — from intelligent features to automated workflows. Solid engineering fundamentals, delivered faster with AI tools.',
    tags: ['LLM integration', 'Automation', 'AI agents', 'Rapid prototyping'],
  },
];

const hrefOf = (title: string) => {
  const href = projects.find((p) => p.title === title)?.href;
  if (!href) throw new Error(`No project link for article "${title}"`);
  return href;
};

export const articles = [
  {
    title: 'Catering Manager — an event management tool built with SwiftUI',
    meta: 'Swift · Firebase · REST API · MVVM',
    href: hrefOf('Catering Manager'),
  },
  {
    title: 'Mate Mundo — a yerba mate marketplace app for iOS',
    meta: 'Swift · Firebase · Xcode · MVVM',
    href: hrefOf('Mate Mundo'),
  },
  {
    title: 'Case study: Abenteuer Kita — communication in early childhood education',
    meta: 'Kotlin · Android Studio · Figma · MVVM',
    href: hrefOf('Kita Adventure'),
  },
  {
    title: 'Project Resources Management — a UX/UI design project',
    meta: 'UX & UI research with Figma',
    href: hrefOf('PRM'),
  },
  {
    title: 'Notitas von Nadja — UX/UI comparison between Android and iOS',
    meta: 'Platform design guidelines',
    href: hrefOf('Notitas von Nadja'),
  },
];
