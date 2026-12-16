import { lv } from '../lv.js';

export default lv(47, 'حجز السفر', 'تحجز رحلة وتقول التواريخ وتسأل عن السعر والاسترداد', `
@words
January | يناير | ❄️
February | فبراير | 💌
March | مارس | 🌱
April | أبريل | 🌧️
June | يونيو | ☀️
July | يوليو | 🏖️
August | أغسطس | 🌞
September | سبتمبر | 🍂
October | أكتوبر | 🎃
November | نوفمبر | 🍁
December | ديسمبر | 🎄
fourth | الرابع | 4️⃣
fifth | الخامس | 5️⃣
sixth | السادس | 6️⃣
seventh | السابع | 7️⃣
eighth | التامن | 8️⃣
ninth | التاسع | 9️⃣
tenth | العاشر | 🔟
twentieth | العشرين | 2️⃣
booking | حجز | 📒
package | باقة / رحلة جاهزة | 📦
agent | وكيل | 🧑‍💼
refund | استرداد فلوس | 💸
deposit | عربون | 💰
fee | رسوم | 🧾
itinerary | برنامج الرحلة | 🗺️
economy | اقتصادي | 💺
per person | للفرد | 🧍
fully booked | محجوز بالكامل | 🈵
adult | كبير (بالغ) | 🧑
@dialogue
Agent: Good morning. How can I help you? | صباح الخير. أقدر أساعدك إزاي؟
Ali: I want to book a holiday for my family. | عايز أحجز إجازة لعيلتي.
Agent: Where do you want to go? | عايز تروح فين؟
Ali: I want to go to Istanbul. | عايز أروح إسطنبول.
Agent: When do you want to travel? | عايز تسافر إمتى؟
Ali: In July, from the fifth to the tenth. | في يوليو، من الخامس للعاشر.
Agent: How many people are traveling? | قد إيه عدد المسافرين؟
Ali: Two adults and two children. | اتنين كبار واتنين أطفال.
Agent: Let me check. Yes, there are seats on the fifth of July. | خليني أشوف. أيوه، فيه كراسي يوم خمسة يوليو.
Ali: What is the price per person? | السعر كام للفرد؟
Agent: It is twenty thousand pounds per person. The flight and the hotel are included. | عشرين ألف جنيه للفرد. الطيران والفندق مشمولين.
Ali: Is there a deposit? | فيه عربون؟
Agent: Yes, you pay a deposit of five thousand pounds today. | أيوه، بتدفع عربون خمسة آلاف جنيه النهارده.
Ali: Can I get a refund? | ممكن أسترد الفلوس؟
Agent: Yes, you can cancel before the first of June and get a refund. | أيوه، تقدر تلغي قبل أول يونيو وتسترد.
Ali: Are there rooms with a sea view? | فيه أوض بإطلالة على البحر؟
Agent: Yes, but the sea view costs a little extra. | أيوه، بس الإطلالة على البحر بتكلّف زيادة شوية.
Ali: I will take it. Can I see the itinerary first? | هاخدها. ممكن أشوف برنامج الرحلة الأول؟
Agent: Of course. Here you are. | طبعا. اتفضل.
@dq
علي عايز يحجز إيه؟ | إجازة لعيلته ; تذكرة قطر ; فندق بس
عايز يروح فين؟ | إسطنبول ; دبي ; لندن
هيسافر إمتى؟ | من 5 لـ 12 يوليو ; من 1 لـ 5 يونيو ; في أغسطس
مين المسافرين؟ | اتنين كبار واتنين أطفال ; علي لوحده ; 3 كبار
السعر كام؟ | 20 ألف للفرد ; 5 آلاف ; 10 آلاف للفرد
العربون كام؟ | 5000 جنيه ; 20000 جنيه ; مفيش
يقدر يسترد الفلوس لحد إمتى؟ | قبل أول يونيو ; قبل الرحلة بيوم ; مش ممكن
@grammar
title: التواريخ: on the fifth of July و in July و from ... to ...
= الشهور: January و February و March و April و May و June و July و August و September و October و November و December. وبنكتبها بحرف كبير.
= in مع الشهر: in July. وon مع اليوم: on the fifth of July. أو on July 5th.
= الأرقام الترتيبية: first و second و third و fourth و fifth و sixth و seventh و eighth و ninth و tenth و twentieth.
= from ... to ... معناها "من ... إلى ...": from the fifth to the tenth.
= before معناها "قبل" وafter معناها "بعد": before the first of June.
= كلمات الحجز: How many people? Two adults and two children. وprice per person (السعر للفرد).
ex: I travel in July. | بسافر في يوليو.
ex: The flight is on the fifth of July. | الرحلة يوم خمسة يوليو.
ex: From the fifth to the tenth. | من الخامس للعاشر.
ex: My birthday is on the tenth of October. | عيد ميلادي يوم عشرة أكتوبر.
ex: You can cancel before the first of June. | تقدر تلغي قبل أول يونيو.
ex: The price is twenty thousand per person. | السعر عشرين ألف للفرد.
q: I travel ___ July. | in ; on ; at
q: The flight is ___ the fifth of July. | on ; in ; at
q: ___ the fifth to the tenth. (من) | From ; At ; In
q: From the fifth ___ the tenth. | to ; at ; in
q: You can cancel ___ the first of June. (قبل) | before ; after ; at
q: My birthday is ___ the tenth of October. | on ; in ; at
q: School starts ___ September. | in ; on ; at
q: The meeting is on the ___ of March. (الرابع) | fourth ; four ; forth
q: Today is the ___ of April. (الخامس) | fifth ; five ; fiveth
q: The ___ month of the year is June. (السادس) | sixth ; six ; sixed
q: The ___ month of the year is July. (السابع) | seventh ; seven ; sevened
q: The ___ month is August. (التامن) | eighth ; eight ; eigth
q: The ___ month is September. (التاسع) | ninth ; nine ; nineth
q: October is the ___ month. (العاشر) | tenth ; ten ; tenst
q: The ___ of the month is a holiday. (العشرين) | twentieth ; twenty ; twentyth
q: The first month is ___. (يناير) | January ; February ; March
q: The second month is ___. (فبراير) | February ; January ; April
q: The third month is ___. (مارس) | March ; April ; June
q: The month after March is ___. (أبريل) | April ; June ; July
q: Summer begins in ___. (يونيو) | June ; November ; January
q: It is very hot in ___. (أغسطس) | August ; December ; February
q: School begins in ___. (سبتمبر) | September ; April ; March
q: Autumn is ___. (أكتوبر) | October ; July ; June
q: The last month of the year is ___. (ديسمبر) | December ; November ; October
q: How ___ people are traveling? | many ; much ; long
q: The price is five thousand ___ person. | per ; for ; at
q: I want to ___ a room. (أحجز) | book ; books ; booked
q: I paid a ___ of one thousand pounds. (عربون) | deposit ; refund ; fee
q: Can I get a ___? (استرداد) | refund ; deposit ; package
q: The hotel is ___. (محجوز بالكامل) | fully booked ; economy ; per person
q: We bought a holiday ___. (باقة) | package ; itinerary ; agent
q: Please show me the ___. (برنامج الرحلة) | itinerary ; fee ; booking
@sentences
I want to book a holiday. | عايز أحجز إجازة.
I want to go to Istanbul. | عايز أروح إسطنبول.
I travel in July. | بسافر في يوليو.
The flight is on the fifth of July. | الرحلة يوم خمسة يوليو.
From the fifth to the tenth. | من الخامس للعاشر.
My birthday is on the tenth of October. | عيد ميلادي يوم عشرة أكتوبر.
School starts in September. | المدرسة بتبدأ في سبتمبر.
It is very hot in August. | الجو حر جدا في أغسطس.
It is cold in January. | الجو برد في يناير.
February is a short month. | فبراير شهر قصير.
March and April are warm. | مارس وأبريل دافيين.
June is the sixth month. | يونيو هو الشهر السادس.
July is the seventh month. | يوليو هو الشهر السابع.
August is the eighth month. | أغسطس هو الشهر التامن.
October is the tenth month. | أكتوبر هو الشهر العاشر.
November is after October. | نوفمبر بعد أكتوبر.
December is the last month. | ديسمبر هو آخر شهر.
Today is the fourth of April. | النهارده أربعة أبريل.
Tomorrow is the fifth. | بكرة خمسة.
The meeting is on the twentieth of March. | الاجتماع يوم عشرين مارس.
You can cancel before the first of June. | تقدر تلغي قبل أول يونيو.
How many people are traveling? | قد إيه عدد المسافرين؟
The price is twenty thousand per person. | السعر عشرين ألف للفرد.
You pay a deposit today. | بتدفع عربون النهارده.
Can I get a refund? | ممكن أسترد الفلوس؟
The hotel is fully booked. | الفندق محجوز بالكامل.
We bought a holiday package. | اشترينا باقة إجازة.
I want an economy seat. | عايز كرسي اقتصادي.
Can I see the itinerary? | ممكن أشوف برنامج الرحلة؟
The booking fee is two hundred pounds. | رسوم الحجز مئتين جنيه.
@chat في شركة السياحة
How can I help you? | I want to book a holiday. ; I want to books a holiday. ; I want book a holiday.
Where do you want to go? | I want to go to Istanbul. ; I want go to Istanbul. ; I want to going to Istanbul.
When do you want to travel? | In July, from the fifth to the tenth. ; On July, from the fifth to the tenth. ; In July, from fifth in twelfth.
How many people are traveling? | Two adults and two children. ; Two adult and two child. ; Two adults and two childs.
The price is twenty thousand per person. | Is there a deposit? ; Are there a deposit? ; There is a deposit?
Yes, five thousand pounds today. | Can I get a refund? ; Can I get refund a? ; Can I getting a refund?
@chat التواريخ
When is your birthday? | It is on the tenth of October. ; It is in the tenth of October. ; It is on tenth October of.
When does school start? | It starts in September. ; It starts on September. ; It start in September.
What is today's date? | It is the fourth of April. ; It is fourth the of April. ; It are the fourth of April.
When is the meeting? | It is on the twentieth of March. ; It is in the twentieth of March. ; It is on twentieth March the.
Which is the last month? | December is the last month. ; December are the last month. ; December is last month the.
Which month is the hottest? | August is the hottest. ; August is the most hot. ; August is the hotter.
@chat فندق الرحلة
Do you have any rooms available? | Yes, from the fifth to the tenth. ; Yes, from fifth to twelfth. ; Yes, from the fifth at the tenth.
Is there a room with a sea view? | Yes, but it costs extra. ; Yes, but it cost extra. ; Yes, but it costs extras.
Is the hotel fully booked in August? | Yes, it is fully booked. ; Yes, it fully booked is. ; Yes, it are fully booked.
Can I see the itinerary? | Of course. Here you are. ; Of course. Here are you. ; Of courses. Here you are.
Is the flight economy? | Yes, it is an economy seat. ; Yes, it are an economy seat. ; Yes, it is a economies seat.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@pairs
fifth | fifty
tenth | tent
deposit | defeat
refund | refine
fee | fear
agent | angel
@mission
اكتب 5 جمل عن رحلة تحلم بيها: I want to go to ... in ... from the ... to the ... The price is ... per person. وبعدين اكتب شهور السنة بالترتيب واقراها بصوت عالي.
`);
