"use strict";
const $ = (id) => document.getElementById(id);
const privacy=window.FirstStep96Privacy; if(!privacy)throw new Error("Privacy policy unavailable");
// Reduced motion (DeepSeek must-fix, 2026-12-23): CSS stops
// animation/transition; JS must also stop smooth scrolling and the
// tile bounce, which CSS alone cannot reach.
const REDUCED_MOTION = !!(window.matchMedia &&
  matchMedia("(prefers-reduced-motion: reduce)").matches);
function scrollBehavior() { return REDUCED_MOTION ? "auto" : "smooth"; }

// WebP illustrations for all 343 items, click-only (Sultan
// 2026-12-22): initial load downloads no photo and no audio. Pressing
// a category downloads only its photos, tapping an item downloads
// only its recorded name; the service worker caches each downloaded
// pack file, so it then plays offline. Abstract categories keep SVG.
const data = {
    animals: [["Cat", "cat", "Meow"], ["Dog", "dog", "Woof"], ["Lion", "lion", "Roar"], ["Elephant", "elephant", "Trumpet"], ["Horse", "horse", "Neigh"], ["Cow", "cow", "Moo"], ["Monkey", "monkey", "Chatter"], ["Rabbit", "rabbit", "Hop hop"],["Bear", "bear"],["Tiger", "tiger"],["Zebra", "zebra"],["Giraffe", "giraffe"],["Kangaroo", "kangaroo"],["Penguin", "penguin"],["Owl", "owl"],["Fish", "fish"],["Butterfly", "butterfly"],["Frog", "frog"],["Duck", "duck"],["Goat", "goat"],["Sheep", "sheep"]],
    fruits: [["Apple", "apple"], ["Banana", "banana"], ["Mango", "mango"], ["Orange", "orange"], ["Grapes", "grapes"], ["Strawberry", "strawberry"], ["Pineapple", "pineapple"], ["Watermelon", "watermelon"],["Pear", "pear"],["Peach", "peach"],["Plum", "plum"],["Lemon", "lemon"],["Kiwi", "kiwi"],["Cherry", "cherry"],["Coconut", "coconut"],["Dates", "dates"]],
    vegetables: [["Carrot", "carrot"], ["Potato", "potato"], ["Tomato", "tomato"], ["Pea", "pea"], ["Onion", "onion"], ["Cucumber", "cucumber"], ["Pumpkin", "pumpkin"], ["Cauliflower", "cauliflower"],["Garlic", "garlic"],["Ginger", "ginger"],["Chili", "chili"],["Brinjal", "brinjal"],["Okra", "okra"],["Spinach", "spinach"],["Corn", "corn"],["Cabbage", "cabbage"]],
    food: [["Milk", "milk"], ["Water", "water"], ["Bread", "bread"], ["Egg", "egg"], ["Cheese", "cheese"], ["Rice", "rice"], ["Juice", "juice"], ["Cake", "cake"],["Honey", "honey"],["Jam", "jam"],["Soup", "soup"],["Salad", "salad"],["Yogurt", "yogurt"],["Butter", "butter"],["Sandwich", "sandwich"],["Biscuit", "biscuit"]],
    colours: [["Red", "red"], ["Blue", "blue"], ["Green", "green"], ["Yellow", "yellow"], ["Pink", "pink"], ["Purple", "purple"], ["White", "white"], ["Brown", "brown"],["Orange colour", "orangecolour"],["Grey", "grey"],["Black", "black"],["Golden", "golden"]],
    shapes: [["Circle", "circle"], ["Square", "square"], ["Triangle", "triangle"], ["Star", "star"], ["Rectangle", "rectangle"], ["Oval", "oval"], ["Diamond", "diamond"], ["Heart", "heart"],["Pentagon", "pentagon"],["Hexagon", "hexagon"],["Crescent", "crescent"],["Cross", "cross"]],
    body: [["Eye", "eye"], ["Ear", "ear"], ["Nose", "nose"], ["Hand", "hand"], ["Foot", "foot"], ["Hair", "hair"], ["Mouth", "mouth"], ["Teeth", "teeth"],["Leg", "leg"],["Arm", "arm"],["Finger", "finger"],["Toe", "toe"],["Knee", "knee"],["Shoulder", "shoulder"],["Neck", "neck"],["Cheek", "cheek"]],
    family: [["Mother", "mother"], ["Father", "father"], ["Sister", "sister"], ["Brother", "brother"], ["Baby", "baby"], ["Grandmother", "grandmother"], ["Grandfather", "grandfather"], ["Uncle", "uncle"],["Aunt", "aunt"],["Cousin", "cousin"],["Daughter", "daughter"],["Son", "son"]],
    home: [["Chair", "chair"], ["Table", "table"], ["Door", "door"], ["Bed", "bed"], ["Lamp", "lamp"], ["Clock", "clock"], ["Sofa", "sofa"], ["Window", "window"],["Fridge", "fridge"],["Fan", "fan"],["Television", "television"],["Cup", "cup"],["Plate", "plate"],["Spoon", "spoon"],["Key", "key"],["Bag", "bag"]],
    clothes: [["Shirt", "shirt"], ["Shoes", "shoes"], ["Cap", "cap"], ["Dress", "dress"], ["Socks", "socks"], ["Jacket", "jacket"], ["Pants", "pants"], ["Gloves", "gloves"],["Coat", "coat"],["Scarf", "scarf"],["Belt", "belt"],["Watch", "watch"]],
    transport: [["Car", "car"], ["Bus", "bus"], ["Train", "train"], ["Bicycle", "bicycle"], ["Aeroplane", "aeroplane"], ["Boat", "boat"], ["Truck", "truck"], ["Motorcycle", "motorcycle"],["Helicopter", "helicopter"],["Ship", "ship"],["Scooter", "scooter"],["Rickshaw", "rickshaw"],["Ambulance", "ambulance"],["Fire truck", "firetruck"]],
    weather: [["Sun", "sun"], ["Rain", "rain"], ["Cloud", "cloud"], ["Snow", "snow"], ["Wind", "wind"], ["Rainbow", "rainbow"], ["Lightning", "lightning"], ["Fog", "fog"],["Storm", "storm"],["Hail", "hail"],["Hot weather", "hotweather"],["Cold weather", "coldweather"]],
    dayNight: [["Day", "day"], ["Night", "night"], ["Morning", "morning"], ["Evening", "evening"], ["Sunrise", "sunrise"], ["Sunset", "sunset"], ["Noon", "noon"], ["Midnight", "midnight"]],
    feelings: [["Happy", "happy"], ["Sad", "sad"], ["Angry", "angry"], ["Sleepy", "sleepy"], ["Surprised", "surprised"], ["Scared", "scared"], ["Hungry", "hungry"], ["Thirsty", "thirsty"],["Proud", "proud"],["Shy", "shy"],["Sick", "sick"],["Tired", "tired"]],
    habits: [["Salaam", "salaam"], ["Thank you", "thanks"], ["Please", "please"], ["Sorry", "sorry"], ["Wash hands", "wash"], ["Brush teeth", "brush"], ["Eat well", "eat"], ["Sleep well", "sleep"],["Share", "share"],["Help others", "help"],["Listen", "listen"],["Tidy up", "tidy"]],
    safety: [["Road safety", "road"], ["Hot, stay away", "hot"], ["Tell parents", "parents"], ["School routine", "school"], ["Look both ways", "look"], ["Hold parent hand", "holdhand"], ["Wear seat belt", "seatbelt"], ["Stay away from fire", "fire"],["Wear helmet", "helmet"],["Do not run", "norun"],["Stay with parents", "stayparents"],["Safe crossing", "crossing"]],
    opposites: [["Big", "big"], ["Small", "small"], ["More", "more"], ["Less", "less"], ["Up", "up"], ["Down", "down"], ["Inside", "inside"], ["Outside", "outside"],["Fast", "fast"],["Slow", "slow"],["Open", "open"],["Closed", "closed"]],
    counting: Array.from({ length: 20 }, (_, i) => [String(i + 1), String(i + 1)]),
    abc: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => [letter, letter]),
    urdu: [["Alif", "ا"], ["Bay", "ب"], ["Pay", "پ"], ["Tay", "ت"], ["Ttay", "ٹ"], ["Say", "ث"], ["Jeem", "ج"], ["Chay", "چ"], ["Hay", "ح"], ["Khay", "خ"], ["Daal", "د"], ["Ddaal", "ڈ"], ["Zaal", "ذ"], ["Ray", "ر"], ["Rray", "ڑ"], ["Zay", "ز"], ["Zhay", "ژ"], ["Seen", "س"], ["Sheen", "ش"], ["Suaad", "ص"], ["Zuaad", "ض"], ["Toay", "ط"], ["Zoay", "ظ"], ["Ain", "ع"], ["Ghain", "غ"], ["Fay", "ف"], ["Qaaf", "ق"], ["Kaaf", "ک"], ["Gaaf", "گ"], ["Laam", "ل"], ["Meem", "م"], ["Noon", "ن"], ["Wao", "و"], ["Choti Hay", "ہ"], ["Do Chashmi Hay", "ھ"], ["Hamza", "ء"], ["Choti Yay", "ی"], ["Bari Yay", "ے"]],
    arabic: [["Alif", "ا"], ["Ba", "ب"], ["Ta", "ت"], ["Tha", "ث"], ["Jeem", "ج"], ["Ha", "ح"], ["Kha", "خ"], ["Dal", "د"], ["Dhal", "ذ"], ["Ra", "ر"], ["Zay", "ز"], ["Seen", "س"], ["Sheen", "ش"], ["Sad", "ص"], ["Dad", "ض"], ["Ta2", "ط"], ["Za", "ظ"], ["Ain", "ع"], ["Ghain", "غ"], ["Fa", "ف"], ["Qaf", "ق"], ["Kaf", "ك"], ["Lam", "ل"], ["Meem", "م"], ["Noon", "ن"], ["Ha2", "ه"], ["Waw", "و"], ["Ya", "ي"]]
  };
