import { lv } from '../lv.js';

export default lv(70, 'طلبات الفنادق', 'تتعامل مع طلبات المطبخ والمناسبات: تعديل وإلغاء وطلبات مفاجئة', `
@words
banquet | وليمة / حفل كبير | 🍽️
buffet | بوفيه | 🥘
chef | شيف | 👨‍🍳
event | مناسبة / حدث | 🎪
conference | مؤتمر | 🎤
occupancy | نسبة الإشغال | 🛎️
standing order | طلب ثابت | 🔁
daily | يوميا | 📆
weekly | أسبوعيا | 🗓️
last-minute | في آخر لحظة | ⏳
short notice | إخطار قصير | ⚡
amend | يعدّل | ✏️
remove | يشيل | ➖
standard | مستوى / معيار | 📏
specification | مواصفات | 📑
portion | حصة / وجبة | 🥣
garnish | تزيين الأكل | 🌿
waste | هدر | 🗑️
leftover | متبقي | 🍱
inspect | يفحص | 🔍
inspection | فحص | 🧐
approval | موافقة | ✅
purchase order | أمر شراء | 🧾
delivery note | إذن تسليم | 📃
room service | خدمة الغرف | 🛎️
housekeeping | تنظيف الغرف | 🧹
peak | ذروة | 🏔️
high season | موسم عالي | ☀️
low season | موسم هادي | ❄️
kitchen staff | طاقم المطبخ | 👩‍🍳
@dialogue
Chef: Ali, we have a big event on Friday. It is a banquet for two hundred guests. | يا علي، عندنا مناسبة كبيرة يوم الجمعة. حفل لمية ومتين ضيف.
Ali: Congratulations. What do you need? | مبروك. محتاجين إيه؟
Chef: This is last-minute, I know. We need extra vegetables and fruit for the buffet. | ده في آخر لحظة، أنا عارف. محتاجين خضار وفاكهة زيادة للبوفيه.
Ali: On short notice it is not easy, but I will try. How many portions? | على إخطار قصير مش سهل، بس هحاول. كام وجبة؟
Chef: Two hundred portions of salad and a lot of garnish. | مية ومتين وجبة سلطة وكتير تزيين.
Ali: Could you send me an amended purchase order? | ممكن تبعتلي أمر شراء معدّل؟
Chef: Yes, I will send it today. Please remove the potatoes from the standing order for that day. | أيوه، هبعته النهارده. من فضلك شيل البطاطس من الطلب الثابت في اليوم ده.
Ali: Okay. The specifications are the same as before? | تمام. المواصفات هي نفسها زي الأول؟
Chef: Yes. First grade and the same standard. We do an inspection when the goods arrive. | أيوه. درجة أولى ونفس المستوى. بنعمل فحص لما البضاعة توصل.
Ali: Of course. My driver will bring the delivery note. | طبعا. السواق هيجيب إذن التسليم.
Chef: Good. This is the peak of the high season, so we can't have any waste. | كويس. دي ذروة الموسم العالي، فمينفعش يبقى فيه هدر.
Ali: I understand. What about the leftover vegetables? | فاهم. وإيه رأيك في الخضار المتبقي؟
Chef: The kitchen staff will use them in tomorrow's soup. | طاقم المطبخ هيستخدمه في شوربة بكرة.
Ali: Smart. I will confirm the order after your approval. | ذكي. هأكد الطلب بعد موافقتك.
Chef: Thank you. We will also need daily delivery this week. | شكرا. وهنحتاج توصيل يومي الأسبوع ده.
Ali: Daily, no problem. | يوميا، مفيش مشكلة.
@dq
الفندق عنده إيه يوم الجمعة؟ | حفل كبير ; مؤتمر ; إجازة
عدد الضيوف كام؟ | مية ومتين ; خمسين ; ألف
الطلب ده إمتى اتطلب؟ | في آخر لحظة ; من شهر ; بكرة
الشيف هيشيل إيه من الطلب الثابت؟ | البطاطس ; الطماطم ; البصل
علي هيستنى إيه علشان يأكد؟ | موافقة الفندق ; الفلوس ; الدكتور
الفحص بيتعمل إمتى؟ | لما البضاعة توصل ; قبل الطلب ; بعد شهر
الخضار المتبقي هيتعمل بيه إيه؟ | شوربة بكرة ; هيترمي ; هيتباع
@grammar
title: التعديل والطلبات: We would like to + فعل و Can we + فعل و from ... to ...
= We would like to + فعل: We would like to amend the order. We would like to cancel the banquet.
= Can we + فعل؟ للاقتراح: Can we change the day? Can we add more vegetables?
= from ... to ...: Please change the order from ten kilos to twenty kilos. (من ... إلى ...)
= Please + أمر بأدب: Please remove the potatoes. Please send the delivery note. Please confirm.
= We need to + فعل / We have to + فعل: We need to inspect the goods. We have to be on time.
= instead of + اسم: Send tomatoes instead of cucumbers. (بدل)
ex: We would like to amend the order. | حابين نعدّل الطلب.
ex: Can we change the day? | ممكن نغيّر اليوم؟
ex: Please change it from ten kilos to twenty kilos. | من فضلك غيّره من عشر كيلو لعشرين كيلو.
ex: Please remove the potatoes. | من فضلك شيل البطاطس.
ex: We need to inspect the goods. | محتاجين نفحص البضاعة.
ex: Send tomatoes instead of cucumbers. | ابعت طماطم بدل الخيار.
q: We would like ___ amend the order. | to ; for ; at
q: Can we ___ the day? (نغيّر) | change ; changes ; changing
q: Can we ___ more vegetables? (نزوّد) | add ; adds ; adding
q: Please change it from ten ___ twenty kilos. (إلى) | to ; for ; at
q: Please ___ the potatoes. (شيل) | remove ; removes ; removing
q: We ___ to inspect the goods. (محتاجين) | need ; needs ; needing
q: We ___ to be on time. (لازم) | have ; has ; are
q: Send tomatoes ___ of cucumbers. (بدل) | instead ; insteads ; into
q: We would like to ___ the banquet. (نلغي) | cancel ; cancels ; canceling
q: This is a ___ order. (طلب ثابت) | standing ; peak ; daily
q: We need a ___ delivery. (يومي) | daily ; weekly ; short
q: We have a ___ meeting every Monday. (أسبوعي) | weekly ; daily ; last-minute
q: This is a ___ change. (في آخر لحظة) | last-minute ; daily ; weekly
q: We need it on short ___. (إخطار) | notice ; peak ; event
q: Please send an ___ order. (معدّل) | amended ; remove ; standing
q: The hotel has a big ___ on Friday. (مناسبة) | event ; chef ; portion
q: The ___ is for two hundred guests. (الحفل) | banquet ; garnish ; waste
q: There is a ___ with many kinds of food. (بوفيه) | buffet ; conference ; leftover
q: The ___ cooks the food. (الشيف) | chef ; inspection ; housekeeping
q: There is a business ___ at the hotel. (مؤتمر) | conference ; banquet ; portion
q: The hotel ___ is very high. (نسبة الإشغال) | occupancy ; standard ; garnish
q: The goods are the same ___ as before. (مستوى) | standard ; waste ; peak
q: Check the ___ on the box. (مواصفات) | specification ; occupancy ; garnish
q: Two hundred ___ of salad. (حصص) | portions ; leftovers ; garnishes
q: We put a ___ on the salad. (تزيين) | garnish ; waste ; peak
q: We can't have any ___. (هدر) | waste ; portion ; garnish
q: We use the ___ food tomorrow. (المتبقي) | leftover ; standing ; daily
q: We ___ the goods when they arrive. (نفحص) | inspect ; remove ; amend
q: We do an ___ every day. (فحص) | inspection ; approval ; occupancy
q: I need your ___. (موافقة) | approval ; garnish ; standard
q: Please send the ___ order. (أمر الشراء) | purchase ; delivery ; amend
q: The driver will bring the ___ note. (إذن تسليم) | delivery ; purchase ; standing
q: ___ service brings food to the room. (خدمة الغرف) | Room ; Peak ; Event
q: This is the ___ of the high season. (ذروة) | peak ; waste ; staff
q: The ___ staff cleans the rooms. (تنظيف الغرف) | housekeeping ; kitchen ; waste
@sentences
We have a big event on Friday. | عندنا مناسبة كبيرة يوم الجمعة.
It is a banquet for two hundred guests. | ده حفل لمية ومتين ضيف.
This is a last-minute order. | ده طلب في آخر لحظة.
It is on short notice. | ده على إخطار قصير.
We need extra vegetables for the buffet. | محتاجين خضار زيادة للبوفيه.
How many portions do you need? | محتاجين كام وجبة؟
Two hundred portions of salad. | مية ومتين وجبة سلطة.
We need a lot of garnish. | محتاجين كتير تزيين.
Could you send an amended purchase order? | ممكن تبعت أمر شراء معدّل؟
Please remove the potatoes from the standing order. | من فضلك شيل البطاطس من الطلب الثابت.
The specifications are the same as before. | المواصفات زي الأول.
We need the same standard. | محتاجين نفس المستوى.
We do an inspection when the goods arrive. | بنعمل فحص لما البضاعة توصل.
We inspect the goods. | بنفحص البضاعة.
The driver will bring the delivery note. | السواق هيجيب إذن التسليم.
This is the peak of the high season. | دي ذروة الموسم العالي.
We can't have any waste. | مينفعش يبقى فيه هدر.
The kitchen staff will use the leftover vegetables. | طاقم المطبخ هيستخدم الخضار المتبقي.
I will confirm the order after your approval. | هأكد الطلب بعد موافقتك.
We need daily delivery this week. | محتاجين توصيل يومي الأسبوع ده.
We have a weekly meeting. | عندنا اجتماع أسبوعي.
The chef is very busy. | الشيف مشغول جدا.
There is a conference at the hotel. | فيه مؤتمر في الفندق.
The occupancy is very high. | نسبة الإشغال عالية جدا.
Room service is available. | خدمة الغرف متاحة.
The housekeeping team cleans the rooms. | فريق تنظيف الغرف بينظف الأوض.
It is the low season now. | دلوقتي الموسم الهادي.
We would like to amend the order. | حابين نعدّل الطلب.
Can we change the day? | ممكن نغيّر اليوم؟
Send tomatoes instead of cucumbers. | ابعت طماطم بدل الخيار.
@chat حفل كبير
We have a big event on Friday. | Congratulations. What do you need? ; Congratulation. What do you need? ; Congratulations. What you need?
We need extra vegetables for the buffet. | How many portions? ; How much portions? ; How many portion?
Two hundred portions of salad. | I will try, but it is on short notice. ; I will try, but it is in short notice. ; I try will, but it is on short notice.
Can you send an amended purchase order? | Yes, I will send it today. ; Yes, I will sends it today. ; Yes, I send will it today.
Please remove the potatoes. | Okay. I will remove them. ; Okay. I will removes them. ; Okay. I removed will them.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@chat تعديل الطلب
We would like to amend the order. | What do you want to change? ; What you want to change? ; What do you wants to change?
Change it from ten kilos to twenty. | Okay. Twenty kilos. ; Okay. Twenty kilo. ; Okay. Twentieth kilos.
Send tomatoes instead of cucumbers. | No problem. ; No problems. ; Not problem.
Can we change the day? | Yes, which day? ; Yes, what day? ; Yes, which days?
Thursday instead of Wednesday. | Okay. I will confirm it. ; Okay. I will confirms it. ; Okay. I confirm will it.
Thank you for your help. | My pleasure. ; My pleasures. ; Me pleasure.
@chat فحص وموافقة
Do you inspect the goods? | Yes, we do an inspection. ; Yes, we does an inspection. ; Yes, we do a inspection.
When? | When the goods arrive. ; When the goods arrives. ; When goods the arrive.
What standard do you need? | The same standard as before. ; The same standard like before. ; Same standard as before of.
Who gives the approval? | The chef. ; The chefs. ; Chef the.
Where is the delivery note? | The driver will bring it. ; The driver will brings it. ; The driver bring will it.
Good. Send it now. | Okay. ; Okays. ; Okey.
@pairs
chef | shelf
event | even
waste | taste
peak | pick
standard | stand
portion | potion
@mission
اكتب 5 جمل عن طلب فندق: We have a big event on ... We need ... portions of ... Please remove ... We would like to amend ... We do an inspection when ... واقراهم بصوت عالي.
`);
