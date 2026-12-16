import { lv } from '../lv.js';

export default lv(12, 'الاتجاهات', 'تسأل عن الطريق وتفهم الاتجاهات', `
@words
left | شمال | 👈 | right
right | يمين | 👉 | left
straight | على طول | ⬆️
turn | يلف | ↪️
stop | يقف | 🛑 | go
excuse me | لو سمحت | 🙋
lost | تايه / ضايع | 😕
map | خريطة | 🗺️
meter | متر | 📏
kilometer | كيلومتر | 🛣️
end | آخر / نهاية | 🔚
square | ميدان | 🟦
bridge | كوبري | 🌉
traffic light | إشارة المرور | 🚦
take | يخد | ✋
ask | يسأل | ❓
cross | يعدّي | 🚸
can | ممكن / يقدر | 💪
tell | يقول لـ | 🗣️
say | يقول | 💬
again | تاني | 🔁
slowly | ببطء | 🐢 | fast
fast | بسرعة / سريع | ⚡ | slowly
up | فوق / لفوق | ⬆️ | down
down | تحت / لتحت | ⬇️ | up
over there | هناك | 📍
easy | سهل | 😌 | difficult
difficult | صعب | 😣 | easy
wait | يستنى | ⏳
drive | يسوق | 🚗
@dialogue
Omar: Excuse me! I am lost. Can you help? | لو سمحت! أنا تايه. تقدر تساعد؟
Sara: Yes. What do you want? | أيوه. عايز إيه؟
Omar: Where is the station? | فين المحطة؟
Sara: Go straight. Then turn left at the bridge. | امشي على طول. وبعدين لف شمال عند الكوبري.
Omar: Can you say that again, slowly? | ممكن تقول ده تاني ببطء؟
Sara: Go straight. Turn left at the bridge. | امشي على طول. لف شمال عند الكوبري.
Omar: Is it far? | بعيدة؟
Sara: No, it is not far. It is five hundred meters. | لأ مش بعيدة. خمسميت متر.
Omar: Is it difficult? | صعبة؟
Sara: No, it is easy. The station is on the right. | لأ، سهلة. المحطة على اليمين.
Omar: Is there a traffic light? | فيه إشارة؟
Sara: Yes, stop at the traffic light and cross the road. | أيوه، قف عند الإشارة واعدّي الطريق.
Omar: Thank you. Do you have a map? | شكرا. معاكي خريطة؟
Sara: Yes, look at the map. The station is here. | أيوه، بص على الخريطة. المحطة هنا.
Omar: Good, thank you very much. | كويس، شكرا جدا.
Sara: Goodbye! | مع السلامة!
@dq
عمر عايز يروح فين؟ | المحطة ; البنك ; المطعم
عمر ماله في الأول؟ | تايه ; تعبان ; جعان
سارة قالت يلف شمال عند إيه؟ | الكوبري ; الإشارة ; الناصية
المحطة بعيدة قد إيه؟ | 500 متر ; كيلومتر ; 5 كيلو
المحطة على أنهي ناحية؟ | اليمين ; الشمال ; قدّام
المفروض يعمل إيه عند الإشارة؟ | يقف ويعدّي الطريق ; يلف شمال ; يستنى
سارة وريته إيه؟ | الخريطة ; المحطة ; الكوبري
@grammar
title: الأوامر والاتجاهات: Turn left، وCan you ...?
= الأمر (تعليمات): بنكتب الفعل لوحده: Go straight. Turn left. Stop here. وللمنع بنقول Don't: Don't stop here.
= left و right و straight للاتجاهات. on the left معناها "على الشمال". turn left معناها "لف شمال".
= Excuse me للتنبيه قبل ما تسأل: Excuse me, where is the bank?
= can معناها "ممكن / يقدر"، والفعل بعدها من غير s: Can you help? وفي النفي can't: I can't drive.
= far و near، والمسافة بالمتر والكيلومتر: It is two hundred meters. It is one kilometer.
ex: Go straight. | امشي على طول.
ex: Turn left at the bridge. | لف شمال عند الكوبري.
ex: Don't stop here. | متقفش هنا.
ex: Can you help? | تقدر تساعد؟
ex: Excuse me, where is the bank? | لو سمحت، فين البنك؟
ex: The bank is on the left. | البنك على الشمال.
q: ___ straight. (امشي) | Go ; Goes ; Going
q: ___ left at the corner. (لف) | Turn ; Turns ; Turning
q: ___ at the traffic light. (قف) | Stop ; Stops ; Stopping
q: ___ the road, please. (اعدّي) | Cross ; Crosses ; Crossing
q: ___ stop here. (متقفش) | Don't ; Not ; No
q: ___ turn right. (متلفش) | Don't ; Doesn't ; Not
q: ___ me, where is the bank? | Excuse ; Sorry ; Please
q: ___ you help? | Can ; Do ; Am
q: Can you ___? (تساعد) | help ; helps ; helping
q: Can he ___ the road? | cross ; crosses ; crossing
q: Can you say that ___? (تاني) | again ; slowly ; fast
q: Slowly, ___. | please ; again ; left
q: The bank is on the ___. (الشمال) | left ; right ; end
q: The school is on the ___. (اليمين) | right ; left ; map
q: Turn ___ at the bridge. (يمين) | right ; left ; straight
q: Go ___. (على طول) | straight ; left ; right
q: Walk to the ___ of the road. (آخر) | end ; map ; bridge
q: It is two hundred ___. (متر) | meters ; meter ; kilometer
q: It is one ___ from here. (كيلومتر) | kilometer ; meters ; minutes
q: I am ___. (تايه) | lost ; easy ; fast
q: Look at the ___. (الخريطة) | map ; bridge ; square
q: ___ this road. (خد) | Take ; Takes ; Taking
q: ___ here, please. (استنى) | Wait ; Waits ; Waiting
q: I ___ to work. (بسوق) | drive ; drives ; driving
q: My father ___ a big car. | drives ; drive ; driving
q: It is ___. (سهل) | easy ; difficult ; lost
q: It is ___. (صعب) | difficult ; easy ; fast
q: The bank is ___ there. | over ; on ; at
q: ___ the man, please. (اسأل) | Ask ; Asks ; Asking
q: ___ your friend. (قول) | Tell ; Tells ; Telling
q: I can't ___. (أسوق) | drive ; drives ; driving
@sentences
Excuse me, where is the bank? | لو سمحت، فين البنك؟
Can you help, please? | تقدر تساعد من فضلك؟
Go straight. | امشي على طول.
Turn left at the corner. | لف شمال عند الناصية.
Turn right at the bridge. | لف يمين عند الكوبري.
Stop at the traffic light. | قف عند الإشارة.
Cross the road. | اعدّي الطريق.
The bank is on the left. | البنك على الشمال.
The school is on the right. | المدرسة على اليمين.
Walk to the end of the street. | امشي لحد آخر الشارع.
The park is at the end of the road. | الحديقة في آخر الطريق.
It is one kilometer from here. | بعيدة كيلومتر من هنا.
It is two hundred meters. | مية متر.
I am lost. | أنا تايه.
Do you have a map? | معاك خريطة؟
Look at the map. | بص على الخريطة.
Take this road. | خد الطريق ده.
Go down the street. | انزل في الشارع.
Wait here, please. | استنى هنا من فضلك.
I wait for my friend. | بستنى صاحبي.
Can you say that again? | ممكن تقول ده تاني؟
Slowly, please. | ببطء من فضلك.
You walk too fast. | إنت بتمشي بسرعة.
It is easy. | سهل.
It is difficult. | صعب.
The bank is over there. | البنك هناك.
I drive to work. | بسوق للشغل.
My father drives a big car. | أبويا بيسوق عربية كبيرة.
Ask the man, please. | اسأل الراجل من فضلك.
Tell your friend. | قول لصاحبك.
@chat تسأل عن الطريق
Hello! Can I help? | Yes, where is the station? ; Yes, where are the station? ; Yes, I am the station.
Go straight, then turn left. | Can you say that again, slowly? ; Can you says that again, slowly? ; Can I am say again?
Go straight, then turn left at the bridge. | Is it far? ; Is it far from? ; It is far is?
No, it is only two hundred meters. | Is it difficult? ; Is it difficult is? ; I am difficult?
No, it is easy. | Thank you very much. ; Thank I very much. ; I am easy, thank you.
Goodbye! | Goodbye! ; Hello! ; Yes, I am goodbye.
@chat إنت تايه
Excuse me! Are you lost? | Yes, I am lost. ; Yes, I are lost. ; Yes, I lost am.
Do you have a map? | Yes, look at the map. ; Yes, look on map. ; Yes, I am a map.
Where do you want to go? | I want to go to the hotel. ; I wants to go to the hotel. ; I am hotel go.
The hotel is on the right. | Is it near? ; Is it near is? ; Am near it?
Yes, it is behind the bank. | Thank you. Can I walk? ; Thank you. Can I walks? ; Thank you. I can am walk.
Yes, it is five minutes. | Good, thank you! ; Good, thank I! ; Good, I am five minutes.
@chat صاحبك بيسوق
Can you drive? | Yes, I can drive. ; Yes, I can drives. ; Yes, I drive can.
Do you drive to work? | Yes, I drive every day. ; Yes, I drives every day. ; Yes, I am drive.
Is the road easy? | No, it is difficult. ; No, it are difficult. ; No, I am difficult.
Where do you stop? | I stop at the traffic light. ; I stops at the traffic light. ; I am stop light.
Where do you turn? | I turn left at the bridge. ; I turns left at the bridge. ; I left turn the bridge.
Can you wait here? | Yes, I wait here. ; Yes, I waits here. ; Yes, I am wait.
@pairs
left | lift
right | light
turn | torn
stop | shop
map | mop
lost | last
@mission
افتح Google Maps واختار مكانين في مدينتك، واكتب الطريق من الأول للتاني بالإنجليزي: Go straight. Turn left at ... Stop at ... واقرا الجمل بصوت عالي.
`);