const langs = { en: "en-US", ur: "ur-PK", ar: "ar-SA" };
// Localized spoken/display names: [Urdu script, Arabic script].
const LOCAL_NAMES = {
  "Cat": [
    "بلی",
    "قطة"
  ],
  "Dog": [
    "کتا",
    "كلب"
  ],
  "Lion": [
    "شیر",
    "أسد"
  ],
  "Elephant": [
    "ہاتھی",
    "فيل"
  ],
  "Apple": [
    "سیب",
    "تفاحة"
  ],
  "Banana": [
    "کیلا",
    "موزة"
  ],
  "Mango": [
    "آم",
    "مانجو"
  ],
  "Orange": [
    "مالٹا",
    "برتقالة"
  ],
  "Carrot": [
    "گاجر",
    "جزرة"
  ],
  "Potato": [
    "آلو",
    "بطاطس"
  ],
  "Tomato": [
    "ٹماٹر",
    "طماطم"
  ],
  "Pea": [
    "مٹر",
    "بازلاء"
  ],
  "Milk": [
    "دودھ",
    "حليب"
  ],
  "Water": [
    "پانی",
    "ماء"
  ],
  "Bread": [
    "روٹی",
    "خبز"
  ],
  "Egg": [
    "انڈا",
    "بيضة"
  ],
  "Red": [
    "لال",
    "أحمر"
  ],
  "Blue": [
    "نیلا",
    "أزرق"
  ],
  "Green": [
    "ہرا",
    "أخضر"
  ],
  "Yellow": [
    "پیلا",
    "أصفر"
  ],
  "Circle": [
    "دائرہ",
    "دائرة"
  ],
  "Square": [
    "مربع",
    "مربع"
  ],
  "Triangle": [
    "تکون",
    "مثلث"
  ],
  "Star": [
    "ستارہ",
    "نجمة"
  ],
  "Eye": [
    "آنکھ",
    "عين"
  ],
  "Ear": [
    "کان",
    "أذن"
  ],
  "Nose": [
    "ناک",
    "أنف"
  ],
  "Hand": [
    "ہاتھ",
    "يد"
  ],
  "Mother": [
    "ماں",
    "أم"
  ],
  "Father": [
    "باپ",
    "أب"
  ],
  "Sister": [
    "بہن",
    "أخت"
  ],
  "Brother": [
    "بھائی",
    "أخ"
  ],
  "Chair": [
    "کرسی",
    "كرسي"
  ],
  "Table": [
    "میز",
    "طاولة"
  ],
  "Door": [
    "دروازہ",
    "باب"
  ],
  "Bed": [
    "بستر",
    "سرير"
  ],
  "Shirt": [
    "قمیض",
    "قميص"
  ],
  "Shoes": [
    "جوتے",
    "حذاء"
  ],
  "Cap": [
    "ٹوپی",
    "قبعة"
  ],
  "Dress": [
    "لباس",
    "فستان"
  ],
  "Car": [
    "گاڑی",
    "سيارة"
  ],
  "Bus": [
    "بس",
    "حافلة"
  ],
  "Train": [
    "ریل گاڑی",
    "قطار"
  ],
  "Bicycle": [
    "سائیکل",
    "دراجة"
  ],
  "Sun": [
    "سورج",
    "شمس"
  ],
  "Rain": [
    "بارش",
    "مطر"
  ],
  "Cloud": [
    "بادل",
    "سحابة"
  ],
  "Snow": [
    "برف",
    "ثلج"
  ],
  "Day": [
    "دن",
    "نهار"
  ],
  "Night": [
    "رات",
    "ليل"
  ],
  "Morning": [
    "صبح",
    "صباح"
  ],
  "Evening": [
    "شام",
    "مساء"
  ],
  "Happy": [
    "خوش",
    "سعيد"
  ],
  "Sad": [
    "اداس",
    "حزين"
  ],
  "Angry": [
    "غصہ",
    "غاضب"
  ],
  "Sleepy": [
    "نیند آ رہی ہے",
    "نعسان"
  ],
  "Salaam": [
    "السلام علیکم",
    "السلام عليكم"
  ],
  "Thank you": [
    "شکریہ",
    "شكرا"
  ],
  "Please": [
    "مہربانی کر کے",
    "من فضلك"
  ],
  "Sorry": [
    "معاف کرنا",
    "آسف"
  ],
  "Wash hands": [
    "ہاتھ دھوئیں",
    "اغسل يديك"
  ],
  "Brush teeth": [
    "دانت صاف کریں",
    "نظف أسنانك"
  ],
  "Eat well": [
    "اچھا کھائیں",
    "كل جيدا"
  ],
  "Sleep well": [
    "اچھی نیند سوئیں",
    "نم جيدا"
  ],
  "Road safety": [
    "سڑک پر احتیاط",
    "السلامة على الطريق"
  ],
  "Hot, stay away": [
    "گرم ہے، دور رہیں",
    "ساخن، ابتعد"
  ],
  "Tell parents": [
    "والدین کو بتائیں",
    "أخبر والديك"
  ],
  "School routine": [
    "اسکول کا معمول",
    "روتين المدرسة"
  ],
  "Big": [
    "بڑا",
    "كبير"
  ],
  "Small": [
    "چھوٹا",
    "صغير"
  ],
  "More": [
    "زیادہ",
    "أكثر"
  ],
  "Less": [
    "کم",
    "أقل"
  ],
  "Up": [
    "اوپر",
    "فوق"
  ],
  "Down": [
    "نیچے",
    "تحت"
  ],
  "Inside": [
    "اندر",
    "داخل"
  ],
  "Outside": [
    "باہر",
    "خارج"
  ]
};
Object.assign(LOCAL_NAMES, {"Horse": ["گھوڑا", "حصان"], "Cow": ["گائے", "بقرة"], "Monkey": ["بندر", "قرد"], "Rabbit": ["خرگوش", "أرنب"], "Grapes": ["انگور", "عنب"], "Strawberry": ["اسٹرابیری", "فراولة"], "Pineapple": ["انناس", "أناناس"], "Watermelon": ["تربوز", "بطيخ"], "Onion": ["پیاز", "بصل"], "Cucumber": ["کھیرا", "خيار"], "Pumpkin": ["کدو", "قرع"], "Cauliflower": ["پھول گوبھی", "قرنبيط"], "Cheese": ["پنیر", "جبن"], "Rice": ["چاول", "أرز"], "Juice": ["رس", "عصير"], "Cake": ["کیک", "كعكة"], "Pink": ["گلابی", "وردي"], "Purple": ["جامنی", "بنفسجي"], "White": ["سفید", "أبيض"], "Brown": ["بھورا", "بني"], "Rectangle": ["مستطیل", "مستطيل"], "Oval": ["بیضوی", "بيضاوي"], "Diamond": ["ہیرا نما", "معين"], "Heart": ["دل", "قلب"], "Foot": ["پاؤں", "قدم"], "Hair": ["بال", "شعر"], "Mouth": ["منہ", "فم"], "Teeth": ["دانت", "أسنان"], "Baby": ["بچہ", "طفل"], "Grandmother": ["دادی", "جدة"], "Grandfather": ["دادا", "جد"], "Uncle": ["چچا", "عم"], "Lamp": ["چراغ", "مصباح"], "Clock": ["گھڑی", "ساعة"], "Sofa": ["صوفہ", "أريكة"], "Window": ["کھڑکی", "نافذة"], "Socks": ["موزے", "جوارب"], "Jacket": ["جیکٹ", "سترة"], "Pants": ["پتلون", "بنطلون"], "Gloves": ["دستانے", "قفازات"], "Aeroplane": ["جہاز", "طائرة"], "Boat": ["کشتی", "قارب"], "Truck": ["ٹرک", "شاحنة"], "Motorcycle": ["موٹر سائیکل", "دراجة نارية"], "Wind": ["ہوا", "ريح"], "Rainbow": ["قوس قزح", "قوس قزح"], "Lightning": ["بجلی", "برق"], "Fog": ["دھند", "ضباب"], "Sunrise": ["طلوع آفتاب", "شروق الشمس"], "Sunset": ["غروب آفتاب", "غروب الشمس"], "Noon": ["دوپہر", "ظهر"], "Midnight": ["آدھی رات", "منتصف الليل"], "Surprised": ["حیران", "مندهش"], "Scared": ["ڈرا ہوا", "خائف"], "Hungry": ["بھوک لگی ہے", "جائع"], "Thirsty": ["پیاس لگی ہے", "عطشان"], "Look both ways": ["دونوں طرف دیکھیں", "انظر إلى الجانبين"], "Hold parent hand": ["والدین کا ہاتھ پکڑیں", "امسك يد والديك"], "Wear seat belt": ["سیٹ بیلٹ باندھیں", "اربط حزام الأمان"], "Stay away from fire": ["آگ سے دور رہیں", "ابتعد عن النار"]});
/*EXTRA2_LOCAL_NAMES*/ Object.assign(LOCAL_NAMES, {"Bear": ["ریچھ", "دب"], "Tiger": ["باگھ", "نمر"], "Zebra": ["زیبرا", "حمار وحشي"], "Giraffe": ["زرافہ", "زرافة"], "Kangaroo": ["کینگرو", "كنغر"], "Penguin": ["پینگوئن", "بطريق"], "Owl": ["الو", "بومة"], "Fish": ["مچھلی", "سمكة"], "Butterfly": ["تتلی", "فراشة"], "Frog": ["مینڈک", "ضفدع"], "Duck": ["بطخ", "بطة"], "Goat": ["بکری", "ماعز"], "Sheep": ["بھیڑ", "خروف"], "Pear": ["ناشپاتی", "كمثرى"], "Peach": ["آڑو", "خوخ"], "Plum": ["آلو بخارا", "برقوق"], "Lemon": ["لیموں", "ليمون"], "Kiwi": ["کیوی", "كيوي"], "Cherry": ["چیری", "كرز"], "Coconut": ["ناریل", "جوز الهند"], "Dates": ["کھجور", "تمر"], "Garlic": ["لہسن", "ثوم"], "Ginger": ["ادرک", "زنجبيل"], "Chili": ["مرچ", "فلفل حار"], "Brinjal": ["بینگن", "باذنجان"], "Okra": ["بھنڈی", "بامية"], "Spinach": ["پالک", "سبانخ"], "Corn": ["مکئی", "ذرة"], "Cabbage": ["بند گوبھی", "ملفوف"], "Honey": ["شہد", "عسل"], "Jam": ["مربہ", "مربى"], "Soup": ["شوربہ", "حساء"], "Salad": ["سلاد", "سلطة"], "Yogurt": ["دہی", "زبادي"], "Butter": ["مکھن", "زبدة"], "Sandwich": ["سینڈوچ", "شطيرة"], "Biscuit": ["بسکٹ", "بسكويت"], "Orange colour": ["نارنجی", "برتقالي"], "Grey": ["سرمئی", "رمادي"], "Black": ["کالا", "أسود"], "Golden": ["سنہرا", "ذهبي"], "Pentagon": ["پانچ کونوں والی شکل", "خماسي"], "Hexagon": ["چھ کونوں والی شکل", "سداسي"], "Crescent": ["ہلال", "هلال"], "Cross": ["جمع کی شکل", "صليب الشكل"], "Leg": ["ٹانگ", "ساق"], "Arm": ["بازو", "ذراع"], "Finger": ["انگلی", "إصبع"], "Toe": ["پاؤں کی انگلی", "إصبع القدم"], "Knee": ["گھٹنا", "ركبة"], "Shoulder": ["کندھا", "كتف"], "Neck": ["گردن", "رقبة"], "Cheek": ["گال", "خد"], "Aunt": ["خالہ", "خالة"], "Cousin": ["کزن", "ابن العم"], "Daughter": ["بیٹی", "ابنة"], "Son": ["بیٹا", "ابن"], "Fridge": ["فریج", "ثلاجة"], "Fan": ["پنکھا", "مروحة"], "Television": ["ٹیلی ویژن", "تلفاز"], "Cup": ["پیالی", "كوب"], "Plate": ["پلیٹ", "طبق"], "Spoon": ["چمچ", "ملعقة"], "Key": ["چابی", "مفتاح"], "Bag": ["بیگ", "حقيبة"], "Coat": ["کوٹ", "معطف"], "Scarf": ["اسکارف", "وشاح"], "Belt": ["پیٹی", "حزام"], "Watch": ["گھڑی", "ساعة يد"], "Helicopter": ["ہیلی کاپٹر", "مروحية"], "Ship": ["جہاز", "سفينة"], "Scooter": ["اسکوٹر", "سكوتر"], "Rickshaw": ["رکشا", "ريكشا"], "Ambulance": ["ایمبولینس", "سيارة إسعاف"], "Fire truck": ["آگ بجھانے والی گاڑی", "سيارة إطفاء"], "Storm": ["طوفان", "عاصفة"], "Hail": ["اولے", "برد"], "Hot weather": ["گرمی", "حار"], "Cold weather": ["سردی", "بارد"], "Proud": ["فخر", "فخور"], "Shy": ["شرمیلا", "خجول"], "Sick": ["بیمار", "مريض"], "Tired": ["تھکا ہوا", "متعب"], "Share": ["بانٹیں", "شارك"], "Help others": ["دوسروں کی مدد کریں", "ساعد الآخرين"], "Listen": ["غور سے سنیں", "استمع"], "Tidy up": ["صفائی کریں", "رتب"], "Wear helmet": ["ہیلمٹ پہنیں", "البس الخوذة"], "Do not run": ["نہ دوڑیں", "لا تركض"], "Stay with parents": ["والدین کے ساتھ رہیں", "ابق مع والديك"], "Safe crossing": ["احتیاط سے سڑک پار کریں", "اعبر بأمان"], "Fast": ["تیز", "سريع"], "Slow": ["آہستہ", "بطيء"], "Open": ["کھلا", "مفتوح"], "Closed": ["بند", "مغلق"]});
const COUNT_WORDS = { ur: ["ایک", "دو", "تین", "چار", "پانچ", "چھ", "سات", "آٹھ", "نو", "دس", "گیارہ", "بارہ", "تیرہ", "چودہ", "پندرہ", "سولہ", "سترہ", "اٹھارہ", "انیس", "بیس"], ar: ["واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون"] };
const LOCAL_SOUNDS = {"Cat": ["میاؤں", "مواء"], "Dog": ["بھون بھون", "نباح"], "Lion": ["دھاڑ", "زئير"], "Elephant": ["چنگھاڑ", "صوت الفيل"]};
Object.assign(LOCAL_SOUNDS, {"Horse": ["ہنہناہٹ", "صهيل"], "Cow": ["موں موں", "خوار"], "Monkey": ["چیں چیں", "صوت القرد"], "Rabbit": ["چھلانگ", "قفز"]});
/*EXTRA2_SOUNDS*/ Object.assign(LOCAL_SOUNDS, {"Bear": ["غرغراہٹ", "زئير"], "Tiger": ["دھاڑ", "زئير"], "Owl": ["ہو ہو", "نعيق"], "Frog": ["ٹر ٹر", "نقيق"], "Duck": ["قیں قیں", "بطبط"], "Goat": ["مے مے", "ثغاء"], "Sheep": ["بے بے", "ثغاء"]});
const LETTER_NAMES = {
  urdu: {"Alif": "الف", "Bay": "بے", "Pay": "پے", "Tay": "تے", "Ttay": "ٹے", "Say": "ثے", "Jeem": "جیم", "Chay": "چے", "Hay": "حے", "Khay": "خے", "Daal": "دال", "Ddaal": "ڈال", "Zaal": "ذال", "Ray": "رے", "Rray": "ڑے", "Zay": "زے", "Zhay": "ژے", "Seen": "سین", "Sheen": "شین", "Suaad": "صاد", "Zuaad": "ضاد", "Toay": "طوئے", "Zoay": "ظوئے", "Ain": "عین", "Ghain": "غین", "Fay": "فے", "Qaaf": "قاف", "Kaaf": "کاف", "Gaaf": "گاف", "Laam": "لام", "Meem": "میم", "Noon": "نون", "Wao": "واؤ", "Choti Hay": "چھوٹی ہے", "Do Chashmi Hay": "دو چشمی ہے", "Hamza": "ہمزہ", "Choti Yay": "چھوٹی یے", "Bari Yay": "بڑی یے"},
  arabic: {"Alif": "ألف", "Ba": "باء", "Ta": "تاء", "Tha": "ثاء", "Jeem": "جيم", "Ha": "حاء", "Kha": "خاء", "Dal": "دال", "Dhal": "ذال", "Ra": "راء", "Zay": "زاي", "Seen": "سين", "Sheen": "شين", "Sad": "صاد", "Dad": "ضاد", "Ta2": "طاء", "Za": "ظاء", "Ain": "عين", "Ghain": "غين", "Fa": "فاء", "Qaf": "قاف", "Kaf": "كاف", "Lam": "لام", "Meem": "ميم", "Noon": "نون", "Ha2": "هاء", "Waw": "واو", "Ya": "ياء", "Hamza": "همزة"}
};
// Urdu/Arabic counting numerals in their own digit forms
// (Urdu ۰۱۲۳۴۵۶۷۸۹, Arabic ٠١٢٣٤٥٦٧٨٩). The logical string keeps
// tens before units (10 -> ۱۰ / ١٠); <bdi> isolation in tiles and
// direction:"ltr" on the tracing canvas keep that order on screen
// inside RTL pages, so 10 never renders as 01.
function localizedNumeral(value, lang) {
  const digits = lang === "ur" ? "۰۱۲۳۴۵۶۷۸۹" :
    lang === "ar" ? "٠١٢٣٤٥٦٧٨٩" : "0123456789";
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}
function localizedName(category, name, lang) {
  if (lang === "en" || category === "abc") return name;
  if (category === "counting") return COUNT_WORDS[lang][Number(name) - 1] || name;
  if (category === "urdu" || category === "arabic") return LETTER_NAMES[category][name] || name;
  const entry = LOCAL_NAMES[name];
  return entry ? entry[lang === "ur" ? 0 : 1] : name;
}


