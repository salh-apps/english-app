import { lv } from '../lv.js';

export default lv(13, 'المواصلات', 'تسأل عن المواصلات وتحجز تذكرة', `
@words
bus | أتوبيس | 🚌
train | قطر | 🚆
taxi | تاكسي | 🚕
metro | مترو | 🚇
plane | طيارة | ✈️
bike | عجلة | 🚲
boat | مركب | ⛵
ticket | تذكرة | 🎫
driver | سواق | 🧑‍✈️
passenger | راكب | 🧍
seat | كرسي / مقعد | 💺
trip | رحلة | 🧳
suitcase | شنطة سفر | 🧳
by | بـ (وسيلة) | 🔖
bus stop | موقف أتوبيس | 🚏
arrive | يوصل | 🛬 | leave
leave | يمشي / يغادر | 🛫 | arrive
slow | بطيء | 🐢 | fast
on time | في معاده | ⏱️
traffic | زحمة مرور | 🚦
crowded | زحمة (ناس) | 👥 | empty
empty | فاضي | 🈳 | full
full | مليان | 🈵 | empty
fare | أجرة | 💵
how long | قد إيه (مدة) | ⏳
get on | يركب | ⬆️
get off | ينزل | ⬇️
travel | يسافر | 🌍
ride | يركب (عجلة) | 🚴
ready | جاهز | ✅
@dialogue
Ali: How do you go to work, Mona? | بتروحي الشغل إزاي يا منى؟
Mona: I go by metro. It is fast. | بروح بالمترو. سريع.
Ali: Is it crowded? | زحمة؟
Mona: Yes, it is very crowded in the morning. | أيوه، زحمة جدا الصبح.
Ali: I go by bus, but it is slow. | أنا بروح بالأتوبيس، بس بطيء.
Mona: Is there a lot of traffic? | فيه زحمة مرور كتير؟
Ali: Yes, the bus is late every day. | أيوه، الأتوبيس بيتأخر كل يوم.
Mona: How long is the trip? | الرحلة بتاخد قد إيه؟
Ali: It is one hour. | ساعة.
Mona: That is a long trip. | دي رحلة طويلة.
Ali: Yes. This weekend I travel to Alexandria by train. | أيوه. الويك إند ده هسافر إسكندرية بالقطر.
Mona: How much is the ticket? | التذكرة بكام؟
Ali: It is one hundred pounds. | بمية جنيه.
Mona: When does the train leave? | القطر بيمشي إمتى؟
Ali: It leaves at eight in the morning and arrives at eleven. | بيمشي الساعة تمانية الصبح وبيوصل الساعة إحداشر.
Mona: Good! Do you have a seat? | كويس! معاك كرسي؟
Ali: Yes, I have a ticket with a seat. | أيوه، معايا تذكرة بكرسي.
@dq
منى بتروح الشغل بإيه؟ | بالمترو ; بالأتوبيس ; بالعربية
المترو زحمة إمتى؟ | الصبح ; بالليل ; يوم الجمعة
علي بيروح الشغل بإيه؟ | بالأتوبيس ; بالمترو ; بالعجلة
الرحلة بتاخد قد إيه؟ | ساعة ; ساعتين ; 10 دقايق
علي هيسافر فين في الويك إند؟ | إسكندرية ; القاهرة ; البحر
التذكرة بكام؟ | 100 جنيه ; 50 جنيه ; 10 جنيه
القطر بيمشي الساعة كام؟ | 8 الصبح ; 11 الصبح ; 5 بعد الضهر
@grammar
title: by و How long وكلام المواصلات
= by + وسيلة المواصلات من غير the: by bus و by car و by train.
= How do you go? معناها "بتروح إزاي؟" والرد: I go by bus.
= take معناها "ياخد": I take the bus. He takes the metro.
= How long? معناها "قد إيه (مدة)": How long is the trip? — It is two hours.
= arrive معناها "يوصل" وleave معناها "يمشي": The train arrives at ten. The bus leaves at eight.
= on time معناها "في معاده". get on معناها "يركب". get off معناها "ينزل".
ex: I go to work by bus. | بروح الشغل بالأتوبيس.
ex: How do you go to work? | بتروح الشغل إزاي؟
ex: How long is the trip? | الرحلة بتاخد قد إيه؟
ex: The train arrives at ten. | القطر بيوصل الساعة عشرة.
ex: The bus leaves at eight. | الأتوبيس بيمشي الساعة تمانية.
ex: Get off at the next stop. | انزل في الموقف الجاي.
q: I go to work ___ bus. | by ; at ; with
q: My father goes ___ car. | by ; at ; with
q: We travel ___ train. | by ; to ; on
q: How ___ you go to work? | do ; does ; are
q: How ___ he go to work? | does ; do ; is
q: How ___ is the trip? (قد إيه) | long ; much ; many
q: I ___ the metro every day. (باخد) | take ; takes ; taking
q: She ___ the bus. (بتاخد) | takes ; take ; taking
q: The train ___ at ten. (بيوصل) | arrives ; arrive ; arriving
q: The buses ___ at eight. (بتمشي) | leave ; leaves ; leaving
q: The train ___ at eight. (بيمشي) | leaves ; leave ; leaving
q: The bus is late. It is not ___ time. | on ; at ; by
q: ___ on the bus here. (اركب) | Get ; Gets ; Getting
q: ___ off at the next stop. (انزل) | Get ; Gets ; Getting
q: I want a ___, please. (تذكرة) | ticket ; trip ; seat
q: The ___ is ten pounds. (الأجرة) | fare ; seat ; driver
q: The ___ is nice. (السواق) | driver ; passenger ; ticket
q: The bus is very ___. (زحمة) | crowded ; empty ; ready
q: The seat is ___. (فاضي) | empty ; full ; slow
q: The train is ___. (مليان) | full ; empty ; fast
q: The bus is ___. (بطيء) | slow ; fast ; early
q: The train is ___. (سريع) | fast ; slow ; late
q: The ___ is near the station. (موقف الأتوبيس) | bus stop ; suitcase ; ticket
q: There is a lot of ___. (زحمة مرور) | traffic ; plane ; boat
q: I go to Cairo by ___. (طيارة) | plane ; seat ; fare
q: She goes to school by ___. (عجلة) | bike ; boat ; taxi
q: We go to the beach by ___. (مركب) | boat ; bike ; taxi
q: I ___ every month. (بسافر) | travel ; travels ; traveling
q: My ___ is in the car. (شنطة السفر) | suitcase ; passenger ; seat
q: The ___ wait at the station. (الركاب) | passengers ; passenger ; driver
q: Are you ___? (جاهز) | ready ; empty ; slow
@sentences
I go to work by bus. | بروح الشغل بالأتوبيس.
My father goes by car. | أبويا بيروح بالعربية.
I take the metro every day. | باخد المترو كل يوم.
We go by train to Cairo. | بنروح القاهرة بالقطر.
She goes to school by bike. | هي بتروح المدرسة بالعجلة.
How do you go to work? | بتروح الشغل إزاي؟
How long is the trip? | الرحلة بتاخد قد إيه؟
The trip is two hours. | الرحلة ساعتين.
It is a long trip. | رحلة طويلة.
Where is the bus stop? | فين موقف الأتوبيس؟
The bus stop is near the station. | موقف الأتوبيس قريب من المحطة.
The bus is slow. | الأتوبيس بطيء.
The train is fast. | القطر سريع.
The bus is late today. | الأتوبيس متأخر النهارده.
The train arrives on time. | القطر بيوصل في معاده.
The bus leaves at eight. | الأتوبيس بيمشي الساعة تمانية.
The train arrives at ten. | القطر بيوصل الساعة عشرة.
I want a ticket, please. | عايز تذكرة من فضلك.
How much is the ticket? | التذكرة بكام؟
The fare is ten pounds. | الأجرة عشرة جنيه.
The bus is crowded. | الأتوبيس زحمة.
The seat is empty. | الكرسي فاضي.
The train is full. | القطر مليان.
There is a lot of traffic. | فيه زحمة مرور كتير.
The taxi driver is nice. | سواق التاكسي لطيف.
The passengers wait at the station. | الركاب مستنيين في المحطة.
Get on the bus here. | اركب الأتوبيس هنا.
Get off at the next stop. | انزل في الموقف الجاي.
I travel every month. | بسافر كل شهر.
My suitcase is in the car. | شنطة السفر في العربية.
@chat في المحطة
Good morning! Can I help? | I want a ticket to Cairo, please. ; I want a ticket for Cairo go, please. ; I am a ticket Cairo.
By bus or by train? | By train, please. ; On train, please. ; I am train, please.
The ticket is fifty pounds. | Here is one hundred pounds. ; Here is one hundred pound ticket. ; I am one hundred.
Here is your change and your ticket. | Thank you. When does the train leave? ; Thank you. When the train leaves does? ; Thank you. How leave train?
It leaves at nine o'clock. | Is it on time? ; Is on time it? ; Am it time?
Yes, it is on time. | Thank you. Goodbye! ; Thank I. Goodbye! ; I am on time goodbye.
@chat الطريق للشغل
How do you go to work? | I go by bus. ; I goes by bus. ; I go on by bus.
Is it fast? | No, it is slow. ; No, it are slow. ; No, I am slow.
How long is the trip? | It is one hour. ; It are one hour. ; I am one hour.
Is the bus crowded? | Yes, it is very crowded. ; Yes, it are very crowded. ; Yes, I am crowded.
Is there a lot of traffic? | Yes, there is a lot of traffic. ; Yes, there are a lot of traffic. ; Yes, I am traffic.
Do you take a taxi? | No, a taxi is expensive. ; No, a taxi are expensive. ; No, I am taxi.
@chat حجز رحلة
Where do you want to go? | I want to go to Alexandria. ; I wants to go to Alexandria. ; I am Alexandria go.
When do you want to travel? | I want to travel on Friday. ; I wants to travel on Friday. ; I am Friday travel.
Do you want a seat? | Yes, a seat, please. ; Yes, I am seat, please. ; Yes, seat I please.
The train leaves at eight. | Good. When does it arrive? ; Good. When it arrives does? ; Good. I am arrive.
It arrives at eleven. | That is not a long trip. ; That are not a long trip. ; That I am long trip.
The ticket is one hundred pounds. | Fine, I pay now. ; Fine, I paying now. ; Fine, I am pay.
@pairs
bus | boss
train | rain
seat | sit
leave | live
bike | back
fare | fear
@mission
اكتب 5 جمل عن رحلتك للشغل أو المدرسة: How do you go? I go by ... How long is the trip? It is ... وبعدين اقراهم بصوت عالي.
`);
