import { lv } from '../lv.js';

export default lv(44, 'الاجتماعات', 'تشارك في اجتماع وتقول رأيك وتوافق وتختلف بأدب', `
@words
agenda | جدول أعمال | 📋
minutes | محضر الاجتماع | 📝
chair | يدير (اجتماع) | 🪑
attend | يحضر | 🙋
presentation | عرض تقديمي | 📽️
slide | شريحة | 🖼️
discuss | يناقش | 💬
topic | موضوع | 🏷️
opinion | رأي | 💭
proposal | اقتراح / عرض | 📄
vote | يصوّت | 🗳️
disagree | يختلف / مش موافق | 🙅 | agree
approve | يوافق رسميا | ✅
reject | يرفض (اقتراح) | ❌
budget | ميزانية | 💰
decision | قرار | ⚖️
follow-up | متابعة | 🔁
update | تحديث | 🆕
progress | تقدم | 📈
issue | مشكلة / بند | ⚠️
solution | حل | 💡
conclusion | خلاصة | 🏁
summary | ملخص | 📑
point | نقطة | 📍
raise | يرفع / يزوّد | ⬆️
interrupt | يقاطع | ✋
participant | مشارك | 🧑‍🤝‍🧑
meeting room | قاعة اجتماعات | 🚪
summarize | يلخّص | 📑
item | بند | 📌
@dialogue
Mona: Good morning, everyone. Let's start the meeting. | صباح الخير للجميع. خلونا نبدأ الاجتماع.
Mona: The first item on the agenda is the budget. | البند الأول في جدول الأعمال هو الميزانية.
Ali: Can I say something? | ممكن أقول حاجة؟
Mona: Go ahead, Ali. | اتفضل يا علي.
Ali: In my opinion, we need a bigger budget for training. | في رأيي، محتاجين ميزانية أكبر للتدريب.
Omar: I disagree. The budget is already high. | أنا مش موافق. الميزانية عالية بالفعل.
Ali: I see your point, but good training is important. | فاهم وجهة نظرك، بس التدريب الكويس مهم.
Sara: I agree with Ali. We have a lot of new staff. | أنا موافقة مع علي. عندنا موظفين جداد كتير.
Mona: What do you think, Omar? | رأيك إيه يا عمر؟
Omar: Maybe we can raise it a little. | يمكن نقدر نزودها شوية.
Mona: Good. Let's vote. Who agrees? | كويس. خلينا نصوّت. مين موافق؟
Ali: I do. | أنا.
Sara: Me too. | وأنا كمان.
Mona: The proposal is approved. Next, the progress update. | الاقتراح اتوافق عليه. بعد كده تحديث التقدم.
Ali: We finished the first project. The next item is the report. | خلصنا أول مشروع. البند الجاي هو التقرير.
Mona: To summarize, we approved the budget. Ali will send the minutes tomorrow. | للتلخيص، وافقنا على الميزانية. علي هيبعت محضر الاجتماع بكرة.
Omar: Thank you, everyone. The meeting is finished. | شكرا للجميع. الاجتماع خلص.
@dq
أول بند في جدول الأعمال إيه؟ | الميزانية ; التدريب ; التقرير
علي شايف إيه في رأيه؟ | محتاجين ميزانية أكبر للتدريب ; الميزانية كفاية ; نلغي التدريب
مين اختلف مع علي؟ | عمر ; سارة ; منى
ليه سارة وافقت؟ | عندهم موظفين جداد كتير ; الميزانية صغيرة ; عشان منى قالت
عمر اقترح إيه؟ | نزوّد الميزانية شوية ; نلغيها ; نأجّل الاجتماع
حصل إيه في التصويت؟ | الاقتراح اتوافق عليه ; اترفض ; اتأجل
مين هيبعت المحضر؟ | علي ; منى ; سارة
@grammar
title: الاجتماع: I think و In my opinion و I agree / I disagree
= لتقول رأيك: I think we need more time. In my opinion, the budget is high. أو I believe ...
= لتسأل عن رأي حد: What do you think? Do you agree?
= للموافقة: I agree with you. That is a good idea. Me too. (وأنا كمان) أو So do I.
= لعدم الموافقة بأدب: I disagree. أو I see your point, but ... (فاهم وجهة نظرك بس ...)
= لإدارة الاجتماع: Let's start. Let's move on. Let's vote. To summarize, ... (للتلخيص)
= للاستئذان في الكلام: Can I say something? ولمقاطعة بأدب: Sorry to interrupt, but ...
ex: In my opinion, we need more time. | في رأيي محتاجين وقت أكتر.
ex: I agree with you. | أنا موافق معاك.
ex: I disagree. | أنا مش موافق.
ex: I see your point, but it is expensive. | فاهم وجهة نظرك بس غالي.
ex: What do you think? | رأيك إيه؟
ex: Let's move on. | خلينا نكمل.
q: ___ my opinion, we need more time. | In ; At ; On
q: I ___ we need more time. (أعتقد) | think ; thinks ; thinking
q: What do you ___? | think ; thinks ; thought
q: I ___ with you. (موافق) | agree ; agrees ; am agree
q: I ___ with that idea. (مش موافق) | disagree ; don't agree to ; not agree
q: Do you ___ with Ali? | agree ; agrees ; agreed
q: I see your ___, but it is expensive. | point ; opinion ; topic
q: I like it. — Me ___. (وأنا كمان) | too ; also ; either
q: ___ I say something? (ممكن) | Can ; Do ; Will
q: Sorry to ___, but I have a point. (أقاطع) | interrupt ; interrupts ; interrupted
q: ___ start the meeting. (خلينا) | Let's ; Let ; Lets
q: ___ move on. (خلينا) | Let's ; Lets ; Let
q: ___ vote. (خلينا نصوّت) | Let's ; Lets ; Let
q: To ___, we approved the budget. (نلخص) | summarize ; summary ; summarizes
q: Look at the first ___ on the agenda. (البند) | item ; minutes ; vote
q: We will send the ___ tomorrow. (محضر الاجتماع) | minutes ; agenda ; slide
q: The first ___ is the budget. (بند) | item ; point is ; vote
q: This ___ is on the agenda. (موضوع) | topic ; slide ; vote
q: We will ___ the plan today. (نناقش) | discuss ; discusses ; discussed
q: Who will ___ the meeting? (يدير) | chair ; chairs ; chaired
q: Every ___ must come on time. (مشارك) | participant ; opinion ; solution
q: Please ___ the meeting at nine. (تحضر) | attend ; attends ; attended
q: I have a ___. (اقتراح) | proposal ; vote ; agenda
q: The ___ is approved. (القرار) | decision ; interrupt ; participant
q: We ___ the proposal. (وافقنا) | approved ; approve ; approving
q: We ___ the proposal. (رفضنا) | rejected ; reject ; rejecting
q: We need a bigger ___. (ميزانية) | budget ; slide ; point
q: This is a good ___ to the problem. (حل) | solution ; summary ; update
q: Give me an ___ on the project. (تحديث) | update ; interrupt ; issue
q: There is good ___. (تقدم) | progress ; budget ; vote
q: The ___ is that we need more time. (الخلاصة) | conclusion ; agenda ; slide
@sentences
Let's start the meeting. | خلونا نبدأ الاجتماع.
The first item on the agenda is the budget. | البند الأول في جدول الأعمال هو الميزانية.
Can I say something? | ممكن أقول حاجة؟
Go ahead. | اتفضل.
In my opinion, we need more time. | في رأيي محتاجين وقت أكتر.
I think it is a good idea. | أعتقد إنها فكرة كويسة.
What do you think? | رأيك إيه؟
I agree with you. | أنا موافق معاك.
I disagree. | أنا مش موافق.
I see your point, but it is expensive. | فاهم وجهة نظرك بس غالي.
Me too. | وأنا كمان.
Sorry to interrupt, but I have a point. | آسف إني بقاطع بس عندي نقطة.
Let's vote. | خلينا نصوّت.
The proposal is approved. | الاقتراح اتوافق عليه.
The proposal is rejected. | الاقتراح اترفض.
That is the decision. | ده القرار.
Let's move on. | خلينا نكمل.
The next topic is the progress update. | الموضوع الجاي هو تحديث التقدم.
We finished the first project. | خلصنا أول مشروع.
The next item is the report. | البند الجاي هو التقرير.
We need a bigger budget. | محتاجين ميزانية أكبر.
We can raise it a little. | نقدر نزودها شوية.
I have a solution to this issue. | عندي حل للمشكلة دي.
I have a point about the budget. | عندي نقطة بخصوص الميزانية.
Please look at the next slide. | من فضلك بص على الشريحة الجاية.
The presentation is ten minutes. | العرض عشر دقايق.
To summarize, we approved the budget. | للتلخيص وافقنا على الميزانية.
I will send the minutes tomorrow. | هبعت محضر الاجتماع بكرة.
Every participant has to attend. | كل مشارك لازم يحضر.
The meeting is finished. | الاجتماع خلص.
@chat في الاجتماع
Can I say something? | Go ahead. ; Going ahead. ; Goes ahead.
In my opinion, we need more time. | I disagree. We have enough time. ; I disagrees. We have enough time. ; I am disagree. We have enough time.
I see your point, but it is important. | What do you think, Sara? ; What you think, Sara? ; What does you think, Sara?
I agree with Ali. | Me too. ; Me also too. ; Too me.
Let's vote. Who agrees? | I do. ; I am. ; I does.
The proposal is approved. | Thank you. ; Thanks you. ; Thank.
@chat بعد الاجتماع
How was the meeting? | It was good. We approved the budget. ; It were good. We approved the budget. ; It was good. We approve the budget.
Who attended? | All the participants attended. ; All the participants attend. ; All the participants attended are.
What was the decision? | We approved the proposal. ; We approve the proposal. ; We approving the proposal.
What is the next thing? | We have to write the report. ; We has to write the report. ; We must to write the report.
Who will send the minutes? | Ali will send them tomorrow. ; Ali will sends them tomorrow. ; Ali send them tomorrow.
Good. See you later. | See you! ; See you are! ; I see you!
@chat رأيك
Do you agree with the plan? | No, I disagree. ; No, I don't agree. ; No, I am not agree.
Why? | It is too expensive. ; It are too expensive. ; It is too expensives.
What do you suggest? | I suggest a smaller budget. ; I suggests a smaller budget. ; I suggest a small budgets.
I see your point. | Thank you. ; Thanks you. ; Thank.
Is there a solution? | Yes, we can raise the price. ; Yes, we can raising the price. ; Yes, we can raises the price.
Good idea! | Let's vote. ; Lets vote. ; Let vote.
@pairs
vote | boat
point | paint
minutes | mints
budget | bucket
topic | tonic
raise | rice
@mission
اكتب 5 جمل لاجتماع تخيلي: In my opinion, ... I agree with ... I see your point, but ... Let's vote. To summarize, ... واقراهم بصوت عالي.
`);
