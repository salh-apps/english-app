import { lv } from '../lv.js';

export default lv(28, 'المواعيد والخطط', 'تحدد ميعاد وتقترح وتلغي وتأجّل', `
@words
appointment | ميعاد (مقابلة) | 📅
schedule | جدول | 🗓️
calendar | تقويم | 🗓️
available | متاح | ✅ | busy
cancel | يلغي | ❌
postpone | يأجّل | ⏭️
confirm | يأكّد | ✔️
remind | يفكّر (حد) | 🔔
alarm | منبّه | ⏰
arrange | يرتّب / ينظّم | 🗂️
birthday | عيد ميلاد | 🎂
reserve | يحجز | 📞
reservation | حجز | 📋
dentist | دكتور أسنان | 🦷
hours | مواعيد / ساعات | ⏰
weekday | يوم عادي (من الأسبوع) | 📅
unfortunately | للأسف | 😔
possible | ممكن | ✅ | impossible
impossible | مستحيل | 🚫 | possible
suggest | يقترح | 💡
prefer | يفضّل | ⭐
how about | إيه رأيك في | 🤔
what about | وإيه رأيك في | 🤔
let's | خلينا | 🤝
see you | أشوفك | 👋
perhaps | يمكن | 🤔
convenient | مناسب (وقت) | 👌
deadline | ميعاد التسليم | ⏳
the day after tomorrow | بعد بكرة | 📆
delay | تأخير / يأخّر | ⏳
@dialogue
Receptionist: Hello, this is the dentist's office. | أهلا، ده مكتب دكتور الأسنان.
Ali: Hello. I want an appointment, please. | أهلا. عايز ميعاد من فضلك.
Receptionist: Of course. Are you available on Monday? | طبعا. إنت متاح يوم الاتنين؟
Ali: Unfortunately, I am busy on Monday. | للأسف أنا مشغول يوم الاتنين.
Receptionist: What about Tuesday? | إيه رأيك في التلات؟
Ali: Tuesday is possible. | التلات ممكن.
Receptionist: How about ten o'clock? | إيه رأيك في الساعة عشرة؟
Ali: I prefer the afternoon. | أنا بفضّل بعد الضهر.
Receptionist: Then three o'clock is free. | يبقى الساعة تلاتة فاضية.
Ali: That is perfect. Let's make it three. | ده ممتاز. خلينا نخليها تلاتة.
Receptionist: Good. Can I have your name, please? | كويس. ممكن اسمك من فضلك؟
Ali: My name is Ali. | اسمي علي.
Receptionist: Please come ten minutes early. | من فضلك تعالى قبلها بعشر دقايق.
Ali: I will. Can you remind me tomorrow? | حاضر. ممكن تفكّرني بكرة؟
Receptionist: Yes, I will call you and confirm. | أيوه، هتصل بيك وأأكد.
Ali: Thank you very much. See you on Tuesday! | شكرا جدا. أشوفك يوم التلات!
Receptionist: Goodbye! | مع السلامة!
@dq
علي بيتصل بمين؟ | مكتب دكتور الأسنان ; المطعم ; الفندق
علي عايز إيه؟ | ميعاد ; دوا ; تذكرة
علي متاح يوم الاتنين؟ | لأ، مشغول ; أيوه ; مش معروف
الميعاد اتحدد يوم إيه؟ | التلات ; الاتنين ; الأربع
علي بيفضل إمتى؟ | بعد الضهر ; الصبح ; بالليل
الميعاد الساعة كام؟ | 3 ; 10 ; 5
علي طلب من الموظفة إيه؟ | تفكّره بكرة ; تلغي الميعاد ; تأجّله
@grammar
title: المواعيد: Let's و How about و Are you available?
= لما تسأل عن ميعاد: Are you available on Monday? والرد: Yes, I am. أو Unfortunately, I am busy.
= اقتراح الميعاد: What about Tuesday? أو How about three o'clock? — بنحط بعدها اسم أو وقت.
= Let's + الفعل: Let's meet at ten. معناها "خلينا نتقابل". والرد: Yes, let's.
= prefer معناها "بفضّل": I prefer the morning. وsuggest معناها "بقترح": I suggest Friday.
= confirm (يأكّد) و cancel (يلغي) و postpone (يأجّل) و remind (يفكّر): Can you remind me?
= possible معناها "ممكن" وimpossible معناها "مستحيل".
ex: Are you available on Monday? | إنت متاح يوم الاتنين؟
ex: What about Tuesday? | إيه رأيك في التلات؟
ex: Let's meet at ten. | خلينا نتقابل الساعة عشرة.
ex: I prefer the morning. | بفضّل الصبح.
ex: Can you remind me? | ممكن تفكّرني؟
ex: Unfortunately, I am busy. | للأسف أنا مشغول.
q: ___ you available on Monday? | Are ; Is ; Do
q: ___ she available today? | Is ; Are ; Does
q: I ___ available on Friday. (مش متاح) | am not ; not am ; don't
q: ___, I am busy. (للأسف) | Unfortunately ; Possible ; Probably
q: What ___ Tuesday? | about ; at ; on
q: How ___ three o'clock? | about ; at ; on
q: ___ meet at ten. (خلينا) | Let's ; Lets ; Let
q: ___ have lunch together. | Let's ; Let ; Lets
q: Let's ___ at ten. (نتقابل) | meet ; meets ; met
q: Let's ___ a table. (نحجز) | reserve ; reserves ; reserved
q: I ___ the morning. (بفضّل) | prefer ; prefers ; preferring
q: He ___ the afternoon. | prefers ; prefer ; preferring
q: I ___ Friday. (بقترح) | suggest ; suggests ; suggesting
q: Can you ___ the time? (تأكد) | confirm ; confirms ; confirmed
q: I want to ___ my appointment. (ألغي) | cancel ; cancels ; canceled
q: Can we ___ the meeting? (نأجّل) | postpone ; postpones ; postponed
q: Please ___ me. (فكّرني) | remind ; reminds ; reminded
q: That is ___. (ممكن) | possible ; impossible ; available
q: That is ___. (مستحيل) | impossible ; possible ; available
q: I have an ___ tomorrow. (ميعاد) | appointment ; alarm ; schedule
q: I have an appointment with the ___. (دكتور أسنان) | dentist ; calendar ; birthday
q: Look at the ___. (التقويم) | calendar ; deadline ; delay
q: The ___ is Thursday. (ميعاد التسليم) | deadline ; delay ; alarm
q: There is a ___. (تأخير) | delay ; deadline ; calendar
q: We have a ___ at eight. (حجز) | reservation ; schedule ; birthday
q: It is my ___ on Friday. (عيد ميلاد) | birthday ; calendar ; schedule
q: I work on ___. (أيام الأسبوع) | weekdays ; weekday ; hours
q: The ___ are from nine to five. (المواعيد) | hours ; hour ; alarm
q: The meeting is the day ___ tomorrow. (بعد) | after ; before ; ago
q: ___ I will come. (يمكن) | Perhaps ; Possible ; Unfortunately
q: We ___ a meeting. (رتبنا) | arranged ; arrange ; arranging
q: I am ___ on Tuesday. (متاح) | available ; impossible ; possible
@sentences
I have an appointment tomorrow. | عندي ميعاد بكرة.
I have an appointment with the dentist. | عندي ميعاد مع دكتور الأسنان.
What is your schedule today? | جدولك إيه النهارده؟
Look at the calendar. | بص على التقويم.
Are you available on Monday? | إنت متاح يوم الاتنين؟
I am not available on Monday. | مش متاح يوم الاتنين.
Unfortunately, I am busy. | للأسف أنا مشغول.
What about Tuesday? | إيه رأيك في يوم التلات؟
How about three o'clock? | إيه رأيك في الساعة تلاتة؟
That is possible. | ده ممكن.
That is impossible. | ده مستحيل.
Let's meet at ten. | خلينا نتقابل الساعة عشرة.
Let's have lunch together. | خلينا ناكل غدا مع بعض.
I prefer the morning. | أنا بفضّل الصبح.
I suggest Friday. | أنا بقترح الجمعة.
Can you confirm the time? | ممكن تأكد الميعاد؟
I will confirm tomorrow. | هأكد بكرة.
I want to cancel my appointment. | عايز ألغي ميعادي.
Can we postpone the meeting? | نقدر نأجّل الاجتماع؟
The meeting is on the day after tomorrow. | الاجتماع بعد بكرة.
Please remind me. | فكّرني من فضلك.
We arranged a meeting. | رتبنا اجتماع.
The deadline is Thursday. | ميعاد التسليم الخميس.
There is a delay. | فيه تأخير.
I reserved a table for two. | حجزت ترابيزة لاتنين.
We have a reservation at eight. | عندنا حجز الساعة تمانية.
I work on weekdays. | بشتغل في أيام الأسبوع.
It is my birthday on Friday. | عيد ميلادي يوم الجمعة.
See you later! | أشوفك بعدين!
Perhaps I will come. | يمكن أجي.
@chat ميعاد
Hello! This is the dentist's office. | Hello. I want an appointment, please. ; Hello. I wants an appointment, please. ; Hello. I am appointment, please.
Are you available on Monday? | Unfortunately, I am busy on Monday. ; Unfortunately, I busy on Monday. ; Unfortunately, I am not busy Monday am.
What about Tuesday? | Tuesday is possible. ; Tuesday are possible. ; Tuesday is possibles.
How about ten o'clock? | I prefer the afternoon. ; I prefers the afternoon. ; I am prefer afternoon.
Then three o'clock is free. | That is perfect. ; That are perfect. ; That is perfects.
Please come ten minutes early. | I will. Can you remind me? ; I will. Can you reminds me? ; I am will. Can you remind I?
@chat مع صاحبك
Are you free this weekend? | Yes, I am available on Friday. ; Yes, I available on Friday. ; Yes, I am availables Friday.
Let's have lunch together. | Yes, let's. What about two o'clock? ; Yes, lets. What about two o'clock? ; Yes, let. What about two o'clock?
I prefer one o'clock. | Fine, let's meet at one. ; Fine, let's meets at one. ; Fine, lets meet at one.
Where? | How about the restaurant near the park? ; How about the restaurant near the park is? ; What about restaurants parks?
That is perfect. I will reserve a table. | Thank you. Can you confirm tomorrow? ; Thank you. Can you confirms tomorrow? ; Thank you. You can confirm tomorrow am.
Yes, I will. See you later! | See you! ; See you later is! ; I see you am!
@chat تأجيل
I have a problem. Can we postpone the meeting? | Yes, that is possible. ; Yes, that are possible. ; Yes, that possible is.
What do you suggest? | I suggest the day after tomorrow. ; I suggests the day after tomorrow. ; I suggest the day tomorrow after.
Unfortunately, I am busy that day. | What about Thursday? ; What Thursday about? ; How about Thursday is?
Thursday is perfect. | Good, I will confirm. ; Good, I will confirms. ; Good, I confirm will.
Please remind me. | I will call you on Wednesday. ; I will calls you on Wednesday. ; I call will you Wednesday.
Thank you! | See you on Thursday! ; See you on Thursday is! ; I see you Thursday am!
@pairs
cancel | candle
prefer | refer
deadline | headline
delay | display
suggest | digest
confirm | conform
@mission
اكتب جدولك للأسبوع الجاي (3 مواعيد) بالإنجليزي: On Monday I have ... at ... وبعدين اتخيل إنك بتتصل تحجز ميعاد واكتب الحوار بينك وبين الموظف.
`);