// Picture art lives in art.js (64 KB of SVG tiles) and is NOT part
// of the first download (PageSpeed unused-JS fix, 2026-12-22).
// ensureArt() fetches art.min.js on the first category/game press;
// after that the service worker serves it from cache offline. Until
// it arrives, tiles show a simple letter placeholder, never blank.
let artLoad = null;
function ensureArt() {
  if (window.FirstStepArt) return Promise.resolve(true);
  if (artLoad) return artLoad;
  artLoad = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "art.min.js?v=65";
    script.onload = () => resolve(!!window.FirstStepArt);
    script.onerror = () => { artLoad = null; resolve(false); };
    document.head.appendChild(script);
  });
  return artLoad;
}
function svgPicture(category, name, pic) {
  if (window.FirstStepArt) return window.FirstStepArt.svgPicture(category, name, pic);
  const letter = String(pic || name || "?").charAt(0).toUpperCase();
  return '<svg viewBox="0 0 100 100" role="img" aria-label="' + name +
    '" focusable="false"><circle cx="50" cy="50" r="37" fill="#ddd6fe"/>' +
    '<text x="50" y="66" text-anchor="middle" font-size="44" ' +
    'font-weight="900" fill="#7c3aed">' + letter + "</text></svg>";
}

const praiseWords = {
  en: ["Well done!", "Great job!", "Super!", "Wonderful!", "You did it!"],
  ur: ["شاباش!", "بہت خوب!", "زبردست!", "واہ!", "تم نے کر دکھایا!"],
  ar: ["أحسنت!", "رائع!", "ممتاز!", "جميل!", "لقد فعلتها!"]
};
let praiseIndex = 0;
let lastPraiseIndex = null;
function renderPraise() {
  if (lastPraiseIndex === null) return;
  const words = praiseWords[uiLang()] || praiseWords.en;
  const word = words[lastPraiseIndex % words.length];
  const html = '<span class="star" aria-hidden="true">★</span> ' + word +
    ' <span class="star" aria-hidden="true">★</span>';
  $("praise").innerHTML = html;
  const popupPraise = $("popupPraise");
  if (popupPraise) popupPraise.innerHTML = html;
}
function celebrate(tile) {
  document.querySelectorAll(".tile.active").forEach((t) => {
    t.classList.remove("active"); t.removeAttribute("aria-pressed");
  });
  tile.classList.add("active");
  tile.setAttribute("aria-pressed", "true");
  if (!REDUCED_MOTION) {
    tile.classList.remove("bounce");
    void tile.offsetWidth; // restart the gentle bounce animation
    tile.classList.add("bounce");
  }
  lastPraiseIndex = praiseIndex++;
  renderPraise();
}


// UI language: whole interface follows selected language (Urdu/Arabic RTL).
// Selected language + age mode persist in localStorage until user changes.
const UI_STRINGS = {
 en:{dir:"ltr",heading:"Tap, click and learn!",
  intro:"Big happy pictures for little learners. Touch, mouse click and keyboard all work. After first load it can play offline.",
  language:"Language",age:"Age",years:"years",close:"Close",installBtn:"Install app",voiceNote:"Note: this phone has no voice installed for this language, so it cannot speak yet. Install the voice in phone text-to-speech settings.",
  groups:{identification:"Identification — Things",learning:"Learning",habitsSafety:"Habits & Safety",goodHabits:"Good Habits",staySafe:"Stay Safe",animalsNature:"Animals & Nature",foodGroup:"Food to Eat",bodyFamily:"Body & Family",homeThings:"Home & Things",coloursShapes:"Colours & Shapes",timeFeelings:"Day, Night & Feelings",wordsNumbers:"Words & Numbers",lettersGroup:"Letters"},catsLabel:"Groups",cats:{animals:"Animals",fruits:"Fruits",vegetables:"Vegetables",food:"Food",colours:"Colours",shapes:"Shapes",body:"Body",family:"Family",home:"Home",clothes:"Clothes",transport:"Transport",weather:"Weather",dayNight:"Day Night",feelings:"Feelings",habits:"Habits",safety:"Safety",opposites:"Opposites",counting:"Counting",abc:"ABC",urdu:"Urdu",arabic:"Arabic"},
  match:{title:"Matching game",prompt:"Find the same picture!",next:"Next",tryAgain:"Try again, you can do it!"},diff:{title:"Find the different one",prompt:"Three are the same. Tap the different picture!",next:"Next",tryAgain:"Try again, you can do it!"},trace:{title:"Trace the letter or number",prompt:"Draw over the dotted letter or number with your finger!",clear:"Clear",next:"Next",letters:"Letters",numbers:"Numbers"},colour:{title:"Colouring",prompt:"Pick a colour, then tap a part of the picture!",clear:"Clear",next:"Next picture"},memory:{title:"Memory game",prompt:"Tap two cards. Find the same pair!",next:"New game",tryAgain:"Try again, you can do it!"},puzzle:{title:"Puzzle",prompt:"Tap the shapes in this order:",next:"New puzzle",tryAgain:"Try again, you can do it!"},rhymes:{title:"Rhymes",listen:"Listen",next:"Next rhyme"},stories:{title:"Moral stories",listen:"Listen",next:"Next story",moral:"Lesson: "},parent:{title:"For parents",trust:"No ads \u00b7 No purchases \u00b7 No account needed \u00b7 Opened pictures and sounds play offline",update:"Update ready. Tap to update.",privacy:"Privacy and child safety",text:"Save a backup file and keep it in your Google Drive.",exportBtn:"Save backup file for Google Drive",importBtn:"Restore backup file",exported:"Backup file saved. Keep it in your Google Drive.",restored:"Backup restored.",badFile:"That file is not a FirstStep96 backup."}},
 ur:{dir:"rtl",heading:"دباؤ، کلک کرو اور سیکھو!",
  intro:"چھوٹے بچوں کے لیے بڑی خوش تصاویر۔ چھونا، ماؤس کلک اور کی بورڈ سب چلتے ہیں۔ پہلی بار کھلنے کے بعد آف لائن بھی چلے گا۔",
  language:"زبان",age:"عمر",years:"سال",close:"بند کریں",installBtn:"ایپ لگائیں",voiceNote:"نوٹ: اس فون میں اس زبان کی آواز نہیں ہے، اس لیے ابھی نہیں بول سکتا۔ فون کی ٹیکسٹ ٹو اسپیچ ترتیبات میں آواز لگائیں۔",
  groups:{identification:"پہچان — چیزیں",learning:"سیکھنا",habitsSafety:"عادات اور حفاظت",goodHabits:"اچھی عادات",staySafe:"محفوظ رہو",animalsNature:"جانور اور قدرت",foodGroup:"کھانے کی چیزیں",bodyFamily:"جسم اور خاندان",homeThings:"گھر اور چیزیں",coloursShapes:"رنگ اور شکلیں",timeFeelings:"دن، رات اور احساسات",wordsNumbers:"الفاظ اور گنتی",lettersGroup:"حروف"},catsLabel:"گروپ",cats:{animals:"جانور",fruits:"پھل",vegetables:"سبزیاں",food:"کھانا",colours:"رنگ",shapes:"شکلیں",body:"جسم",family:"خاندان",home:"گھر",clothes:"کپڑے",transport:"سواریاں",weather:"موسم",dayNight:"دن رات",feelings:"احساسات",habits:"عادات",safety:"حفاظت",opposites:"الٹ الفاظ",counting:"گنتی",abc:"انگریزی حروف",urdu:"اردو حروف",arabic:"عربی حروف"},
  match:{title:"ملانے والا کھیل",prompt:"وہی تصویر تلاش کرو!",next:"اگلا",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},diff:{title:"الگ تصویر تلاش کرو",prompt:"تین ایک جیسی ہیں۔ الگ تصویر دباؤ!",next:"اگلا",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},trace:{title:"حرف یا عدد پر لکیر پھیرو",prompt:"نقطوں والے حرف یا عدد پر انگلی سے لکیر پھیرو!",clear:"صاف کرو",next:"اگلا",letters:"حروف",numbers:"اعداد"},colour:{title:"رنگ بھرو",prompt:"رنگ چنو، پھر تصویر کے حصے کو دباؤ!",clear:"صاف کرو",next:"اگلی تصویر"},memory:{title:"یاد والا کھیل",prompt:"دو کارڈ دباؤ۔ ایک جیسا جوڑا تلاش کرو!",next:"نیا کھیل",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},puzzle:{title:"پہیلی",prompt:"شکلیں اس ترتیب سے دباؤ:",next:"نئی پہیلی",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},rhymes:{title:"نظمیں",listen:"سنو",next:"اگلی نظم"},stories:{title:"اخلاقی کہانیاں",listen:"سنو",next:"اگلی کہانی",moral:"سبق: "},parent:{title:"والدین کے لیے",trust:"کوئی اشتہار نہیں \u00b7 کوئی خریداری نہیں \u00b7 اکاؤنٹ کی ضرورت نہیں \u00b7 کھلی ہوئی تصویریں اور آوازیں آف لائن چلیں گی",update:"اپڈیٹ تیار ہے۔ اپڈیٹ کے لیے دبائیں۔",privacy:"پرائیویسی اور بچوں کی حفاظت",text:"بیک اپ فائل محفوظ کر کے اپنی گوگل ڈرائیو میں رکھیں۔",exportBtn:"گوگل ڈرائیو کے لیے بیک اپ فائل محفوظ کریں",importBtn:"بیک اپ فائل واپس لائیں",exported:"بیک اپ فائل محفوظ ہو گئی۔ اسے اپنی گوگل ڈرائیو میں رکھیں۔",restored:"بیک اپ واپس آ گیا۔",badFile:"یہ فائل FirstStep96 کا بیک اپ نہیں ہے۔"}},
 ar:{dir:"rtl",heading:"المس وانقر وتعلّم!",
  intro:"صور كبيرة سعيدة للمتعلمين الصغار. اللمس ونقر الفأرة ولوحة المفاتيح كلها تعمل. بعد أول تحميل يعمل دون إنترنت.",
  language:"اللغة",age:"العمر",years:"سنوات",close:"إغلاق",installBtn:"تثبيت التطبيق",voiceNote:"ملاحظة: لا يوجد صوت لهذه اللغة في هذا الهاتف، لذلك لا يستطيع النطق بعد. ثبّت الصوت من إعدادات تحويل النص إلى كلام في الهاتف.",
  groups:{identification:"التعرّف — الأشياء",learning:"التعلّم",habitsSafety:"العادات والسلامة",goodHabits:"العادات الحسنة",staySafe:"ابقَ آمناً",animalsNature:"الحيوانات والطبيعة",foodGroup:"الطعام",bodyFamily:"الجسم والعائلة",homeThings:"البيت والأشياء",coloursShapes:"الألوان والأشكال",timeFeelings:"النهار والليل والمشاعر",wordsNumbers:"الكلمات والعدّ",lettersGroup:"الحروف"},catsLabel:"المجموعات",cats:{animals:"الحيوانات",fruits:"الفواكه",vegetables:"الخضروات",food:"الطعام",colours:"الألوان",shapes:"الأشكال",body:"الجسم",family:"العائلة",home:"البيت",clothes:"الملابس",transport:"المواصلات",weather:"الطقس",dayNight:"النهار والليل",feelings:"المشاعر",habits:"العادات",safety:"السلامة",opposites:"الأضداد",counting:"العد",abc:"الحروف الإنجليزية",urdu:"الحروف الأردية",arabic:"الحروف العربية"},
  match:{title:"لعبة المطابقة",prompt:"ابحث عن الصورة نفسها!",next:"التالي",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},diff:{title:"ابحث عن المختلفة",prompt:"ثلاث صور متشابهة. المس الصورة المختلفة!",next:"التالي",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},trace:{title:"تتبّع الحرف أو العدد",prompt:"ارسم فوق الحرف أو العدد المنقّط بإصبعك!",clear:"امسح",next:"التالي",letters:"الحروف",numbers:"الأعداد"},colour:{title:"التلوين",prompt:"اختر لوناً ثم المس جزءاً من الصورة!",clear:"امسح",next:"الصورة التالية"},memory:{title:"لعبة الذاكرة",prompt:"المس بطاقتين. ابحث عن الزوج نفسه!",next:"لعبة جديدة",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},puzzle:{title:"الأحجية",prompt:"المس الأشكال بهذا الترتيب:",next:"أحجية جديدة",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},rhymes:{title:"الأناشيد",listen:"استمع",next:"النشيد التالي"},stories:{title:"قصص أخلاقية",listen:"استمع",next:"القصة التالية",moral:"العبرة: "},parent:{title:"للأهل",trust:"لا إعلانات \u00b7 لا مشتريات \u00b7 لا حاجة لحساب \u00b7 الصور والأصوات المفتوحة تعمل دون إنترنت",update:"التحديث جاهز. اضغط للتحديث.",privacy:"الخصوصية وسلامة الأطفال",text:"احفظ ملف نسخة احتياطية وضعه في Google Drive الخاص بك.",exportBtn:"احفظ ملف النسخة الاحتياطية لـ Google Drive",importBtn:"استعد ملف النسخة الاحتياطية",exported:"حُفظ ملف النسخة الاحتياطية. ضعه في Google Drive الخاص بك.",restored:"استُعيدت النسخة الاحتياطية.",badFile:"هذا الملف ليس نسخة احتياطية من FirstStep96."}}
};
function uiLang() { return privacy.language($("language").value) || "en"; }
function syncChoiceButtons() {
  const t = UI_STRINGS[uiLang()];
  document.querySelectorAll(".age-btn").forEach((b) => {
    const on = b.dataset.age === $("ageMode").value;
    b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    b.textContent = b.dataset.age + " " + t.years; });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === $("language").value;
    b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
}
function applyLanguage() {
  const lang = uiLang(); const t = UI_STRINGS[lang];
  document.documentElement.lang = lang === "ur" ? "ur" : lang === "ar" ? "ar" : "en";
  document.documentElement.dir = t.dir;
  const SEO_TITLES = {
    en: "First Step Learning – Free Learning App for Kids Ages 2 to 5 | Urdu, English, Arabic",
    ur: "First Step Learning – بچوں کے لیے مفت تعلیمی ایپ | اردو، انگریزی، عربی",
    ar: "First Step Learning – تطبيق تعليمي مجاني للأطفال | العربية والأردية والإنجليزية"
  };
  document.title = SEO_TITLES[lang] || SEO_TITLES.en;
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set("mainHeading", t.heading); set("introText", t.intro);
  set("languageLabel", t.language); set("ageLabel", t.age);
  set("installBtn", t.installBtn);
  if (t.match) { set("matchingTitle", t.match.title); set("matchingPrompt", t.match.prompt); set("matchingNext", t.match.next); } if (t.diff) { set("differentTitle", t.diff.title); set("differentPrompt", t.diff.prompt); set("differentNext", t.diff.next); } if (t.trace) { set("tracingTitle", t.trace.title); set("tracingPrompt", t.trace.prompt); set("tracingClear", t.trace.clear); set("tracingNext", t.trace.next); }
  if (t.colour) { set("colouringTitle", t.colour.title); set("colouringPrompt", t.colour.prompt); set("colouringClear", t.colour.clear); set("colouringNext", t.colour.next); }
  if (t.memory) { set("memoryTitle", t.memory.title); set("memoryPrompt", t.memory.prompt); set("memoryNext", t.memory.next); }
  if (t.puzzle) { set("puzzleTitle", t.puzzle.title); set("puzzlePrompt", t.puzzle.prompt); set("puzzleNext", t.puzzle.next); }
  if (t.rhymes) { set("rhymesTitle", t.rhymes.title); set("rhymeListen", t.rhymes.listen); set("rhymeNext", t.rhymes.next); }
  if (t.stories) { set("storiesTitle", t.stories.title); set("storyListen", t.stories.listen); set("storyNext", t.stories.next); }
  if (t.parent) { set("parentTitle", t.parent.title); set("parentTrust", t.parent.trust || ""); set("grownupText", t.parent.text); set("backupExport", t.parent.exportBtn); set("backupImportBtn", t.parent.importBtn); set("privacyLink", t.parent.privacy || "Privacy and child safety"); }
  document.querySelectorAll("#ageMode option").forEach((o) => {
    o.textContent = o.value; });
  document.querySelectorAll("#categories [data-group-title]").forEach((h) => {
    h.textContent = t.groups[h.dataset.groupTitle] || h.dataset.groupTitle; });
  document.querySelectorAll("#categories [data-subgroup-title]").forEach((h) => {
    h.textContent = t.groups[h.dataset.subgroupTitle] || h.dataset.subgroupTitle; });
  document.querySelectorAll("#categories [data-cat-title]").forEach((h) => {
    h.textContent = t.cats[h.dataset.catTitle] || h.dataset.catTitle; });
  document.querySelectorAll("#categories [data-group-explain]").forEach((b) => {
    b.textContent = "🔊";
    b.setAttribute("aria-label", t.groups[b.dataset.groupExplain] || b.dataset.groupExplain); });
  document.querySelectorAll("#categories [data-subgroup-explain]").forEach((b) => {
    b.textContent = "🔊";
    b.setAttribute("aria-label", t.groups[b.dataset.subgroupExplain] || b.dataset.subgroupExplain); });
  $("categories").setAttribute("aria-label", t.catsLabel);
  const popupClose = $("popupClose");
  if (popupClose) popupClose.setAttribute("aria-label", t.close);
  syncChoiceButtons();
  renderPraise();
}
function restoreSettings() {
  try {
    const urlLang = new URLSearchParams(location.search).get("lang");
    const lang = privacy.language(urlLang) ? urlLang : localStorage.getItem("firststep96-lang");
    if (privacy.language(lang)) $("language").value = lang;
    let age = localStorage.getItem("firststep96-age");
    if (age === "1-2") age = "2-3";
    if (age === "3-4" || age === "4-5") age = "3-5";
    if (age && ["2-3", "3-5"].includes(age)) $("ageMode").value = age;
  } catch (e) { /* storage unavailable: English first-time default */ }
}
function saveSettings() {
  try {
    localStorage.setItem("firststep96-lang", uiLang());
    localStorage.setItem("firststep96-age", privacy.age($("ageMode").value)||"2-3");
  } catch (e) { /* ignore */ }
}

