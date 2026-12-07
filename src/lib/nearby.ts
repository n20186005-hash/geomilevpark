import type { PublishedLocale } from './seo';
import { places } from './nearby-places';

type Translation = {
  name: string;
  intro: string;
  kind: string;
  tagline: string;
  culture: string;
  rules: string;
  operator: string;
  history: string;
  design: string;
  observation: string;
  faq: [string, string][];
  hours: string;
  price: string;
  transport: string;
  route: [string, string, string];
  photo: string;
  tips: string;
  stay: string;
  duration: string;
};

export type Place = {
  slug: string;
  address: string;
  mapQuery?: string;
  operatorSource?: string;
  source: string;
  rating?: { value: number; count: number; source: string; publisher: string; date?: string };
  image?: { path: string; credit: string; source: string };
  copy: Record<PublishedLocale, Translation>;
};

export { places };

export const labels = {
  en: {
    walkingDirections: 'Walking directions',
    entrance: 'Visitor entrance', management: 'Managed by', quickPlan: 'How to plan your visit', onward: 'Continue to a nearby attraction', planQuestion: 'How should I plan a short visit?',
    explore: 'Explore', highlights: 'Highlights', kind: 'Attraction type', destination: 'City and country', city: 'Sofia, Bulgaria', discover: 'History, design and local life', history: 'Historical background', culture: 'Local life and visitor experience', rules: 'Before you go', ratingFrom: 'Google ratings via',
    directory: 'Places to visit near Geo Milev Park', directoryIntro: 'Plan a second stop in Sofia, from a forest walk to hands-on science and museum collections.',
    home: 'Geo Milev Park', about: (name: string) => `About ${name}`, design: 'Architecture and landscape', observation: 'What to look for', facts: 'Visitor information', address: 'Address or entrance',
    duration: 'Suggested time', hours: 'Opening hours', tickets: 'Tickets and fees', transport: 'Getting there', route: 'Suggested route',
    tips: 'Planning tips', photos: 'Photo spot', stay: 'Where to stay', reviews: 'Visitor reviews', openReviews: 'Read reviews on Google Maps',
    map: 'Address and directions', openMap: (name: string) => `Find ${name} on Google Maps`, source: 'Visitor information and announcements', faq: 'Frequently asked questions', next: 'More places nearby',
    faqQuestions: ['Which entrance should I use?', 'What does it cost?', 'How long should I allow?'],
  },
  zh: {
    walkingDirections: '步行导航',
    entrance: '实际入口', management: '管理单位', quickPlan: '第一次来怎么安排', onward: '顺路去下一站', planQuestion: '时间有限，怎么安排参观？',
    explore: '探索景点', highlights: '景区特色', kind: '景点类型', destination: '所在城市与国家', city: '保加利亚索菲亚', discover: '发现魅力', history: '历史背景', culture: '文化与核心体验', rules: '游览须知', ratingFrom: 'Google 评分摘录自',
    directory: '格奥·米列夫公园周边景点', directoryIntro: '从公园出发，在索菲亚安排下一站。森林步道、互动科学馆和博物馆都有各自的游览路线。',
    home: '格奥·米列夫公园', about: (name: string) => `关于${name}`, design: '建筑与景观特色', observation: '现场观察重点', facts: '基础信息', address: '地址或入口',
    duration: '建议停留', hours: '开放时间', tickets: '门票与费用', transport: '交通方式', route: '游览路线',
    tips: '游览建议', photos: '拍照机位', stay: '住宿建议', reviews: '游客评价', openReviews: '在 Google 地图查看游客评价',
    map: '地址与导航', openMap: (name: string) => `在 Google 地图查找${name}`, source: '查看景点游览信息与公告', faq: '常见问题', next: '更多周边景点',
    faqQuestions: ['导航应该定位到哪里？', '参观需要多少钱？', '建议安排多长时间？'],
  },
  bg: {
    walkingDirections: 'Пешеходен маршрут',
    entrance: 'Вход за посетители', management: 'Управление', quickPlan: 'Как да планирате посещението', onward: 'Следваща спирка наблизо', planQuestion: 'Как да организирам кратко посещение?',
    explore: 'Разгледайте мястото', highlights: 'Акценти', kind: 'Вид забележителност', destination: 'Град и държава', city: 'София, България', discover: 'История, облик и местен живот', history: 'Исторически контекст', culture: 'Местен живот и преживяване', rules: 'Преди посещението', ratingFrom: 'Оценки от Google чрез',
    directory: 'Забележителности край парк „Гео Милев“', directoryIntro: 'Планирайте следващата си спирка в София: разходка в гората, интерактивна наука или музейна колекция.',
    home: 'Парк „Гео Милев“', about: (name: string) => `За ${name}`, design: 'Архитектура и пейзаж', observation: 'Какво да разгледате', facts: 'Информация за посещение', address: 'Адрес или вход',
    duration: 'Препоръчително време', hours: 'Работно време', tickets: 'Билети и такси', transport: 'Как да стигнете', route: 'Маршрут за посещение',
    tips: 'Съвети за посещение', photos: 'Място за снимки', stay: 'Къде да отседнете', reviews: 'Отзиви на посетители', openReviews: 'Отзиви в Google Карти',
    map: 'Адрес и упътване', openMap: (name: string) => `Намерете ${name} в Google Карти`, source: 'Информация и съобщения за посещения', faq: 'Често задавани въпроси', next: 'Още места наблизо',
    faqQuestions: ['Към кой вход да се насоча?', 'Колко струва посещението?', 'Колко време да предвидя?'],
  },
};

export function localCopy(locale: string) {
  return labels[locale as PublishedLocale];
}

export function placeMap(place: Place) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(placeDestination(place));
}

export function placeWalkingDirections(place: Place) {
  const params = new URLSearchParams({ api: '1', destination: placeDestination(place), travelmode: 'walking' });
  return `https://www.google.com/maps/dir/?${params}`;
}

function placeDestination(place: Place) {
  return place.mapQuery ?? `${place.copy.bg.name}, ${place.address}, София`;
}

export function nearbyPath(slug?: string) {
  return slug ? `/nearby/${slug}` : '/nearby';
}
