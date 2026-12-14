import { Track } from '../types/curriculum';
import { htmlLessons } from './htmlLessons';
import { cssLessons } from './cssLessons';
import { jsLessons } from './jsLessons';

export const TRACKS: Track[] = [
  {
    id: 'html',
    name: 'مسار هيكلة الويب (HTML5)',
    englishName: 'HTML5 Structure',
    badge: 'الأساس المتين',
    tagline: 'بناء الهيكل العظمي وتنظيم محتوى أي موقع على الويب',
    description: 'تعلم لغة ترميز النص التشعبي من الصفر: الوسوم، العناوين، القوائم، الصور، الجداول، النماذج، والهيكل الدلالي الحديث لمواقع سريعة ومفهومة لمحركات البحث.',
    themeColor: {
      primary: '#f97316',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/30',
      text: 'text-orange-400',
      glow: 'shadow-orange-500/20'
    },
    iconName: 'FileCode2',
    lessons: htmlLessons
  },
  {
    id: 'css',
    name: 'مسار تنسيق ومظهر الويب (CSS3)',
    englishName: 'CSS3 Styling & Layout',
    badge: 'الجمال والتفاعل البصري',
    tagline: 'إتقان الألوان، نموذج الصندوق، Flexbox و Grid والحركات المتجاوبة',
    description: 'تحويل الهيكل العظمي إلى صفحات ساحرة وأنيقة تتكيف بذكاء مع كافة شاشات الهواتف والحواسب، مع فهم عميق لنظم التوزيع الحديثة والحركات الإطارية.',
    themeColor: {
      primary: '#38bdf8',
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/30',
      text: 'text-sky-400',
      glow: 'shadow-sky-500/20'
    },
    iconName: 'Palette',
    lessons: cssLessons
  },
  {
    id: 'javascript',
    name: 'مسار منطق وبرمجة الويب (JavaScript ES6+)',
    englishName: 'JavaScript ES6+ Logic',
    badge: 'عقل الويب الذكي',
    tagline: 'التحكم بالصفحة، الأحداث، الدوال، المصفوفات، والعمليات غير المتزامنة',
    description: 'إكساب موقعك الروح والتفكير الديناميكي: التفاعل اللحظي مع المستخدمين، التحكم بالـ DOM، معالجة البيانات، والاتصال بالخوادم عبر الـ APIs.',
    themeColor: {
      primary: '#eab308',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400',
      glow: 'shadow-yellow-500/20'
    },
    iconName: 'Cpu',
    lessons: jsLessons
  }
];

export const getAllLessons = () => {
  return [...htmlLessons, ...cssLessons, ...jsLessons];
};

export const getLessonById = (id: string) => {
  return getAllLessons().find(l => l.id === id);
};

export const getTrackById = (id: string) => {
  return TRACKS.find(t => t.id === id);
};
