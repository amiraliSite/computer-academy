import { topics as programming } from './programming';
import { topics as security } from './security';
import { topics as hardware } from './hardware';
import { topics as software } from './software';
import { topics as network } from './network';
import { topics as ai } from './ai';
import { topics as mobile } from './mobile';
import { topics as data } from './data';
import { topics as gamedev } from './gamedev';
import { topics as design } from './design';
import { topics as robotics } from './robotics';
import { topics as career } from './career';

export const CATEGORIES = [
  {
    id: 'programming',
    name: 'برنامه‌نویسی',
    desc: 'از سلام دنیا تا معماری نرم‌افزار؛ زبان کامپیوتر را یاد بگیر.',
    color: '#8b5cf6',
    icon: 'code',
  },
  {
    id: 'security',
    name: 'هک و امنیت',
    desc: 'بفهم مهاجمان چطور فکر می‌کنند و دیوار دفاعی‌ات را محکم کن.',
    color: '#fb7185',
    icon: 'shield',
  },
  {
    id: 'hardware',
    name: 'سخت‌افزار',
    desc: 'قطعات را بشناس، مقایسه کن و مثل یک حرفه‌ای مونتاژ کن.',
    color: '#fbbf24',
    icon: 'cpu',
  },
  {
    id: 'software',
    name: 'نرم‌افزار و سیستم‌عامل',
    desc: 'از ویندوز و لینوکس تا مجازی‌سازی و پایگاه داده.',
    color: '#22d3ee',
    icon: 'window',
  },
  {
    id: 'network',
    name: 'شبکه و اینترنت',
    desc: 'پشت‌صحنه اینترنت را کشف کن؛ از IP تا رایانش ابری.',
    color: '#34d399',
    icon: 'globe',
  },
  {
    id: 'ai',
    name: 'هوش مصنوعی و آینده',
    desc: 'یادگیری ماشین، مدل‌های زبانی و تکنولوژی‌های فردا.',
    color: '#f472b6',
    icon: 'sparkles',
  },
  {
    id: 'mobile',
    name: 'موبایل و اپلیکیشن',
    desc: 'اپ اندروید و iOS بساز؛ از اندروید استودیو تا فلاتر و انتشار.',
    color: '#38bdf8',
    icon: 'mobile',
  },
  {
    id: 'data',
    name: 'علم داده و تحلیل',
    desc: 'اکسل، SQL و پایتون؛ از عدد خام تا تصمیم هوشمند.',
    color: '#a3e635',
    icon: 'chart',
  },
  {
    id: 'gamedev',
    name: 'بازی‌سازی',
    desc: 'ایده، گیم‌پلی، موتور بازی و انتشار؛ اولین بازی‌ات را بساز.',
    color: '#f97316',
    icon: 'gamepad',
  },
  {
    id: 'design',
    name: 'طراحی و رابط کاربری',
    desc: 'UI و UX با فیگما؛ رنگ، تایپوگرافی و پروتوتایپ حرفه‌ای.',
    color: '#e879f9',
    icon: 'palette',
  },
  {
    id: 'robotics',
    name: 'رباتیک و اینترنت اشیا',
    desc: 'آردوینو، سنسور و خانه هوشمند؛ کد را به دنیای واقعی وصل کن.',
    color: '#60a5fa',
    icon: 'robot',
  },
  {
    id: 'career',
    name: 'درآمد و مهارت شغلی',
    desc: 'مشاغل کامپیوتر، فریلنسری، رزومه و درآمد ریموت جهانی.',
    color: '#22c55e',
    icon: 'briefcase',
  },
];

export const TOPICS = [
  ...programming,
  ...security,
  ...hardware,
  ...software,
  ...network,
  ...ai,
  ...mobile,
  ...data,
  ...gamedev,
  ...design,
  ...robotics,
  ...career,
];

export const TOTAL_CHAPTERS = TOPICS.reduce((s, t) => s + t.chapters.length, 0);

export const faNum = (n) =>
  String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

export const getTopic = (id) => TOPICS.find((t) => t.id === id);

export function getNeighbors(id) {
  const i = TOPICS.findIndex((t) => t.id === id);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: TOPICS[(i - 1 + TOPICS.length) % TOPICS.length],
    next: TOPICS[(i + 1) % TOPICS.length],
  };
}

export function getRelated(topic) {
  return TOPICS.filter((t) => t.cat === topic.cat && t.id !== topic.id).slice(0, 3);
}
