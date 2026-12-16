import { lv } from '../lv.js';

export default lv(15, 'المدرسة والتعلم', 'تتكلم عن الدراسة وتسأل في الفصل', `
@words
learn | يتعلّم | 📖 | teach
teach | يدرّس | 👩‍🏫 | learn
study | يذاكر / يدرس | 📚
lesson | درس / حصة | 📘
class | فصل / حصة | 🏫
homework | واجب | 📝
exam | امتحان | 📋
question | سؤال | ❓ | answer
answer | إجابة / يجاوب | ✅ | question
word | كلمة | 🔤
sentence | جملة | 📃
language | لغة | 🗣️
English | إنجليزي | 🇬🇧
Arabic | عربي | 🇪🇬
speak | يتكلم | 🗣️
listen | يسمع (باهتمام) | 👂
hear | يسمع | 🦻
understand | يفهم | 💡
remember | يفتكر | 🧠 | forget
forget | ينسى | 🫥 | remember
repeat | يعيد / يكرر | 🔁
pen | قلم حبر | 🖊️
pencil | قلم رصاص | ✏️
paper | ورقة | 📄
notebook | كشكول | 📓
math | رياضيات | ➗
science | علوم | 🔬
practice | يتمرّن / تمرين | 🏋️
mistake | غلطة | ❌
correct | صح | ✔️
@dialogue
Teacher: Good morning, class! Today is a new lesson. | صباح الخير يا ولاد! النهارده درس جديد.
Ali: Good morning, teacher! | صباح الخير يا مدرس!
Teacher: Open your notebook, please. | افتحوا الكشاكيل من فضلكم.
Ali: I have a question. | عندي سؤال.
Teacher: Yes, Ali. What is the question? | أيوه يا علي. إيه السؤال؟
Ali: I don't understand this word. | مش فاهم الكلمة دي.
Teacher: This word is "difficult". It is not easy. | الكلمة دي "difficult". مش سهلة.
Ali: Can you repeat it, please? | ممكن تعيدها من فضلك؟
Teacher: Difficult. Now you say it. | difficult. دلوقتي قولها إنت.
Ali: Difficult. Is it correct? | difficult. صح كده؟
Teacher: Yes, it is correct. Good! | أيوه صح. كويس!
Teacher: Now write a sentence. | دلوقتي اكتب جملة.
Ali: I learn English every day. | أنا بتعلم إنجليزي كل يوم.
Teacher: This sentence is good, but there is a mistake. | الجملة حلوة بس فيها غلطة.
Ali: Where is the mistake? | فين الغلطة؟
Teacher: Practice every day. You can learn it. | اتمرن كل يوم. تقدر تتعلمها.
Ali: Thank you, teacher. | شكرا يا مدرس.
@dq
النهارده فيه إيه؟ | درس جديد ; امتحان ; إجازة
علي عنده إيه؟ | سؤال ; واجب ; قلم
علي مش فاهم إيه؟ | كلمة ; جملة ; واجب
الكلمة اللي في الحوار معناها إيه؟ | صعب ; سهل ; كبير
علي قال الكلمة صح؟ | أيوه ; لأ ; مش معروف
علي كتب جملة، فيها إيه؟ | غلطة ; مفيهاش حاجة ; كلها صح
المدرس قال لعلي يعمل إيه؟ | يتمرن كل يوم ; يسافر ; يلعب
@grammar
title: can للقدرة وأفعال الدراسة
= can معناها "أقدر": I can speak English. والنفي can't: I can't speak fast. والسؤال: Can you speak English?
= بعد can الفعل بيفضل من غير s حتى مع he و she: She can speak English. (مش cans)
= study و learn و practice: I study every day. She studies. وlearn: I learn English.
= speak للكلام باللغة: I speak Arabic. وlisten للسماع باهتمام: Listen to the teacher. وhear للسماع العادي.
= I don't understand معناها "مش فاهم". Do you understand? معناها "فاهم؟"
ex: I can speak English. | أقدر أتكلم إنجليزي.
ex: She can read. | هي تقدر تقرا.
ex: I can't speak fast. | مقدرش أتكلم بسرعة.
ex: Can you repeat that? | ممكن تعيد ده؟
ex: I don't understand. | مش فاهم.
ex: Listen to the teacher. | اسمع المدرس.
q: I ___ speak English. (أقدر) | can ; cans ; am
q: She ___ read. | can ; cans ; is
q: He can ___ English. (يتكلم) | speak ; speaks ; speaking
q: ___ you speak Arabic? | Can ; Does ; Is
q: I ___ speak fast. (مقدرش) | can't ; don't can ; not
q: She ___ drive. (مقدرش) | can't ; don't can ; isn't can
q: ___ you repeat that, please? | Can ; Do ; Are
q: I ___ the answer. (عارف) | know ; knows ; knowing
q: I don't ___. (فاهم) | understand ; understands ; understanding
q: Do you ___? (فاهم) | understand ; understands ; understanding
q: ___ to the teacher. (اسمع) | Listen ; Listens ; Listening
q: I ___ English every day. (بذاكر) | study ; studies ; studying
q: She ___ English every day. | studies ; study ; studying
q: He ___ math. (بيدرّس) | teaches ; teach ; teaching
q: We ___ English. (بنتعلم) | learn ; learns ; learning
q: I ___ every day. (بتمرن) | practice ; practices ; practicing
q: He ___ the word. (بيكرر) | repeats ; repeat ; repeating
q: I have a ___. (سؤال) | question ; answer ; lesson
q: What is the ___? (إجابة) | answer ; question ; pen
q: The ___ is at ten. (الحصة) | lesson ; homework ; exam
q: I have a lot of ___. (واجب) | homework ; homeworks ; a homework
q: The ___ is on Sunday. (الامتحان) | exam ; notebook ; pencil
q: This ___ is difficult. (كلمة) | word ; sentence ; language
q: Write a ___, please. (جملة) | sentence ; class ; exam
q: I have a pen and a ___. (قلم رصاص) | pencil ; science ; math
q: This is my ___. (كشكول) | notebook ; mistake ; answer
q: Write on the ___. (ورقة) | paper ; math ; science
q: This is a ___. (غلطة) | mistake ; question ; lesson
q: This sentence is ___. (صح) | correct ; mistake ; answer
q: I ___ the words. (بنسى) | forget ; forgets ; forgetting
q: I ___ the word. (فاكر) | remember ; remembers ; remembering
q: I speak ___. (عربي) | Arabic ; English ; math
@sentences
I learn English. | بتعلّم إنجليزي.
I study English every day. | بذاكر إنجليزي كل يوم.
She teaches math. | هي بتدرّس رياضيات.
He teaches science at school. | هو بيدرّس علوم في المدرسة.
The lesson is at ten. | الحصة الساعة عشرة.
The class starts at nine. | الحصة بتبدأ الساعة تسعة.
I have a lot of homework. | عندي واجب كتير.
The exam is on Sunday. | الامتحان يوم الحد.
I have a question. | عندي سؤال.
What is the answer? | إيه الإجابة؟
I know the answer. | أنا عارف الإجابة.
This word is difficult. | الكلمة دي صعبة.
Write a sentence, please. | اكتب جملة من فضلك.
I speak Arabic. | بتكلم عربي.
I can speak English. | أقدر أتكلم إنجليزي.
I can't speak English fast. | مقدرش أتكلم إنجليزي بسرعة.
Listen to the teacher. | اسمع المدرس.
Can you hear the teacher? | تسمع المدرس؟
I don't understand. | مش فاهم.
Do you understand? | فاهم؟
Can you repeat that, please? | ممكن تعيد ده من فضلك؟
I remember the word. | فاكر الكلمة.
I forget the words. | بنسى الكلمات.
I have a pen and a pencil. | معايا قلم حبر وقلم رصاص.
This is my notebook. | ده كشكولي.
Write on the paper. | اكتب على الورقة.
This is a mistake. | دي غلطة.
This sentence is correct. | الجملة دي صح.
I practice every day. | بتمرن كل يوم.
My teacher is very good. | مدرسي كويس جدا.
@chat في الفصل
Good morning! Do you have a question? | Yes, I don't understand this word. ; Yes, I doesn't understand this word. ; Yes, I am understand word.
This word is "difficult". | Can you repeat it, please? ; Can you repeats it, please? ; Can I repeat you, please?
Difficult. Now you say it. | Difficult. Is it correct? ; Difficult. It is correct is? ; Difficult. Am correct?
Yes, it is correct. Now write a sentence. | Yes, I write a sentence. ; Yes, I writes a sentence. ; Yes, I am sentence.
Good! But there is a mistake. | Where is the mistake? ; Where are the mistake? ; Where I am mistake?
Practice every day. | Yes, I practice every day. ; Yes, I practices every day. ; Yes, I am practice.
@chat بتتعلم إنجليزي
Do you learn English? | Yes, I learn English every day. ; Yes, I learns English every day. ; Yes, I am English.
Can you speak English? | Yes, I can speak English. ; Yes, I can speaks English. ; Yes, I speak can English.
Is English easy? | No, it is difficult. ; No, it are difficult. ; No, I am difficult.
Do you forget the words? | Yes, I forget many words. ; Yes, I forgets many words. ; Yes, I am many words.
Do you practice? | Yes, I practice every day. ; Yes, I practices every day. ; Yes, I am practice.
You can learn English! | Thank you. I study every day. ; Thank you. I studies every day. ; Thank you. I am study.
@chat الامتحان
When is the exam? | The exam is on Sunday. ; The exam are on Sunday. ; I am exam Sunday.
Do you have a lot of homework? | Yes, I have a lot of homework. ; Yes, I has a lot of homework. ; Yes, I am homework.
Do you study every day? | Yes, I study in the evening. ; Yes, I studies in the evening. ; Yes, I am study evening.
Is the exam difficult? | No, it is easy. ; No, it are easy. ; No, I am easy.
Do you know the answers? | Yes, I know the answers. ; Yes, I knows the answers. ; Yes, I am answers.
You are ready for the exam! | Yes, I am ready. ; Yes, I ready am. ; Yes, I are ready.
@pairs
pen | pan
class | glass
word | world
math | mouth
teach | touch
study | steady
@mission
ابحث في يوتيوب عن درس إنجليزي للمبتدئين (5 إلى 10 دقايق) واتفرج عليه. بعدها اكتب 3 كلمات جديدة منه، وجملة لكل كلمة، واقراهم بصوت عالي.
`);
