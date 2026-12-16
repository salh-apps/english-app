import { lv } from '../lv.js';

export default lv(33, 'الفندق', 'تحجز أوضة وتسأل عن الخدمات وتشتكي من مشكلة', `
@words
reception | الاستقبال | 🛎️
receptionist | موظف الاستقبال | 🧑‍💼
single room | أوضة لفرد | 🛏️
double room | أوضة لاتنين | 🛌
floor | دور | 🏢
lift | أسانسير | 🛗
towel | فوطة | 🧖
soap | صابون | 🧼
shower | دش | 🚿
bath | بانيو / حمام | 🛁
bed | سرير | 🛏️
pillow | مخدة | 💤
blanket | بطانية | 🧣
air conditioning | تكييف | ❄️
wifi | واي فاي | 📶
balcony | بلكونة | 🏙️
noisy | مزعج / عالي الصوت | 📢 | quiet
clean | نضيف | ✨ | dirty
dirty | وسخ | 🗑️ | clean
complain | يشتكي | 😤
service | خدمة | 🤝
tip | بقشيش | 💵
per night | في الليلة | 🌙
included | مشمول | ✅
extra | زيادة | ➕
check out | يسيب الأوضة | 🚪
laundry | غسيل | 🧺
lobby | اللوبي | 🏨
curtain | ستارة | 🪟
spare | احتياطي | 🔑
@dialogue
Ali: Good evening. I have a reservation under the name Ali. | مساء الخير. عندي حجز باسم علي.
Receptionist: Hello. Let me check. A single room for three nights? | أهلا. اسمحلي أشوف. أوضة لفرد لمدة تلات ليالي؟
Ali: Yes, that is right. How much is it per night? | أيوه، صح. بكام في الليلة؟
Receptionist: It is one thousand pounds per night. Breakfast is included. | بألف جنيه في الليلة. الفطار مشمول.
Ali: Is there wifi in the room? | فيه واي فاي في الأوضة؟
Receptionist: Yes, it is free. Your room is on floor five. | أيوه، مجاني. أوضتك في الدور الخامس.
Ali: Is there a lift? | فيه أسانسير؟
Receptionist: Yes, it is next to the lobby. Here is your key. | أيوه، جنب اللوبي. اتفضل المفتاح.
Ali: Thank you. What time is breakfast? | شكرا. الفطار الساعة كام؟
Receptionist: From seven to ten in the morning. | من سبعة لعشرة الصبح.
Ali: And what time do I check out? | وبسيب الأوضة الساعة كام؟
Receptionist: At twelve o'clock. | الساعة اتناشر.
Ali: Excuse me, there is a problem in my room. | لو سمحت، فيه مشكلة في أوضتي.
Receptionist: What is the problem? | إيه المشكلة؟
Ali: The air conditioning doesn't work, and there are no towels. | التكييف مش شغال، ومفيش فوط.
Receptionist: I am very sorry. I will send some towels now. | أنا آسف جدا. هبعت فوط دلوقتي.
Ali: Thank you. Can I have an extra pillow too? | شكرا. ممكن مخدة زيادة كمان؟
@dq
علي حاجز باسم مين؟ | علي ; عمر ; سارة
علي هيقعد كام ليلة؟ | 3 ; 1 ; 5
الفطار إزاي؟ | مشمول ; بفلوس ; مفيش
أوضة علي في أنهي دور؟ | الخامس ; التالت ; العاشر
الفطار الساعة كام؟ | من 7 لـ 10 ; من 5 لـ 7 ; من 10 لـ 12
علي يسيب الأوضة الساعة كام؟ | 12 ; 10 ; 2
إيه المشكلة في الأوضة؟ | التكييف مش شغال ومفيش فوط ; مفيش واي فاي ; الأوضة وسخة
@grammar
title: some و any و no: فيه ولا مفيش؟
= There is للمفرد وThere are للجمع: There is a lift. There are two beds.
= السؤال بـ Is there / Are there: Is there wifi? Are there any towels?
= النفي: There isn't (any) soap. أو There is no soap. (الاتنين نفس المعنى)
= any في السؤال والنفي: Is there any hot water? There aren't any towels. وsome في الإيجاب: There are some towels.
= لما نطلب حاجة بأدب: Can I have an extra pillow? أو Can I have some more towels?
= doesn't work معناها "مش شغال": The air conditioning doesn't work.
ex: There is a lift next to the lobby. | فيه أسانسير جنب اللوبي.
ex: Is there wifi in the room? | فيه واي فاي في الأوضة؟
ex: Are there any towels? | فيه فوط؟
ex: There isn't any soap. | مفيش صابون.
ex: There are no towels. | مفيش فوط.
ex: The air conditioning doesn't work. | التكييف مش شغال.
q: ___ a lift in the hotel. (فيه) | There is ; There are ; They is
q: ___ two beds in the room. (فيه) | There are ; There is ; It are
q: ___ there wifi? | Is ; Are ; Do
q: ___ there any towels? | Are ; Is ; Do
q: There ___ any soap. (مفيش) | isn't ; aren't ; don't
q: There ___ any pillows. (مفيش) | aren't ; isn't ; doesn't
q: There are ___ towels. (فيه) | some ; any ; no
q: Are there ___ towels? | any ; a ; an
q: There is ___ hot water. (مفيش) | no ; any ; some
q: There are ___ pillows. (مفيش) | no ; any ; a
q: The air conditioning ___ work. (مش شغال) | doesn't ; don't ; isn't
q: The lift ___ work. (مش شغال) | doesn't ; don't ; aren't
q: Can I have an ___ pillow? (زيادة) | extra ; empty ; spare
q: The room is one thousand pounds ___ night. (في الليلة) | per ; at ; on
q: Breakfast is ___. (مشمول) | included ; extra ; noisy
q: I want a ___ room. (لفرد) | single ; double ; clean
q: We want a ___ room. (لاتنين) | double ; single ; noisy
q: My room is on ___ five. (دور) | floor ; lobby ; lift
q: Take the ___ to floor five. (الأسانسير) | lift ; floor ; tip
q: I need a ___. (فوطة) | towel ; soap ; blanket
q: Please bring some ___. (صابون) | soap ; towel ; curtain
q: I want to take a ___. (دش) | shower ; reception ; laundry
q: The ___ is clean. (المخدة) | pillow ; lobby ; floor
q: It is cold. I need a ___. (بطانية) | blanket ; curtain ; balcony
q: The room has a ___. (بلكونة) | balcony ; lobby ; laundry
q: The room is ___. (وسخة) | dirty ; clean ; included
q: The room is ___. (نضيفة) | clean ; dirty ; noisy
q: The street is ___. (مزعجة) | noisy ; clean ; quiet
q: I want to ___ about the room. (أشتكي) | complain ; complains ; complained
q: I left a ___ for the waiter. (بقشيش) | tip ; service ; floor
q: I need to ___ at twelve. (أسيب الأوضة) | check out ; check ; lobby
@sentences
I have a reservation. | عندي حجز.
A single room for three nights, please. | أوضة لفرد لمدة تلات ليالي من فضلك.
How much is it per night? | بكام في الليلة؟
Breakfast is included. | الفطار مشمول.
Is there wifi in the room? | فيه واي فاي في الأوضة؟
Yes, it is free. | أيوه، مجاني.
Your room is on floor five. | أوضتك في الدور الخامس.
The lift is next to the lobby. | الأسانسير جنب اللوبي.
Here is your key. | اتفضل مفتاحك.
What time is breakfast? | الفطار الساعة كام؟
What time do I check out? | بسيب الأوضة الساعة كام؟
I want a double room with a balcony. | عايز أوضة لاتنين ببلكونة.
The room has a big bed. | الأوضة فيها سرير كبير.
Can I have an extra pillow? | ممكن مخدة زيادة؟
We need a blanket. | محتاجين بطانية.
There are no towels. | مفيش فوط.
There isn't any soap. | مفيش صابون.
Are there any towels? | فيه فوط؟
I will send some towels now. | هبعت فوط دلوقتي.
The air conditioning doesn't work. | التكييف مش شغال.
The room is dirty. | الأوضة وسخة.
I want a clean room. | عايز أوضة نضيفة.
The street is noisy. | الشارع مزعج.
Close the curtain, please. | اقفل الستارة من فضلك.
I want to complain. | عايز أشتكي.
I am very sorry for the problem. | أنا آسف جدا على المشكلة.
Can I have a spare key? | ممكن مفتاح احتياطي؟
Where is the laundry service? | فين خدمة الغسيل؟
I left a tip for the service. | سيبت بقشيش للخدمة.
The receptionist is very nice. | موظف الاستقبال لطيف جدا.
@chat الحجز
Good evening. How can I help? | I have a reservation under Ali. ; I has a reservation under Ali. ; I am reservation under Ali.
A single room for three nights? | Yes, that is right. ; Yes, that are right. ; Yes, that right is.
It is one thousand pounds per night. | Is breakfast included? ; Are breakfast included? ; Breakfast is include?
Yes, breakfast is included. | Is there wifi in the room? ; Are there wifi in the room? ; There is wifi in the room?
Yes, it is free. | Is there a lift? ; Are there a lift? ; There is lift?
Yes, it is next to the lobby. | Thank you. What time do I check out? ; Thank you. What time I check out? ; Thank you. What time does I check out?
@chat مشكلة في الأوضة
Excuse me, there is a problem. | What is the problem? ; What are the problem? ; What the problem is?
The air conditioning doesn't work. | I am very sorry. I will send someone. ; I am very sorry. I will sends someone. ; I are very sorry. I send will someone.
There are no towels. | I will send some towels now. ; I will send any towels now. ; I send will some towels.
The room is dirty. | I will change the room. ; I will changes the room. ; I change will the room.
Can I have an extra pillow? | Of course. I will bring one. ; Of course. I will brings one. ; Of course. I bring will one.
Thank you. | I am very sorry for the problem. ; I am very sorry for problem. ; I are very sorry for the problem.
@chat الخدمات
Is there a laundry service? | Yes, there is. ; Yes, there are. ; Yes, it does.
Are there any restaurants? | Yes, there are two. ; Yes, there is two. ; Yes, there are any.
Is there a pool? | Yes, it is near the lobby. ; Yes, it are near the lobby. ; Yes, it is near lobby the.
Is the pool free? | Yes, it is free for guests. ; Yes, it are free for guests. ; Yes, it free is for guests.
Can I have a spare key? | Yes, here you are. ; Yes, here you is. ; Yes, here are you.
Do you want to leave a tip? | Yes, thank you for the service. ; Yes, thank you for service. ; Yes, thanks you for the service.
@pairs
bed | bad
soap | soup
noisy | nosy
clean | green
tip | tap
lobby | lobe
@mission
اتخيل إنك بتحجز أوضة في فندق. اكتب 5 جمل: I have a reservation. Is there wifi? What time is breakfast? There are no towels. وبعدين اقراهم بصوت عالي.
`);