let phoneVoices = [];
function loadVoices() {
  if (!("speechSynthesis" in window) || !speechSynthesis.getVoices) return;
  phoneVoices = speechSynthesis.getVoices() || [];
  updateVoiceNote();
}
function pickVoice(lang) { return privacy.localVoice(phoneVoices,langs[lang]); }
function updateVoiceNote() {
  const note = $("voiceNote");
  if (!note) return;
  // Recorded name audio downloads on item tap only, so no voice
  // note is shown and nothing is fetched here.
  note.textContent = ""; note.hidden = true;
}
function speakText(text, lang) {
  // One voice at a time: phone TTS never talks over a recorded clip.
  if (currentAudio) currentAudio.pause();
  if (!("speechSynthesis" in window)) return;
  loadVoices();
  const voice = pickVoice(lang);
  if (!voice) { const note=$("voiceNote");if(note){note.hidden=false;note.textContent=UI_STRINGS[lang].voiceNote;} return; }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langs[lang];
  utterance.voice = voice;
  utterance.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
// Recorded name audio, click-only: tapping an item downloads only
// that one clip (packs/audio/<lang>/<key>.js, an embedded Opus data
// URI so text-only pushes work), then the service worker cache keeps
// it for offline play. Phone TTS is fallback only.
const audioClipLoads = {};
let speakSeq = 0;
let currentAudio = null;
// Single stop point for every navigation change (category, subgroup,
// language, age, Next/Listen change, popup close, page hidden):
// invalidates any clip still downloading and any delayed TTS retry,
// pauses the recorded clip and cancels phone TTS, so two voices can
// never overlap and nothing starts after the child has moved on.
function stopAudio() {
  speakSeq++;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if (window.speechSynthesis) speechSynthesis.cancel();
}
function audioKey(category, name) {
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug(category) + "-" + slug(name);
}
function loadAudioClip(key, lang) {
  if(!privacy.language(lang)||!privacy.assetKey(key))return Promise.resolve(null);
  const id = lang + "/" + key;
  const clips = window.FIRSTSTEP_AUDIO_CLIPS || {};
  if (privacy.audioData(clips[id])) return Promise.resolve(privacy.audioData(clips[id]));
  if (audioClipLoads[id]) return audioClipLoads[id];
  audioClipLoads[id] = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "packs/audio/" + lang + "/" + key + ".js?v=65";
    script.onload = () => resolve(privacy.audioData((window.FIRSTSTEP_AUDIO_CLIPS || {})[id]) || null);
    script.onerror = () => { delete audioClipLoads[id]; script.remove(); resolve(null); };
    document.head.appendChild(script);
  });
  return audioClipLoads[id];
}
async function playRecorded(category, name, lang, seq) {
  return playAudioKey(audioKey(category, name), lang, seq);
}
async function playAudioKey(key, lang, seq) {
  const clip = await loadAudioClip(key, lang);
  if (seq !== undefined && seq !== speakSeq) return false;
  // The audio/ file fallback only exists in the local/Android bundle
  // (file:), never on the website, so do not request it over http(s).
  const src = clip ||
    (location.protocol === "file:" ? "audio/" + lang + "/" + key + ".opus" : "");
  if (!src) return false;
  return new Promise((resolve) => {
    try {
      if (currentAudio) { currentAudio.pause(); }
      if (window.speechSynthesis) speechSynthesis.cancel();
      const clipAudio = new Audio(src);
      currentAudio = clipAudio;
      clipAudio.onended = () => {
        if (currentAudio === clipAudio) currentAudio = null;
        resolve(true);
      };
      clipAudio.onerror = () => resolve(false);
      const p = clipAudio.play();
      if (p && p.catch) p.catch(() => resolve(false));
      setTimeout(() => resolve(true), 9000);
    } catch (e) { resolve(false); }
  });
}
function speakItem(category, name, sound) {
  if(!categoryAllowed(category))return;
  // Sultan lock: click speaks ONLY the localized name. No animal sound
  // (no Meow/Woof/Roar), no praise spoken, no English fallback pretending.
  const selected = $("language").value;
  const lang = category === "abc" ? "en" : category === "urdu" ? "ur" :
    category === "arabic" ? "ar" : selected;
  const local = localizedName(category, name, lang);
  $("spoken").textContent = local;
  const seq = ++speakSeq;
  // Recorded pack first (attached offline), phone TTS only as fallback.
  playRecorded(category, name, lang, seq).then((played) => {
    if (played || seq !== speakSeq) return;
    speakWithPhoneVoice(category, name, lang, local, seq);
  });
}
function speakWithPhoneVoice(category, name, lang, local, seq) {
  loadVoices();
  if (!pickVoice(lang)) {
    // Voices may still be loading (voiceschanged). Retry once, then show
    // the note and stay silent instead of speaking English.
    setTimeout(() => {
      if (seq !== undefined && seq !== speakSeq) return; // moved on: stay silent
      loadVoices();
      if (pickVoice(lang)) { speakText(local, lang); return; }
      updateVoiceNote();
      const note = $("voiceNote");
      if (note) {
        note.hidden = false;
        note.textContent = UI_STRINGS[lang].voiceNote;
      }
    }, 700);
    return;
  }
  speakText(local, lang);
}
if ("speechSynthesis" in window && speechSynthesis.addEventListener) {
  speechSynthesis.addEventListener("voiceschanged", loadVoices);
}

const PHOTO_CATS = new Set(["animals","fruits","vegetables","food",
  "colours","shapes","body","family","home","clothes","transport",
  "weather","dayNight","feelings","habits","safety","opposites",
  "counting","abc","urdu","arabic"]);
const photoLoads = {};
function photoSlug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function photoFile(category, name) {
  return photoSlug(category) + "-" + photoSlug(name) + ".webp";
}
function photoSrc(category, name) {
  if (!PHOTO_CATS.has(category)) return "";
  const file = photoFile(category, name);
  const data = window.FIRSTSTEP_PHOTO_DATA || {};
  // Downloaded pack file first. The bundled photos/ file only exists
  // in the local/Android bundle (file:), never on the website.
  return privacy.photoData(data[file]) ||
    (location.protocol === "file:" ? "photos/" + file : "");
}
function loadPhoto(category, name) {
  // Download only this one photo, first time it is needed; the
  // service worker caches the pack file for offline play after that.
  if (!PHOTO_CATS.has(category) || location.protocol === "file:")
    return Promise.resolve(photoSrc(category, name));
  const file = photoFile(category, name);
  const data = window.FIRSTSTEP_PHOTO_DATA || {};
  if (privacy.photoData(data[file])) return Promise.resolve(privacy.photoData(data[file]));
  if (photoLoads[file]) return photoLoads[file];
  photoLoads[file] = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "packs/photos/" + file.replace(/\.webp$/, ".js") + "?v=65";
    script.onload = () => resolve(privacy.photoData((window.FIRSTSTEP_PHOTO_DATA || {})[file]));
    script.onerror = () => { delete photoLoads[file]; script.remove(); resolve(""); };
    document.head.appendChild(script);
  });
  return photoLoads[file];
}
function photoPicture(category, name, priority) {
  const src = photoSrc(category, name);
  if (!src) return "";
  const alt = localizedName(category, name, $("language").value);
  // LCP: only the first visible picture (popup / first tile) loads
  // eager with high priority; every other picture stays lazy and
  // click-only packs are never precached.
  const load = priority ?
    '" loading="eager" fetchpriority="high" decoding="async">' :
    '" loading="lazy" decoding="async">';
  return '<img class="photo" src="' + src + '" alt="' + alt +
    '" width="256" height="256' + load;
}
// One picture path for tiles, match cards and the popup: a broken
// or missing illustration always falls back to the existing SVG art
// (never a broken-image icon), including pictures swapped in later
// by lazyPhotoInto, which previously had no error handler.
function setPicture(el, category, name, pic, label, priority) {
  el.innerHTML = photoPicture(category, name, priority) ||
    svgPicture(category, name, pic);
  const appendLabel = () => {
    if (label === undefined || label === null) return;
    if (typeof label === "function" || typeof label === "string") {
      const span = document.createElement("span");
      if (typeof label === "function") label(span);
      else span.textContent = label;
      el.appendChild(span);
    } else el.appendChild(label);
  };
  appendLabel();
  const img = el.querySelector("img.photo");
  if (img) img.addEventListener("error", () => {
    el.innerHTML = svgPicture(category, name, pic);
    const svg = el.querySelector("svg");
    if (svg) svg.classList.add("photo-fallback");
    appendLabel();
  });
}
function lazyPhotoInto(el, category, name, pic, labelText) {
  // Card shows its SVG instantly; the real photo swaps in when its
  // own pack file arrives. Nothing else is downloaded.
  if (photoSrc(category, name) || !PHOTO_CATS.has(category)) return;
  loadPhoto(category, name).then((src) => {
    if (!src) return;
    setPicture(el, category, name, pic, labelText);
  });
}

