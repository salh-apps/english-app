import { lv } from '../lv.js';

export default lv(62, 'المكالمات 2', 'تتعامل مع خدمة العملاء والرد الآلي وتتابع طلب أو مشكلة', `
@words
customer service | خدمة العملاء | 🎧
hotline | الخط الساخن | ☎️
confirmation | تأكيد | ✅
unavailable | مش متاح | ⛔
shortly | قريبا / بعد شوية | ⏱️
right away | حالا | ⚡
get in touch | يتواصل | 🤝
get back to you | يرجعلك | ↩️
look into | يبحث في الموضوع | 🔎
follow up | يتابع | 📋
reference number | رقم مرجعي | 🔢
details | تفاصيل | 📑
inconvenience | إزعاج | 😣
queue | طابور / انتظار | 🧍
press | يضغط (زرار) | 🔘
option | اختيار | 🔀
automatic | أوتوماتيك | 🤖
recorded message | رسالة مسجلة | 📼
keypad | لوحة الأرقام | 🔢
on hold | في الانتظار | ⏸️
operator | موظف السنترال | 🧑‍💼
area code | كود المنطقة | 🌐
mobile number | رقم الموبايل | 📱
direct line | خط مباشر | 📞
hang on | استنى لحظة | ✋
status | حالة (الطلب) | 📊
parcel | طرد | 📦
delivery time | وقت التوصيل | 🚚
no problem | مفيش مشكلة | 👍
my pleasure | بكل سرور | 😊
@dialogue
Recorded message: Thank you for calling customer service. Press one for English. | شكرا لاتصالك بخدمة العملاء. اضغط واحد للإنجليزي.
Mona: I will press one. | هضغط واحد.
Recorded message: Press two for the status of your parcel. | اضغط اتنين لمعرفة حالة طردك.
Mona: Two. Now I am on hold. | اتنين. دلوقتي أنا في الانتظار.
Operator: Thank you for calling. How may I help you? | شكرا لاتصالك. أقدر أساعدك إزاي؟
Mona: Hello. I am calling about my parcel. It is late. | أهلا. باتصل بخصوص طردي. هو متأخر.
Operator: I am sorry for the inconvenience. What is your reference number? | آسف على الإزعاج. رقمك المرجعي كام؟
Mona: It is on the confirmation. Hang on, please. | هو على التأكيد. استني لحظة من فضلك.
Operator: No problem. Take your time. | مفيش مشكلة. خدي وقتك.
Mona: Here it is. Four, seven, one, nine. | أهو. أربعة، سبعة، واحد، تسعة.
Operator: Thank you. I will look into it right away. | شكرا. هبحث في الموضوع حالا.
Mona: What is the delivery time? | وقت التوصيل إيه؟
Operator: I am afraid the parcel is delayed. We will get back to you shortly. | للأسف الطرد متأخر. هنرجعلك قريبا.
Mona: Could you call me on my mobile number? | ممكن تتصل بيا على رقم الموبايل؟
Operator: Of course. We will get in touch today. | طبعا. هنتواصل معاكي النهارده.
Mona: Thank you for your help. | شكرا على مساعدتك.
Operator: My pleasure. Have a nice day. | بكل سرور. يوم سعيد.
@dq
منى اتصلت بمين؟ | خدمة العملاء ; فندق ; دكتور
هي ضغطت أنهي رقم الأول؟ | واحد ; اتنين ; تلاتة
ليه منى بتتصل؟ | الطرد متأخر ; ضاعت الفاتورة ; عايزة تلغي حجز
الموظف طلب منها إيه؟ | الرقم المرجعي ; العنوان ; الاسم
الطرد حالته إيه؟ | متأخر ; واصل ; ضايع
الموظف هيعمل إيه؟ | يرجعلها قريبا ; يغلق ; يبعت إيميل
منى طلبت يتصل بيها على إيه؟ | رقم الموبايل ; التليفون الأرضي ; الخط المباشر
@grammar
title: الوعود والطلبات في المكالمة: I will ... و Could you ... و Thank you for ...
= I will + فعل للوعد السريع: I will look into it. I will call you back. We will get back to you shortly.
= Could you + فعل؟ للطلب المؤدب: Could you call me on my mobile? Could you repeat that, please?
= Would you like me to + فعل؟ معناها "تحب أعمل...؟": Would you like me to follow up?
= Thank you for + اسم أو فعل-ing: Thank you for calling. Thank you for your help.
= I am sorry for + اسم: I am sorry for the inconvenience. (آسف على الإزعاج)
= Press one for English. (اضغط واحد لـ) — بالأمر + for.
ex: I will look into it. | هبحث في الموضوع.
ex: We will get back to you shortly. | هنرجعلك قريبا.
ex: Could you repeat that, please? | ممكن تعيد ده من فضلك؟
ex: Would you like me to follow up? | تحب أتابع؟
ex: Thank you for calling. | شكرا لاتصالك.
ex: Press one for English. | اضغط واحد للإنجليزي.
q: I ___ look into it. | will ; am ; do
q: We ___ get back to you shortly. | will ; are ; do
q: ___ you call me on my mobile? | Could ; Do ; Are
q: Could you ___ that, please? (تعيد) | repeat ; repeats ; repeating
q: Would you like me ___ follow up? | to ; for ; at
q: Thank you ___ calling. | for ; to ; at
q: Thank you ___ your help. | for ; to ; at
q: I am sorry ___ the inconvenience. | for ; to ; at
q: Press one ___ English. | for ; to ; at
q: Please ___ your reference number. (اقرأ) | read ; reads ; reading
q: I will ___ you back. (أتصل) | call ; calls ; calling
q: We will get in ___ with you. (نتواصل) | touch ; contact ; hold
q: I will ___ into the problem. (أبحث) | look ; looks ; looking
q: We will ___ up tomorrow. (نتابع) | follow ; follows ; following
q: ___ one for English. (اضغط) | Press ; Presses ; Pressing
q: Call our ___ service. (خدمة العملاء) | customer ; consumer ; client
q: This is the ___. (الخط الساخن) | hotline ; keypad ; option
q: The ___ is delayed. (الطرد) | parcel ; status ; option
q: What is the ___ of my order? (حالة) | status ; queue ; area
q: I am on ___ now. (في الانتظار) | hold ; touch ; keypad
q: What is your ___ number? (مرجعي) | reference ; automatic ; unavailable
q: I need more ___ about the order. (تفاصيل) | details ; options ; queue
q: Sorry for the ___. (إزعاج) | inconvenience ; confirmation ; operator
q: Please give me the ___ code. (كود المنطقة) | area ; hold ; direct
q: Call my ___ number. (الموبايل) | mobile ; area ; recorded
q: I am calling your ___ line. (مباشر) | direct ; hang ; right
q: This is a ___ message. (مسجلة) | recorded ; automatic ; unavailable
q: The answer is ___. (أوتوماتيك) | automatic ; unavailable ; shortly
q: The manager is ___ now. (مش متاح) | unavailable ; automatic ; recorded
q: I will do it ___. (حالا) | right away ; shortly ; on hold
q: The ___ will help you. (موظف السنترال) | operator ; keypad ; queue
q: Choose an ___. (اختيار) | option ; area ; status
@sentences
Thank you for calling customer service. | شكرا لاتصالك بخدمة العملاء.
Press one for English. | اضغط واحد للإنجليزي.
I am on hold. | أنا في الانتظار.
How may I help you? | أقدر أساعدك إزاي؟
I am calling about my parcel. | باتصل بخصوص طردي.
It is late. | هو متأخر.
I am sorry for the inconvenience. | آسف على الإزعاج.
What is your reference number? | رقمك المرجعي كام؟
It is on the confirmation. | هو على التأكيد.
Hang on, please. | استنى لحظة من فضلك.
No problem. | مفيش مشكلة.
I will look into it right away. | هبحث في الموضوع حالا.
What is the delivery time? | وقت التوصيل إيه؟
What is the status of my parcel? | حالة طردي إيه؟
We will get back to you shortly. | هنرجعلك قريبا.
We will get in touch today. | هنتواصل معاكي النهارده.
Could you call me on my mobile number? | ممكن تتصل بيا على رقم الموبايل؟
Would you like me to follow up? | تحب أتابع؟
I need more details. | محتاج تفاصيل أكتر.
Call our hotline. | اتصل بالخط الساخن.
This is my direct line. | ده الخط المباشر بتاعي.
What is your area code? | كود منطقتك كام؟
Please choose an option. | من فضلك اختار اختيار.
The answer is automatic. | الرد أوتوماتيك.
This is a recorded message. | دي رسالة مسجلة.
Type it on the keypad. | اكتبه على لوحة الأرقام.
The manager is unavailable. | المدير مش متاح.
There is a long queue. | فيه انتظار طويل.
Thank you for your help. | شكرا على مساعدتك.
My pleasure. | بكل سرور.
@chat رد آلي وخدمة العملاء
Thank you for calling. Press one for English. | I will press one. ; I will pressing one. ; I press will one.
How may I help you? | I am calling about my parcel. ; I am calling about my parcels. ; I calling about my parcel.
What is your reference number? | Hang on, please. ; Hangs on, please. ; Hang in, please.
No problem. Take your time. | Here it is. Four, seven, one, nine. ; Here is it. Four, seven, one, nine. ; Here it are. Four, seven, one, nine.
I will look into it right away. | Thank you. ; Thanks you. ; Thank to you.
We will get back to you shortly. | Could you call my mobile number? ; Could you calling my mobile number? ; Could you calls my mobile number?
@chat متابعة طلب
Hello. I want to follow up my order. | What is your reference number? ; What are your reference number? ; What is you reference number?
It is on the confirmation. | Thank you. I will look into it. ; Thanks you. I will look into it. ; Thank you. I will looks into it.
Is it delayed? | I am afraid it is delayed. ; I am afraid it are delayed. ; I am afraid it is delay.
I am sorry for the inconvenience. | Would you like me to follow up? ; Would you like me follow up? ; Would you like I follow up?
Yes, please. | We will get in touch today. ; We will gets in touch today. ; We will get on touch today.
Thank you for your help. | My pleasure. ; My pleasures. ; Me pleasure.
@chat مدير مش متاح
Could I speak to the manager? | I am afraid he is unavailable. ; I am afraid he are unavailable. ; I am afraid he is not available it.
Can I call his direct line? | Yes, it is on the card. ; Yes, it are on the card. ; Yes, it is in the cards.
What is the area code? | It is on the card too. ; It are on the card too. ; It is on the card two.
Is there a long queue? | Yes, please hold. ; Yes, please holds. ; Yes, please holding.
Okay, I will wait. | Thank you for waiting. ; Thanks you for waiting. ; Thank you for wait.
Thank you. | No problem. ; No problems. ; Not problem.
@pairs
press | dress
hold | old
status | statue
queue | quit
option | auction
parcel | parsley
@mission
اتصل (أو اتخيّل) بخدمة عملاء واكتب 5 جمل: Thank you for calling. I am calling about ... What is your reference number? I will ... We will get back to you. واقراهم بصوت عالي.
`);
