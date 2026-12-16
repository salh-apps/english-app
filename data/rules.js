// قواعد التطبيق في مكان واحد
export const PASS = 0.9;        // النجاح في أي امتحان
export const EXAM_SIZE = 80;    // أسئلة امتحان الليفل
export const CHECKPOINT_SIZE = { 5: 100, 10: 120, 20: 150 }; // الامتحانات التراكمية
export const pct = (x) => `${Math.round(x * 100)}%`;