// Why each group exists, spoken when its heading button is pressed (Sultan).
const GROUP_EXPLAIN = {"identification": {"en": "This group helps you recognise things. Tap a picture to hear its name.", "ur": "یہ گروپ چیزوں کی پہچان کے لیے ہے۔ تصویر دباؤ اور اس کا نام سنو۔", "ar": "هذه المجموعة تساعدك على التعرّف على الأشياء. المس الصورة واسمع اسمها."}, "animalsNature": {"en": "These are animals and nature. Tap a picture to hear its name.", "ur": "یہ جانور اور قدرت کی چیزیں ہیں۔ تصویر دباؤ اور نام سنو۔", "ar": "هذه حيوانات وأشياء من الطبيعة. المس الصورة واسمع اسمها."}, "foodGroup": {"en": "This is food we eat. Tap a picture to hear its name.", "ur": "یہ کھانے کی چیزیں ہیں۔ تصویر دباؤ اور نام سنو۔", "ar": "هذا طعام نأكله. المس الصورة واسمع اسمه."}, "bodyFamily": {"en": "These are body parts and family. Tap a picture to hear its name.", "ur": "یہ جسم کے حصے اور خاندان کے لوگ ہیں۔ تصویر دباؤ اور نام سنو۔", "ar": "هذه أجزاء الجسم وأفراد العائلة. المس الصورة واسمع الاسم."}, "homeThings": {"en": "These are things at home and things we use. Tap a picture to hear its name.", "ur": "یہ گھر کی اور استعمال کی چیزیں ہیں۔ تصویر دباؤ اور نام سنو۔", "ar": "هذه أشياء في البيت وأشياء نستخدمها. المس الصورة واسمع اسمها."}, "coloursShapes": {"en": "These are colours and shapes. Tap one to hear its name.", "ur": "یہ رنگ اور شکلیں ہیں۔ ایک دباؤ اور اس کا نام سنو۔", "ar": "هذه ألوان وأشكال. المس واحداً واسمع اسمه."}, "learning": {"en": "This group helps you learn new words, letters and counting.", "ur": "یہ گروپ نئے الفاظ، حروف اور گنتی سیکھنے کے لیے ہے۔", "ar": "هذه المجموعة تساعدك على تعلّم كلمات وحروف وعدّ جديد."}, "timeFeelings": {"en": "These are day, night and feelings. Tap one to hear its name.", "ur": "یہ دن، رات اور احساسات ہیں۔ ایک دباؤ اور نام سنو۔", "ar": "هذه النهار والليل والمشاعر. المس واحداً واسمع اسمه."}, "wordsNumbers": {"en": "These are opposite words and counting. Tap one to hear it.", "ur": "یہ الٹ الفاظ اور گنتی ہے۔ ایک دباؤ اور سنو۔", "ar": "هذه كلمات الأضداد والعدّ. المس واحداً واسمعه."}, "lettersGroup": {"en": "These are letters. Tap a letter to hear its name.", "ur": "یہ حروف ہیں۔ ایک حرف دباؤ اور اس کا نام سنو۔", "ar": "هذه حروف. المس حرفاً واسمع اسمه."}, "habitsSafety": {"en": "This group teaches good habits and how to stay safe.", "ur": "یہ گروپ اچھی عادات اور محفوظ رہنا سکھاتا ہے۔", "ar": "هذه المجموعة تعلّم العادات الحسنة وكيف تبقى آمناً."}, "goodHabits": {"en": "These are good habits for every day. Tap one to hear it.", "ur": "یہ روز کی اچھی عادات ہیں۔ ایک دباؤ اور سنو۔", "ar": "هذه عادات حسنة لكل يوم. المس واحدة واسمعها."}, "staySafe": {"en": "These keep you safe. Tap one to hear it.", "ur": "یہ تمہیں محفوظ رکھتی ہیں۔ ایک دباؤ اور سنو۔", "ar": "هذه تحافظ على سلامتك. المس واحدة واسمعها."}};
function groupAudioKey(id) {
  return "group-" + id.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function speakGroup(id) {
  const lang = uiLang();
  const text = (GROUP_EXPLAIN[id] && GROUP_EXPLAIN[id][lang]) || "";
  if (!text) return;
  $("spoken").textContent = text;
  const seq = ++speakSeq;
  // Recorded explanation first, phone TTS only as honest fallback:
  // never speak English pretending it is Urdu/Arabic.
  playAudioKey(groupAudioKey(id), lang, seq).then((played) => {
    if (played || seq !== speakSeq) return;
    speakWithPhoneVoice("group", id, lang, text, seq);
  });
}
// Each main group in its own separate box (Sultan, photo structure):
// group box > subgroup pill > bright category buttons > cards inside
// that same group box. Age 2-3 sees only the Identification box;
// age 3-5 sees all three boxes.
const CATEGORY_GROUPS = [
  { id: "identification", cats: ["animals","fruits","vegetables","food","colours","shapes","body","family","home","clothes","transport","weather"], subgroups: [
    { id: "animalsNature", cats: ["animals","weather"] },
    { id: "foodGroup", cats: ["fruits","vegetables","food"] },
    { id: "bodyFamily", cats: ["body","family"] },
    { id: "homeThings", cats: ["home","clothes","transport"] },
    { id: "coloursShapes", cats: ["colours","shapes"] }
  ] },
  { id: "learning", cats: ["dayNight","feelings","opposites","counting","abc","urdu","arabic"], subgroups: [
    { id: "timeFeelings", cats: ["dayNight","feelings"] },
    { id: "wordsNumbers", cats: ["opposites","counting"] },
    { id: "lettersGroup", cats: ["abc","urdu","arabic"] }
  ] },
  { id: "habitsSafety", cats: ["habits","safety"], subgroups: [
    { id: "goodHabits", cats: ["habits"] },
    { id: "staySafe", cats: ["safety"] }
  ] }
];
// Real age filtering: changing age changes categories and item counts.
const AGE_PLAN = {
 "2-3": { cats: CATEGORY_GROUPS[0].cats.slice(), limit:12 },
 "3-5": { cats:null, limit:999, counting:20 }
};
function agePlan() { return AGE_PLAN[privacy.age($("ageMode").value)||"2-3"]; }
function categoryAllowed(category){return privacy.categoryAllowed(privacy.age($("ageMode").value)||"2-3",category);}
function ageItems(category) {
  if(!categoryAllowed(category))return [];
  const plan = agePlan();
  const items = data[category] || [];
  const limit = category === "counting" && plan.counting ? plan.counting : plan.limit;
  return items.slice(0, limit);
}
// Sultan final: every subgroup and every bright category button is
// visible at first glance, age-wise (2-3 identification only, 3-5
// everything), so children see all buttons immediately. Cards open
// only for the pressed category button, underneath it inside its
// group box. Default: no category pressed, no cards. Pressing
// another category switches cards; pressing the same one closes.
let activeCategory = null;
let openSubgroup = null;
const CATEGORY_SUBGROUP = {};
const SUBGROUP_CATS = {};
CATEGORY_GROUPS.forEach((g) => (g.subgroups || []).forEach((sub) => {
  SUBGROUP_CATS[sub.id] = sub.cats;
  sub.cats.forEach((c) => { CATEGORY_SUBGROUP[c] = sub.id; });
}));
const ALL_CATEGORIES = CATEGORY_GROUPS.flatMap((g) => g.cats);
function makeTile(category, name, pic, sound, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tile tile-c" + index;
  button.dataset.itemCategory = category;
  const label = localizedName(category, name,
    category === "urdu" ? "ur" : category === "arabic" ? "ar" : $("language").value);
  button.setAttribute("aria-label", label);
  // Native button + click: works with mouse click, touch tap and keyboard.
  const tileLang = $("language").value;
  const countingNumeral = category === "counting" && tileLang !== "en"
    ? localizedNumeral(name, tileLang) : "";
  const labelText = countingNumeral ? countingNumeral + " " + label :
    label === "Orange colour" ? "Orange" : label;
  const fillLabel = (span) => {
    if (!countingNumeral) { span.textContent = labelText; return; }
    const bdi = document.createElement("bdi");
    bdi.className = "numeral";
    bdi.textContent = countingNumeral;
    span.appendChild(bdi);
    span.appendChild(document.createTextNode(" " + label));
  };
  // First tile of an opened category is its first visible picture.
  setPicture(button, category, name, pic, fillLabel, index === 0);
  lazyPhotoInto(button, category, name, pic, fillLabel);
  button.addEventListener("click", () => {
    if(!categoryAllowed(category))return;
    celebrate(button);
    openPopup(category, name, pic, labelText);
    speakItem(category, name, sound);
  });
  return button;
}
function renderCategoryCards() {
  // Cards only for the pressed category, under its buttons inside the
  // same group box. No category pressed = no cards anywhere.
  document.querySelectorAll("#categories .category-cards-panel").forEach((panel) => {
    const show = !!activeCategory && categoryAllowed(activeCategory) &&
      panel.dataset.cardsForSubgroup === CATEGORY_SUBGROUP[activeCategory];
    panel.innerHTML = "";
    panel.hidden = !show;
    if (!show) return;
    const section = document.createElement("div");
    section.className = "category-cards-section";
    section.dataset.cardsForCategory = activeCategory;
    section.id = "cards-" + activeCategory;
    const title = document.createElement("div");
    title.className = "category-cards-title cat-c" + (CATEGORY_COLOUR[activeCategory] ?? 0);
    title.dataset.catTitle = activeCategory;
    title.textContent = UI_STRINGS[uiLang()].cats[activeCategory] || activeCategory;
    section.appendChild(title);
    const grid = document.createElement("div");
    grid.className = "grid category-cards";
    ageItems(activeCategory).forEach(([name, pic, sound], i) => {
      grid.appendChild(makeTile(activeCategory, name, pic, sound, i));
    });
    section.appendChild(grid);
    panel.appendChild(section);
  });
}
function refreshCategories() {
  // Everything expanded: every visible subgroup panel stays open.
  document.querySelectorAll("#categories .category-subgroup").forEach((sub) => {
    const isOpen = !sub.hidden;
    const isActive = isOpen && sub.dataset.subgroup === openSubgroup;
    sub.classList.toggle("open", isOpen);
    sub.classList.toggle("active", isActive);
    const heading = sub.querySelector("[data-subgroup-toggle]");
    if (heading) {
      heading.classList.toggle("active", isActive);
      heading.setAttribute("aria-expanded", isOpen ? "true" : "false");
      heading.setAttribute("aria-pressed", isActive ? "true" : "false");
      const chevron = heading.querySelector(".accordion-chevron");
      if (chevron) chevron.textContent = "▾";
    }
    const panel = sub.querySelector(".category-subgroup-panel");
    if (panel) panel.hidden = false;
  });
  document.querySelectorAll("#categories .category-item").forEach((item) => {
    const isActive = !item.hidden && item.dataset.category === activeCategory;
    item.classList.toggle("active", isActive);
    const btn = item.querySelector("[data-category-btn]");
    if (btn) {
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.setAttribute("aria-expanded", isActive ? "true" : "false");
    }
  });
  renderCategoryCards();
}
function toggleSubgroup(id) {
  stopAudio();
  // Buttons never hide: pressing a subgroup only colours it and
  // scrolls to it. Cards stay as the pressed category left them.
  openSubgroup = id;
  refreshCategories();
  const section = document.querySelectorAll(
    '#categories .category-subgroup[data-subgroup="' + id + '"]')[0];
  if (section && section.scrollIntoView)
    section.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}
function toggleCategory(category) {
  if(!categoryAllowed(category))return;
  stopAudio();
  // Pressed button: strong colouring + its cards open underneath.
  // Another button switches cards; same button again closes them.
  openSubgroup = CATEGORY_SUBGROUP[category];
  activeCategory = activeCategory === category ? null : category;
  refreshCategories();
  if (activeCategory && !window.FirstStepArt)
    ensureArt().then((ok) => {
      if (ok && activeCategory === category) refreshCategories();
    });
  if (activeCategory) {
    const section = document.getElementById("cards-" + category);
    if (section && section.scrollIntoView)
      section.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }
}
function applyAge() {
  const plan = agePlan();
  const allowed = (cats) => !plan.cats || cats.some((c) => plan.cats.includes(c));
  document.querySelectorAll("#categories .group-box").forEach((box) => {
    const group = CATEGORY_GROUPS.find((g) => g.id === box.dataset.group);
    box.hidden = !group || !allowed(group.cats);
  });
  document.querySelectorAll("#categories .category-subgroup").forEach((sub) => {
    let cats = [];
    CATEGORY_GROUPS.forEach((g) => (g.subgroups || []).forEach((x) => {
      if (x.id === sub.dataset.subgroup) cats = x.cats;
    }));
    sub.hidden = !allowed(cats);
    if (sub.hidden && openSubgroup === sub.dataset.subgroup) openSubgroup = null;
  });
  document.querySelectorAll("#categories .category-item").forEach((item) => {
    item.hidden = !!plan.cats && !plan.cats.includes(item.dataset.category);
  });
  if (activeCategory && plan.cats && !plan.cats.includes(activeCategory))
    activeCategory = null;
  refreshCategories();
  applyMatchingVisibility(); applyDifferentVisibility(); applyTracingVisibility(); applyActivitiesVisibility();
  syncChoiceButtons();
}

// Matching game (Day 1, age 3-5 only): show one photo, tap the same
// picture from 3 choices. Correct = praise star + name audio in the
// selected language; wrong = gentle try-again, no punishment.
// Age 2-3 stays identification only: the game section stays hidden.
const MATCH_CATS = ["animals","fruits","vegetables","food","body","family","home","clothes","transport","weather"];
let matchRound = null;
function matchPool() {
  const pool = [];
  MATCH_CATS.forEach((cat) => (data[cat] || []).forEach(([name, pic, sound]) =>
    pool.push({ cat, name, pic, sound })));
  return pool;
}
function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function makeMatchCard(item, isChoice) {
  const card = document.createElement(isChoice ? "button" : "div");
  if (isChoice) card.type = "button";
  card.className = "match-card";
  card.dataset.matchName = item.name;
  card.dataset.matchCategory = item.cat;
  const label = localizedName(item.cat, item.name, $("language").value);
  card.setAttribute("aria-label", label);
  const text = document.createElement("span");
  text.textContent = label;
  setPicture(card, item.cat, item.name, item.pic, text);
  lazyPhotoInto(card, item.cat, item.name, item.pic, label);
  return card;
}
function newMatchRound() {
  const pool = matchPool();
  const target = pool[Math.floor(Math.random() * pool.length)];
  const others = shuffled(pool.filter((x) =>
    !(x.cat === target.cat && x.name === target.name))).slice(0, 2);
  matchRound = { target, choices: shuffled([target].concat(others)), done: false };
  renderMatchRound();
}
function renderMatchRound() {
  const section = $("matchingGame");
  if (!section || !matchRound) return;
  const t = UI_STRINGS[uiLang()].match;
  if (t) { $("matchingTitle").textContent = t.title;
    $("matchingPrompt").textContent = t.prompt;
    $("matchingNext").textContent = t.next; }
  const targetBox = $("matchingTarget");
  targetBox.innerHTML = "";
  targetBox.appendChild(makeMatchCard(matchRound.target, false));
  const box = $("matchingChoices");
  box.innerHTML = "";
  matchRound.choices.forEach((item, i) => {
    const card = makeMatchCard(item, true); card.classList.add("mc-c" + i);
    if (matchRound.done && item.cat === matchRound.target.cat && item.name === matchRound.target.name) card.classList.add("correct");
    card.addEventListener("click", () => answerMatch(item, card));
    box.appendChild(card);
  });
  if (!matchRound.done) $("matchingFeedback").textContent = "";
}
function answerMatch(item, card) {
  if (!matchRound || matchRound.done) return;
  const target = matchRound.target;
  if (item.cat === target.cat && item.name === target.name) {
    matchRound.done = true;
    card.classList.add("correct");
    lastPraiseIndex = praiseIndex++;
    renderPraise();
    $("matchingFeedback").innerHTML = $("praise").innerHTML;
    speakItem(target.cat, target.name, target.sound);
  } else {
    card.classList.add("try-again");
    const t = UI_STRINGS[uiLang()].match;
    $("matchingFeedback").textContent = t ? t.tryAgain : "Try again!";
  }
}
let matchStarted = false;
function startMatchingWhenSeen() {
  // No game photo downloads during page load: the first round (and
  // its photos) starts only when the game is scrolled into view.
  if (matchStarted) return;
  matchStarted = true;
  const section = $("matchingGame");
  if (typeof IntersectionObserver === "undefined") { (window.FirstStepArt ? newMatchRound() : ensureArt().then(newMatchRound)); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); (window.FirstStepArt ? newMatchRound() : ensureArt().then(newMatchRound)); }
  }, { rootMargin: "200px" });
  io.observe(section);
}
function applyMatchingVisibility() {
  const section = $("matchingGame");
  if (!section) return;
  const show = $("ageMode").value === "3-5";
  section.hidden = !show;
  if (show && !matchRound) startMatchingWhenSeen();
  else if (show) renderMatchRound();
}

