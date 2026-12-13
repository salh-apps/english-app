// خريطة الـ100 ليفل. الليفلات الجاهزة بس هي اللي في READY.
import foundation from './foundation.js';
import l1 from './level01.js';
import l2 from './level02.js';
import l3 from './level03.js';
import l4 from './level04.js';
import l5 from './level05.js';

export const FOUNDATION = foundation;
export const READY = [l1, l2, l3, l4, l5];
export const PASS = 0.8;

export const STAGES = [
  { n: 1, name: 'مبتدئ', from: 1, to: 20, can: 'بتعرف الحروف وشوية كلمات، بس لسه مش بتكوّن جملة.' },
  { n: 2, name: 'أساسي', from: 21, to: 40, can: 'بتقول جمل بسيطة عن نفسك وعيلتك وأكلك.' },
  { n: 3, name: 'قبل المتوسط', from: 41, to: 60, can: 'بتحكي عن يومك، وتسأل وتجاوب في مواقف معروفة.' },
  { n: 4, name: 'متوسط', from: 61, to: 80, can: 'بتفهم محادثة عادية وترد، وتحكي اللي حصل امبارح.' },
  { n: 5, name: 'فوق المتوسط', from: 81, to: 100, can: 'بتناقش وتقول رأيك وتفهم أغلب الفيديوهات.' },
];

// عناوين المخطط للمرحلة الأولى
export const PLANNED = {
  6: 'السوق والأسعار', 7: 'الأرقام والوقت', 8: 'المواصلات', 9: 'الجو', 10: 'الصحة والجسم',
  11: 'اللبس والألوان', 12: 'الشغل', 13: 'الأماكن والاتجاهات', 14: 'الهوايات', 15: 'المدرسة والتعلم',
  16: 'الفندق والطلبات', 17: 'المكالمات', 18: 'المشاعر', 19: 'امبارح (الماضي)', 20: 'مراجعة المرحلة',
};

export const levelById = (id) => (id === 0 ? FOUNDATION : READY.find((l) => l.id === id));

// امتحانات تراكمية: كل 5 وكل 10 وكل 20 ليفل
export function checkpointsAfter(n) {
  const out = [];
  if (n % 5 === 0) out.push({ key: `c5-${n}`, from: n - 4, to: n, count: 40 });
  if (n % 10 === 0) out.push({ key: `c10-${n}`, from: n - 9, to: n, count: 50 });
  if (n % 20 === 0) out.push({ key: `c20-${n}`, from: n - 19, to: n, count: 60 });
  return out;
}
