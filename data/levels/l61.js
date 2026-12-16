import { lv } from '../lv.js';

export default lv(61, 'المكالمات 1', 'تتصل بشركة أو فندق وتطلب حد وتسيب رسالة بشكل مؤدب', `
@words
speaking | معاك (أنا بتكلم) | 🗣️
connect | يوصّل | 🔌
extension | تحويلة | ☎️
landline | تليفون أرضي | 📞
on the line | على الخط | 〰️
get through | يوصل للشخص | 🚪
put through | يحوّل المكالمة | 🔀
take a message | يسجّل رسالة | 📝
speak up | يرفع صوته | 📢
slow down | يهدّي السرعة | 🐢
loud | عالي | 🔊
voice | صوت | 🎙️
disconnect | يتفصل | ✂️
cut off | يتقطع فجأة | ⚡
reschedule | يغيّر الميعاد | 🔁
regarding | بخصوص | 📌
urgent | عاجل | 🚨
in a meeting | في اجتماع | 👥
return a call | يرد على مكالمة | ↩️
ask for | يطلب (حد) | 🙋
dial | يطلب رقم | ☎️
purchasing | مشتريات | 🛒
silent | صامت | 🔇
formal | رسمي | 🎩
greeting | تحية | 👋
behalf | بالنيابة | 🫱
hold the line | استنى على الخط | ⏳
out of the office | مش في المكتب | 🏢
I am afraid | للأسف | 😔
who is calling | مين بيتصل | ❓
@dialogue
Receptionist: Good morning. Nile Hotel. How can I help you? | صباح الخير. فندق النيل. أقدر أساعدك إزاي؟
Ali: Good morning. Could I speak to the manager, please? | صباح الخير. ممكن أتكلم مع المدير من فضلك؟
Receptionist: May I ask who is calling? | ممكن أعرف مين بيتصل؟
Ali: This is Ali Hassan. I am calling regarding fruit and vegetables. | أنا علي حسن. باتصل بخصوص الفاكهة والخضار.
Receptionist: One moment, please. I will put you through. | لحظة من فضلك. هحوّلك.
Receptionist: I am afraid he is in a meeting. Can I take a message? | للأسف هو في اجتماع. أسجّل رسالة؟
Ali: Yes, please. It is urgent. Could he return my call today? | أيوه من فضلك. الموضوع عاجل. ممكن يرد عليا النهارده؟
Receptionist: Of course. What is your number? | طبعا. رقمك كام؟
Ali: It is zero one zero, five five five, one two three four. | زيرو واحد زيرو، خمسة خمسة خمسة، واحد اتنين تلاتة أربعة.
Receptionist: Could you speak up, please? The line is not good. | ممكن ترفع صوتك من فضلك؟ الخط مش كويس.
Ali: Sure. Zero one zero, five five five, one two three four. | أكيد. زيرو واحد زيرو، خمسة خمسة خمسة، واحد اتنين تلاتة أربعة.
Receptionist: Thank you. I will tell him. Is there anything else? | شكرا. هقوله. فيه حاجة تانية؟
Ali: No, thank you. Please tell him I called on behalf of my company. | لأ شكرا. من فضلك قوله إني اتصلت بالنيابة عن شركتي.
Receptionist: I will. Have a nice day. | حاضر. يوم سعيد.
Ali: You too. Goodbye. | وانتِ كمان. مع السلامة.
Receptionist: Goodbye. | مع السلامة.
@dq
علي اتصل بمين؟ | فندق ; شركة ; مدرسة
هو عايز يتكلم مع مين؟ | المدير ; السكرتيرة ; مدير الحسابات
اتصاله بخصوص إيه؟ | الفاكهة والخضار ; حجز غرفة ; شكوى
ليه مقدرش يوصله؟ | هو في اجتماع ; مش موجود ; الخط مشغول
الموضوع إزاي؟ | عاجل ; عادي ; مش مهم
الموظفة طلبت من علي إيه؟ | يرفع صوته ; يرجع كلّمه ; يكتب إيميل
علي اتصل بالنيابة عن مين؟ | شركته ; أخوه ; صاحبه
@grammar
title: المكالمات الرسمية: Could I speak to ...؟ و I am calling about ...
= Could I speak to + شخص؟ معناها "ممكن أتكلم مع ...؟": Could I speak to the manager, please?
= May I ask who is calling؟ معناها "ممكن أعرف مين بيتصل؟" وThis is + اسمك (أنا ...) أو Speaking (معاك).
= I am calling about / regarding + موضوع: I am calling regarding the order.
= I will put you through. (هحوّلك) — Can I take a message? (أسجّل رسالة؟) — Could he return my call? (يرد عليا؟)
= I am afraid + جملة: بتتقال قبل خبر مش كويس: I am afraid he is in a meeting.
= Could you speak up? / Could you slow down? لو الصوت مش واضح.
ex: Could I speak to the manager, please? | ممكن أتكلم مع المدير من فضلك؟
ex: May I ask who is calling? | ممكن أعرف مين بيتصل؟
ex: I am calling regarding the order. | باتصل بخصوص الطلب.
ex: I will put you through. | هحوّلك.
ex: I am afraid he is in a meeting. | للأسف هو في اجتماع.
ex: Could you speak up, please? | ممكن ترفع صوتك من فضلك؟
q: ___ I speak to the manager, please? | Could ; Do ; Are
q: ___ I ask who is calling? | May ; Do ; Am
q: This ___ Ali Hassan. | is ; are ; am
q: I am calling ___ the order. (بخصوص) | regarding ; for ; at
q: I am calling ___ the hotel. (من) | from ; at ; to
q: I will ___ you through. (أحوّلك) | put ; puts ; putting
q: Can I ___ a message? (أسجّل) | take ; takes ; taking
q: Could he ___ my call? (يرد) | return ; returns ; returning
q: I am ___ he is in a meeting. (للأسف) | afraid ; afraids ; afraided
q: Could you ___ up, please? (ترفع صوتك) | speak ; speaks ; spoke
q: Could you ___ down? (تهدّي) | slow ; slows ; slowly
q: Please ___ the line. (استنى) | hold ; holds ; holding
q: I want to ___ for the manager. (أطلب) | ask ; asks ; asked
q: I could not ___ through. (أوصل) | get ; gets ; getting
q: I will ___ the number. (أطلب) | dial ; dials ; dialed
q: The call was ___ off. (اتقطع) | cut ; cuts ; cutting
q: The line was ___. (اتفصل) | disconnected ; disconnect ; disconnects
q: It is ___. Please call me today. (عاجل) | urgent ; formal ; silent
q: He is in a ___ now. (اجتماع) | meeting ; message ; extension
q: He is out of the ___. (المكتب) | office ; meeting ; line
q: Please speak in a ___ voice. (عالي) | loud ; silent ; formal
q: Her ___ is very nice. (صوت) | voice ; greeting ; extension
q: Please put your phone on ___. (صامت) | silent ; loud ; urgent
q: I want the ___ manager. (مشتريات) | purchasing ; formal ; silent
q: I called on ___ of my company. (بالنيابة) | behalf ; line ; call
q: This is a ___ call. (رسمي) | formal ; silent ; loud
q: Use the ___ phone at the office. (الأرضي) | landline ; loud ; extension
q: Please call extension ___. (تحويلة) | five ; fifth ; fives
q: Can we ___ the meeting to Monday? (نغيّر الميعاد) | reschedule ; connect ; disconnect
q: Good morning is a ___. (تحية) | greeting ; voice ; behalf
q: Please ___ me to the manager. (وصّلني) | connect ; dial ; speak
q: Who is ___? (بيتصل) | calling ; calls ; called
@sentences
Could I speak to the manager, please? | ممكن أتكلم مع المدير من فضلك؟
May I ask who is calling? | ممكن أعرف مين بيتصل؟
This is Ali Hassan. | أنا علي حسن.
Speaking. | معاك.
I am calling regarding fruit and vegetables. | باتصل بخصوص الفاكهة والخضار.
I will put you through. | هحوّلك.
I am afraid he is in a meeting. | للأسف هو في اجتماع.
Can I take a message? | أسجّل رسالة؟
It is urgent. | الموضوع عاجل.
Could he return my call today? | ممكن يرد على مكالمتي النهارده؟
What is your number? | رقمك كام؟
Could you speak up, please? | ممكن ترفع صوتك من فضلك؟
Could you slow down, please? | ممكن تهدّي السرعة من فضلك؟
The line is not good. | الخط مش كويس.
Please hold the line. | استنى على الخط من فضلك.
He is out of the office. | هو مش في المكتب.
Please call extension five. | اتصل بالتحويلة خمسة.
I could not get through. | معرفتش أوصل.
Please connect me to the manager. | وصّلني بالمدير من فضلك.
The call was cut off. | المكالمة اتقطعت.
The line was disconnected. | الخط اتفصل.
Can we reschedule the meeting? | ممكن نغيّر ميعاد الاجتماع؟
I called on behalf of my company. | اتصلت بالنيابة عن شركتي.
Please put your phone on silent. | من فضلك حط موبايلك على صامت.
I want the purchasing manager. | عايز مدير المشتريات.
This is a formal call. | دي مكالمة رسمية.
I like her voice. | بحب صوتها.
Please ask for Mr. Hassan. | من فضلك اطلب الأستاذ حسن.
Dial zero for reception. | اطلب صفر للاستقبال.
Good morning is a greeting. | صباح الخير تحية.
@chat اتصال بفندق
Good morning. Nile Hotel. | Good morning. Could I speak to the manager, please? ; Good morning. Can I speaking to the manager, please? ; Good morning. Could I speak with manager, please?
May I ask who is calling? | This is Ali Hassan. ; This are Ali Hassan. ; I am Ali Hassan calling.
What is it regarding? | I am calling regarding fruit and vegetables. ; I am calling regard fruit and vegetables. ; I calling regarding fruit and vegetables.
One moment. I will put you through. | Thank you. ; Thanks you. ; Thank to you.
I am afraid he is in a meeting. | Can he return my call? ; Can he returns my call? ; Can he return my calls?
Of course. What is your number? | It is zero one zero, five five five. ; It are zero one zero, five five five. ; It is zero one zero, five five.
@chat الخط مش واضح
Hello? I can't hear you. | Sorry. Can you hear me now? ; Sorry. Can you hears me now? ; Sorry. Do you can hear me now?
The line is not good. | Let me speak up. ; Let me speaking up. ; Let me speaks up.
Could you slow down, please? | Of course. I will slow down. ; Of course. I will slows down. ; Of course. I will slowing down.
Thank you. Is it better now? | Yes, now it is good. ; Yes, now it are good. ; Yes, now it is well.
Oh, the call was cut off. | I will dial again. ; I will dials again. ; I will dialing again.
Good. I will wait. | Please hold the line. ; Please holds the line. ; Please hold line the.
@chat رسالة عاجلة
Can I take a message? | Yes, please. It is urgent. ; Yes, please. It are urgent. ; Yes, please. It is urgently.
What is the message? | Please ask him to call me today. ; Please ask him to calls me today. ; Please asks him to call me today.
What is your number? | It is on my card. ; It are on my card. ; It is in my cards.
I am afraid he is out of the office. | Could you take a message? ; Could you taking a message? ; Could you takes a message?
Of course. Anything else? | No, thank you. ; No, thanks you. ; Not, thank you.
Have a nice day. | You too. Goodbye. ; You to. Goodbye. ; You too. Goodbyes.
@pairs
loud | cloud
voice | choice
dial | deal
urgent | agent
formal | normal
line | lion
@mission
اتصل (أو اتخيّل) بشركة واكتب 5 جمل: Could I speak to ... ? This is ... I am calling regarding ... I am afraid ... Can I take a message? واقراهم بصوت عالي.
`);