// Find different game (Day 2, age 3-5 only): three cards are the
// same picture, one is different. Tap the different one. Correct =
// praise star + that picture's name audio; wrong = gentle try-again.
// Age 2-3 stays identification only: the game section stays hidden.
let diffRound = null;
function newDiffRound() {
  const pool = matchPool();
  const same = pool[Math.floor(Math.random() * pool.length)];
  const others = pool.filter((x) => !(x.cat === same.cat && x.name === same.name));
  const different = others[Math.floor(Math.random() * others.length)];
  diffRound = { same, different,
    choices: shuffled([same, same, same, different]), done: false };
  renderDiffRound();
}
function renderDiffRound() {
  const section = $("differentGame");
  if (!section || !diffRound) return;
  const t = UI_STRINGS[uiLang()].diff;
  if (t) { $("differentTitle").textContent = t.title;
    $("differentPrompt").textContent = t.prompt;
    $("differentNext").textContent = t.next; }
  const box = $("differentChoices");
  box.innerHTML = "";
  diffRound.choices.forEach((item, i) => {
    const card = makeMatchCard(item, true); card.classList.add("dc-c" + i);
    if (diffRound.done && item.cat === diffRound.different.cat && item.name === diffRound.different.name) card.classList.add("correct");
    card.addEventListener("click", () => answerDiff(item, card));
    box.appendChild(card);
  });
  if (!diffRound.done) $("differentFeedback").textContent = "";
}
function answerDiff(item, card) {
  if (!diffRound || diffRound.done) return;
  const different = diffRound.different;
  if (item.cat === different.cat && item.name === different.name) {
    diffRound.done = true;
    card.classList.add("correct");
    lastPraiseIndex = praiseIndex++;
    renderPraise();
    $("differentFeedback").innerHTML = $("praise").innerHTML;
    speakItem(different.cat, different.name, different.sound);
  } else {
    card.classList.add("try-again");
    const t = UI_STRINGS[uiLang()].diff;
    $("differentFeedback").textContent = t ? t.tryAgain : "Try again!";
  }
}
let diffStarted = false;
function startDifferentWhenSeen() {
  if (diffStarted) return;
  diffStarted = true;
  const section = $("differentGame");
  if (typeof IntersectionObserver === "undefined") { (window.FirstStepArt ? newDiffRound() : ensureArt().then(newDiffRound)); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); (window.FirstStepArt ? newDiffRound() : ensureArt().then(newDiffRound)); }
  }, { rootMargin: "200px" });
  io.observe(section);
}
function applyDifferentVisibility() {
  const section = $("differentGame");
  if (!section) return;
  const show = $("ageMode").value === "3-5";
  section.hidden = !show;
  if (show && !diffRound) startDifferentWhenSeen();
  else if (show) renderDiffRound();
}

// Tracing (Day 3, age 3-5 only): big dotted letter/number on a
// canvas, child draws over it with finger or mouse. Enough drawing
// = praise star + that letter's recorded name. Clear wipes the
// strokes, Next moves to the next letter. Age 2-3 stays
// identification only: the section stays hidden. Nothing is saved
// or sent anywhere; strokes live only on this canvas.
let traceIndex = 0, traceDrawing = false, traceLast = null,
    traceDistance = 0, traceDone = false;
