import { lv } from '../lv.js';

export default lv(39, 'الرسايل والتليفون', 'تتكلم في التليفون وتسيب رسالة وتكتب إيميل قصير', `
@words
text message | رسالة نصية | 💬
ring | يرن | 📞
answer | يرد (على تليفون) | 📲
hang up | يقفل المكالمة | 📵
voicemail | بريد صوتي | 🎙️
missed call | مكالمة فايتة | 📉
signal | شبكة / إشارة | 📶
line | خط (تليفون) | ☎️
number | رقم | 🔢
dial | يطلب رقم | 📞
mobile | موبايل | 📱
contact | يتواصل / جهة اتصال | 👤
email | إيميل | 📧
attachment | مرفق | 📎
subject | موضوع | 🏷️
forward | يحوّل / يبعت تاني | ↪️
delete | يمسح | 🗑️
inbox | صندوق الوارد | 📥
screen | شاشة | 🖥️
charger | شاحن | 🔌
app | تطبيق | 📱
download | ينزّل | ⬇️
online | أونلاين | 🌐 | offline
offline | من غير نت | 🚫 | online
website | موقع إلكتروني | 🌍
link | رابط | 🔗
address | عنوان | 🏠
leave a message | يسيب رسالة | 📝
call back | يرجّع الاتصال | 🔁
wrong number | رقم غلط | ❌
@dialogue
Receptionist: Good morning, Sun Company. How can I help you? | صباح الخير، شركة صن. أقدر أساعدك إزاي؟
Ali: Hello. This is Ali speaking. Can I speak to Mr Hassan, please? | ألو. أنا علي. ممكن أكلم أستاذ حسن؟
Receptionist: Hold on, please. I am calling him now. | استنى لحظة من فضلك. بكلمه دلوقتي.
Receptionist: I am sorry, the line is busy. Can I take a message? | آسفة، الخط مشغول. أقدر آخد رسالة؟
Ali: Yes. Please ask him to call me back. | أيوه. من فضلك قوله يكلمني.
Receptionist: What is your mobile number? | رقم موبايلك إيه؟
Ali: It is zero one zero, five five five, one two three four. | صفر واحد صفر، خمسة خمسة خمسة، واحد اتنين تلاتة أربعة.
Receptionist: Let me repeat that. Zero one zero, five five five, one two three four. | خليني أعيده. صفر واحد صفر، خمسة خمسة خمسة، واحد اتنين تلاتة أربعة.
Ali: Yes, that is right. | أيوه، ده صح.
Receptionist: Is it about the order? | ده عن الأوردر؟
Ali: Yes. I also sent an email with an attachment. | أيوه. وكمان بعت إيميل فيه مرفق.
Receptionist: I will tell him to check his inbox. | هقوله يشوف صندوق الوارد.
Ali: Thank you. He can call me, or send a text message. | شكرا. يقدر يكلمني أو يبعتلي رسالة.
Receptionist: Of course. I will give him the message. | طبعا. هديله الرسالة.
Ali: My phone has a weak signal, so please try twice. | موبايلي الشبكة ضعيفة، فجرّب مرتين من فضلك.
Receptionist: No problem. Have a nice day! | مفيش مشكلة. يوم سعيد!
@dq
علي بيتصل بإيه؟ | شركة صن ; المطعم ; الفندق
علي عايز يكلم مين؟ | أستاذ حسن ; عمر ; سارة
ليه الموظفة مدتوش أستاذ حسن؟ | الخط مشغول ; هو مسافر ; هو نايم
علي طلب إيه؟ | يكلمه تاني ; يجيله ; يبعت فلوس
علي بعت إيه كمان؟ | إيميل فيه مرفق ; جواب ; هدية
الموظفة هتقول لحسن يعمل إيه؟ | يشوف صندوق الوارد ; يسافر ; يتصل بالمطعم
مشكلة تليفون علي إيه؟ | الشبكة ضعيفة ; البطارية فاضية ; الشاشة مكسورة
@grammar
title: التليفون: This is ... speaking و Can I speak to ...؟ و Can I leave a message؟
= بنعرّف نفسنا في التليفون: This is Ali speaking. (مش I am Ali)
= بنطلب حد: Can I speak to Sara, please? والرد: Hold on, please. أو I am sorry, she is not here.
= الرسالة: Can I leave a message? وللموظف: Can I take a message?
= ask + شخص + to + فعل: Please ask him to call me back. أو Please tell her to check her inbox.
= call back معناها "يرجّع المكالمة": I will call back later. وhang up يقفل الخط.
= wrong number معناها "رقم غلط": I am sorry, wrong number.
ex: This is Ali speaking. | أنا علي بتكلم.
ex: Can I speak to Sara, please? | ممكن أكلم سارة؟
ex: Can I leave a message? | ممكن أسيب رسالة؟
ex: Please ask him to call me back. | من فضلك قوله يكلمني.
ex: I will call back later. | هرجّع الاتصال بعدين.
ex: Sorry, wrong number. | آسف، رقم غلط.
q: ___ is Ali speaking. (أنا) | This ; I ; It
q: Can I ___ to Sara, please? (أكلم) | speak ; speaks ; spoke
q: Can I ___ a message? (أسيب) | leave ; leaves ; left
q: Can I ___ a message? (آخد) | take ; takes ; took
q: Please ask him ___ call me. | to ; for ; at
q: Please tell her ___ come early. | to ; for ; at
q: I will call ___ later. (أرجّع) | back ; up ; down
q: Please ___ the phone. (ردّ) | answer ; answers ; answering
q: The phone is ___. (بيرن) | ringing ; ring ; rings
q: Don't ___ up! Wait. (تقفل) | hang ; hangs ; hung
q: Sorry, ___ number. (غلط) | wrong ; bad ; false
q: What is your ___ number? (موبايل) | mobile ; screen ; link
q: My phone has a weak ___. (الشبكة) | signal ; line ; app
q: The ___ is busy. (الخط) | line ; screen ; link
q: ___ my number, please. (اطلب) | Dial ; Dials ; Dialed
q: I have a ___ call from Sara. (فايتة) | missed ; miss ; missing
q: Please leave a message on my ___. (البريد الصوتي) | voicemail ; inbox ; screen
q: I sent you a ___. (رسالة نصية) | text message ; website ; link
q: I sent an ___ this morning. (إيميل) | email ; address ; charger
q: Open the ___ in the email. (المرفق) | attachment ; line ; signal
q: The ___ of the email is "order". (الموضوع) | subject ; address ; link
q: Please ___ the email to Omar. (حوّل) | forward ; forwards ; forwarded
q: Please ___ the old messages. (امسح) | delete ; deletes ; deleted
q: Check your ___. (صندوق الوارد) | inbox ; subject ; address
q: The ___ is broken. (الشاشة) | screen ; signal ; link
q: I need my ___. (الشاحن) | charger ; website ; address
q: I like this ___. (التطبيق) | app ; line ; subject
q: Please ___ the app. (نزّل) | download ; downloads ; downloaded
q: Open the ___. (الرابط) | link ; battery ; signal
q: What is your ___? (عنوانك) | address ; subject ; voicemail
q: I am ___ now. (أونلاين) | online ; offline ; wrong
@sentences
This is Ali speaking. | أنا علي بتكلم.
Can I speak to Mr Hassan, please? | ممكن أكلم أستاذ حسن؟
Hold on, please. | استنى لحظة من فضلك.
I am sorry, the line is busy. | آسف، الخط مشغول.
Can I leave a message? | ممكن أسيب رسالة؟
Can I take a message? | أقدر آخد رسالة؟
Please ask him to call me back. | من فضلك قوله يكلمني.
Please tell her to check her inbox. | من فضلك قولها تشوف صندوق الوارد.
I will call back later. | هرجّع الاتصال بعدين.
What is your mobile number? | رقم موبايلك إيه؟
Dial this number. | اطلب الرقم ده.
The phone is ringing. | التليفون بيرن.
Please answer the phone. | رد على التليفون من فضلك.
Don't hang up! | متقفلش!
Sorry, wrong number. | آسف، رقم غلط.
I have a missed call from Sara. | عندي مكالمة فايتة من سارة.
Leave a message on my voicemail. | سيب رسالة على البريد الصوتي.
I sent you a text message. | بعتلك رسالة نصية.
I sent an email with an attachment. | بعت إيميل فيه مرفق.
What is the subject of the email? | موضوع الإيميل إيه؟
Please forward the email to Omar. | من فضلك حوّل الإيميل لعمر.
Delete the old messages. | امسح الرسايل القديمة.
My phone has a weak signal. | موبايلي الشبكة ضعيفة.
The screen is broken. | الشاشة مكسورة.
I need my charger. | محتاج الشاحن بتاعي.
Download the app. | نزّل التطبيق.
Open the link. | افتح الرابط.
What is your address? | عنوانك إيه؟
I will send you the link by email. | هبعتلك الرابط بالإيميل.
I am online now. | أنا أونلاين دلوقتي.
@chat مكالمة
Good morning, Sun Company. | Hello. This is Ali speaking. ; Hello. I am Ali speaking. ; Hello. Ali is speaking.
How can I help you? | Can I speak to Mr Hassan, please? ; Can I speaks to Mr Hassan, please? ; Can I speaking to Mr Hassan, please?
Hold on, please. I am sorry, the line is busy. | Can I leave a message? ; Can I leaving a message? ; Can I leaves a message?
Of course. What is your number? | It is zero one zero, five five five. ; It are zero one zero, five five five. ; It is zero one zero five five five are.
Is it about the order? | Yes. Please ask him to call me back. ; Yes. Please ask him call me back. ; Yes. Please asks him to call me back.
I will give him the message. | Thank you. Goodbye! ; Thanks you. Goodbye! ; Thank you. Goodbyes!
@chat رقم غلط
Hello? Is this Sun Company? | Sorry, wrong number. ; Sorry, wrong numbers. ; Sorry, number wrong.
Hello? What number is this? | It is zero one zero, one two three. ; It are zero one zero, one two three. ; It is zero one zero one two three are.
I am sorry. | That is fine. ; That are fine. ; That fine is.
Please try again. | I will dial again. ; I will dials again. ; I dial will again.
Hello? Is this Sun Company? | Yes, how can I help you? ; Yes, how I can help you? ; Yes, how can I helps you?
Can I speak to Mr Hassan? | Hold on, please. ; Holding on, please. ; Holds on, please.
@chat إيميل
Did you get my email? | Yes, I got it this morning. ; Yes, I get it this morning. ; Yes, I gotted it this morning.
Did you open the attachment? | No, it is not in my inbox. ; No, it are not in my inbox. ; No, it is not in my inboxes.
I will forward it again. | Thank you. What is the subject? ; Thank you. What are the subject? ; Thank you. What the subject is?
The subject is "order". | I got it. Thank you. ; I gotten it. Thank you. ; I get it. Thank you.
Can you reply today? | Yes, I will reply this evening. ; Yes, I will replies this evening. ; Yes, I reply will this evening.
Thank you very much. | Have a nice day! ; Having a nice day! ; Has a nice day!
@pairs
ring | king
line | lime
dial | deal
link | think
screen | scream
mobile | noble
@mission
اكتب مكالمة قصيرة: This is ... speaking. Can I speak to ...? Can I leave a message? Please ask him to call me back. وبعدين اكتب إيميل من 3 جمل لصاحبك واقراه بصوت عالي.
`);
