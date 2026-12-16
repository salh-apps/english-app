import { lv } from '../lv.js';

export default lv(54, 'الإيجار والسكن', 'تدوّر على شقة وتسأل عن الإيجار والعقد والمرافق وتنقل', `
@words
apartment | شقة | 🏢
furnished | مفروشة | 🛋️
unfurnished | فاضية (من غير عفش) | 📦
living room | أوضة المعيشة | 🛋️
bedroom | أوضة نوم | 🛏️
furniture | عفش / أثاث | 🪑
sofa | كنبة | 🛋️
elevator | أسانسير | 🛗
stairs | سلم | 🪜
ground floor | الدور الأرضي | ⬇️
roof | السطح | 🏠
parking | جراج / ركنة | 🅿️
neighborhood | حي / منطقة | 🏘️
center | وسط / مركز | 📍
space | مساحة | 📐
contract | عقد | 📃
tenant | مستأجر | 🧑‍💼
utilities | فواتير الخدمات | 💡
gas | غاز | 🔥
noise | دوشة | 🔊
move in | يستلم السكن | 📥
move out | يخلّي السكن | 📤
roommate | زميل سكن | 👥
renew | يجدّد | 🔄
notice | إخطار | 📢
cozy | دافي ومريح | 🕯️
spacious | واسع | 📏
heating | تدفئة | 🔥
lease | عقد إيجار | 🗒️
agreement | اتفاق | 🤝
@dialogue
Mona: Hello. I am looking for an apartment to rent. | أهلا. أنا بدوّر على شقة للإيجار.
Agent: What kind of apartment do you want? | عايزة شقة إزاي؟
Mona: A spacious one with two bedrooms and a living room. | واسعة وفيها أوضتين نوم وأوضة معيشة.
Agent: Furnished or unfurnished? | مفروشة ولا فاضية؟
Mona: Unfurnished, please. I have my furniture. | فاضية لو سمحت. عندي عفشي.
Agent: I have a nice one in a quiet neighborhood. It is on the third floor. | عندي واحدة حلوة في منطقة هادية. في الدور التالت.
Mona: Is there an elevator? I don't like stairs. | فيه أسانسير؟ أنا مش بحب السلم.
Agent: Yes, and there is parking too. | أيوه، وفيه جراج كمان.
Mona: How much is the rent? | الإيجار كام؟
Agent: Six thousand pounds per month. The utilities are extra. | ستة آلاف جنيه في الشهر. وفواتير الخدمات زيادة.
Mona: That is a little expensive. Is there a deposit? | ده غالي شوية. فيه تأمين؟
Agent: Yes, two months. You will sign a contract for one year. | أيوه، شهرين. وهتوقّعي عقد لمدة سنة.
Mona: Can I renew it after a year? | ممكن أجدّده بعد سنة؟
Agent: Yes, but you must give notice two months before. | أيوه، بس لازم تبلّغي قبلها بشهرين.
Mona: Good. Can I see it today? | تمام. ممكن أشوفها النهارده؟
Agent: Of course. Let's go now. | طبعا. يلا نروح دلوقتي.
@dq
منى بتدوّر على إيه؟ | شقة للإيجار ; شقة للبيع ; بيت فيه جنينة
الشقة المطلوبة فيها كام أوضة نوم؟ | أوضتين ; تلاتة ; واحدة
منى عايزة شقة مفروشة ولا لأ؟ | لأ ، فاضية ; أيوه ، مفروشة ; مش مهم
الشقة في أنهي دور؟ | التالت ; الأول ; الأرضي
الإيجار كام؟ | ستة آلاف جنيه ; ألفين جنيه ; عشرة آلاف جنيه
مدة العقد قد إيه؟ | سنة ; ستة شهور ; شهرين
لازم تبلّغ قبل التجديد بقد إيه؟ | شهرين ; أسبوع ; شهر
@grammar
title: السكن: There is / There are و how many و which floor
= There is + مفرد / There are + جمع: There is an elevator. There are two bedrooms.
= Is there ...? / Are there ...? للسؤال: Is there parking? Are there any stairs?
= How many bedrooms are there? سؤال عن العدد، وWhat floor is it on? سؤال عن الدور.
= on the third floor / in the center / in a quiet neighborhood: على الدور / في وسط / في منطقة.
= will + فعل للوعد: I will sign the contract. You will pay the rent every month.
= must + فعل بمعنى "لازم": You must give notice. You must pay the deposit.
ex: There is an elevator. | فيه أسانسير.
ex: There are two bedrooms. | فيه أوضتين نوم.
ex: Is there parking? | فيه جراج؟
ex: What floor is it on? | هي في أنهي دور؟
ex: It is on the third floor. | هي في الدور التالت.
ex: You must give notice. | لازم تبلّغ.
q: There ___ an elevator. | is ; are ; am
q: There ___ two bedrooms. | are ; is ; am
q: ___ there parking? | Is ; Are ; Do
q: ___ there any stairs? | Are ; Is ; Does
q: How ___ bedrooms are there? | many ; much ; more
q: What ___ is it on? (الدور) | floor ; roof ; space
q: It is ___ the third floor. | on ; in ; at
q: It is ___ a quiet neighborhood. | in ; on ; at
q: I will ___ the contract. (أوقّع) | sign ; signs ; signed
q: You will ___ the rent every month. | pay ; pays ; paying
q: You must give ___. (إخطار) | notice ; noise ; space
q: You must ___ the deposit. (تدفع) | pay ; pays ; paying
q: I am looking for an ___. (شقة) | apartment ; elevator ; agreement
q: I want a ___ apartment. (واسعة) | spacious ; tiny ; noisy
q: This apartment is ___. (مفروشة) | furnished ; stairs ; parking
q: I have my ___. (عفش) | furniture ; contract ; utilities
q: Sit on the ___. (الكنبة) | sofa ; roof ; stairs
q: Take the ___ to the tenth floor. (أسانسير) | elevator ; stairs ; roof
q: I don't like the ___. (السلم) | stairs ; parking ; sofa
q: The apartment is on the ___ floor. (الأرضي) | ground ; roof ; living
q: I sit in the ___ room. (المعيشة) | living ; sleeping ; moving
q: I sleep in the ___. (أوضة النوم) | bedroom ; kitchen ; roof
q: Is there ___ for my car? (ركنة) | parking ; noise ; notice
q: This is a quiet ___. (منطقة) | neighborhood ; furniture ; contract
q: I will sign a ___ for one year. (عقد) | contract ; roommate ; gas
q: I have a ___ in my apartment. (زميل سكن) | roommate ; tenant ; agent
q: I will ___ the apartment next month. (أخلّي) | move out ; move in ; renew
q: I will ___ my new apartment on Monday. (أستلم) | move in ; move out ; renew
q: Can I ___ the contract? (أجدّده) | renew ; rent ; notice
q: There is a lot of ___ at night. (دوشة) | noise ; space ; gas
q: The ___ are extra. (فواتير الخدمات) | utilities ; heating ; stairs
q: A ___ apartment is warm and comfortable. (دافي) | cozy ; noisy ; furnished
@sentences
I am looking for an apartment to rent. | أنا بدوّر على شقة للإيجار.
I want a spacious apartment. | عايز شقة واسعة.
It has two bedrooms and a living room. | فيها أوضتين نوم وأوضة معيشة.
Furnished or unfurnished? | مفروشة ولا فاضية؟
I have my furniture. | عندي عفشي.
It is in a quiet neighborhood. | هي في منطقة هادية.
It is on the third floor. | هي في الدور التالت.
Is there an elevator? | فيه أسانسير؟
I don't like stairs. | مش بحب السلم.
There is parking too. | فيه جراج كمان.
How much is the rent? | الإيجار كام؟
The rent is six thousand pounds per month. | الإيجار ستة آلاف جنيه في الشهر.
The utilities are extra. | فواتير الخدمات زيادة.
Is there a deposit? | فيه تأمين؟
You will sign a contract for one year. | هتوقّع عقد لمدة سنة.
Can I renew it after a year? | ممكن أجدّده بعد سنة؟
You must give notice. | لازم تبلّغ.
I will move in on Monday. | هستلم الشقة يوم الاتنين.
He will move out next month. | هو هيخلّي الشقة الشهر الجاي.
I have a roommate. | عندي زميل سكن.
There is a lot of noise at night. | فيه دوشة كتير بالليل.
This apartment is cozy. | الشقة دي دافية ومريحة.
There is a sofa in the living room. | فيه كنبة في أوضة المعيشة.
The gas bill is high this month. | فاتورة الغاز عالية الشهر ده.
The heating is good in winter. | التدفئة كويسة في الشتا.
The apartment is in the center of the city. | الشقة في وسط المدينة.
There is a lot of space. | فيه مساحة كبيرة.
The roof is big. | السطح كبير.
My tenant pays on time. | المستأجر بتاعي بيدفع في معاده.
The agreement is good. | الاتفاق كويس.
@chat دوّر على شقة
What kind of apartment do you want? | A spacious one with two bedrooms. ; A spacious one with two bedroom. ; A space one with two bedrooms.
Furnished or unfurnished? | Unfurnished, please. ; Unfurnish, please. ; Not furnished, please.
It is on the third floor. | Is there an elevator? ; Are there an elevator? ; Is it an elevator?
Yes, and there is parking. | Good. How much is the rent? ; Good. How many is the rent? ; Good. How much are the rent?
Six thousand pounds per month. | That is a little expensive. ; That are a little expensive. ; That is little expensive.
Can you see it today? | Yes, let's go now. ; Yes, let's going now. ; Yes, lets go now.
@chat العقد
You will sign a contract for one year. | Can I renew it? ; Can I renews it? ; Can I renewing it?
Yes, but give notice two months before. | Yes, I will. ; Yes, I will to. ; Yes, I do will.
Is there a deposit? | Yes, two months. ; Yes, two month. ; Yes, it two months.
Are the utilities extra? | Yes, you must pay them. ; Yes, you must pays them. ; Yes, you must paying them.
Is there a lot of noise? | No, it is quiet. ; No, it are quiet. ; No, it is quietly.
Good. I will sign. | Welcome to your new home. ; Welcome to you new home. ; Welcome at your new home.
@chat الجيران وزميل السكن
Do you have a roommate? | Yes, he moves in on Monday. ; Yes, he move in on Monday. ; Yes, he moving in on Monday.
Is he nice? | Yes, he is very nice. ; Yes, he are very nice. ; Yes, he is very nicely.
Is there a lot of space? | Yes, the living room is spacious. ; Yes, the living room are spacious. ; Yes, the living room is space.
What about the noise? | It is quiet at night. ; It are quiet at night. ; It is quietly at night.
Is it cozy? | Yes, the heating is good. ; Yes, the heating are good. ; Yes, the heating is goods.
Nice place! | Thank you. Come and see it. ; Thanks you. Come and see it. ; Thank you. Come and sees it.
@pairs
roof | proof
sofa | soda
gas | guess
space | spice
stairs | stars
lease | leash
@mission
اكتب وصف شقتك أو شقة أحلامك في 5 جمل: There are ... bedrooms. There is a ... It is on the ... floor. The rent is ... واقراهم بصوت عالي.
`);