// Separate Letters / Numbers subcategory buttons side by side
// (Sultan, 2026-12-22): no small letter/number buttons; Next
// steps through the chosen subcategory on the tracing board.
let traceMode = "letters";
function traceNumbers(lang) {
  // Numbers 1 to 20 in every language (Sultan, 2026-12-22): Urdu and
  // Arabic show their own numerals, name stays "1".."20" so the
  // recorded counting audio for that language plays.
  return data.counting.map(([name]) => ({ cat: "counting", name,
    glyph: localizedNumeral(name, lang) }));
}
function traceLetters() {
  const lang = uiLang();
  if (lang === "ur") return data.urdu.map(([name, glyph]) =>
    ({ cat: "urdu", name, glyph }));
  if (lang === "ar") return data.arabic.map(([name, glyph]) =>
    ({ cat: "arabic", name, glyph }));
  return data.abc.map(([name, glyph]) => ({ cat: "abc", name, glyph }));
}
function traceItems() {
  return traceMode === "numbers" ? traceNumbers(uiLang()) : traceLetters();
}
function setTraceMode(mode) {
  if (traceMode === mode) return;
  traceMode = mode; traceIndex = 0; renderTrace();
}
function traceItem() {
  const items = traceItems();
  return items[traceIndex % items.length];
}
function drawTraceBoard() {
  const canvas = $("tracingCanvas");
  if (!canvas) return;
  const item = traceItem();
  canvas.dataset.traceGlyph = item.glyph;
  canvas.dataset.traceName = item.name;
  if (!canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = "900 " + (item.glyph.length > 1 ? 260 : 340) + "px Arial, sans-serif";
  ctx.direction = traceMode === "numbers" ? "ltr" : "inherit";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ede9fe";
  ctx.fillText(item.glyph, canvas.width / 2, canvas.height / 2 + 10);
  ctx.strokeStyle = "#a78bfa";
  ctx.lineWidth = 7;
  ctx.setLineDash([2, 20]);
  ctx.lineCap = "round";
  ctx.strokeText(item.glyph, canvas.width / 2, canvas.height / 2 + 10);
  ctx.setLineDash([]);
}
function resetTrace() {
  traceDistance = 0; traceDone = false; traceDrawing = false;
  traceLast = null;
  if ($("tracingFeedback")) $("tracingFeedback").textContent = "";
  drawTraceBoard();
}
function renderTrace() {
  const t = UI_STRINGS[uiLang()].trace;
  if (t) { $("tracingTitle").textContent = t.title;
    $("tracingPrompt").textContent = t.prompt;
    $("tracingClear").textContent = t.clear;
    $("tracingNext").textContent = t.next;
    if ($("tracingLetters") && t.letters)
      $("tracingLetters").textContent = t.letters;
    if ($("tracingNumbers") && t.numbers)
      $("tracingNumbers").textContent = t.numbers; }
  [["tracingLetters", "letters"], ["tracingNumbers", "numbers"]]
    .forEach(([id, mode]) => { const tab = $(id); if (!tab) return;
      const on = traceMode === mode;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-pressed", String(on)); });
  resetTrace();
}
function tracePoint(event) {
  const canvas = $("tracingCanvas");
  const r = canvas.getBoundingClientRect ?
    canvas.getBoundingClientRect() : { left: 0, top: 0, width: canvas.width, height: canvas.height };
  const x = (event.clientX - r.left) * (canvas.width / (r.width || canvas.width));
  const y = (event.clientY - r.top) * (canvas.height / (r.height || canvas.height));
  return { x, y };
}
function traceStroke(event) {
  const canvas = $("tracingCanvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const p = tracePoint(event);
  if (!traceLast) { ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill(); }
  if (traceLast) {
    ctx.strokeStyle = "#7c3aed";
    ctx.lineWidth = 20;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(traceLast.x, traceLast.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    traceDistance += Math.hypot(p.x - traceLast.x, p.y - traceLast.y);
  }
  traceLast = p;
  if (!traceDone && traceDistance >= 500) {
    traceDone = true;
    const item = traceItem();
    lastPraiseIndex = praiseIndex++;
    renderPraise();
    $("tracingFeedback").innerHTML = $("praise").innerHTML;
    speakItem(item.cat, item.name);
  }
}
function applyTracingVisibility() {
  const section = $("tracingGame");
  if (!section) return;
  const show = $("ageMode").value === "3-5";
  section.hidden = !show;
  if (show) renderTrace();
}

// Days 4-10 (Sultan, 2026-12-22, complete today): colouring,
// memory, puzzle, rhymes, moral stories (age 3-5, own-language
// originals only, never translated), parent human-voice recording
// (stays on device, never uploaded) and a backup file the parent
// keeps in their own Google Drive. No account, no ads, no upload.
let colourChoice = "#ef4444", colourFilled = 0, colourIndex = 0;
const COLOUR_PALETTE = ["#ef4444","#f97316","#facc15","#22c55e","#14b8a6","#38bdf8","#2563eb","#8b5cf6","#ec4899","#92400e","#111827","#ffffff"];
function renderColouring() {
  const box = $("colourPalette"); if (!box) return;
  box.innerHTML = "";
  COLOUR_PALETTE.forEach((colour, index) => {
    const b = document.createElement("button"); b.type = "button";
    b.className = "colour-swatch colour-swatch-" + index + (colour === colourChoice ? " active" : "");
    b.dataset.colour = colour; b.setAttribute("aria-label", colour);
    b.setAttribute("aria-pressed", String(colour === colourChoice));
    b.addEventListener("click", () => { colourChoice = colour; renderColouring(); });
    box.appendChild(b);
  });
}
// More colouring pictures (Sultan, 2026-12-22): 8 different
// pictures, each with big tap parts, on the extended canvas.
const COLOUR_PICTURES = [
  { name:"house", parts:"c:sun:72,66,42;p:roof:M185 118 L290 42 L395 118 Z|translate(-22 16);r:house:205,132,132,118,10;r:door:252,178,42,72,8;c:tree:112,178,52;r:trunk:100,218,24,58,6;r:ground:18,278,364,28,14" },
  { name:"fish", parts:"p:tail:M92 160 L28 92 L28 228 Z;e:body:205,160,122,78;p:fin:M185 108 Q230 58 272 104 Q228 128 185 108 Z;c:eye:282,138,15;c:bubble1:348,76,20;c:bubble2:318,40,13;p:seaweed:M52 306 Q30 250 58 208 Q84 252 70 306 Z;r:sand:18,284,364,24,12" },
  { name:"butterfly", parts:"e:wing1:118,112,82,56,-24;e:wing2:282,112,82,56,24;e:wing3:128,216,68,48,22;e:wing4:272,216,68,48,-22;e:body:200,178,24,86;c:head:200,72,30;c:spot1:118,112,20;c:spot2:282,112,20" },
  { name:"flower", parts:"c:petal1:200,58,40;c:petal2:128,104,40;c:petal3:272,104,40;c:petal4:150,176,40;c:petal5:250,176,40;c:centre:200,122,38;r:stem:188,196,24,86,10;e:leaf:252,248,46,22,-24;r:ground:18,284,364,24,12" },
  { name:"car", parts:"c:sun:62,58,36;p:top:M112 168 L148 98 L262 98 L302 168 Z;r:window:168,112,76,48,10;r:body:52,166,300,72,26;c:wheel1:122,242,34;c:wheel2:284,242,34;c:light:330,192,14;r:road:18,282,364,24,12" },
  { name:"boat", parts:"c:sun:66,60,38;p:sail1:M212 44 L212 188 L306 188 Z;p:sail2:M192 76 L192 188 L112 188 Z;p:flag:M212 44 L262 58 L212 76 Z;p:hull:M70 212 L334 212 L292 272 L116 272 Z;p:wave:M18 292 Q64 264 110 292 T202 292 T294 292 T386 292 L386 312 L18 312 Z" },
  { name:"cat", parts:"p:ear1:M118 96 L104 30 L172 66 Z;p:ear2:M282 96 L296 30 L228 66 Z;c:head:200,132,88;e:body:200,268,96,46;c:eye1:166,122,13;c:eye2:234,122,13;p:nose:M186 152 L214 152 L200 170 Z;p:tail:M292 286 Q362 268 348 196 Q376 268 306 306 Z" },
  { name:"rocket", parts:"c:moon:338,58,34;p:body:M200 22 Q258 92 252 196 L148 196 Q142 92 200 22 Z;c:window:200,118,30;p:fin1:M150 168 Q96 214 104 262 L152 226 Z;p:fin2:M250 168 Q304 214 296 262 L248 226 Z;p:flame:M168 222 Q200 312 232 222 Q200 244 168 222 Z;p:star1:M66 66 L76 92 L102 92 L81 108 L89 134 L66 118 L43 134 L51 108 L30 92 L56 92 Z;p:star2:M322 150 L330 170 L351 170 L334 183 L340 204 L322 191 L304 204 L310 183 L293 170 L314 170 Z" },
];
function renderColourScene() {
  const svg = $("colouringPicture"); if (!svg) return;
  const picture = COLOUR_PICTURES[colourIndex % COLOUR_PICTURES.length];
  colourFilled = 0;
  if ($("colouringFeedback")) $("colouringFeedback").textContent = "";
  svg.innerHTML = picture.parts.split(";").map((x) => { const [t, part, s] = x.split(":");
    const v = s.split(",");
    const a = t === "c" ? `cx="${v[0]}" cy="${v[1]}" r="${v[2]}"`
      : t === "e" ? `cx="${v[0]}" cy="${v[1]}" rx="${v[2]}" ry="${v[3]}"` +
          (v[4] ? ` transform="rotate(${v[4]} ${v[0]} ${v[1]})"` : "")
      : t === "r" ? `x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx="${v[4]}"`
      : `d="${s.split("|")[0]}"` + (s.includes("|") ? ` transform="${s.split("|")[1]}"` : "");
    const tag = { c:"circle", e:"ellipse", r:"rect", p:"path" }[t];
    return "<" + tag + ' class="colour-part" data-part="' + part + '" ' + a + "/>";
  }).join("");
  svg.querySelectorAll(".colour-part").forEach((p) => {
    p.setAttribute("fill", "#ffffff");
    p.setAttribute("tabindex", "0"); p.setAttribute("role", "button");
    p.setAttribute("aria-label", picture.name + " " + (p.dataset.part || "picture part"));
    p.addEventListener("click", () => colourPart(p));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); colourPart(p); } });
  });
}
function colourPart(part) {
  if (!part || part.dataset.filled === colourChoice) return;
  const firstFill = !part.dataset.filled;
  part.setAttribute("fill", colourChoice); part.dataset.filled = colourChoice;
  if (firstFill) colourFilled++;
  if (colourFilled === 3) { lastPraiseIndex = praiseIndex++; renderPraise();
    if ($("colouringFeedback")) $("colouringFeedback").innerHTML = $("praise").innerHTML; }
}
function clearColouring() {
  colourFilled = 0;
  document.querySelectorAll(".colour-part").forEach((p) => { p.setAttribute("fill", "#ffffff"); delete p.dataset.filled; });
  if ($("colouringFeedback")) $("colouringFeedback").textContent = "";
}
let memoryOpen = [], memoryMatched = 0, memoryStarted = false, memoryGen = 0;
function newMemoryGame() {
  const board = $("memoryBoard"); if (!board) return;
  memoryStarted = true; memoryOpen = []; memoryMatched = 0; memoryGen++;
  if ($("memoryFeedback")) $("memoryFeedback").textContent = "";
  board.innerHTML = "";
  shuffled(["★","♥","●","★","♥","●"]).forEach((symbol, i) => {
    const card = document.createElement("button"); card.type = "button";
    card.className = "memory-card mm-c" + i; card.dataset.symbol = symbol;
    card.textContent = "?"; card.setAttribute("aria-label", "?");
    card.addEventListener("click", () => flipMemory(card));
    board.appendChild(card);
  });
}
function flipMemory(card) {
  if (card.classList.contains("matched") || card.classList.contains("open") || memoryOpen.length >= 2) return;
  card.classList.add("open"); card.textContent = card.dataset.symbol; card.setAttribute("aria-label", card.dataset.symbol);
  memoryOpen.push(card);
  if (memoryOpen.length < 2) return;
  const [first, second] = memoryOpen;
  if (first.dataset.symbol === second.dataset.symbol) {
    first.classList.add("matched"); second.classList.add("matched");
    memoryOpen = []; memoryMatched++;
    lastPraiseIndex = praiseIndex++; renderPraise();
    if ($("memoryFeedback")) $("memoryFeedback").innerHTML = $("praise").innerHTML;
  } else {
    const t = UI_STRINGS[uiLang()].memory;
    if ($("memoryFeedback")) $("memoryFeedback").textContent = t ? t.tryAgain : "Try again!";
    const gen = memoryGen;
    setTimeout(() => { if (gen !== memoryGen) return; [first, second].forEach((c) => { c.classList.remove("open"); c.textContent = "?"; c.setAttribute("aria-label", "?"); }); memoryOpen = []; }, 800);
  }
}
// Puzzle shapes and order patterns (Sultan, 2026-12-22): 12 big
// shapes; each New puzzle moves to the next pattern, so a child
// sees plain sequences and repeating orders, not one 4-shape shuffle.
// Shape rows: symbol|English|Urdu|Arabic.
const PUZZLE_SHAPES = ("●|circle|دائرہ|دائرة;▲|triangle|مثلث|مثلث;" +
  "■|square|مربع|مربع;★|star|ستارہ|نجمة;♥|heart|دل|قلب;◆|diamond|ہیرا|معيّن;" +
  "⬟|pentagon|پانچ کونے|خماسي;⬢|hexagon|چھ کونے|سداسي;✚|cross|جمع|زائد;" +
  "☀|sun|سورج|شمس;☾|moon|چاند|قمر;❀|flower|پھول|زهرة")
  .split(";").map((row, i) => { const [symbol,en,ur,ar] = row.split("|");
    return {symbol,en,ur,ar,i}; });
// 0123 plain, 0101 ABAB, 0011 AABB, 01234 plain, 012012 ABCABC,
// 0110 ABBA, 012345 plain, 001001 AABAAB.
const PUZZLE_PATTERNS = "0123,0101,0011,01234,012012,0110,012345,001001".split(",");
let puzzleOrder = [], puzzleStep = 0, puzzleStarted = false;
let puzzlePatternIndex = Math.floor(Math.random() * PUZZLE_PATTERNS.length);
function renderPuzzleOrder() {
  const order = $("puzzleOrder"); if (!order) return;
  order.innerHTML = puzzleOrder.map((shape, i) =>
    `<span class="puzzle-order-chip pc-${shape.i}` +
    (i < puzzleStep ? " done" : i === puzzleStep ? " current" : "") +
    `" aria-label="${shape[uiLang()] || shape.en}">${shape.symbol}</span>`).join("");
}
function newPuzzle() {
  const board = $("puzzleBoard"); if (!board) return;
  puzzleStarted = true; puzzleStep = 0;
  const pattern = PUZZLE_PATTERNS[puzzlePatternIndex++ % PUZZLE_PATTERNS.length];
  const picked = shuffled(PUZZLE_SHAPES);
  puzzleOrder = [...pattern].map((slot) => picked[Number(slot)]);
  renderPuzzleOrder();
  if ($("puzzleFeedback")) $("puzzleFeedback").textContent = "";
  board.className = "puzzle-board puzzle-board-" + puzzleOrder.length;
  let tiles = shuffled(puzzleOrder);
  for (let tries = 0; tries < 12 &&
      tiles.every((shape, i) => shape === puzzleOrder[i]); tries++)
    tiles = shuffled(puzzleOrder);
  board.innerHTML = tiles.map((shape) =>
    `<button type="button" class="puzzle-tile pc-${shape.i}" ` +
    `data-symbol="${shape.symbol}" aria-label="${shape[uiLang()] || shape.en}">` +
    `${shape.symbol}</button>`).join("");
}
function tapPuzzle(tile) {
  if (!tile.classList.contains("puzzle-tile") ||
      tile.classList.contains("done") || puzzleStep >= puzzleOrder.length) return;
  if (tile.dataset.symbol === puzzleOrder[puzzleStep].symbol) {
    tile.classList.add("done"); tile.setAttribute("aria-disabled", "true");
    puzzleStep++; renderPuzzleOrder();
    if (puzzleStep === puzzleOrder.length) { lastPraiseIndex = praiseIndex++; renderPraise();
      if ($("puzzleFeedback")) $("puzzleFeedback").innerHTML = $("praise").innerHTML; }
  } else {
    const t = UI_STRINGS[uiLang()].puzzle;
    if ($("puzzleFeedback")) $("puzzleFeedback").textContent = t ? t.tryAgain : "Try again!";
  }
}
// Own-language originals written for FirstStep96. Urdu material is
// Urdu's own, Arabic is Arabic's own, English is English's own.
// Nothing here is a translation of another language's rhyme/story.
// Rhymes are real recordings (credits.html), click-only packs.
const RHYMES = {
 en:[{name:"Twinkle Twinkle Star",audio:"rhyme-twinkle",text:"Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.\nTwinkle, twinkle, little star,\nHow I wonder what you are!"},
     {name:"Baa Baa Black Sheep",audio:"rhyme-baa-baa",text:"Baa, baa, black sheep,\nHave you any wool?\nYes sir, yes sir,\nThree bags full!"}],
 ur:[{name:"ننھا چاند",audio:"rhyme-nanha-chand",text:"ننھا چاند آسمان پر آیا،\nچمک چمک کر مسکرایا۔\nامی نے لوری سنائی،\nنیند نے آنکھیں بند کرائیں۔"},
     {name:"رنگ برنگی تتلی",audio:"rhyme-titli",text:"رنگ برنگی تتلی آئی،\nپھولوں پر وہ مسکرائی۔\nادھر اُدھر اُڑتی جائے،\nبچوں کے دل کو بھائے۔"}],
 ar:[{name:"أغنية للأطفال",audio:"rhyme-lullaby",text:"أغنية تقليدية من لبنان،\nيغنيها الأهل للأطفال بحب."},
     {name:"قطرة مطر",audio:"rhyme-qatra",text:"قطرةُ مطرٍ نزلتْ بهدوء،\nعلى الوردةِ وعلى الضوء.\nشربتِ الأرضُ وابتسمتْ،\nوالعصافيرُ غنّتْ وفرحتْ."}]};
const STORIES = {
 en:[{name:"Mina Shares Her Seeds",text:"Mina the little bird found many seeds. Her friend was hungry, so Mina shared half. Soon both birds sang together, full and happy.",moral:"Sharing makes happiness grow."},
     {name:"Tom Washes His Hands",text:"Tom came in from playing. Before eating, he washed his hands with soap and water. His tummy stayed happy and strong.",moral:"Clean hands keep us healthy."}],
 ur:[{name:"خرگوش اور کچھوا دوست",text:"ایک دن خرگوش نے دیکھا کہ کچھوا تھکا ہوا ہے۔ خرگوش نے اسے پانی پلایا اور سائے میں بٹھایا۔ کچھوے نے مسکرا کر شکریہ کہا۔",moral:"دوسروں کی مدد کرنا اچھی بات ہے۔"},
     {name:"علی سچ بولتا ہے",text:"علی سے کھلونا گر کر ٹوٹ گیا۔ علی نے امی کو سچ بتا دیا۔ امی نے کہا، سچ بولنے والا بچہ بہادر ہوتا ہے۔",moral:"ہمیشہ سچ بولو۔"}],
 ar:[{name:"السمكة الصغيرة تنظّف",text:"رأت سمكةٌ صغيرةٌ ورقةً في الماء. دفعتها بلطفٍ إلى الشاطئ مع أصدقائها، فصار الماء نظيفاً وفرح الجميع.",moral:"نحافظ على نظافة مكاننا."},
     {name:"سارة تسمع كلام أمها",text:"قالت الأم لسارة: لا تقتربي من الطريق. سمعت سارة الكلام وبقيت تلعب بأمان قرب البيت.",moral:"سماع كلام الأهل يحمينا."}]};
let rhymeIndex = 0, storyIndex = 0;
function renderRhyme() {
  const list = RHYMES[uiLang()] || RHYMES.en;
  const item = list[rhymeIndex % list.length];
  if ($("rhymeName")) $("rhymeName").textContent = item.name;
  if ($("rhymeText")) $("rhymeText").textContent = item.text;
}
function renderStory() {
  const list = STORIES[uiLang()] || STORIES.en;
  const item = list[storyIndex % list.length];
  const t = UI_STRINGS[uiLang()].stories;
  if ($("storyName")) $("storyName").textContent = item.name;
  if ($("storyText")) $("storyText").textContent = item.text;
  if ($("storyMoral")) $("storyMoral").textContent = (t ? t.moral : "Lesson: ") + item.moral;
}
function applyActivitiesVisibility() {
  const show = $("ageMode").value === "3-5";
  ["colouringGame","memoryGame","puzzleGame","rhymesBox","storiesBox"].forEach((id) => {
    if ($(id)) $(id).hidden = !show; });
  if ($("parentTools")) $("parentTools").hidden = false;
  if (show) { renderColouring(); if (!memoryStarted) newMemoryGame();
    if (!puzzleStarted) newPuzzle(); renderRhyme(); renderStory(); }
}
// Backup file for the parent's own Google Drive: the app has no
// account and uploads nothing. The parent saves this file and
// keeps it in Drive; restoring reads the same file back.
function exportBackup() {
  if(!window.confirm(({en:"Save only age and language preferences? No child details or progress will be included.",ur:"صرف عمر اور زبان کی ترتیبات محفوظ کریں؟ بچے کی معلومات یا پیش رفت شامل نہیں ہوگی۔",ar:"هل تحفظ إعدادات العمر واللغة فقط؟ لن يتم تضمين بيانات الطفل أو تقدمه."})[uiLang()]))return;
  const data = privacy.makeBackup(uiLang(),privacy.age($("ageMode").value)||"2-3");
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "firststep96-backup.json";
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  const t = UI_STRINGS[uiLang()].parent;
  if ($("backupStatus") && t) $("backupStatus").textContent = t.exported;
}
function importBackup(file) {
  const t = UI_STRINGS[uiLang()].parent;
  const done = (ok) => { if ($("backupStatus") && t)
    $("backupStatus").textContent = ok ? t.restored : t.badFile; };
  if (!file || !file.text || file.size > 4096) { done(false); return; }
  file.text().then((text) => {
    try {
      const data = privacy.parseBackup(text);
      if(!data){done(false);return;}
      if(!window.confirm(({en:"Restore age and language preferences from this local file?",ur:"اس مقامی فائل سے عمر اور زبان کی ترتیبات واپس لائیں؟",ar:"هل تستعيد إعدادات العمر واللغة من هذا الملف المحلي؟"})[uiLang()]))return;
      stopAudio(); $("language").value = data.lang;
      $("ageMode").value = data.age;
      saveSettings(); applyLanguage(); applyAge(); done(true);
    } catch (e) { done(false); }
  }).catch(() => done(false));
}

let popupReturnFocus = null;
let popupSeq = 0;
function openPopup(category, name, pic, label) {
  if(!categoryAllowed(category))return;
  // One popup only: reopening replaces its content in the same
  // <dialog> (showModal is guarded by popup.open below), and the
  // token stops a late photo from an earlier tap painting over it.
  const token = ++popupSeq;
  if (document.activeElement && document.activeElement.tagName === "BUTTON") popupReturnFocus = document.activeElement;
  const popup = $("photoPopup");
  if (!popup) return;
  setPicture($("popupPicture"), category, name, pic, null, true);
  if (!window.FirstStepArt && !photoSrc(category, name))
    ensureArt().then((ok) => {
      if (ok && token === popupSeq)
        $("popupPicture").innerHTML = svgPicture(category, name, pic);
    });
  if (!photoSrc(category, name) && PHOTO_CATS.has(category)) {
    loadPhoto(category, name).then((src) => {
      if (src && token === popupSeq)
        setPicture($("popupPicture"), category, name, pic, null, true);
    });
  }
  $("popupName").textContent = label;
  $("popupPraise").innerHTML = $("praise").innerHTML;
  $("popupClose").setAttribute("aria-label", UI_STRINGS[uiLang()].close);
  if (typeof popup.showModal === "function") { if (!popup.open) popup.showModal(); }
  else popup.setAttribute("open", "");
  $("popupClose").focus();
}
function closePopup() {
  const popup = $("photoPopup");
  if (!popup) return;
  const wasOpen = !!popup.open || popup.getAttribute("open") !== null;
  popupSeq++;
  if (typeof popup.close === "function" && popup.open) popup.close();
  else popup.removeAttribute("open");
  stopAudio();
  if (wasOpen && popupReturnFocus && popupReturnFocus.focus)
    popupReturnFocus.focus();
  renderPraise();
}

// Separate box per main group, exactly like Sultan's photo:
// Identification box, Learning box, Habits & Safety box. Inside each
// box: subgroup pills with 🔊, then bright category buttons.
// Sultan 2026-12-21: every category button its own colour, no two
// buttons on the page share a colour (21 categories, 21 hues).
const CATEGORY_COLOUR = {animals:0, fruits:1, vegetables:2, food:3, colours:4, shapes:5, body:6, family:7, home:8, clothes:9, transport:10, weather:11, dayNight:12, feelings:13, opposites:14, counting:15, abc:16, urdu:17, arabic:18, habits:19, safety:20};
let subColourIndex = 0;
CATEGORY_GROUPS.forEach((group, groupIndex) => {
  const box = document.createElement("section");
  box.className = "group-box";
  box.dataset.group = group.id;
  const header = document.createElement("div");
  header.className = "category-group-header";
  const heading = document.createElement("h2");
  heading.className = "category-group-heading";
  heading.dataset.groupTitle = group.id;
  heading.textContent = UI_STRINGS[uiLang()].groups[group.id] || group.id;
  const groupSound = document.createElement("button");
  groupSound.type = "button";
  groupSound.className = "group-sound-btn snd-c" + groupIndex;
  groupSound.dataset.groupExplain = group.id;
  groupSound.textContent = "🔊";
  groupSound.setAttribute("aria-label", UI_STRINGS[uiLang()].groups[group.id] || group.id);
  groupSound.addEventListener("click", () => speakGroup(group.id));
  header.appendChild(heading);
  header.appendChild(groupSound);
  box.appendChild(header);
  (group.subgroups || []).forEach((sub) => {
    const section = document.createElement("div");
    section.className = "category-subgroup";
    section.dataset.subgroup = sub.id;
    const subHeader = document.createElement("div");
    subHeader.className = "category-subgroup-header";
    const subHeading = document.createElement("button");
    subHeading.type = "button";
    subHeading.className = "category-subgroup-heading sub-c" + subColourIndex;
    subHeading.dataset.subgroupToggle = sub.id;
    subHeading.setAttribute("aria-expanded", "true");
    subHeading.setAttribute("aria-pressed", "false");
    subHeading.setAttribute("aria-controls", "panel-" + sub.id);
    const subTitle = document.createElement("span");
    subTitle.dataset.subgroupTitle = sub.id;
    subTitle.textContent = UI_STRINGS[uiLang()].groups[sub.id] || sub.id;
    const chevron = document.createElement("span");
    chevron.className = "accordion-chevron";
    chevron.textContent = "▾";
    subHeading.appendChild(subTitle);
    subHeading.appendChild(chevron);
    subHeading.addEventListener("click", () => toggleSubgroup(sub.id));
    const subSound = document.createElement("button");
    subSound.type = "button";
    subSound.className = "group-sound-btn snd-c" + (3 + subColourIndex); subColourIndex++;
    subSound.dataset.subgroupExplain = sub.id;
    subSound.textContent = "🔊";
    subSound.setAttribute("aria-label", UI_STRINGS[uiLang()].groups[sub.id] || sub.id);
    subSound.addEventListener("click", () => speakGroup(sub.id));
    subHeader.appendChild(subHeading);
    subHeader.appendChild(subSound);
    section.appendChild(subHeader);
    const panel = document.createElement("div");
    panel.className = "category-subgroup-panel";
    panel.id = "panel-" + sub.id;
    panel.hidden = false; // all buttons visible at first glance
    const buttonsBox = document.createElement("div");
    buttonsBox.className = "category-buttons";
    sub.cats.forEach((category) => {
      const item = document.createElement("div");
      item.className = "category-item";
      item.dataset.category = category;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-btn cat-c" + (CATEGORY_COLOUR[category] ?? 0);
      btn.dataset.category = category;
      btn.dataset.categoryBtn = category;
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "cards-" + sub.id);
      const title = document.createElement("span");
      title.dataset.catTitle = category;
      title.textContent = UI_STRINGS[uiLang()].cats[category] || category;
      btn.appendChild(title);
      btn.addEventListener("click", () => toggleCategory(category));
      item.appendChild(btn);
      buttonsBox.appendChild(item);
    });
    panel.appendChild(buttonsBox);
    const cardsPanel = document.createElement("div");
    cardsPanel.id = "cards-" + sub.id;
    cardsPanel.className = "category-cards-panel";
    cardsPanel.dataset.cardsForSubgroup = sub.id;
    cardsPanel.hidden = true; // cards only for pressed category
    panel.appendChild(cardsPanel);
    section.appendChild(panel);
    box.appendChild(section);
  });
  $("categories").appendChild(box);
  // Sultan 2026-12-21: Habits & Safety above, gaming part below.
  // Order: Identification, Learning, Habits & Safety, Matching game
  // last. Each group keeps its own separate box; the game is its own
  // separate box too (hidden for age 2-3).
  if (group.id === "habitsSafety") { $("categories").appendChild($("matchingGame")); $("categories").appendChild($("differentGame")); $("categories").appendChild($("tracingGame")); ["colouringGame","memoryGame","puzzleGame","rhymesBox","storiesBox","parentTools"].forEach((id) => { if ($(id)) $("categories").appendChild($(id)); }); }
});

