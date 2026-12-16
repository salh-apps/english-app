import { lv } from '../lv.js';

export default lv(45, 'المرتب والإجازات', 'تسأل عن المرتب والإجازات والتأمين وتفهم الرد', `
@words
salary | مرتب | 💵
wage | أجر (باليوم أو الساعة) | 🧾
bonus | مكافأة | 🎁
tax | ضريبة | 🧾
insurance | تأمين | 🛡️
benefit | ميزة / مزايا | ➕
annual leave | إجازة سنوية | 🏖️
sick leave | إجازة مرضية | 🤒
day off | يوم إجازة | 📅
payslip | كشف المرتب | 🧻
deduction | خصم | ➖
resign | يستقيل | 🚪
retire | يطلع على المعاش | 👴
promote | يرقّي | ⬆️
promotion | ترقية | 📈
hire | يوظّف | 🧑‍💼
apply | يقدّم (على وظيفة) | 📨
application | طلب توظيف | 📄
candidate | مرشح | 🙋
vacancy | وظيفة شاغرة | 📢
interview | مقابلة شخصية | 🗣️
full-time | دوام كامل | 🕘
part-time | دوام جزئي | 🕑
paid | مدفوع | ✅ | unpaid
unpaid | غير مدفوع | ❌ | paid
per month | في الشهر | 🗓️
per hour | في الساعة | ⏱️
afford | يقدر يدفع | 💳
earn | يكسب | 💰
pension | معاش | 🏡
@dialogue
HR: Welcome, Ali. Let me explain your salary and leave. | أهلا يا علي. خليني أشرحلك المرتب والإجازات.
Ali: Thank you. What is my salary? | شكرا. المرتب كام؟
HR: It is eight thousand pounds per month. We pay on the last day of every month. | تمانية آلاف جنيه في الشهر. بندفع آخر يوم في كل شهر.
Ali: Is there a bonus? | فيه مكافأة؟
HR: Yes, twice a year. | أيوه، مرتين في السنة.
Ali: How many days of annual leave do I get? | بآخد كام يوم إجازة سنوية؟
HR: You get twenty-one days a year. | بتاخد واحد وعشرين يوم في السنة.
Ali: And sick leave? | والإجازة المرضية؟
HR: You get seven days, but you need a paper from the doctor. | بتاخد سبعة أيام، بس محتاج ورقة من الدكتور.
Ali: Is the overtime paid? | الوقت الإضافي مدفوع؟
HR: Yes, it is paid per hour. | أيوه، بيتدفع بالساعة.
Ali: Is the job full-time? | الشغل دوام كامل؟
HR: Yes. Part-time is possible for some staff. | أيوه. والدوام الجزئي ممكن لبعض العاملين.
Ali: What about insurance? | والتأمين؟
HR: We have insurance for all employees. | عندنا تأمين لكل الموظفين.
Ali: Is there a tax? | فيه ضريبة؟
HR: Yes, we take it from your salary. You can see it on the payslip. | أيوه، بناخدها من المرتب. هتشوفها في كشف المرتب.
Ali: Can I get a promotion? | ممكن أتقرّى؟
HR: Good employees can get a promotion after one year. | الموظفين الكويسين ممكن ياخدوا ترقية بعد سنة.
Ali: That is very good. Thank you. | ده كويس جدا. شكرا.
@dq
المرتب كام؟ | 8000 جنيه في الشهر ; 5000 جنيه ; 12000 جنيه
بيدفعوا إمتى؟ | آخر يوم في كل شهر ; أول الشهر ; كل أسبوع
المكافأة كام مرة في السنة؟ | مرتين ; مرة ; 4 مرات
الإجازة السنوية كام يوم؟ | 21 ; 7 ; 30
الإجازة المرضية محتاجة إيه؟ | ورقة من الدكتور ; موافقة المدير ; مفيش
الوقت الإضافي إزاي؟ | مدفوع بالساعة ; مش مدفوع ; مفيش
الترقية بتيجي إمتى؟ | بعد سنة ; بعد شهر ; بعد 5 سنين
@grammar
title: المرتب والإجازات: per و every و once / twice / three times
= per معناها "في كل": per month (في الشهر) و per hour (في الساعة) و per day (في اليوم).
= every معناها "كل": every month و every day و every Friday.
= التكرار: once a year (مرة في السنة) و twice a year (مرتين) و three times a year (3 مرات) — من 3 ونازل بنقول times.
= How many days ...? للعدد، وHow much ...? للمبلغ: How many days of leave? How much is the salary?
= get معناها "ياخد": You get twenty-one days a year. (بتاخد)
= paid و unpaid صفات: paid leave (إجازة مدفوعة) و unpaid leave (إجازة غير مدفوعة)
ex: The salary is eight thousand per month. | المرتب تمانية آلاف في الشهر.
ex: We pay every month. | بندفع كل شهر.
ex: You get a bonus twice a year. | بتاخد مكافأة مرتين في السنة.
ex: How many days of leave do I get? | بآخد كام يوم إجازة؟
ex: Sick leave is paid. | الإجازة المرضية مدفوعة.
ex: We have a day off on Friday. | عندنا يوم إجازة الجمعة.
q: The salary is eight thousand ___ month. | per ; at ; by
q: He earns fifty pounds ___ hour. | per ; for ; of
q: We pay ___ month. (كل) | every ; each of ; all
q: I go to the gym ___ Friday. (كل) | every ; all ; each of
q: We get a bonus ___ a year. (مرة) | once ; one ; first
q: We get a bonus ___ a year. (مرتين) | twice ; two ; second
q: We travel three ___ a year. (مرات) | times ; time ; twice
q: How ___ days of leave do I get? | many ; much ; long
q: How ___ is the salary? | much ; many ; often
q: You ___ twenty-one days a year. (بتاخد) | get ; gets ; getting
q: She ___ a bonus twice a year. | gets ; get ; getting
q: Sick leave is ___. (مدفوعة) | paid ; unpaid ; part-time
q: This leave is ___. (غير مدفوعة) | unpaid ; paid ; full-time
q: I work ___. (دوام كامل) | full-time ; part-time ; per hour
q: I work ___ on weekends. (دوام جزئي) | part-time ; full-time ; unpaid
q: Friday is my ___. (يوم إجازة) | day off ; payslip ; vacancy
q: Look at your ___. (كشف المرتب) | payslip ; interview ; candidate
q: Every month they take a ___. (خصم) | deduction ; promotion ; benefit
q: We pay ___ every month. (ضريبة) | tax ; bonus ; wage
q: We have ___ for all staff. (تأمين) | insurance ; pension ; wage
q: I get a ___ every year. (مكافأة) | bonus ; tax ; vacancy
q: He wants a ___. (ترقية) | promotion ; deduction ; vacancy
q: They will ___ him. (يرقّوه) | promote ; promotes ; promoted
q: They will ___ two new people. (يوظّفوا) | hire ; hires ; hired
q: There is a ___ in the sales department. (وظيفة شاغرة) | vacancy ; interview ; pension
q: I will ___ for the job. (أقدّم) | apply ; applies ; applied
q: I sent my ___. (طلب التوظيف) | application ; vacancy ; payslip
q: I have an ___ tomorrow. (مقابلة) | interview ; insurance ; benefit
q: He wants to ___ from his job. (يستقيل) | resign ; resigns ; resigned
q: My father will ___ next year. (يطلع على المعاش) | retire ; retires ; retired
q: I want to ___ more money. (أكسب) | earn ; earns ; earned
q: I can't ___ a new car. (أقدر أدفع) | afford ; affords ; afforded
@sentences
What is my salary? | المرتب كام؟
It is eight thousand pounds per month. | تمانية آلاف جنيه في الشهر.
We pay every month. | بندفع كل شهر.
Is there a bonus? | فيه مكافأة؟
We get a bonus twice a year. | بناخد مكافأة مرتين في السنة.
How many days of annual leave do I get? | بآخد كام يوم إجازة سنوية؟
You get twenty-one days a year. | بتاخد واحد وعشرين يوم في السنة.
Sick leave is paid. | الإجازة المرضية مدفوعة.
This leave is unpaid. | الإجازة دي غير مدفوعة.
Friday is my day off. | الجمعة يوم إجازتي.
The overtime is paid per hour. | الوقت الإضافي بيتدفع بالساعة.
He earns fifty pounds per hour. | هو بيكسب خمسين جنيه في الساعة.
The job is full-time. | الشغلانة دوام كامل.
I want a part-time job. | عايز شغلانة دوام جزئي.
We have insurance. | عندنا تأمين.
We pay tax every month. | بندفع ضريبة كل شهر.
Look at your payslip. | بص على كشف المرتب.
There is a deduction this month. | فيه خصم الشهر ده.
I can't afford a new car. | مقدرش أشتري عربية جديدة.
He wants a promotion. | هو عايز ترقية.
They will promote him next year. | هيرقّوه السنة الجاية.
They will hire two new people. | هيوظّفوا اتنين جداد.
There is a vacancy in sales. | فيه وظيفة شاغرة في المبيعات.
I will apply for the job. | هقدّم على الوظيفة.
I sent my application yesterday. | بعتّ طلب التوظيف امبارح.
I have an interview tomorrow. | عندي مقابلة بكرة.
The candidate is very good. | المرشح كويس جدا.
He wants to resign. | هو عايز يستقيل.
My father will retire next year. | أبويا هيطلع على المعاش السنة الجاية.
I want to earn more money. | عايز أكسب فلوس أكتر.
@chat المرتب
What is my salary? | It is eight thousand pounds per month. ; It is eight thousand pounds for month. ; It are eight thousand pounds per month.
When do you pay? | We pay on the last day of every month. ; We pay on the last day of every months. ; We pays on the last day of every month.
Is there a bonus? | Yes, twice a year. ; Yes, two a year. ; Yes, twice a years.
Is the overtime paid? | Yes, it is paid per hour. ; Yes, it is paid by hour per. ; Yes, it paid per hour.
Is there tax? | Yes, we take it from your salary. ; Yes, we takes it from your salary. ; Yes, we took it from your salary now.
Where can I see it? | On the payslip. ; In the payslips. ; At the payslip it.
@chat الإجازات
How many days of annual leave do I get? | You get twenty-one days a year. ; You gets twenty-one days a year. ; You get twenty-one day a year.
And sick leave? | You get seven days, with a paper from the doctor. ; You get seven days, with paper the doctor. ; You gets seven days, with a paper from the doctor.
Is sick leave paid? | Yes, it is paid. ; Yes, it are paid. ; Yes, it paid is.
Is there a day off every week? | Yes, Friday is the day off. ; Yes, Friday are the day off. ; Yes, Friday is day off the.
Can I take unpaid leave? | Yes, but you have to ask first. ; Yes, but you must to ask first. ; Yes, but you has to ask first.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@chat وظيفة جديدة
I want to apply for the job. | Send me your application. ; Sends me your application. ; Send me you application.
I sent it yesterday. | We will call you for an interview. ; We will calls you for an interview. ; We call will you for an interview.
Is the job full-time? | Yes, it is full-time. ; Yes, it are full-time. ; Yes, it is fulltimes.
Can I get a promotion? | Yes, after one year. ; Yes, after one years. ; Yes, after year one.
Is there insurance? | Yes, we have insurance. ; Yes, we has insurance. ; Yes, we have a insurances.
That is very good. | Welcome to the team! ; Welcome the team! ; Welcome to team the!
@pairs
tax | task
wage | wig
bonus | bone
hire | high
earn | ear
apply | reply
@mission
اسأل نفسك أسئلة عن شغل خيالي: What is the salary? Is there a bonus? How many days of leave do I get? واكتب إجاباتك في 5 جمل واقراهم بصوت عالي.
`);
