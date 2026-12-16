// إضافات على الليفلات 1 إلى 5: حوار أطول، أسئلة قاعدة أكتر، محادثات أكبر.
// الكلمات والجمل ما بتتغيرش (30 و30). بنفس صيغة data/lv.js
export default {
  1: `
@dialogue
Ali: Hello! Good morning. | أهلا! صباح الخير.
Sara: Good morning! How are you? | صباح الخير! إزيك؟
Ali: I am fine, thank you. And you? | أنا تمام، شكرا. وإنتي؟
Sara: I am good. What is your name? | أنا كويسة. اسمك إيه؟
Ali: My name is Ali. What is your name? | اسمي علي. إنتي اسمك إيه؟
Sara: My name is Sara. Where are you from? | اسمي سارة. إنت منين؟
Ali: I am from Egypt. And you? | أنا من مصر. وإنتي؟
Sara: I am from Egypt too. Nice to meet you. | أنا كمان من مصر. تشرفنا.
Ali: Nice to meet you too. Hello, Omar! | وأنا كمان تشرفت. أهلا يا عمر!
Omar: Hello, Ali! How are you? | أهلا يا علي! إزيك؟
Ali: I am fine, thank you. Sara, Omar is my friend. | أنا تمام، شكرا. يا سارة، عمر صاحبي.
Sara: Nice to meet you, Omar. | تشرفنا يا عمر.
Omar: Nice to meet you too, Sara. Where are you from? | وأنا كمان يا سارة. إنتي منين؟
Sara: I am from Egypt. Are you from Egypt too? | أنا من مصر. وإنت كمان من مصر؟
Omar: Yes, I am. | أيوه.
Sara: Goodbye, Ali! Goodbye, Omar! | مع السلامة يا علي! مع السلامة يا عمر!
Ali: Goodbye, Sara. Goodbye, my friend. | مع السلامة يا سارة. مع السلامة يا صاحبي.
@dq
عمر يبقى مين لعلي؟ | صاحبه ; أبوه ; أخوه
سارة اتعرفت على مين كمان؟ | عمر ; أحمد ; منى
عمر من مصر؟ | أيوه ; لأ ; مش معروف
@grammar
= فيه جمل بتتحفظ زي ما هي: Nice to meet you و Thank you و Good morning.
= للسؤال بـ "إيه" نستخدم What، وبـ "فين" نستخدم Where، وبـ "إزاي" نستخدم How.
ex: What is your name? | اسمك إيه؟
ex: How are you? | إزيك؟
q: ___ you Ali? | Are ; Is ; Am
q: ___ your name Sara? | Is ; Are ; Am
q: My friend ___ nice. | is ; are ; am
q: You ___ my friend, Omar. | are ; am ; is
q: Where are you ___? | from ; and ; my
q: Good ___, Ali! (الصبح) | morning ; night ; thank
q: Good ___, Sara! (قبل النوم) | night ; morning ; fine
q: How ___ you? | are ; is ; am
q: How ___ your friend? | is ; are ; am
q: I ___ good, and you? | am ; are ; is
q: ___ you fine? | Are ; Is ; Am
q: What ___ your name? | is ; are ; am
q: Thank you, ___ friend. | my ; I ; am
q: ___ name is Ali. (اسمي) | My ; I ; You
q: What is ___ name? (اسمك) | your ; you ; are
q: Nice to meet ___. | you ; your ; are
q: Are you from Egypt? — Yes, I ___. | am ; are ; is
q: ___ are you from? — I am from Egypt. | Where ; How ; What
q: Goodbye, my ___. | friend ; name ; fine
q: Sara and Ali ___ my friends. | are ; is ; am
@chat مع صاحبك
Hi, my friend! How are you? | I am fine, thank you. And you? ; I am from fine. ; Goodbye, I am you.
I am good too. Are you Ahmed? | No, my name is Ali. ; No, I am Egypt. ; Yes, you are Ahmed.
Sorry, Ali! Nice to meet you. | Nice to meet you too. ; Yes, I am a name. ; Where is you?
Where are you from, Ali? | I am from Egypt. ; I am fine, thank you. ; My name is Egypt.
Is Omar your friend? | Yes, Omar is my friend. ; Yes, I am Omar. ; No, thank you, Omar.
Good! Goodbye, my friend. | Goodbye, my friend! ; Hello, my friend! ; Yes, I am goodbye.
@chat في الصباح
Good morning! What is your name? | Good morning! My name is Omar. ; Good night! I am name. ; Thank you, I am from.
Nice name! Where are you from? | I am from Egypt. ; I am fine, thank you. ; My name is Omar.
I am from Egypt too. Nice to meet you. | Nice to meet you too. ; Yes, I am from Egypt. ; Goodbye, nice.
And how are you? | I am fine, thank you. ; I am from fine. ; Yes, my name.
Is Mona your friend? | Yes, Mona is my friend. ; Yes, I am Mona. ; No, Mona is Egypt.
Thank you! Goodbye! | Goodbye! Nice to meet you. ; Hello! Thank you. ; Sorry, goodbye morning.
`,
  2: `
@dialogue
Sara: Who is this? | مين ده؟
Ali: This is my father. His name is Omar. | ده أبويا. اسمه عمر.
Sara: And who is she? | ومين دي؟
Ali: She is my mother. Her name is Mona. | دي أمي. اسمها منى.
Sara: Who is that boy? | مين الولد اللي هناك ده؟
Ali: That is my brother. He is very young. | ده أخويا. هو صغير جدا.
Sara: You have a big family. | عندك عيلة كبيرة.
Ali: Yes, we are a big family. And you? | أيوه، إحنا عيلة كبيرة. وإنتي؟
Sara: I have a small family. I have one sister. | عيلتي صغيرة. عندي أخت واحدة.
Ali: What is your sister's name? | اسم أختك إيه؟
Sara: Her name is Nada. | اسمها ندى.
Ali: Is she young? | هي صغيرة؟
Sara: Yes, she is very young. She is a child. | أيوه، صغيرة جدا. هي طفلة.
Ali: And your father? Is he old? | وأبوكي؟ كبير في السن؟
Sara: No, he is not old. | لأ، مش كبير في السن.
Ali: I love my family. | أنا بحب عيلتي.
Sara: I love my family too. | وأنا كمان بحب عيلتي.
@dq
اسم أخت سارة إيه؟ | ندى ; منى ; سارة
أخت سارة صغيرة ولا كبيرة؟ | صغيرة ; كبيرة ; مش معروف
أبو سارة كبير في السن؟ | لأ ; أيوه ; ساعات
@grammar
= كلمة Who معناها "مين": Who is he? — He is my brother.
= He و She و They بنستخدمهم بدل الاسم: Omar is my father ← He is my father.
ex: Who is she? | مين دي؟
ex: We have a big family. | عندنا عيلة كبيرة.
q: ___ is my brother. (هو) | He ; She ; They
q: ___ is my sister. (هي) | She ; He ; We
q: ___ are my friends. (هما) | They ; He ; She
q: ___ are a big family. (إحنا) | We ; They ; He
q: You ___ a big family. | have ; has ; are
q: My brother ___ a baby. | has ; have ; is
q: We ___ a family. | have ; has ; is
q: They ___ two daughters. | have ; has ; are
q: ___ is that boy? | Who ; Where ; How
q: ___ is your father? (عامل إيه) | How ; Who ; What
q: This ___ my father. | is ; are ; am
q: That ___ my sister. | is ; are ; am
q: His name ___ Omar. | is ; are ; am
q: ___ name is Mona. (اسمها) | Her ; His ; My
q: ___ name is Ali. (اسمه) | His ; Her ; Your
q: I love ___ family. (عيلتي) | my ; me ; I
q: She ___ very young. | is ; are ; am
q: Omar and Ali ___ brothers. | are ; is ; am
q: The baby ___ small. | is ; are ; am
q: My father is old and my mother is ___. (صغيرة) | young ; big ; old
@chat صورة العيلة
Hello! Who is that man? | He is my father. ; She is my father. ; That is Egypt.
And who is that woman? | She is my mother. ; He is my mother. ; They is my mother.
Is she old? | No, she is not old. ; No, he are old. ; Yes, I am old.
Do you have a sister? | Yes, I have a sister. ; Yes, I has a sister. ; Yes, I am sister.
What is her name? | Her name is Sara. ; His name is Sara. ; My name is she.
Is she young? | Yes, she is very young. ; Yes, he is very young. ; No, they is young.
@chat عيلة صاحبك
Hi! You have a big family? | Yes, we are a big family. ; Yes, we is big. ; No, I am a family.
Who is the baby? | He is my son. ; She is my son. ; I am my son.
Is your mother here? | Yes, she is here. ; Yes, he is here. ; No, I am here.
Is your brother young? | Yes, he is very young. ; Yes, she is very young. ; No, I are young.
I love your family! | Thank you, my friend. ; Yes, goodbye. ; I am your family.
Goodbye, my friend! | Goodbye! ; Hello! ; Yes, please.
`,
  3: `
@dialogue
Ali: Hello! Come in. This is my new home. | أهلا! ادخل. ده بيتي الجديد.
Omar: Thank you. It is very nice. | شكرا. جميل جدا.
Ali: Here is the kitchen, and there is the bathroom. | هنا المطبخ، وهناك الحمام.
Omar: Is there a window in your room? | فيه شباك في أوضتك؟
Ali: Yes. There is a big window and a new bed. | أيوه. فيه شباك كبير وسرير جديد.
Omar: Where is my phone? | فين تليفوني؟
Ali: Your phone is on the table. | تليفونك على الترابيزة.
Omar: And my bag? | وشنطتي؟
Ali: Your bag is under the chair. | شنطتك تحت الكرسي.
Omar: And my key? | ومفتاحي؟
Ali: Your key is in your bag. | مفتاحك في شنطتك.
Omar: Is the door open? | الباب مفتوح؟
Ali: Yes, the door is open. Close it, please. | أيوه، مفتوح. اقفله من فضلك.
Omar: Is your car here? | عربيتك هنا؟
Ali: Yes, my car is in the street. | أيوه، عربيتي في الشارع.
Omar: Thank you. I love your house. | شكرا. أنا حبيت بيتك.
Ali: Thank you, my friend. Come with your family. | شكرا يا صاحبي. تعالى مع عيلتك.
@dq
المفتاح فين؟ | في الشنطة ; على الترابيزة ; تحت السرير
العربية فين؟ | في الشارع ; في البيت ; في المطبخ
الباب مفتوح ولا مقفول؟ | مفتوح ; مقفول ; مفيش باب
@grammar
= كلمة Where معناها "فين"، وبنجاوب عليها بـ in أو on أو under: Where is the key? — It is in the bag.
= لما تسأل عن حاجة معروفة قول Is there ...? وجاوب بـ Yes, there is. أو No, there is not.
ex: Where is my phone? | فين تليفوني؟
ex: Is there a window? | فيه شباك؟
q: The phone is ___ the table. (على) | on ; in ; under
q: The bag is ___ the chair. (تحت) | under ; on ; in
q: The book is ___ my bag. (جوه) | in ; on ; with
q: There ___ a table in the kitchen. | is ; are ; am
q: There ___ two beds in the room. | are ; is ; am
q: There ___ a car in the street. | is ; are ; am
q: ___ is the bathroom? (فين) | Where ; Who ; What
q: ___ is there in the kitchen? (إيه) | What ; Where ; Who
q: Is there a window? — Yes, there ___. | is ; are ; am
q: Are there two chairs? — Yes, there ___. | are ; is ; am
q: The house is ___. (جديد) | new ; open ; here
q: Close ___ window, please. | the ; there ; on
q: I live ___ my family. (مع) | with ; in ; under
q: We live ___ a big house. (في) | in ; on ; under
q: ___ here, please. (تعالى) | Come ; Go ; Live
q: ___ to the kitchen, please. (روح) | Go ; Come ; Close
q: Where is my key? ___ is on the table. | It ; They ; There
q: The books are on the table. ___ are new. | They ; It ; There
q: There is ___ chair in the room. | a ; two ; are
q: My room is ___. (نضيفة) | clean ; open ; in
@chat جولة في البيت
Come in! This is my house. | Thank you. It is very nice. ; Close the house, thank you. ; I am a house.
Here is the kitchen. | It is clean and nice. ; It is under the kitchen. ; Yes, I am kitchen.
Is there a bed in your room? | Yes, there is a new bed. ; Yes, there are a bed. ; No, I am a bed.
Where is the bathroom? | It is there. ; It are there. ; Yes, I am bathroom.
Is the window open? | Yes, it is open. ; Yes, I am open. ; No, it are open.
Thank you for coming! Goodbye! | Goodbye! I love your house. ; Hello! Close the house. ; Goodbye, I am under.
@chat فين حاجتي
Where is my phone? | It is on the table. ; Yes, it is a phone. ; They are on the table.
And where is my bag? | It is under the chair. ; It are under the chair. ; Yes, you are a bag.
Is my key in the bag? | Yes, it is in the bag. ; Yes, they are in the bag. ; No, I am key.
Where is my book? | It is on the bed. ; It live on the bed. ; I am a book.
Is the car here? | Yes, it is in the street. ; Yes, they are in the street. ; No, I am here car.
Open the door, please. | Yes, the door is open. ; Yes, I am door. ; Close the key.
`,
  4: `
@dialogue
Ali: I am very hungry. What do we have? | أنا جعان أوي. عندنا إيه؟
Mona: We have chicken, rice and some vegetables. | عندنا فراخ ورز وشوية خضار.
Ali: I like chicken. Do you like fish? | أنا بحب الفراخ. إنتي بتحبي السمك؟
Mona: No, I don't like fish. | لأ، مبحبش السمك.
Ali: Do you want some water? | عايزة شوية مية؟
Mona: Yes, please. I am thirsty. | أيوه، من فضلك. أنا عطشانة.
Ali: Cold water or hot tea? | مية ساقعة ولا شاي سخن؟
Mona: Hot tea with sugar, please. | شاي سخن بالسكر، من فضلك.
Ali: Do you want some bread? | عايزة شوية عيش؟
Mona: Yes, please. Bread and some tomatoes. | أيوه من فضلك. عيش وشوية طماطم.
Ali: I want potatoes and some onions. | أنا عايز بطاطس وشوية بصل.
Mona: Do you like onions? | بتحب البصل؟
Ali: Yes, I do. | أيوه.
Ali: Here you are. | اتفضلي.
Mona: Thank you. This food is very good. | شكرا. الأكل ده حلو أوي.
Ali: I love food! | أنا بحب الأكل!
Mona: I love food too. | وأنا كمان.
@dq
منى عايزة تاكل إيه مع العيش؟ | طماطم ; بصل ; سمك
علي عايز بطاطس وإيه؟ | بصل ; سمك ; لبن
علي بيحب البصل؟ | أيوه ; لأ ; ساعات
@grammar
= لما تطلب حاجة بأدب قول: I want ... please.
= كلمة some بنستخدمها قبل الحاجة اللي مش بنعدها: some water, some rice, some tea.
ex: What do you want? | عايز إيه؟
ex: I want some tea, please. | عايز شوية شاي من فضلك.
q: Do you ___ tea? (تحب) | like ; likes ; are
q: I ___ bread and eggs. (باكل) | eat ; eats ; are
q: ___ you want some water? | Do ; Does ; Are
q: We ___ like meat. (مبنحبش) | don't ; not ; aren't
q: Do you drink coffee? — Yes, I ___. | do ; am ; don't
q: What ___ you eat? | do ; are ; is
q: What do you ___? (عايز) | want ; wants ; am
q: I drink ___ in the morning. (لبن) | milk ; bread ; rice
q: I eat ___ with rice. (فراخ) | chicken ; water ; juice
q: The tea is ___. (ساقع) | cold ; hungry ; eat
q: I am ___. (عطشان) | thirsty ; hot ; salt
q: I am very ___. (جعان) | hungry ; eat ; some
q: Tea ___ sugar, please. (بالسكر) | with ; or ; in
q: Tea ___ coffee? (ولا) | or ; and ; with
q: Do you like fruit ___ vegetables? | or ; on ; in
q: ___ you like onions? — No, I don't. | Do ; Are ; Does
q: I ___ some food. (عايز) | want ; wants ; am
q: Do you ___ apples? (بتاكل) | eat ; eats ; are
q: They ___ fish. (بيحبوا) | like ; likes ; is
q: ___ do you want? — I want chicken. | What ; Where ; Who
@chat في المطعم
Good morning! What do you want? | I want some food, please. ; I am want food. ; I want a hungry.
Chicken or fish? | Chicken, please. ; Chicken and I. ; Yes, please fish or.
Rice or potatoes? | Rice, please. ; Rice is I. ; Yes, I am rice.
Do you want some water? | Yes, please. I am thirsty. ; Yes, I am water. ; No, I thirsty drink.
Hot or cold? | Cold, please. ; Cold is I. ; Hot tea water or.
Here you are. | Thank you. This food is good. ; Goodbye, the food. ; Yes, I am here you.
@chat في السوق
Hello! Do you want some fruit? | Yes, I want some apples. ; Yes, I am an apple. ; No, I drink fruit.
Do you like bananas? | Yes, I do. ; Yes, I am. ; No, I bananas.
And vegetables? Tomatoes? | Yes, some tomatoes and onions, please. ; Yes, I am tomatoes. ; No, I eat vegetable.
Do you want potatoes? | No, thank you. ; No, I am potatoes. ; Yes, I am thank you.
Do you want some milk? | Yes, please. ; Yes, I am. ; Milk is hungry.
Here you are. Goodbye! | Thank you. Goodbye! ; Hello, goodbye you. ; I am here.
`,
  5: `
@dialogue
Sara: What do you do every day? | بتعمل إيه كل يوم؟
Omar: I wake up early, then I drink tea. | بصحى بدري، وبعدين بشرب شاي.
Sara: What time do you go to work? | بتروح الشغل الساعة كام؟
Omar: I go to work at seven. | بروح الشغل الساعة سبعة.
Sara: What does your brother do? | أخوك بيعمل إيه؟
Omar: He works at a school. | بيشتغل في مدرسة.
Sara: Does he get up early? | بيقوم بدري؟
Omar: No, he doesn't. He always gets up late! | لأ. دايما بيقوم متأخر!
Sara: What do you do after work? | بتعمل إيه بعد الشغل؟
Omar: I eat, I read, and then I sleep. | باكل، وبقرا، وبعدين بنام.
Sara: Do you play with your friends? | بتلعب مع صحابك؟
Omar: Yes, sometimes. We play after work. | أيوه، ساعات. بنلعب بعد الشغل.
Sara: And your sister? Does she work? | وأختك؟ بتشتغل؟
Omar: No, she doesn't work. She helps my mother. | لأ. بتساعد أمي.
Sara: Does she read? | هي بتقرا؟
Omar: Yes, she always reads a book before she sleeps. | أيوه، دايما بتقرا كتاب قبل ما تنام.
@dq
عمر بيعمل إيه بعد الشغل؟ | بياكل وبيقرا وبينام ; بيلعب بس ; بيشتغل تاني
أخت عمر بتشتغل؟ | لأ ; أيوه ; ساعات
أخت عمر بتساعد مين؟ | أمها ; أخوها ; صاحبها
@grammar
= مع I و you و we و they الفعل بيفضل زي ما هو: I work, you work, we work.
= ومع he و she و it بنزود s: he works, she reads. وفي السؤال والنفي بنستخدم does و doesn't والفعل من غير s.
ex: I work every day. | باشتغل كل يوم.
ex: Does he work? | هو بيشتغل؟
q: I ___ to school every day. (بروح) | go ; goes ; going
q: She ___ to school every day. | goes ; go ; going
q: He ___ a book every day. (بيقرا) | reads ; read ; reading
q: They ___ at school. (بيشتغلوا) | work ; works ; working
q: My mother ___ food every day. (بتعمل) | makes ; make ; making
q: We ___ tea in the morning. | drink ; drinks ; drinking
q: My brother ___ in the street. (بيلعب) | plays ; play ; playing
q: She ___ her friend every week. (بتكلم) | calls ; call ; calling
q: Does he ___ early? | wake up ; wakes up ; waking up
q: Do you ___ to work? (بتمشي) | walk ; walks ; walking
q: ___ she work today? | Does ; Do ; Is
q: ___ they play every day? | Do ; Does ; Is
q: He doesn't ___ late. | sleep ; sleeps ; sleeping
q: I don't ___ early. | get up ; gets up ; getting up
q: I ___ drink coffee. (عمري ما) | never ; always ; sometimes
q: I ___ walk to work. (ساعات) | sometimes ; never ; after
q: I read ___ I sleep. (قبل ما) | before ; after ; then
q: I eat, ___ I sleep. (وبعدين) | then ; before ; always
q: We go to work ___ seven. | at ; on ; in
q: I work ___ day. (كل) | every ; always ; sometimes
@chat عن شغلك
Hello! Do you work? | Yes, I work every day. ; Yes, I works every day. ; Yes, I am work.
Where do you work? | I work at a school. ; I works at a school. ; I am a school.
What time do you wake up? | I wake up early. ; I wakes up early. ; I am wake.
Does your brother work too? | Yes, he works too. ; Yes, he work too. ; Yes, I works.
Do you help your mother? | Yes, I always help her. ; Yes, I always helps her. ; No, I am help.
Good! Goodbye! | Goodbye! ; Hello! ; Yes, I am.
@chat بعد الشغل
What do you do after work? | I eat and then I sleep. ; I eats and then sleep. ; I am after work.
Do you play with your friends? | Yes, sometimes. ; Yes, I plays. ; No, they is friends.
Do you read before you sleep? | Yes, I always read a book. ; Yes, I always reads a book. ; Yes, I am a book.
Does your sister read too? | Yes, she reads every day. ; Yes, she read every day. ; Yes, I reads she.
Do you call your friend tomorrow? | Yes, I call my friend tomorrow. ; Yes, I calls my friend tomorrow. ; No, I am tomorrow.
Thank you, my friend. Goodbye! | Goodbye! ; Hello, goodbye! ; Yes, thank.
`,
};
