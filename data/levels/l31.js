import { lv } from '../lv.js';

export default lv(31, 'القطر والمحطات', 'تحجز تذكرة قطر وتسأل عن الرصيف والميعاد', `
@words
platform | رصيف | 🚉
passenger | راكب | 🧍
conductor | كمساري | 🎫
carriage | عربية قطر | 🚃
departure | سفر / مغادرة | 🛫
arrival | وصول | 🛬
delayed | متأخر | ⏳ | on time
on time | في معاده | ⏰ | delayed
single ticket | تذكرة رايح | 1️⃣
return ticket | تذكرة رايح جاي | 🔁
first class | درجة أولى | 🥇
second class | درجة تانية | 🥈
timetable | جدول المواعيد | 📋
announcement | إعلان | 📢
express | سريع | ⚡ | slow
slow | بطيء | 🐌 | express
metro | مترو | 🚇
ticket office | شباك التذاكر | 🎟️
reserved | محجوز | 🔒
empty | فاضي | 🫙 | full
full | مليان | 🈵 | empty
direction | اتجاه | 🧭
get on | يركب | ⬆️ | get off
get off | ينزل | ⬇️ | get on
change | يغيّر (قطر) | 🔄
board | يصعد على | 🚪
track | سكة | 🛤️
fare | سعر التذكرة | 💵
cross | يعدّي | 🚶
terminal | محطة نهائية | 🏁
@dialogue
Ali: Good morning. I want a ticket to Alexandria, please. | صباح الخير. عايز تذكرة لإسكندرية من فضلك.
Clerk: Single or return? | رايح ولا رايح جاي؟
Ali: Return, please. How much is the fare? | رايح جاي من فضلك. التذكرة بكام؟
Clerk: First class is two hundred pounds. Second class is one hundred. | الدرجة الأولى مئتين جنيه. والتانية مية.
Ali: I will take first class. What time does the express leave? | هاخد الأولى. القطر السريع بيمشي الساعة كام؟
Clerk: It leaves at eight o'clock from platform three. | بيمشي الساعة تمانية من رصيف تلاتة.
Ali: And when does it arrive? | وبيوصل إمتى؟
Clerk: It arrives at eleven. It is on time today. | بيوصل الساعة إحداشر. هو في معاده النهارده.
Ali: Is the slow train cheaper? | القطر البطيء أرخص؟
Clerk: Yes, but it takes five hours. | أيوه، بس بياخد خمس ساعات.
Ali: No, thank you. The express is better. | لأ، شكرا. السريع أحسن.
Clerk: Here is your ticket. Your seat is reserved. | اتفضل تذكرتك. كرسيك محجوز.
Ali: Which carriage is it? | أنهي عربية؟
Clerk: Carriage number four. Get on at platform three. | عربية رقم أربعة. اركب من رصيف تلاتة.
Ali: Thank you. Do I need to cross the track? | شكرا. لازم أعدّي السكة؟
Clerk: No, don't cross it. Ask the conductor. | لأ، متعدّيش. اسأل الكمساري.
@dq
علي عايز تذكرة لفين؟ | إسكندرية ; القاهرة ; أسوان
علي أخد تذكرة إزاي؟ | رايح جاي ; رايح بس ; مفيش
علي اختار درجة إيه؟ | الأولى ; التانية ; التالتة
القطر بيمشي الساعة كام؟ | 8 ; 11 ; 5
بيمشي من أنهي رصيف؟ | تلاتة ; واحد ; أربعة
القطر البطيء بياخد قد إيه؟ | 5 ساعات ; 3 ساعات ; ساعتين
علي هيركب أنهي عربية؟ | رقم 4 ; رقم 3 ; رقم 8
@grammar
title: مواعيد القطر: What time does ... ؟ و Which ... ؟
= المواعيد الثابتة بنقولها بالمضارع: The train leaves at eight. The train arrives at eleven. (مع he/she/it بنزود s)
= السؤال بـ does: What time does the train leave? (leave من غير s بعد does)
= النفي بـ doesn't: The train doesn't stop here.
= Which معناها "أنهي": Which platform? Which carriage? Which train?
= How long does it take? معناها "بياخد قد إيه؟" والجواب: It takes five hours.
= at للساعة، وfrom ... to ... معناها "من ... إلى ...": from Cairo to Alexandria.
ex: The train leaves at eight. | القطر بيمشي الساعة تمانية.
ex: What time does it arrive? | بيوصل الساعة كام؟
ex: Which platform? | أنهي رصيف؟
ex: It takes five hours. | بياخد خمس ساعات.
ex: The train doesn't stop here. | القطر مش بيقف هنا.
ex: From Cairo to Alexandria. | من القاهرة لإسكندرية.
q: The train ___ at eight. (بيمشي) | leaves ; leave ; leaving
q: The express ___ at eleven. (بيوصل) | arrives ; arrive ; arriving
q: What time ___ the train leave? | does ; do ; is
q: What time does it ___? (يوصل) | arrive ; arrives ; arrived
q: ___ platform? (أنهي) | Which ; Who ; How
q: ___ carriage is it? (أنهي) | Which ; Where ; When
q: How long ___ it take? | does ; do ; is
q: It ___ five hours. (بياخد) | takes ; take ; taking
q: The train ___ stop here. (مش بيقف) | doesn't ; don't ; isn't
q: ___ does the train leave? (إمتى) | When ; Who ; Why
q: I want a ___ ticket. (رايح جاي) | return ; single ; first
q: I don't need to come back. I want a ___ ticket. (رايح) | single ; return ; reserved
q: First ___ is more expensive. (درجة) | class ; track ; fare
q: How much is the ___? (سعر التذكرة) | fare ; track ; platform
q: Where is the ticket ___? (شباك التذاكر) | office ; board ; cross
q: Look at the ___. (جدول المواعيد) | timetable ; passenger ; arrival
q: The train is ___. (متأخر) | delayed ; on time ; empty
q: The train is ___. (في معاده) | on time ; delayed ; reserved
q: This train is ___. (سريع) | express ; slow ; empty
q: This train is ___. (بطيء) | slow ; express ; full
q: The carriage is ___. (فاضية) | empty ; full ; delayed
q: The metro is ___. (مليان) | full ; empty ; on time
q: My seat is ___. (محجوز) | reserved ; slow ; empty
q: Please ___ the train here. (اركب) | get on ; get off ; cross
q: Please ___ at the next stop. (انزل) | get off ; get on ; board
q: I need to ___ trains in Cairo. (أغيّر) | change ; changes ; changing
q: Don't ___ the track! (تعدّي) | cross ; crosses ; crossed
q: Listen to the ___. (الإعلان) | announcement ; direction ; terminal
q: The train arrives at the ___. (المحطة النهائية) | terminal ; fare ; track
q: Which ___ is it? (اتجاه) | direction ; platform ; carriage
@sentences
I want a ticket to Alexandria. | عايز تذكرة لإسكندرية.
A single ticket, please. | تذكرة رايح من فضلك.
A return ticket, please. | تذكرة رايح جاي من فضلك.
How much is the fare? | التذكرة بكام؟
First class is two hundred pounds. | الدرجة الأولى مئتين جنيه.
Second class is cheaper. | الدرجة التانية أرخص.
What time does the train leave? | القطر بيمشي الساعة كام؟
It leaves at eight o'clock. | بيمشي الساعة تمانية.
What time does it arrive? | بيوصل الساعة كام؟
It arrives at eleven. | بيوصل الساعة إحداشر.
Which platform is it? | أنهي رصيف؟
It is platform number three. | رصيف رقم تلاتة.
Which carriage is it? | أنهي عربية؟
How long does it take? | بياخد قد إيه؟
It takes five hours. | بياخد خمس ساعات.
The express is very good. | القطر السريع كويس جدا.
The train is delayed. | القطر متأخر.
The train is on time today. | القطر في معاده النهارده.
Look at the timetable. | بص على جدول المواعيد.
Listen to the announcement. | اسمع الإعلان.
My seat is reserved. | كرسيي محجوز.
The carriage is empty. | العربية فاضية.
The metro is full at eight. | المترو مليان الساعة تمانية.
The passenger is waiting on the platform. | الراكب مستني على الرصيف.
The conductor checks the tickets. | الكمساري بيشوف التذاكر.
Get on the train here. | اركب القطر من هنا.
Get off at the terminal. | انزل في المحطة النهائية.
Don't cross the track! | متعدّيش السكة!
I need to change trains in Cairo. | محتاج أغيّر القطر في القاهرة.
Which direction is Alexandria? | إسكندرية في أنهي اتجاه؟
@chat شباك التذاكر
Good morning. What do you want? | I want a ticket to Alexandria. ; I wants a ticket to Alexandria. ; I want ticket Alexandria at.
Single or return? | Return, please. ; Returning, please. ; Returns, please.
First class or second class? | First class, please. ; First classes, please. ; Firsts class, please.
How much is the fare? | It is two hundred pounds. ; It are two hundred pounds. ; It is two hundred pound.
What time does the train leave? | It leaves at eight. ; It leave at eight. ; It leaving at eight.
Which platform? | Platform three. ; Platform of three. ; The three platform.
@chat على الرصيف
Excuse me, is this the Alexandria train? | Yes, it is. ; Yes, it does. ; Yes, I is.
What time does it leave? | At eight o'clock. ; At eight clock. ; On eight o'clock.
Is it on time? | No, it is delayed. ; No, it are delayed. ; No, it delay.
How long is the delay? | Twenty minutes. ; Twenty minute are. ; Twenty minutes is long.
How long does the trip take? | It takes three hours. ; It take three hours. ; It taking three hours.
Thank you. | Have a good trip. ; Having a good trip. ; Have good a trip.
@chat في القطر
Is this seat reserved? | Yes, it is my seat. ; Yes, it are my seat. ; Yes, it my seat is.
Excuse me, which carriage is this? | This is carriage four. ; This are carriage four. ; This is four carriage.
Where do I get off? | At the terminal. ; At terminal the. ; In the terminals.
Is the train full? | No, it is empty. ; No, it are empty. ; No, it is emptied.
Where do I change trains? | In Cairo, please. ; In Cairo, pleases. ; At Cairo, please are.
Thank you for your help. | No problem. ; No problems is. ; Not problem are.
@pairs
platform | plan
track | truck
fare | fear
cross | class
empty | enemy
board | bird
@mission
اتخيل إنك هتسافر بالقطر. اكتب 5 جمل: I want a ticket to ... What time does the train leave? Which platform? How long does it take? وبعدين اقراهم بصوت عالي.
`);