$("popupClose").addEventListener("click", closePopup);
// Native close (Escape / browser UI) stops the voice too.
$("photoPopup").addEventListener("close", () => { popupSeq++; stopAudio(); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopAudio();
});
window.addEventListener("pagehide", stopAudio);
$("photoPopup").addEventListener("click", (event) => {
  const r = $("photoPopup").getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) closePopup();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePopup();
});
$("language").addEventListener("change", () => {
  stopAudio(); closePopup();
  activeCategory = null; openSubgroup = null; // language change: buttons stay visible, cards close
  saveSettings(); applyLanguage(); loadVoices(); refreshCategories(); applyMatchingVisibility(); applyDifferentVisibility(); applyTracingVisibility(); applyActivitiesVisibility(); renderRhyme(); renderStory();
});
$("ageMode").addEventListener("change", () => {
  stopAudio(); closePopup();
  activeCategory = null; openSubgroup = null; // age change: buttons visible age-wise, cards close
  saveSettings(); applyAge();
  // Sultan 2026-12-21: selected age button colour changes on click,
  // never on refresh. Sync highlight now, at click time.
  syncChoiceButtons();
});
if ($("matchingNext")) $("matchingNext").addEventListener("click", () => { stopAudio(); newMatchRound(); });
if ($("differentNext")) $("differentNext").addEventListener("click", () => { stopAudio(); newDiffRound(); });
if ($("tracingNext")) $("tracingNext").addEventListener("click", () => { stopAudio(); traceIndex++; renderTrace(); });
if ($("tracingLetters")) $("tracingLetters").addEventListener("click", () => { stopAudio(); setTraceMode("letters"); });
if ($("tracingNumbers")) $("tracingNumbers").addEventListener("click", () => { stopAudio(); setTraceMode("numbers"); });
if ($("tracingClear")) $("tracingClear").addEventListener("click", () => { stopAudio(); resetTrace(); });
renderColourScene();
if ($("colouringClear")) $("colouringClear").addEventListener("click", () => { stopAudio(); clearColouring(); });
if ($("colouringNext")) $("colouringNext").addEventListener("click", () => { stopAudio(); colourIndex++; renderColourScene(); });
if ($("memoryNext")) $("memoryNext").addEventListener("click", () => { stopAudio(); newMemoryGame(); });
if ($("puzzleNext")) $("puzzleNext").addEventListener("click", () => { stopAudio(); newPuzzle(); });
if ($("puzzleBoard")) $("puzzleBoard").addEventListener("click", (e) => tapPuzzle(e.target));
if ($("rhymeNext")) $("rhymeNext").addEventListener("click", () => { stopAudio(); rhymeIndex++; renderRhyme(); });
if ($("rhymeListen")) $("rhymeListen").addEventListener("click", () => {
  const list = RHYMES[uiLang()] || RHYMES.en, item = list[rhymeIndex % list.length], seq = ++speakSeq;
  playAudioKey(item.audio, uiLang(), seq).then((ok) => {
    if (!ok && seq === speakSeq) speakWithPhoneVoice("rhyme", "rhyme", uiLang(), item.text, seq);
  });
});
if ($("storyNext")) $("storyNext").addEventListener("click", () => { stopAudio(); storyIndex++; renderStory(); });
if ($("storyListen")) $("storyListen").addEventListener("click", () => { const list = STORIES[uiLang()] || STORIES.en; const item = list[storyIndex % list.length]; const seq = ++speakSeq; speakWithPhoneVoice("story", "story", uiLang(), item.text + " " + item.moral, seq); });
if ($("backupExport")) $("backupExport").addEventListener("click", exportBackup);
if ($("backupImportBtn")) $("backupImportBtn").addEventListener("click", () => { if ($("backupImport")) $("backupImport").click(); });
if ($("backupImport")) $("backupImport").addEventListener("change", (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; importBackup(f); });
if ($("tracingCanvas")) {
  const tc = $("tracingCanvas");
  tc.addEventListener("pointerdown", (e) => { traceDrawing = true; traceLast = null; if (e.preventDefault) e.preventDefault(); traceStroke(e); });
  tc.addEventListener("pointermove", (e) => { if (traceDrawing) { if (e.preventDefault) e.preventDefault(); traceStroke(e); } });
  tc.addEventListener("pointerup", () => { traceDrawing = false; traceLast = null; });
  tc.addEventListener("pointerleave", () => { traceDrawing = false; traceLast = null; });
  tc.addEventListener("pointercancel", () => { traceDrawing = false; traceLast = null; });
}
document.querySelectorAll(".age-btn").forEach((b) => b.addEventListener("click", () => {
  if ($("ageMode").value === b.dataset.age) return;
  $("ageMode").value = b.dataset.age;
  $("ageMode").dispatchEvent(new Event("change")); }));
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => {
  if ($("language").value === b.dataset.lang) return;
  $("language").value = b.dataset.lang;
  $("language").dispatchEvent(new Event("change")); }));
restoreSettings();
applyLanguage();
applyAge();
loadVoices();
// SEO category pages link here with ?category=<id>: open that
// category directly. Age 2-3 stays identification only, so a
// learning/habits deep link never changes the selected age mode.
// Sultan 2026-12-22: refresh must never shift the saved age, so
// the deep link does NOT force an age change and the category
// parameter is removed from the address bar once handled.
try {
  const params = new URLSearchParams(location.search);
  const wanted = params.get("category");
  if (wanted) {
    params.delete("category");
    const clean = location.pathname +
      (params.toString() ? "?" + params.toString() : "") + location.hash;
    if (window.history && history.replaceState)
      history.replaceState(null, "", clean);
    if(categoryAllowed(wanted)){openSubgroup = CATEGORY_SUBGROUP[wanted];
    activeCategory = wanted;
    refreshCategories();
    ensureArt().then((ok) => { if (ok) refreshCategories(); });}
  }
} catch (e) { /* deep link is optional; app opens normally */ }

// PWA install: only the localized Install app button is shown;
// Chrome/Edge/Android offer the install prompt. No store, no money.
let deferredInstallPrompt = null;
function isStandaloneApp() {
  return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) ||
    navigator.standalone === true;
}
function isIOSDevice() {
  // Apple mobile browsers never fire beforeinstallprompt, so the
  // Install button would be dead there. Sultan's rule is only the
  // Install app button with no instruction text on the page, so hide
  // the button on those devices instead of showing a dead control.
  // Release notes carry the home-screen note for parents.
  const ua = navigator.userAgent || "";
  return /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (!isStandaloneApp() && !isIOSDevice()) $("installBtn").hidden = false;
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  $("installBtn").hidden = true;
});
$("installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice.catch(() => null);
  if (choice && choice.outcome === "accepted") $("installBtn").hidden = true;
  deferredInstallPrompt = null;
});
if (isStandaloneApp() || isIOSDevice()) $("installBtn").hidden = true;

// Offline: shell cached on first load; each photo/audio pack file
// is cached the first time it is clicked, then plays offline.
// Coordinated update (DeepSeek must-fix, 2026-12-23): a new worker
// waits; it never takes over or reloads the page by itself. A
// parent taps the update button in the For parents box, the page
// sends SKIP_WAITING, and controllerchange reloads exactly once.
// If nobody taps, the update simply applies on the next visit
// after all tabs are closed. Child-safe: no mid-play reload.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const hadController = !!navigator.serviceWorker.controller;
  let updateReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || updateReloaded) return;
    updateReloaded = true;
    location.reload();
  });
  const offerUpdate = (worker) => {
    if (!worker || $("updateBtn")) return;
    const box = $("parentTools");
    if (!box) return;
    const btn = document.createElement("button");
    btn.id = "updateBtn";
    btn.type = "button";
    btn.className = "update-btn";
    const t = UI_STRINGS[uiLang()].parent;
    btn.textContent = (t && t.update) || "Update ready. Tap to update.";
    btn.addEventListener("click", () => {
      btn.disabled = true;
      worker.postMessage({ type: "SKIP_WAITING" });
    });
    box.appendChild(btn);
  };
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js?v=65").then((reg) => {
      if (reg.waiting && navigator.serviceWorker.controller)
        offerUpdate(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" &&
              navigator.serviceWorker.controller)
            offerUpdate(reg.waiting || installing);
        });
      });
      return reg.update();
    }).catch(() => {
      // Offline cache is optional; the page still works online.
    });
  });
}
