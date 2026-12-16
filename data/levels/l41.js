import { lv } from '../lv.js';

export default lv(41, 'المقارنة', 'تقارن بين حاجتين وتقول أيهما أحسن وليه', `
@words
than | من (في المقارنة) | ⚖️
bigger | أكبر | 🐘
smaller | أصغر | 🐜
taller | أطول | 📏
shorter | أقصر | 📐
older | أكبر في السن | 👴
younger | أصغر في السن | 👶
faster | أسرع | ⚡
slower | أبطأ | 🐌
cheaper | أرخص | 💲
stronger | أقوى | 💪
heavier | أتقل | 🏋️
easier | أسهل | 👍
lighter | أخف | 🪶
cleaner | أنضف | ✨
warmer | أدفى | 🌤️
colder | أبرد | 🥶
hotter | أسخن | 🔥
longer | أطول (مدة) | ⏳
better | أحسن | 👍
worse | أسوأ | 👎
more expensive | أغلى | 💎
more difficult | أصعب | 🧩
more beautiful | أجمل | 🌸
more comfortable | أريح | 🛋️
more important | أهم | ❗
same | نفس | 🟰
different | مختلف | 🔀
similar | مشابه | ≈
as ... as | زي (متساوي) | 🤝
@dialogue
Ali: Sara, I want to buy a new phone. Which one is better? | يا سارة عايز أشتري موبايل جديد. أنهي أحسن؟
Sara: Let's look at both. This one is cheaper than that one. | خلينا نبص على الاتنين. ده أرخص من ده.
Ali: How much is it? | بكام؟
Sara: Five thousand pounds. The other one is seven thousand. | خمسة آلاف جنيه. التاني سبعة آلاف.
Ali: Is the expensive one better? | الغالي أحسن؟
Sara: Yes, it is faster, and the camera is better. | أيوه، أسرع، والكاميرا أحسن.
Ali: Is the screen bigger? | الشاشة أكبر؟
Sara: Yes, it is bigger, but it is heavier. | أيوه، أكبر، بس أتقل.
Ali: And the battery? | والبطارية؟
Sara: The cheap phone has a longer battery. | الموبايل الرخيص بطاريته أطول.
Ali: That is more important than the camera for me. | ده أهم من الكاميرا بالنسبة لي.
Sara: You are right. And it is easier to use. | معاك حق. وكمان أسهل في الاستخدام.
Ali: Is it more comfortable in the hand? | أريح في الإيد؟
Sara: Yes, it is smaller and lighter than the expensive one. | أيوه، أصغر وأخف من الغالي.
Ali: Is it the same as my old phone? | هو زي موبايلي القديم؟
Sara: It is similar, but it is newer and better. | مشابه، بس أحدث وأحسن.
Ali: I think I will take the cheaper one. | أظن هاخد الأرخص.
Sara: Good idea. You save two thousand pounds! | فكرة كويسة. بتوفر ألفين جنيه!
@dq
علي عايز يشتري إيه؟ | موبايل جديد ; لاب توب ; عربية
الموبايل الأرخص بكام؟ | 5000 جنيه ; 7000 جنيه ; 2000 جنيه
الموبايل الغالي إزاي؟ | أسرع وكاميراته أحسن ; أبطأ ; أصغر
الموبايل الرخيص بطاريته إزاي؟ | أطول ; أقصر ; مفيش بطارية
إيه الأهم عند علي؟ | البطارية ; الكاميرا ; الشاشة
الموبايل الرخيص إزاي؟ | أخف وأصغر ; أتقل ; أكبر
علي هيشتري أنهي موبايل؟ | الأرخص ; الأغلى ; مفيش
@grammar
title: المقارنة: adjective + er + than و more + adjective + than
= الصفة القصيرة بنزود عليها er: cheap ← cheaper و big ← bigger (بنضاعف الحرف) و fast ← faster.
= الصفة اللي بتخلص بـ y بنغيّرها لـ ier: easy ← easier و heavy ← heavier.
= الصفة الطويلة بنحط قبلها more: more expensive و more beautiful و more comfortable (من غير er).
= بنقول than بعد المقارنة: This phone is cheaper than that one. Cairo is bigger than Alexandria.
= استثناءات: good ← better و bad ← worse.
= المتساوي: as ... as: This phone is as fast as that one. وللاختلاف: the same as و different from.
ex: This phone is cheaper than that one. | الموبايل ده أرخص من ده.
ex: Cairo is bigger than Alexandria. | القاهرة أكبر من إسكندرية.
ex: This house is more beautiful. | البيت ده أجمل.
ex: Today is hotter than yesterday. | النهارده أسخن من امبارح.
ex: This is as fast as that. | ده سريع زي ده.
ex: My phone is better than yours. | موبايلي أحسن من بتاعك.
q: This phone is ___ than that one. (أرخص) | cheaper ; more cheap ; cheap
q: He is ___ than me. (أطول) | taller ; more tall ; tall
q: My car is ___ than yours. (أسرع) | faster ; more fast ; fast
q: This bag is ___ than that one. (أتقل) | heavier ; heavyer ; more heavy
q: This test is ___ than the last one. (أسهل) | easier ; easyer ; more easy
q: This phone is ___ than that. (أكبر) | bigger ; biger ; more big
q: This house is ___ than that one. (أغلى) | more expensive ; expensiver ; expensive
q: This city is ___ than my city. (أجمل) | more beautiful ; beautifuler ; beautiful
q: This chair is ___ than that one. (أريح) | more comfortable ; comfortabler ; comfortable
q: This is ___ than that. (أهم) | more important ; importanter ; important
q: Cairo is bigger ___ Alexandria. | than ; that ; then
q: This phone is better ___ that one. | than ; then ; as
q: Today is ___ than yesterday. (أبرد) | colder ; more cold ; cold
q: The soup is ___ than the tea. (أسخن) | hotter ; more hot ; hot
q: The summer is ___ than the spring. (أطول) | longer ; more long ; long
q: My phone is ___ than yours. (أحسن) | better ; more good ; gooder
q: The weather today is ___ than yesterday. (أسوأ) | worse ; more bad ; badder
q: This phone is ___ fast as that one. (زي) | as ; than ; so
q: This phone is as fast ___ that one. | as ; than ; like
q: My bag is the ___ as yours. (نفس) | same ; similar ; different
q: Your phone is ___ from my phone. (مختلف) | different ; same ; similar
q: These two phones are ___. (مشابهين) | similar ; different ; worse
q: My brother is ___ than me. (أصغر في السن) | younger ; more young ; young
q: My father is ___ than my uncle. (أكبر في السن) | older ; more old ; oldest
q: A taxi is ___ than a bus. (أسرع) | faster ; more fast ; fastest
q: A bus is ___ than a taxi. (أرخص) | cheaper ; more cheap ; cheapest
q: Mona is ___ than Sara. (أقصر) | shorter ; more short ; short
q: He is ___ than his brother. (أقوى) | stronger ; more strong ; strong
q: This train is ___ than that one. (أبطأ) | slower ; more slow ; slow
q: This room is ___ than that one. (أنضف) | cleaner ; more clean ; clean
q: The house is ___ in winter. (أدفى) | warmer ; more warm ; warm
@sentences
This phone is cheaper than that one. | الموبايل ده أرخص من ده.
That phone is more expensive. | الموبايل ده أغلى.
Cairo is bigger than Alexandria. | القاهرة أكبر من إسكندرية.
My house is smaller than your house. | بيتي أصغر من بيتك.
He is taller than his brother. | هو أطول من أخوه.
She is shorter than me. | هي أقصر مني.
My father is older than my uncle. | أبويا أكبر من عمي.
My sister is younger than me. | أختي أصغر مني.
A taxi is faster than a bus. | التاكسي أسرع من الأتوبيس.
A bus is slower, but it is cheaper. | الأتوبيس أبطأ بس أرخص.
This bag is heavier than that bag. | الشنطة دي أتقل من دي.
This test is easier than the last test. | الامتحان ده أسهل من اللي فات.
English is more difficult than Arabic for me. | الإنجليزي أصعب من العربي بالنسبة لي.
This room is cleaner than that room. | الأوضة دي أنضف من دي.
The house is warmer in winter. | البيت أدفى في الشتا.
Today is colder than yesterday. | النهارده أبرد من امبارح.
The soup is hotter than the tea. | الشوربة أسخن من الشاي.
The summer is longer than the spring. | الصيف أطول من الربيع.
He is stronger than his brother. | هو أقوى من أخوه.
My phone is better than yours. | موبايلي أحسن من بتاعك.
The weather today is worse. | الجو النهارده أسوأ.
This house is more beautiful. | البيت ده أجمل.
This chair is more comfortable. | الكرسي ده أريح.
Family is more important than money. | العيلة أهم من الفلوس.
This exam is more difficult. | الامتحان ده أصعب.
This phone is as fast as that one. | الموبايل ده سريع زي ده.
My bag is the same as yours. | شنطتي زي شنطتك.
Your phone is different from my phone. | موبايلك مختلف عن موبايلي.
These two phones are similar. | الموبايلين دول مشابهين.
Which one is better? | أنهي أحسن؟
@chat اشتري موبايل
Which phone is better? | This one is faster than that one. ; This one is more fast than that one. ; This one is faster that one.
Is it more expensive? | Yes, it is more expensive. ; Yes, it is expensiver. ; Yes, it is more expensives.
Is the screen bigger? | Yes, it is bigger than the old one. ; Yes, it is more big than the old one. ; Yes, it is biger than the old one.
And the battery? | It is longer than the other one. ; It is more long than the other one. ; It is longer then the other one.
Is it the same as my phone? | No, it is different from yours. ; No, it is different than from yours. ; No, it is differents from yours.
I will take the cheaper one. | Good idea! ; Good ideas! ; Gooder idea!
@chat مدينتين
Which city is bigger? | Cairo is bigger than Alexandria. ; Cairo is more big than Alexandria. ; Cairo is bigger that Alexandria.
Which is hotter in summer? | Cairo is hotter. ; Cairo is more hot. ; Cairo is hottest.
Which is more beautiful? | Alexandria is more beautiful. ; Alexandria is beautifuler. ; Alexandria is more beautifuler.
Which is cleaner? | Alexandria is cleaner. ; Alexandria is more clean. ; Alexandria is cleanner.
Which is better for holidays? | Alexandria is better. ; Alexandria is gooder. ; Alexandria is more good.
Why? | It is cooler and more peaceful. ; It is more cool and more peaceful. ; It is cooler and peacefuller.
@chat إخوات
Who is older, you or your brother? | I am older than him. ; I am more old than him. ; I am older that him.
Who is taller? | He is taller than me. ; He is more tall than me. ; He is tallest than me.
Who is stronger? | He is stronger than me. ; He is more strong than me. ; He is strongest than me.
Who is more clever? | We are the same. ; We are same. ; We are the different.
Is he as funny as you? | Yes, he is as funny as me. ; Yes, he is as funny than me. ; Yes, he is funnier as me.
Good! | Yes, we are similar. ; Yes, we are similars. ; Yes, we similar are.
@pairs
than | thin
better | bitter
worse | worth
cheaper | cheater
colder | older
taller | tailor
@mission
قارن بين حاجتين من حياتك (موبايلين، مدينتين، أخوك وإنت) في 5 جمل: My phone is ... than yours. Cairo is more ... than ... واقراهم بصوت عالي.
`);
