import { lv } from '../lv.js';

export default lv(32, 'المطار والسفر', 'تعمل شيك إن وتعدّي الجمارك وتسأل عن الطيارة', `
@words
flight | رحلة طيران | ✈️
gate | بوابة | 🚪
boarding pass | كارت الصعود | 🎫
check in | يسجّل دخول (سفر) | ✅
customs | الجمارك | 🛃
security | الأمن | 🔒
suitcase | شنطة سفر | 🧳
carry-on bag | شنطة اليد | 👜
visa | تأشيرة | 🛂
stamp | ختم | 🔖
take off | تقلع | 🛫 | land
land | تهبط | 🛬 | take off
pilot | طيّار | 🧑‍✈️
flight attendant | مضيف / مضيفة | 💁
seat belt | حزام الأمان | 💺
window seat | كرسي جنب الشباك | 🪟
aisle seat | كرسي جنب الممر | 🚶
overweight | وزن زيادة | ⚖️
duty free | سوق حرة | 🛍️
currency | عملة | 💱
exchange | يصرّف / يبدّل | 🔄
foreign | أجنبي | 🌍
abroad | بره البلد | 🌐
any | أي (في السؤال والنفي) | ❓
destination | الوجهة | 📍
connection | رحلة توصيل | 🔗
cancelled | ملغي | ❌
lost | ضايع | 🤷
trolley | عربية الشنط | 🛒
declare | يصرّح | 📝
@dialogue
Clerk: Good morning. Can I see your passport and ticket, please? | صباح الخير. ممكن أشوف جواز السفر والتذكرة من فضلك؟
Ali: Here you are. | اتفضل.
Clerk: Where are you flying to? | رايح فين؟
Ali: I am flying to Dubai. | رايح دبي.
Clerk: Do you have any luggage? | معاك شنط؟
Ali: Yes, one suitcase and a carry-on bag. | أيوه، شنطة سفر وشنطة يد.
Clerk: Please put the suitcase here. It is overweight by two kilos. | من فضلك حط الشنطة هنا. وزنها زيادة كيلوين.
Ali: I am sorry. What can I do? | أنا آسف. أعمل إيه؟
Clerk: You can pay, or leave some books here. | تقدر تدفع أو تسيب كام كتاب هنا.
Ali: I will leave two books here. | هسيب كتابين هنا.
Clerk: Thank you. Do you want a window seat or an aisle seat? | شكرا. عايز كرسي جنب الشباك ولا جنب الممر؟
Ali: I would like a window seat, please. | عايز كرسي جنب الشباك من فضلك.
Clerk: Here is your boarding pass. Your gate is twelve. | اتفضل كارت الصعود. بوابتك رقم اتناشر.
Ali: What time does the flight take off? | الطيارة بتقلع الساعة كام؟
Clerk: It takes off at ten thirty. Go to security now. | بتقلع الساعة عشرة ونص. روح الأمن دلوقتي.
Ali: Where is the duty free? | فين السوق الحرة؟
Clerk: After security. Have a good flight! | بعد الأمن. رحلة سعيدة!
@dq
علي رايح فين؟ | دبي ; القاهرة ; لندن
علي معاه شنط إيه؟ | شنطة سفر وشنطة يد ; شنطتين سفر ; شنطة يد بس
المشكلة في الشنطة إيه؟ | وزنها زيادة ; اتخرمت ; ضاعت
علي هيعمل إيه؟ | يسيب كتابين ; يدفع فلوس ; يسيب الشنطة
علي اختار أنهي كرسي؟ | جنب الشباك ; جنب الممر ; مفيش
بوابة علي رقم كام؟ | 12 ; 10 ; 5
الطيارة بتقلع الساعة كام؟ | 10:30 ; 10:00 ; 12:30
@grammar
title: في المطار: Do you have ... ؟ و Can I see ... ؟ و I would like ...
= الموظف بيسأل: Do you have any luggage? Do you have anything to declare? والجواب: Yes, I do. أو No, I don't.
= الطلب: Can I see your passport? والرد: Here you are (اتفضل).
= طلبك أنت بأدب: I would like a window seat. وللسؤال: Would you like an aisle seat?
= any في السؤال والنفي: Do you have any bags? I don't have any bags. وsome في الإيجاب: I have some bags.
= الاتجاه: I am flying to Dubai. وبعد to بنحط المكان، وfrom معناها "من": a flight from Cairo.
= take off للطيارة لما تقلع، وland لما تهبط: The plane takes off at ten and lands at one.
ex: Do you have any luggage? | معاك شنط؟
ex: Can I see your passport? | ممكن أشوف جواز سفرك؟
ex: I would like a window seat. | عايز كرسي جنب الشباك.
ex: I don't have anything to declare. | معنديش حاجة أصرّح بيها.
ex: The plane takes off at ten. | الطيارة بتقلع الساعة عشرة.
ex: I am flying to Dubai. | رايح دبي بالطيارة.
q: ___ you have any luggage? | Do ; Does ; Are
q: ___ she have a visa? | Does ; Do ; Is
q: Do you have ___ bags? | any ; a ; an
q: I don't have ___ bags. | any ; some ; a
q: I have ___ books. | some ; any ; a
q: Do you have anything to ___? (تصرّح) | declare ; declares ; declared
q: Can I ___ your passport? (أشوف) | see ; sees ; saw
q: I ___ like a window seat. | would ; will ; do
q: ___ you like an aisle seat? | Would ; Will ; Are
q: I am ___ to Dubai. (رايح بالطيارة) | flying ; fly ; flies
q: The plane ___ off at ten. (بتقلع) | takes ; take ; taking
q: The plane ___ at one. (بتهبط) | lands ; land ; landing
q: A flight ___ Cairo. (من) | from ; to ; at
q: This is my ___. (كارت الصعود) | boarding pass ; flight ; gate
q: Go to ___ twelve. (بوابة) | gate ; stamp ; pilot
q: Please ___ in here. (سجّل) | check ; checks ; checked
q: Put your ___ in the trolley. (شنطة السفر) | suitcase ; visa ; currency
q: I only have a ___ bag. (شنطة يد) | carry-on ; foreign ; lost
q: I need a ___ to travel there. (تأشيرة) | visa ; stamp ; gate
q: The officer put a ___ in my passport. (ختم) | stamp ; trolley ; flight
q: Go to ___ now. (الأمن) | security ; customs ; gate
q: The ___ is a nice man. (الطيّار) | pilot ; passenger ; clerk
q: The ___ brought me water. (المضيفة) | flight attendant ; pilot ; passenger
q: Wear your ___. (حزام الأمان) | seat belt ; carry-on ; boarding pass
q: My suitcase is ___. (وزنها زيادة) | overweight ; foreign ; cancelled
q: I bought a gift at the ___ shop. (السوق الحرة) | duty free ; foreign ; lost
q: I need to ___ money. (أصرّف) | exchange ; exchanges ; exchanged
q: What is the ___ in Dubai? (العملة) | currency ; destination ; journey
q: The flight is ___. (ملغية) | cancelled ; lost ; foreign
q: My bag is ___. (ضايعة) | lost ; cancelled ; overweight
@sentences
Can I see your passport, please? | ممكن أشوف جواز سفرك من فضلك؟
Here you are. | اتفضل.
Where are you flying to? | رايح فين بالطيارة؟
I am flying to Dubai. | رايح دبي بالطيارة.
Do you have any luggage? | معاك شنط؟
I have one suitcase and a carry-on bag. | معايا شنطة سفر وشنطة يد.
My suitcase is overweight. | شنطتي وزنها زيادة.
I would like a window seat. | عايز كرسي جنب الشباك.
Would you like an aisle seat? | تحب كرسي جنب الممر؟
Here is your boarding pass. | اتفضل كارت الصعود.
Your gate is twelve. | بوابتك رقم اتناشر.
What time does the flight take off? | الطيارة بتقلع الساعة كام؟
The plane takes off at ten thirty. | الطيارة بتقلع الساعة عشرة ونص.
The plane lands at one. | الطيارة بتهبط الساعة واحدة.
Go to security now. | روح الأمن دلوقتي.
Do you have anything to declare? | معاك حاجة تصرّح بيها؟
No, I don't have anything to declare. | لأ، معنديش حاجة أصرّح بيها.
I need a visa for this country. | محتاج تأشيرة للبلد دي.
The officer put a stamp in my passport. | الضابط حط ختم في جواز سفري.
Put your suitcase in the trolley. | حط شنطتك في العربية.
The pilot is a nice man. | الطيّار راجل لطيف.
The flight attendant brought me water. | المضيفة جابتلي مية.
Wear your seat belt. | البس حزام الأمان.
I want to exchange some money. | عايز أصرّف شوية فلوس.
What is the currency in Dubai? | العملة في دبي إيه؟
I bought a gift at the duty free shop. | اشتريت هدية من السوق الحرة.
The flight is cancelled. | الرحلة اتلغت.
My bag is lost. | شنطتي ضايعة.
My destination is Dubai. | وجهتي دبي.
I have a connection in Cairo. | عندي رحلة توصيل في القاهرة.
@chat الشيك إن
Good morning. Where are you flying to? | I am flying to Dubai. ; I am fly to Dubai. ; I flying to Dubai.
Can I see your passport? | Here you are. ; Here you is. ; Here are you.
Do you have any luggage? | Yes, one suitcase. ; Yes, one suitcases. ; Yes, I does one suitcase.
Would you like a window seat? | Yes, I would like a window seat. ; Yes, I would likes a window seat. ; Yes, I will like window seat.
Here is your boarding pass. | Thank you. What time does it take off? ; Thank you. What time it take off? ; Thank you. What time does it takes off?
It takes off at ten thirty. | Where is the gate? ; Where the gate is? ; Where are the gate?
@chat الأمن والجمارك
Go to security, please. | Of course. ; Of courses. ; Of course are.
Do you have anything to declare? | No, I don't have anything. ; No, I don't have nothing. ; No, I doesn't have anything.
Do you have a visa? | Yes, here it is. ; Yes, here is it are. ; Yes, here they is.
Why are you here? | I am here for work. ; I am here for works. ; I here am for work.
How long will you stay? | For one week. ; For one weeks. ; At one week.
Have a good stay! | Thank you very much. ; Thank you very many. ; Thanks you very much.
@chat مشكلة
Excuse me, my bag is lost. | I am sorry. What does it look like? ; I am sorry. What it look like? ; I am sorry. What do it look like?
It is a big black suitcase. | When did you see it last? ; When you did see it last? ; When do you saw it last?
I saw it at the gate. | We will look for it. ; We will looks for it. ; We looking will for it.
Is my flight cancelled? | No, it is only delayed. ; No, it are only delayed. ; No, it only delay.
Will I miss my connection? | I think you will not. ; I think you will not misses. ; I think you do not will.
Thank you for your help. | No problem. ; No problems. ; Not problem.
@pairs
flight | flat
gate | get
land | lend
pilot | pillow
lost | last
visa | vase
@mission
اكتب حوار قصير بينك وبين موظف الشيك إن في المطار: Can I see your passport? Here you are. I would like a window seat. وبعدين اقراه بصوت عالي مع نفسك بصوتين.
`);
