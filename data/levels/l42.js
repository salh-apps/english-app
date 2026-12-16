import { lv } from '../lv.js';

export default lv(42, 'الأفضل والأسوأ', 'تقول أحسن وأسوأ وأكبر وأرخص حاجة في مجموعة', `
@words
the best | الأحسن | 🥇
the worst | الأسوأ | 🥉
the biggest | الأكبر | 🐘
the smallest | الأصغر | 🐜
the tallest | الأطول | 📏
the oldest | الأقدم / الأكبر سنا | 🏺
the fastest | الأسرع | 🏎️
the cheapest | الأرخص | 💲
the most expensive | الأغلى | 💎
the most popular | الأشهر / الأكثر شعبية | 🌟
the most interesting | الأكثر إثارة | 🤩
the most important | الأهم | ❗
the most beautiful | الأجمل | 🌺
the longest | الأطول (طول) | 📐
the highest | الأعلى | ⛰️
the lowest | الأقل / الأوطى | ⬇️
the largest | الأوسع / الأكبر | 🏞️
the nearest | الأقرب | 📍
the easiest | الأسهل | ✅
the hardest | الأصعب | 🧗
the funniest | الأكثر ضحكا | 😂
the happiest | الأسعد | 😄
popular | مشهور / شعبي | 🌟
favorite | المفضل | ❤️
high | عالي | ⬆️ | low
low | واطي / قليل | ⬇️ | high
welcome | العفو / أهلا بيك | 🤗
one of | واحد من | ☝️
in the world | في العالم | 🌍
most | الأكثر | 📈
@dialogue
Sara: Ali, what is the best city in Egypt? | يا علي، إيه أحسن مدينة في مصر؟
Ali: I think Alexandria is the most beautiful city. | أعتقد إسكندرية أجمل مدينة.
Sara: Which is the biggest city? | أنهي أكبر مدينة؟
Ali: Cairo is the biggest city in Egypt. | القاهرة أكبر مدينة في مصر.
Sara: Is it the largest city in the world? | هي أكبر مدينة في العالم؟
Ali: No, but it is one of the largest cities in the world. | لأ، بس هي من أكبر المدن في العالم.
Sara: What is the longest river? | إيه أطول نهر؟
Ali: The Nile is the longest river in Egypt. | النيل أطول نهر في مصر.
Sara: And the most famous place? | وأشهر مكان؟
Ali: The pyramids are the most famous place in Egypt. | الأهرامات أشهر مكان في مصر.
Sara: Which is the cheapest: the bus, the train or the taxi? | أنهي الأرخص: الأتوبيس ولا القطر ولا التاكسي؟
Ali: The bus is the cheapest, but the train is the most comfortable. | الأتوبيس الأرخص، بس القطر الأريح.
Sara: And the fastest? | والأسرع؟
Ali: The plane is the fastest. | الطيارة الأسرع.
Sara: Who is the funniest man in your family? | مين أكتر واحد دمه خفيف في عيلتك؟
Ali: My brother is the funniest. He is also the tallest. | أخويا أكتر واحد دمه خفيف. وهو كمان الأطول.
Sara: What is your favorite food? | إيه أكلتك المفضلة؟
Ali: Chicken and rice is my favorite. It is the best food in the world! | الفراخ والرز المفضلة عندي. دي أحسن أكل في العالم!
@dq
علي شايف أحسن مدينة إيه؟ | إسكندرية ; القاهرة ; أسوان
أكبر مدينة في مصر؟ | القاهرة ; إسكندرية ; الأقصر
أطول نهر في مصر؟ | النيل ; نهر تاني ; مفيش
أشهر مكان في مصر؟ | الأهرامات ; المتحف ; الشاطئ
أرخص وسيلة؟ | الأتوبيس ; القطر ; التاكسي
الأسرع؟ | الطيارة ; القطر ; الأتوبيس
أكتر واحد دمه خفيف في عيلة علي؟ | أخوه ; أبوه ; هو
@grammar
title: الأفضل والأسوأ: the + adjective + est و the most + adjective
= الصفة القصيرة بنزود عليها est وبنحط the قبلها: big ← the biggest و cheap ← the cheapest و fast ← the fastest.
= الصفة اللي بتخلص بـ y بنغيّرها: easy ← the easiest و happy ← the happiest و funny ← the funniest.
= الصفة الطويلة بنحط قبلها the most: the most expensive و the most beautiful و the most popular.
= استثناءات: good ← the best و bad ← the worst.
= بنستخدم in مع المكان: the biggest city in Egypt. وof مع المجموعة: the best of all.
= one of the + جمع: Cairo is one of the largest cities in the world.
ex: Cairo is the biggest city in Egypt. | القاهرة أكبر مدينة في مصر.
ex: The Nile is the longest river. | النيل أطول نهر.
ex: This is the most expensive phone. | ده أغلى موبايل.
ex: It is the best food in the world. | دي أحسن أكل في العالم.
ex: He is the funniest man. | هو أكتر واحد دمه خفيف.
ex: It is one of the largest cities. | هي من أكبر المدن.
q: Cairo is the ___ city in Egypt. (أكبر) | biggest ; bigger ; most big
q: This is the ___ phone. (أرخص) | cheapest ; cheaper ; most cheap
q: He is the ___ man in the room. (أطول) | tallest ; taller ; most tall
q: The plane is the ___. (أسرع) | fastest ; faster ; most fast
q: This is the ___ question. (أسهل) | easiest ; easier ; most easy
q: She is the ___ girl in the class. (أسعد) | happiest ; happier ; most happy
q: He is the ___ man. (أكتر واحد دمه خفيف) | funniest ; funnier ; most funny
q: This is the ___ expensive phone. (أغلى) | most ; more ; much
q: This is the ___ beautiful city. (أجمل) | most ; more ; mostly
q: This is the ___ popular song. (أشهر) | most ; more ; much
q: It is the ___ important thing. (أهم) | most ; more ; best
q: It is the ___ day of my life. (أحسن) | best ; better ; most good
q: It was the ___ day of my life. (أسوأ) | worst ; worse ; most bad
q: Cairo is the biggest city ___ Egypt. | in ; of ; at
q: He is the tallest ___ my family. | in ; of ; at
q: It is the best ___ all. | of ; in ; at
q: Cairo is one of the ___ cities in the world. (واسع) | largest ; largest city ; larger
q: The Nile is the ___ river. (أطول) | longest ; longer ; most long
q: This is the ___ mountain. (أعلى) | highest ; higher ; most high
q: The price is the ___. (أوطى) | lowest ; lower ; most low
q: Where is the ___ shop? (أقرب) | nearest ; nearer ; most near
q: This is the ___ job. (أصعب) | hardest ; harder ; most hard
q: He is the ___ man in my family. (أكبر في السن) | oldest ; older ; most old
q: She is the ___ student. (أصغر) | smallest ; smaller ; most small
q: What is your ___ food? (المفضل) | favorite ; favoriter ; most favorite
q: This is a ___ song. (مشهور) | popular ; popularest ; popularly
q: The price is very ___. (عالي) | high ; highest ; highly
q: The price is very ___. (واطي) | low ; lower ; lowest
q: It is the ___ of all. (الأحسن) | best ; better ; good
q: Which is the ___ interesting? (الأكثر) | most ; much ; mostly
q: Which is the ___? (أكتر) | most ; more ; much
@sentences
What is the best city in Egypt? | إيه أحسن مدينة في مصر؟
Alexandria is the most beautiful city. | إسكندرية أجمل مدينة.
Cairo is the biggest city in Egypt. | القاهرة أكبر مدينة في مصر.
It is one of the largest cities in the world. | هي من أكبر المدن في العالم.
The Nile is the longest river in Egypt. | النيل أطول نهر في مصر.
The pyramids are the most famous place. | الأهرامات أشهر مكان.
The bus is the cheapest. | الأتوبيس الأرخص.
The train is the most comfortable. | القطر الأريح.
The plane is the fastest. | الطيارة الأسرع.
This is the most expensive phone. | ده أغلى موبايل.
This is the cheapest shop. | ده أرخص محل.
He is the tallest man in my family. | هو أطول راجل في عيلتي.
She is the smallest girl in the class. | هي أصغر بنت في الفصل.
My grandfather is the oldest in the family. | جدي أكبر واحد في العيلة.
My brother is the funniest. | أخويا أكتر واحد دمه خفيف.
She is the happiest girl in the world. | هي أسعد بنت في العالم.
This is the easiest question. | ده أسهل سؤال.
This is the hardest job. | دي أصعب شغلانة.
It is the best food in the world. | دي أحسن أكل في العالم.
It was the worst day of my life. | كان أسوأ يوم في حياتي.
It is the most important thing. | ده أهم حاجة.
What is your favorite food? | إيه أكلتك المفضلة؟
Chicken and rice is my favorite. | الفراخ والرز مفضلتي.
This is the most popular song. | دي أشهر أغنية.
The price is very high. | السعر عالي جدا.
The price is the lowest. | السعر هو الأوطى.
Where is the nearest shop? | فين أقرب محل؟
This is the highest mountain. | ده أعلى جبل.
Most people like football. | أغلب الناس بيحبوا الكورة.
Which one is the most interesting? | أنهي الأكثر إثارة؟
@chat الأفضل
What is the best city in Egypt? | I think Alexandria is the most beautiful. ; I think Alexandria is the more beautiful. ; I think Alexandria is the beautifulest.
Which is the biggest city? | Cairo is the biggest city in Egypt. ; Cairo is the most big city in Egypt. ; Cairo is the bigger city in Egypt.
What is the longest river? | The Nile is the longest. ; The Nile is the most long. ; The Nile is the longer.
Which is the cheapest, the bus or the taxi? | The bus is the cheapest. ; The bus is the cheaper. ; The bus is the most cheap.
Which is the fastest? | The plane is the fastest. ; The plane is the faster. ; The plane is the most fast.
Which is the most comfortable? | The train is the most comfortable. ; The train is the more comfortable. ; The train is the comfortablest.
@chat عيلتي
Who is the tallest in your family? | My brother is the tallest. ; My brother is the taller. ; My brother is the most tall.
Who is the oldest? | My grandfather is the oldest. ; My grandfather is the older. ; My grandfather is the most old.
Who is the funniest? | My uncle is the funniest. ; My uncle is the funnier. ; My uncle is the most funny.
Who is the happiest? | My mother is the happiest. ; My mother is the happier. ; My mother is the most happy.
Who is the best cook? | My mother is the best cook. ; My mother is the goodest cook. ; My mother is the most good cook.
What is your favorite food? | Chicken and rice is my favorite. ; Chicken and rice are my favorite. ; Chicken and rice is my most favorite.
@chat الأسعار
What is the most expensive phone? | This one is the most expensive. ; This one is the expensivest. ; This one is the more expensive.
Which is the cheapest shop? | That shop is the cheapest. ; That shop is the cheaper. ; That shop is the most cheap.
Where is the nearest shop? | It is next to the bank. ; It are next to the bank. ; It is next to bank the.
Is the price high? | No, it is the lowest. ; No, it is the lower. ; No, it is the most low.
Which one is the best? | This one is the best. ; This one is the better. ; This one is the goodest.
Thank you! | You are welcome. ; You are welcomed. ; You welcome.
@pairs
best | vest
most | must
low | law
hard | heart
near | ear
old | cold
@mission
اكتب 5 جمل عن أحسن وأكبر وأرخص وأسرع حاجة في حياتك: The best ... in the world is ... My ... is the funniest. واقراهم بصوت عالي.
`);
