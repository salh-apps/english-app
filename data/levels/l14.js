import { lv } from '../lv.js';

export default lv(14, 'الشغل والمهن', 'تقول بتشتغل إيه وتتكلم عن شغلك', `
@words
job | شغلانة / وظيفة | 💼
teacher | مدرّس | 👩‍🏫
engineer | مهندس | 👷
farmer | فلاح | 🧑‍🌾
worker | عامل | 🛠️
manager | مدير | 🧑‍💼
accountant | محاسب | 🧮
nurse | ممرضة | 👩‍⚕️
seller | بائع | 🧑‍💼
cook | طباخ | 👨‍🍳
student | طالب | 🎓
lawyer | محامي | ⚖️
police | شرطة | 👮
boss | رئيس الشغل / مدير | 👔
company | شركة | 🏢
factory | مصنع | 🏭
farm | مزرعة | 🚜
customer | زبون | 🛍️
team | فريق | 👥
business | بيزنس / تجارة | 📈
owner | صاحب (مكان) | 🔑
colleague | زميل | 🤝
supply | يورّد | 📦
deliver | يوصّل | 🚚
order | طلب | 📝
hard | صعب / شاق | 💪 | easy
interesting | مثير / ممتع | 🤩 | boring
boring | ممل | 😴 | interesting
also | كمان | ➕
as | كـ (بصفته) | 🏷️
@dialogue
Ali: What do you do, Omar? | بتشتغل إيه يا عمر؟
Omar: I am an engineer. I work in a big company. | أنا مهندس. بشتغل في شركة كبيرة.
Ali: Is your job interesting? | شغلك مثير؟
Omar: Yes, but it is hard. I am busy every day. | أيوه، بس صعب. أنا مشغول كل يوم.
Ali: Who is your boss? | مين مديرك؟
Omar: My boss is a nice man. My colleagues are also nice. | مديري راجل لطيف. وزمايلي كمان لطاف.
Omar: And you? What do you do? | وإنت؟ بتشتغل إيه؟
Ali: I have a small business. We supply fruit and vegetables. | عندي بيزنس صغير. بنورّد فاكهة وخضار.
Omar: Do you have customers? | عندك زبائن؟
Ali: Yes, we have many customers. Hotels and restaurants. | أيوه، عندنا زبائن كتير. فنادق ومطاعم.
Omar: Do you deliver? | بتوصّلوا؟
Ali: Yes, we deliver every day in the morning. | أيوه، بنوصّل كل يوم الصبح.
Omar: Is your work easy? | شغلك سهل؟
Ali: No, it is hard, but I like it. | لأ، صعب، بس بحبه.
Omar: Is your father a farmer? | أبوك فلاح؟
Ali: Yes, he has a farm. | أيوه، عنده مزرعة.
Omar: That is good for your business. | ده كويس لبيزنسك.
Ali: Yes, thank you! | أيوه، شكرا!
@dq
عمر بيشتغل إيه؟ | مهندس ; مدرس ; دكتور
عمر بيشتغل فين؟ | في شركة كبيرة ; في مصنع ; في مزرعة
شغل عمر عامل إزاي؟ | مثير بس صعب ; ممل ; سهل
علي بيشتغل إيه؟ | عنده بيزنس بيورّد فاكهة وخضار ; مهندس ; طباخ
زبائن علي مين؟ | فنادق ومطاعم ; مدارس ; بنوك
علي بيوصّل إمتى؟ | كل يوم الصبح ; كل أسبوع ; بالليل
أبو علي بيشتغل إيه؟ | فلاح ; سواق ; دكتور
@grammar
title: I am a ... : a و an والمهن
= للمهنة: I am a teacher. He is an engineer. بنحط a أو an قبل المهنة.
= an قبل الحروف المتحركة (a e i o u): an engineer و an owner. وa قبل الباقي: a teacher.
= السؤال: What do you do? والرد: I am a ... وللغايب: What does he do? — He is a ...
= work as معناها "يشتغل كـ": I work as a driver.
= also معناها "كمان": He is also a doctor. وtoo بنحطها في الآخر: He is a doctor too.
= supply و deliver مع he و she بنزود s: He supplies fruit. She delivers every day.
ex: I am a teacher. | أنا مدرّس.
ex: He is an engineer. | هو مهندس.
ex: What does she do? | هي بتشتغل إيه؟
ex: I work as a driver. | بشتغل سواق.
ex: He is also a farmer. | هو كمان فلاح.
ex: We supply fruit and vegetables. | بنورّد فاكهة وخضار.
q: I am ___ teacher. | a ; an ; two
q: He is ___ engineer. | an ; a ; two
q: She is ___ nurse. | a ; an ; two
q: My father is ___ farmer. | a ; an ; two
q: He is ___ owner. | an ; a ; two
q: What do you ___? | do ; does ; are
q: What ___ he do? | does ; do ; is
q: What ___ your mother do? | does ; do ; is
q: I work ___ a driver. (كـ) | as ; at ; by
q: She works ___ a nurse. | as ; at ; by
q: He is a doctor. I am ___ a doctor. (كمان) | also ; as ; every
q: She is a student. He is a student ___. | too ; also ; very
q: The ___ is in the office. (المدير) | manager ; customer ; farm
q: The ___ wants a price. (الزبون) | customer ; owner ; factory
q: I work in a big ___. (شركة) | company ; farm ; police
q: He works in a ___. (مصنع) | factory ; farm ; team
q: My father has a ___. (مزرعة) | farm ; factory ; job
q: We ___ vegetables. (بنورّد) | supply ; supplies ; supplying
q: He ___ fruit. (بيورّد) | supplies ; supply ; supplying
q: We ___ every day. (بنوصّل) | deliver ; delivers ; delivering
q: The ___ is ready. (الطلب) | order ; owner ; boss
q: My job is ___. (صعب) | hard ; easy ; boring
q: My job is ___. (مثير) | interesting ; boring ; hard
q: The work is ___. (ممل) | boring ; interesting ; easy
q: My ___ is nice. (زميلي) | colleague ; team ; farmer
q: We are a good ___. (فريق) | team ; boss ; seller
q: I have a small ___. (بيزنس) | business ; worker ; nurse
q: The ___ is my friend. (صاحب المكان) | owner ; order ; police
q: The ___ works in a school. (مدرس) | teacher ; lawyer ; cook
q: The ___ helps the doctor. (ممرضة) | nurse ; lawyer ; seller
q: My brother is a ___. (محامي) | lawyer ; farmer ; cook
@sentences
What do you do? | بتشتغل إيه؟
I am a teacher. | أنا مدرّس.
He is an engineer. | هو مهندس.
She is a nurse. | هي ممرضة.
My father is a farmer. | أبويا فلاح.
My brother is a driver. | أخويا سواق.
I work as a seller. | بشتغل بائع.
My mother is a cook. | أمي طباخة.
The manager is in the office. | المدير في المكتب.
The boss is very busy. | رئيسي في الشغل مشغول جدا.
I work in a big company. | بشتغل في شركة كبيرة.
He works in a factory. | هو بيشتغل في مصنع.
My father has a farm. | أبويا عنده مزرعة.
The customer wants a price. | الزبون عايز سعر.
We have many customers. | عندنا زبائن كتير.
We supply vegetables and fruit. | بنورّد خضار وفاكهة.
We deliver every day. | بنوصّل كل يوم.
The order is ready. | الطلب جاهز.
I have a small business. | عندي بيزنس صغير.
The owner is my friend. | صاحب المكان صاحبي.
My colleague is nice. | زميلي لطيف.
We are a good team. | إحنا فريق كويس.
My job is hard. | شغلي صعب.
My job is interesting. | شغلي مثير.
The work is boring. | الشغل ممل.
She is a student. | هي طالبة.
He is a lawyer. | هو محامي.
The police are here. | الشرطة هنا.
My brother is also a doctor. | أخويا كمان دكتور.
Are you a teacher too? | إنت كمان مدرّس؟
@chat بتتعرف على حد
What do you do? | I am an engineer. ; I am a engineer. ; I do engineer.
Where do you work? | I work in a big company. ; I works in a big company. ; I am a big company.
Is your job interesting? | Yes, but it is hard. ; Yes, but it are hard. ; Yes, but I am hard.
Is your boss nice? | Yes, he is very nice. ; Yes, he are very nice. ; Yes, I am nice.
Do you have many colleagues? | Yes, we are a good team. ; Yes, we is a good team. ; Yes, I am team.
Nice to meet you! | Nice to meet you too. ; Nice to meet I too. ; Yes, I am nice.
@chat شغل العيلة
What does your father do? | He is a farmer. ; He are a farmer. ; He do a farmer.
What does your mother do? | She is a nurse. ; She are a nurse. ; She do nurse.
What does your brother do? | He works as a driver. ; He work as a driver. ; He is work driver.
Is your sister a teacher? | No, she is a student. ; No, she are a student. ; No, she is student a.
Do you work too? | Yes, I work in a shop. ; Yes, I works in a shop. ; Yes, I am a shop.
You have a good family! | Thank you! ; Thank you, I am family. ; I have a good.
@chat بيزنس
Do you have a business? | Yes, I have a small business. ; Yes, I has a small business. ; Yes, I am a small business.
What do you supply? | We supply fruit and vegetables. ; We supplies fruit and vegetables. ; We are supply fruit.
Do you have customers? | Yes, we have many customers. ; Yes, we has many customers. ; Yes, we are many customers.
Do you deliver? | Yes, we deliver every day. ; Yes, we delivers every day. ; Yes, we are deliver.
Is the order ready? | Yes, it is ready. ; Yes, it are ready. ; Yes, I am ready.
How much is the order? | It is five hundred pounds. ; It are five hundred pounds. ; I am five hundred.
@pairs
nurse | purse
job | jab
team | time
farm | firm
boss | bass
cook | book
@mission
اكتب 5 جمل عن شغلك وشغل 3 من عيلتك: I am a ... My father is a ... وبعدين اقراهم بصوت عالي.
`);
