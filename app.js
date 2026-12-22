"use strict";
const $ = (id) => document.getElementById(id);

// Real WebP photos for recognition categories, click-only (Sultan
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
function localizedName(category, name, lang) {
  if (lang === "en" || category === "abc") return name;
  if (category === "counting") return COUNT_WORDS[lang][Number(name) - 1] || name;
  if (category === "urdu" || category === "arabic") return LETTER_NAMES[category][name] || name;
  const entry = LOCAL_NAMES[name];
  return entry ? entry[lang === "ur" ? 0 : 1] : name;
}


function svgWrap(inner, label) {
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${label}" focusable="false">${inner}</svg>`;
}
function face(body, ear, nose) {
  return `<circle cx="28" cy="26" r="13" fill="${ear}"/><circle cx="72" cy="26" r="13" fill="${ear}"/>` +
    `<circle cx="50" cy="55" r="34" fill="${body}"/>` +
    `<circle cx="38" cy="50" r="4" fill="#111827"/><circle cx="62" cy="50" r="4" fill="#111827"/>` +
    `<ellipse cx="50" cy="64" rx="7" ry="5" fill="${nose}"/>` +
    `<path d="M38 76 Q50 84 62 76" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>`;
}
function fruit(body, leaf) {
  return `<path d="M50 24 Q54 12 66 10 Q64 22 52 26Z" fill="${leaf}"/>` +
    `<path d="M50 26 Q50 16 56 12" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="60" r="32" fill="${body}"/>` +
    `<ellipse cx="38" cy="48" rx="8" ry="12" fill="#ffffff" opacity="0.35"/>`;
}
function letterTile(text, fill) {
  return `<rect x="14" y="14" width="72" height="72" rx="18" fill="${fill}"/>` +
    `<text x="50" y="68" text-anchor="middle" font-size="46" font-weight="700" fill="#ffffff" font-family="system-ui,sans-serif">${text}</text>`;
}
// Distinct inline SVG art: hand-built vector paths based on real features
// (colours, ears, shapes) of each animal/fruit/object. No photo assets.
const PIC_STYLE = {"cat": ["#fbbf24", "#f59e0b"], "dog": ["#d6a05a", "#92400e"], "lion": ["#fbbf24", "#b45309"], "elephant": ["#9ca3af", "#6b7280"], "horse": ["#b45309", "#78350f"], "cow": ["#ffffff", "#f9a8d4"], "monkey": ["#92400e", "#fde68a"], "rabbit": ["#f8fafc", "#f9a8d4"], "bear": ["#92400e", "#fde68a"], "tiger": ["#fb923c", "#111827"], "zebra": ["#f8fafc", "#111827"], "giraffe": ["#facc15", "#b45309"], "kangaroo": ["#d6a05a", "#92400e"], "penguin": ["#1f2937", "#fff"], "owl": ["#92400e", "#fde68a"], "fish": ["#38bdf8", "#0369a1"], "butterfly": ["#c084fc", "#f472b6"], "frog": ["#22c55e", "#15803d"], "duck": ["#fde047", "#f59e0b"], "goat": ["#e7e5e4", "#a8a29e"], "sheep": ["#f5f5f4", "#d6d3d1"], "apple": ["#ef4444", "#22c55e"], "banana": ["#f59e0b", "#b45309"], "mango": ["#fbbf24", "#f97316"], "orange": ["#f97316", "#22c55e"], "grapes": ["#7c3aed", "#5b21b6"], "strawberry": ["#f472b6", "#be185d"], "pineapple": ["#22c55e", "#15803d"], "watermelon": ["#a78bfa", "#6d28d9"], "pear": ["#84cc16", "#22c55e"], "peach": ["#fdba74", "#22c55e"], "plum": ["#7e22ce", "#22c55e"], "lemon": ["#fb923c", "#c2410c"], "kiwi": ["#facc15", "#a16207"], "cherry": ["#34d399", "#047857"], "coconut": ["#f59e0b", "#b45309"], "dates": ["#38bdf8", "#0369a1"], "carrot": ["#f472b6", "#be185d"], "potato": ["#22c55e", "#15803d"], "tomato": ["#ef4444", "#b91c1c"], "pea": ["#fb923c", "#c2410c"], "onion": ["#facc15", "#a16207"], "cucumber": ["#34d399", "#047857"], "pumpkin": ["#f59e0b", "#b45309"], "cauliflower": ["#38bdf8", "#0369a1"], "garlic": ["#f472b6", "#be185d"], "ginger": ["#22c55e", "#15803d"], "chili": ["#a78bfa", "#6d28d9"], "brinjal": ["#fb923c", "#c2410c"], "okra": ["#facc15", "#a16207"], "spinach": ["#34d399", "#047857"], "corn": ["#f59e0b", "#b45309"], "cabbage": ["#38bdf8", "#0369a1"], "milk": ["#f472b6", "#be185d"], "water": ["#22c55e", "#15803d"], "bread": ["#a78bfa", "#6d28d9"], "egg": ["#fb923c", "#c2410c"], "cheese": ["#facc15", "#a16207"], "rice": ["#34d399", "#047857"], "juice": ["#f59e0b", "#b45309"], "cake": ["#38bdf8", "#0369a1"], "honey": ["#f472b6", "#be185d"], "jam": ["#22c55e", "#15803d"], "soup": ["#a78bfa", "#6d28d9"], "salad": ["#fb923c", "#c2410c"], "yogurt": ["#facc15", "#a16207"], "butter": ["#34d399", "#047857"], "sandwich": ["#f59e0b", "#b45309"], "biscuit": ["#38bdf8", "#0369a1"], "eye": ["#f472b6", "#be185d"], "ear": ["#22c55e", "#15803d"], "nose": ["#a78bfa", "#6d28d9"], "hand": ["#fb923c", "#c2410c"], "foot": ["#facc15", "#a16207"], "hair": ["#34d399", "#047857"], "mouth": ["#f59e0b", "#b45309"], "teeth": ["#38bdf8", "#0369a1"], "leg": ["#f472b6", "#be185d"], "arm": ["#22c55e", "#15803d"], "finger": ["#a78bfa", "#6d28d9"], "toe": ["#fb923c", "#c2410c"], "knee": ["#facc15", "#a16207"], "shoulder": ["#34d399", "#047857"], "neck": ["#f59e0b", "#b45309"], "cheek": ["#38bdf8", "#0369a1"], "mother": ["#f472b6", "#be185d"], "father": ["#22c55e", "#15803d"], "sister": ["#a78bfa", "#6d28d9"], "brother": ["#fb923c", "#c2410c"], "baby": ["#facc15", "#a16207"], "grandmother": ["#34d399", "#047857"], "grandfather": ["#f59e0b", "#b45309"], "uncle": ["#38bdf8", "#0369a1"], "aunt": ["#f472b6", "#be185d"], "cousin": ["#22c55e", "#15803d"], "daughter": ["#a78bfa", "#6d28d9"], "son": ["#fb923c", "#c2410c"], "chair": ["#facc15", "#a16207"], "table": ["#34d399", "#047857"], "door": ["#f59e0b", "#b45309"], "bed": ["#38bdf8", "#0369a1"], "lamp": ["#f472b6", "#be185d"], "clock": ["#22c55e", "#15803d"], "sofa": ["#a78bfa", "#6d28d9"], "window": ["#fb923c", "#c2410c"], "fridge": ["#facc15", "#a16207"], "fan": ["#34d399", "#047857"], "television": ["#f59e0b", "#b45309"], "cup": ["#38bdf8", "#0369a1"], "plate": ["#f472b6", "#be185d"], "spoon": ["#22c55e", "#15803d"], "key": ["#a78bfa", "#6d28d9"], "bag": ["#fb923c", "#c2410c"], "shirt": ["#facc15", "#a16207"], "shoes": ["#34d399", "#047857"], "cap": ["#f59e0b", "#b45309"], "dress": ["#38bdf8", "#0369a1"], "socks": ["#f472b6", "#be185d"], "jacket": ["#22c55e", "#15803d"], "pants": ["#a78bfa", "#6d28d9"], "gloves": ["#fb923c", "#c2410c"], "coat": ["#facc15", "#a16207"], "scarf": ["#34d399", "#047857"], "belt": ["#f59e0b", "#b45309"], "watch": ["#38bdf8", "#0369a1"], "car": ["#f472b6", "#be185d"], "bus": ["#22c55e", "#15803d"], "train": ["#a78bfa", "#6d28d9"], "bicycle": ["#fb923c", "#c2410c"], "aeroplane": ["#facc15", "#a16207"], "boat": ["#34d399", "#047857"], "truck": ["#f59e0b", "#b45309"], "motorcycle": ["#38bdf8", "#0369a1"], "helicopter": ["#f472b6", "#be185d"], "ship": ["#22c55e", "#15803d"], "scooter": ["#a78bfa", "#6d28d9"], "rickshaw": ["#fb923c", "#c2410c"], "ambulance": ["#facc15", "#a16207"], "firetruck": ["#34d399", "#047857"], "sun": ["#f59e0b", "#b45309"], "rain": ["#38bdf8", "#0369a1"], "cloud": ["#f472b6", "#be185d"], "snow": ["#22c55e", "#15803d"], "wind": ["#a78bfa", "#6d28d9"], "rainbow": ["#fb923c", "#c2410c"], "lightning": ["#facc15", "#a16207"], "fog": ["#34d399", "#047857"], "storm": ["#f59e0b", "#b45309"], "hail": ["#38bdf8", "#0369a1"], "hotweather": ["#f472b6", "#be185d"], "coldweather": ["#22c55e", "#15803d"], "day": ["#a78bfa", "#6d28d9"], "night": ["#fb923c", "#c2410c"], "morning": ["#facc15", "#a16207"], "evening": ["#34d399", "#047857"], "sunrise": ["#f59e0b", "#b45309"], "sunset": ["#38bdf8", "#0369a1"], "noon": ["#f472b6", "#be185d"], "midnight": ["#22c55e", "#15803d"], "happy": ["#a78bfa", "#6d28d9"], "sad": ["#fb923c", "#c2410c"], "angry": ["#facc15", "#a16207"], "sleepy": ["#34d399", "#047857"], "surprised": ["#f59e0b", "#b45309"], "scared": ["#38bdf8", "#0369a1"], "hungry": ["#f472b6", "#be185d"], "thirsty": ["#22c55e", "#15803d"], "proud": ["#a78bfa", "#6d28d9"], "shy": ["#fb923c", "#c2410c"], "sick": ["#facc15", "#a16207"], "tired": ["#34d399", "#047857"], "salaam": ["#f59e0b", "#b45309"], "thanks": ["#38bdf8", "#0369a1"], "please": ["#f472b6", "#be185d"], "sorry": ["#22c55e", "#15803d"], "wash": ["#a78bfa", "#6d28d9"], "brush": ["#fb923c", "#c2410c"], "eat": ["#facc15", "#a16207"], "sleep": ["#34d399", "#047857"], "share": ["#f59e0b", "#b45309"], "help": ["#38bdf8", "#0369a1"], "listen": ["#f472b6", "#be185d"], "tidy": ["#22c55e", "#15803d"], "road": ["#a78bfa", "#6d28d9"], "hot": ["#fb923c", "#c2410c"], "parents": ["#facc15", "#a16207"], "school": ["#34d399", "#047857"], "look": ["#f59e0b", "#b45309"], "holdhand": ["#38bdf8", "#0369a1"], "seatbelt": ["#f472b6", "#be185d"], "fire": ["#22c55e", "#15803d"], "helmet": ["#a78bfa", "#6d28d9"], "norun": ["#fb923c", "#c2410c"], "stayparents": ["#facc15", "#a16207"], "crossing": ["#34d399", "#047857"], "big": ["#f59e0b", "#b45309"], "small": ["#38bdf8", "#0369a1"], "more": ["#f472b6", "#be185d"], "less": ["#22c55e", "#15803d"], "up": ["#a78bfa", "#6d28d9"], "down": ["#fb923c", "#c2410c"], "inside": ["#facc15", "#a16207"], "outside": ["#34d399", "#047857"], "fast": ["#f59e0b", "#b45309"], "slow": ["#38bdf8", "#0369a1"], "open": ["#f472b6", "#be185d"], "closed": ["#22c55e", "#15803d"]};
function eyes(y){return `<circle cx="38" cy="${y}" r="4" fill="#111827"/><circle cx="62" cy="${y}" r="4" fill="#111827"/>`}
function smile(y){return `<path d="M38 ${y} Q50 ${y+8} 62 ${y}" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>`}
function animalArt(pic,c1,c2){
  const ears={
    cat:`<path d="M22 38 L26 12 L44 28Z" fill="${c1}"/><path d="M78 38 L74 12 L56 28Z" fill="${c1}"/>`,
    dog:`<ellipse cx="20" cy="48" rx="12" ry="24" fill="${c2}"/><ellipse cx="80" cy="48" rx="12" ry="24" fill="${c2}"/>`,
    lion:`<circle cx="50" cy="52" r="44" fill="none" stroke="${c2}" stroke-width="12" stroke-dasharray="9 6"/>`,
    elephant:`<ellipse cx="16" cy="52" rx="14" ry="24" fill="${c2}"/><ellipse cx="84" cy="52" rx="14" ry="24" fill="${c2}"/>`,
    horse:`<path d="M34 30 L40 8 L48 28Z" fill="${c2}"/><path d="M66 30 L60 8 L52 28Z" fill="${c2}"/><path d="M50 6 Q66 30 62 58 L54 30Z" fill="#3f2d20"/>`,
    cow:`<path d="M24 30 Q10 18 18 10 Q30 14 32 26Z" fill="#fde68a"/><path d="M76 30 Q90 18 82 10 Q70 14 68 26Z" fill="#fde68a"/><ellipse cx="18" cy="42" rx="10" ry="7" fill="${c2}"/><ellipse cx="82" cy="42" rx="10" ry="7" fill="${c2}"/>`,
    monkey:`<circle cx="16" cy="50" r="13" fill="${c2}"/><circle cx="84" cy="50" r="13" fill="${c2}"/>`,
    rabbit:`<ellipse cx="34" cy="20" rx="9" ry="20" fill="${c1}"/><ellipse cx="66" cy="20" rx="9" ry="20" fill="${c1}"/><ellipse cx="34" cy="22" rx="4" ry="13" fill="#f9a8d4"/><ellipse cx="66" cy="22" rx="4" ry="13" fill="#f9a8d4"/>`,
    bear:`<circle cx="24" cy="26" r="13" fill="${c1}"/><circle cx="76" cy="26" r="13" fill="${c1}"/><circle cx="24" cy="26" r="6" fill="${c2}"/><circle cx="76" cy="26" r="6" fill="${c2}"/>`,
    tiger:`<circle cx="24" cy="26" r="12" fill="${c1}"/><circle cx="76" cy="26" r="12" fill="${c1}"/>`,
    zebra:`<path d="M36 28 L42 8 L48 28Z" fill="${c1}"/><path d="M64 28 L58 8 L52 28Z" fill="${c1}"/><path d="M50 4 L56 34 L44 34Z" fill="#111827"/>`,
    giraffe:`<path d="M34 26 L32 8" stroke="${c2}" stroke-width="6" stroke-linecap="round"/><path d="M66 26 L68 8" stroke="${c2}" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="8" r="6" fill="${c2}"/><circle cx="68" cy="8" r="6" fill="${c2}"/>`,
    kangaroo:`<ellipse cx="30" cy="18" rx="8" ry="18" fill="${c1}"/><ellipse cx="70" cy="18" rx="8" ry="18" fill="${c1}"/>`,
    goat:`<path d="M28 28 Q14 22 18 8 Q32 12 36 24Z" fill="#d6d3d1"/><path d="M72 28 Q86 22 82 8 Q68 12 64 24Z" fill="#d6d3d1"/>`,
    sheep:`<circle cx="28" cy="30" r="13" fill="#fff"/><circle cx="50" cy="22" r="15" fill="#fff"/><circle cx="72" cy="30" r="13" fill="#fff"/>`
  };
  if(pic==="fish")return `<path d="M14 52 Q40 24 68 38 L88 22 L84 52 L88 80 L68 66 Q40 82 14 52Z" fill="${c1}"/><circle cx="34" cy="48" r="4" fill="#111827"/><path d="M48 36 Q56 52 48 68" fill="none" stroke="${c2}" stroke-width="4"/>`;
  if(pic==="butterfly")return `<ellipse cx="30" cy="38" rx="20" ry="15" fill="${c1}"/><ellipse cx="70" cy="38" rx="20" ry="15" fill="${c1}"/><ellipse cx="32" cy="66" rx="17" ry="13" fill="${c2}"/><ellipse cx="68" cy="66" rx="17" ry="13" fill="${c2}"/><rect x="46" y="28" width="8" height="48" rx="4" fill="#111827"/><path d="M48 28 Q38 12 30 14 M52 28 Q62 12 70 14" stroke="#111827" stroke-width="3" fill="none"/>`;
  if(pic==="penguin")return `<ellipse cx="50" cy="54" rx="30" ry="40" fill="#1f2937"/><ellipse cx="50" cy="62" rx="19" ry="28" fill="#fff"/>${eyes(38)}<path d="M43 46 L57 46 L50 54Z" fill="#f59e0b"/><ellipse cx="36" cy="95" rx="10" ry="4" fill="#f59e0b"/><ellipse cx="64" cy="95" rx="10" ry="4" fill="#f59e0b"/>`;
  if(pic==="owl")return `<ellipse cx="50" cy="54" rx="34" ry="40" fill="${c1}"/><circle cx="36" cy="44" r="13" fill="#fff"/><circle cx="64" cy="44" r="13" fill="#fff"/><circle cx="36" cy="44" r="6" fill="#111827"/><circle cx="64" cy="44" r="6" fill="#111827"/><path d="M44 58 L56 58 L50 67Z" fill="#f59e0b"/><ellipse cx="50" cy="80" rx="17" ry="11" fill="${c2}"/>`;
  if(pic==="frog")return `<circle cx="32" cy="30" r="13" fill="${c1}"/><circle cx="68" cy="30" r="13" fill="${c1}"/><circle cx="32" cy="30" r="6" fill="#fff"/><circle cx="68" cy="30" r="6" fill="#fff"/><circle cx="32" cy="30" r="3" fill="#111827"/><circle cx="68" cy="30" r="3" fill="#111827"/><ellipse cx="50" cy="62" rx="36" ry="30" fill="${c1}"/><path d="M28 62 Q50 80 72 62" fill="none" stroke="#14532d" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="66" r="6" fill="#f9a8d4"/><circle cx="74" cy="66" r="6" fill="#f9a8d4"/>`;
  if(pic==="duck")return `<circle cx="50" cy="42" r="27" fill="${c1}"/>${eyes(38)}<ellipse cx="50" cy="54" rx="17" ry="9" fill="#f97316"/><ellipse cx="50" cy="82" rx="32" ry="15" fill="${c1}"/><path d="M28 78 Q50 66 72 78" fill="none" stroke="${c2}" stroke-width="5"/>`;
  let extra="";
  if(pic==="cat")extra=`<path d="M14 60 L34 64 M14 72 L34 70 M86 60 L66 64 M86 72 L66 70" stroke="#374151" stroke-width="2"/><path d="M38 30 L42 40 M50 28 L50 38 M62 30 L58 40" stroke="${c2}" stroke-width="3"/>`;
  if(pic==="dog")extra=`<circle cx="66" cy="46" r="11" fill="${c2}" opacity=".55"/>`;
  if(pic==="elephant")extra=`<path d="M50 60 Q46 84 58 90" fill="none" stroke="${c2}" stroke-width="10" stroke-linecap="round"/><path d="M34 70 Q30 80 38 84 M66 70 Q70 80 62 84" fill="none" stroke="#fff" stroke-width="4"/>`;
  if(pic==="cow")extra=`<ellipse cx="34" cy="42" rx="12" ry="9" fill="#111827" opacity=".75"/><ellipse cx="50" cy="74" rx="19" ry="13" fill="#f9a8d4"/><circle cx="43" cy="74" r="3" fill="#9d174d"/><circle cx="57" cy="74" r="3" fill="#9d174d"/>`;
  if(pic==="monkey")extra=`<ellipse cx="50" cy="58" rx="25" ry="24" fill="#fde68a"/>`;
  if(pic==="rabbit")extra=`<rect x="45" y="72" width="10" height="11" rx="2" fill="#fff" stroke="#d1d5db"/>`;
  if(pic==="tiger"||pic==="zebra")extra=`<path d="M30 34 L38 46 M70 34 L62 46 M50 28 L50 42 M24 58 L36 60 M76 58 L64 60" stroke="#111827" stroke-width="4" stroke-linecap="round"/>`;
  if(pic==="giraffe")extra=`<circle cx="32" cy="52" r="7" fill="${c2}"/><circle cx="68" cy="44" r="6" fill="${c2}"/><circle cx="58" cy="72" r="8" fill="${c2}"/>`;
  if(pic==="kangaroo")extra=`<ellipse cx="50" cy="76" rx="17" ry="14" fill="#fde68a"/><circle cx="50" cy="70" r="8" fill="#d6a05a"/><circle cx="47" cy="68" r="2" fill="#111827"/><circle cx="53" cy="68" r="2" fill="#111827"/><ellipse cx="30" cy="94" rx="14" ry="5" fill="${c2}"/><ellipse cx="70" cy="94" rx="14" ry="5" fill="${c2}"/>`;
  if(pic==="sheep")extra=`<ellipse cx="50" cy="62" rx="20" ry="24" fill="#78716c"/>`;
  if(pic==="bear")extra=`<ellipse cx="50" cy="70" rx="16" ry="12" fill="#fde68a"/>`;
  if(pic==="goat")extra=`<path d="M42 84 L50 98 L58 84Z" fill="#e7e5e4"/>`;
  if(pic==="horse"||pic==="zebra"||pic==="giraffe")extra+=`<ellipse cx="50" cy="76" rx="17" ry="12" fill="${c2}" opacity=".45"/><circle cx="43" cy="76" r="3" fill="#111827"/><circle cx="57" cy="76" r="3" fill="#111827"/>`;
  const longFace=["horse","zebra","giraffe","kangaroo"].includes(pic);
  return (ears[pic]||"")+`<ellipse cx="50" cy="58" rx="${longFace?27:35}" ry="${longFace?38:33}" fill="${c1}"/>`+extra+eyes(52)+
    (["cow","horse","zebra","giraffe","elephant","sheep"].includes(pic)?"":`<ellipse cx="50" cy="66" rx="7" ry="5" fill="${pic==="cat"?"#ef4444":"#111827"}"/>`+smile(74));
}
function produceArt(pic,c1,c2){
  const leaf=`<path d="M50 26 Q54 10 70 10 Q68 26 52 28Z" fill="#22c55e"/><path d="M50 28 Q50 16 57 11" fill="none" stroke="#92400e" stroke-width="4"/>`;
  const round=(extra="")=>leaf+`<circle cx="50" cy="62" r="31" fill="${c1}"/><ellipse cx="38" cy="50" rx="8" ry="12" fill="#fff" opacity=".35"/>`+extra;
  switch(pic){
    case "banana":return `<path d="M24 22 Q28 78 84 84 Q42 94 22 42 Q17 27 24 22Z" fill="#facc15"/><path d="M29 33 Q38 69 73 77" fill="none" stroke="#eab308" stroke-width="5"/>`;
    case "grapes":return leaf+[[38,44],[56,42],[70,52],[30,60],[48,60],[64,68],[40,76],[55,80]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${c1}"/>`).join("");
    case "strawberry":return `<path d="M50 92 Q18 62 24 38 Q34 24 50 30 Q66 24 76 38 Q82 62 50 92Z" fill="#ef4444"/><path d="M28 32 Q50 16 72 32 L60 38 L50 28 L40 38Z" fill="#22c55e"/>`+[[38,48],[55,46],[47,62],[62,64],[50,78]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3" ry="5" fill="#fde68a"/>`).join("");
    case "pineapple":return `<path d="M50 30 L38 8 L48 24 L56 6 L60 24 L74 12 L64 30Z" fill="#16a34a"/><ellipse cx="50" cy="63" rx="27" ry="33" fill="#facc15"/><path d="M30 44 L70 82 M70 44 L30 82 M28 63 L72 63" stroke="#d97706" stroke-width="3"/>`;
    case "watermelon":return `<path d="M12 34 Q50 98 88 34Z" fill="#16a34a"/><path d="M19 36 Q50 90 81 36Z" fill="#f8fafc"/><path d="M25 38 Q50 82 75 38Z" fill="#ef4444"/>`+[[40,50],[55,55],[48,66]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3" ry="5" fill="#111827"/>`).join("");
    case "pear":return leaf+`<path d="M50 28 Q62 42 72 58 Q82 84 50 90 Q18 84 28 58 Q38 42 50 28Z" fill="${c1}"/>`;
    case "lemon":return `<ellipse cx="50" cy="56" rx="36" ry="26" fill="#facc15" transform="rotate(-25 50 56)"/><circle cx="20" cy="72" r="7" fill="#eab308"/><circle cx="80" cy="40" r="7" fill="#eab308"/>`;
    case "kiwi":return `<circle cx="50" cy="54" r="36" fill="#92400e"/><circle cx="50" cy="54" r="29" fill="#84cc16"/><circle cx="50" cy="54" r="11" fill="#ecfccb"/>`+Array.from({length:10},(_,i)=>{const a=i/10*6.28;return `<circle cx="${50+19*Math.cos(a)}" cy="${54+19*Math.sin(a)}" r="2.4" fill="#111827"/>`}).join("");
    case "cherry":return `<path d="M62 14 Q44 34 34 58 M62 14 Q72 36 70 56" fill="none" stroke="#16a34a" stroke-width="4"/><path d="M62 14 Q78 4 88 14 Q76 26 62 14Z" fill="#22c55e"/><circle cx="34" cy="70" r="17" fill="#dc2626"/><circle cx="70" cy="68" r="17" fill="#ef4444"/><circle cx="28" cy="63" r="5" fill="#fff" opacity=".6"/><circle cx="64" cy="61" r="5" fill="#fff" opacity=".6"/>`;
    case "coconut":return `<path d="M16 42 Q50 96 84 42Z" fill="#92400e"/><ellipse cx="50" cy="42" rx="34" ry="11" fill="#fff7ed"/><ellipse cx="50" cy="42" rx="24" ry="7" fill="#e7e5e4"/>`;
    case "dates":return `<path d="M50 12 Q46 34 34 48 M50 12 Q54 34 66 48 M50 12 L50 52" stroke="#92400e" stroke-width="4" fill="none"/>`+[[32,58],[50,64],[68,58],[41,78],[59,78]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="10" ry="16" fill="#7c2d12"/>`).join("");
    case "carrot":return `<path d="M42 30 Q30 10 20 14 Q30 30 42 36 M52 28 Q52 8 62 6 Q64 24 54 34 M58 32 Q74 16 82 22 Q70 36 58 38" fill="#22c55e"/><path d="M34 36 L68 36 L52 94Z" fill="#f97316"/><path d="M42 52 L58 52 M46 68 L56 68" stroke="#c2410c" stroke-width="4"/>`;
    case "potato":return `<ellipse cx="50" cy="56" rx="36" ry="28" fill="#c68b4e" transform="rotate(-18 50 56)"/>`+[[36,48],[58,42],[66,62],[44,70]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#92400e"/>`).join("");
    case "pea":return `<path d="M18 76 Q30 24 84 18 Q82 72 30 88 Q16 88 18 76Z" fill="#16a34a"/>`+[[36,66],[50,52],[64,38]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#86efac"/>`).join("");
    case "onion":return `<path d="M50 14 Q58 28 72 44 Q86 72 50 90 Q14 72 28 44 Q42 28 50 14Z" fill="#c084fc"/><path d="M50 24 Q34 50 40 84 M50 24 Q66 50 60 84" fill="none" stroke="#7e22ce" stroke-width="3"/>`;
    case "cucumber":return `<rect x="16" y="38" width="70" height="27" rx="14" fill="#16a34a" transform="rotate(-18 50 52)"/><path d="M24 44 L78 30 M26 58 L80 44" stroke="#bbf7d0" stroke-width="4"/>`;
    case "pumpkin":return `<path d="M50 26 Q54 12 66 12 L62 28Z" fill="#16a34a"/><ellipse cx="50" cy="62" rx="38" ry="30" fill="#f97316"/><path d="M34 36 Q26 62 34 88 M66 36 Q74 62 66 88 M50 32 L50 92" fill="none" stroke="#c2410c" stroke-width="3"/>`;
    case "cauliflower":return `<path d="M22 78 Q14 52 34 48 L50 88 L66 48 Q86 52 78 78 Q64 92 50 84 Q36 92 22 78Z" fill="#22c55e"/>`+[[34,44],[50,34],[66,44],[42,56],[60,56]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="#fff7ed"/>`).join("");
    case "garlic":return `<path d="M50 12 Q56 30 70 46 Q84 74 50 90 Q16 74 30 46 Q44 30 50 12Z" fill="#f5f5f4"/><path d="M50 30 L50 86 M36 42 Q34 66 42 84 M64 42 Q66 66 58 84" stroke="#d6d3d1" stroke-width="3" fill="none"/>`;
    case "ginger":return `<path d="M34 30 Q52 18 62 34 Q84 30 80 52 Q92 70 70 76 Q66 94 46 84 Q24 90 24 68 Q8 54 26 44 Q24 28 34 30Z" fill="#e7c08a"/><path d="M38 48 Q50 42 60 50 M42 68 Q54 62 66 68" stroke="#b45309" stroke-width="3" fill="none"/>`;
    case "chili":return `<path d="M62 24 Q88 48 70 76 Q52 96 24 90 Q52 76 56 48 Q58 32 62 24Z" fill="#dc2626"/><path d="M62 24 Q66 10 80 10 Q76 24 64 28Z" fill="#16a34a"/>`;
    case "brinjal":return `<path d="M42 34 Q30 14 52 12 Q72 16 62 36Z" fill="#16a34a"/><path d="M44 32 Q78 40 76 66 Q72 92 44 88 Q20 80 28 54 Q32 38 44 32Z" fill="#7e22ce"/><ellipse cx="42" cy="54" rx="7" ry="14" fill="#fff" opacity=".3"/>`;
    case "okra":return `<path d="M36 88 L58 22 Q66 14 72 22 L58 88Z" fill="#16a34a"/><path d="M48 82 L64 26" stroke="#bbf7d0" stroke-width="4"/><path d="M58 22 L50 8 L68 12Z" fill="#15803d"/>`;
    case "spinach":return [0,1,2].map(i=>`<path d="M${34+i*16} 88 Q${18+i*16} 44 ${42+i*14} 16 Q${58+i*12} 48 ${44+i*16} 88Z" fill="${i%2?"#22c55e":"#16a34a"}"/>`).join("");
    case "corn":return `<path d="M34 88 Q18 54 36 34 L50 88Z" fill="#16a34a"/><path d="M66 88 Q82 54 64 34 L50 88Z" fill="#22c55e"/><ellipse cx="50" cy="50" rx="17" ry="34" fill="#facc15"/><path d="M40 24 L40 78 M50 20 L50 82 M60 24 L60 78 M34 42 L66 42 M34 60 L66 60" stroke="#d97706" stroke-width="2"/>`;
    case "cabbage":return `<circle cx="50" cy="56" r="36" fill="#86efac"/><path d="M50 24 Q28 44 34 84 M50 24 Q72 44 66 84 M22 52 Q50 38 78 52" fill="none" stroke="#16a34a" stroke-width="3"/>`;
    case "apple":return leaf+`<path d="M50 34 Q62 24 74 36 Q88 52 76 76 Q64 94 50 88 Q36 94 24 76 Q12 52 26 36 Q38 24 50 34Z" fill="#ef4444"/><ellipse cx="38" cy="52" rx="7" ry="12" fill="#fff" opacity=".35"/>`;
    case "orange":return leaf+`<circle cx="50" cy="62" r="31" fill="#f97316"/>`+[[36,50],[52,44],[64,58],[42,72],[60,76]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.5" fill="#c2410c"/>`).join("");
    case "mango":return leaf+`<path d="M38 28 Q72 22 80 48 Q86 76 58 90 Q30 96 24 70 Q20 40 38 28Z" fill="#fbbf24"/><path d="M30 44 Q44 30 66 34 Q48 44 34 62Z" fill="#f97316" opacity=".65"/>`;
    case "peach":return leaf+`<circle cx="50" cy="62" r="31" fill="#fdba74"/><path d="M50 32 Q40 58 50 92" fill="none" stroke="#ea580c" stroke-width="4"/><ellipse cx="36" cy="52" rx="9" ry="13" fill="#fda4af" opacity=".7"/>`;
    case "plum":return leaf+`<ellipse cx="50" cy="62" rx="27" ry="32" fill="#7e22ce"/><path d="M50 32 Q42 60 50 92" fill="none" stroke="#581c87" stroke-width="4"/><ellipse cx="39" cy="52" rx="6" ry="12" fill="#fff" opacity=".35"/>`;
    case "tomato":return `<circle cx="50" cy="62" r="32" fill="#ef4444"/><path d="M32 36 L46 28 L50 38 L56 26 L68 36 L56 42 L44 42Z" fill="#16a34a"/><ellipse cx="38" cy="54" rx="7" ry="11" fill="#fff" opacity=".35"/>`;
    default:return round(pic==="tomato"?`<path d="M34 30 L50 20 L66 30 L56 36 L50 28 L44 36Z" fill="#16a34a"/>`:"");
  }
}
function objectArt(pic,c1,c2){
  const person=(hair,cloth,extra="")=>`<circle cx="50" cy="34" r="19" fill="#f2c49b"/>${hair}${eyes(34)}${smile(42)}<path d="M28 92 L34 58 Q50 50 66 58 L72 92Z" fill="${cloth}"/>${extra}`;
  const vehicle=(body,extra="")=>`<path d="M14 66 L20 44 Q22 36 32 36 L66 36 Q80 38 86 54 L88 66Z" fill="${body}"/><rect x="28" y="42" width="18" height="14" fill="#bae6fd"/><rect x="52" y="42" width="18" height="14" fill="#bae6fd"/><circle cx="30" cy="72" r="10" fill="#111827"/><circle cx="72" cy="72" r="10" fill="#111827"/><circle cx="30" cy="72" r="4" fill="#e5e7eb"/><circle cx="72" cy="72" r="4" fill="#e5e7eb"/>${extra}`;
  const face=(mouth,extra="",bg="#fde68a")=>`<circle cx="50" cy="52" r="36" fill="${bg}"/>${extra}${mouth}`;
  switch(pic){
    case "milk":return `<rect x="36" y="24" width="28" height="62" rx="7" fill="#fff" stroke="#93c5fd" stroke-width="3"/><rect x="42" y="12" width="16" height="13" fill="#2563eb"/><rect x="36" y="48" width="28" height="22" fill="#dbeafe"/><circle cx="50" cy="59" r="7" fill="#2563eb"/>`;
    case "water":return `<path d="M32 24 L68 24 L62 88 L38 88Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/><path d="M35 44 L65 44 L62 84 L38 84Z" fill="#38bdf8"/><path d="M50 8 Q60 20 50 26 Q40 20 50 8Z" fill="#0284c7"/>`;
    case "bread":return `<path d="M22 48 Q16 26 50 24 Q84 26 78 48 L78 78 L22 78Z" fill="#d97706"/><path d="M34 38 L42 46 M50 36 L58 44 M64 38 L70 45" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>`;
    case "egg":return `<ellipse cx="50" cy="56" rx="30" ry="38" fill="#fff7ed" stroke="#e7e5e4" stroke-width="3"/><circle cx="50" cy="62" r="15" fill="#f59e0b"/>`;
    case "cheese":return `<path d="M14 70 L84 34 L84 74Z" fill="#facc15"/><circle cx="58" cy="58" r="8" fill="#eab308"/><circle cx="38" cy="66" r="6" fill="#eab308"/><circle cx="74" cy="50" r="5" fill="#eab308"/>`;
    case "rice":return `<path d="M18 54 L82 54 Q78 86 50 88 Q22 86 18 54Z" fill="#2563eb"/><ellipse cx="50" cy="52" rx="30" ry="13" fill="#fff"/><path d="M36 46 L44 52 M52 42 L58 50 M64 46 L58 52" stroke="#d6d3d1" stroke-width="3"/>`;
    case "juice":return `<rect x="34" y="32" width="34" height="56" rx="6" fill="#fb923c"/><path d="M58 32 L72 10" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><circle cx="51" cy="60" r="13" fill="#fff"/><circle cx="51" cy="60" r="8" fill="#f97316"/>`;
    case "cake":return `<rect x="22" y="58" width="56" height="28" rx="6" fill="#f9a8d4"/><rect x="28" y="40" width="44" height="22" rx="6" fill="#fff"/><path d="M50 40 L50 24" stroke="#2563eb" stroke-width="5"/><ellipse cx="50" cy="18" rx="6" ry="9" fill="#f59e0b"/>`;
    case "honey":return `<rect x="32" y="34" width="36" height="52" rx="10" fill="#f59e0b"/><rect x="38" y="22" width="24" height="13" fill="#92400e"/><ellipse cx="50" cy="60" rx="13" ry="16" fill="#fde68a"/>`;
    case "jam":return `<rect x="32" y="36" width="36" height="50" rx="9" fill="#dc2626"/><rect x="36" y="24" width="28" height="13" fill="#facc15"/><circle cx="50" cy="62" r="12" fill="#fff"/><circle cx="50" cy="62" r="7" fill="#ef4444"/>`;
    case "soup":return `<path d="M16 52 L84 52 Q80 86 50 88 Q20 86 16 52Z" fill="#0f766e"/><ellipse cx="50" cy="50" rx="32" ry="11" fill="#fdba74"/><circle cx="40" cy="50" r="5" fill="#16a34a"/><circle cx="60" cy="50" r="5" fill="#dc2626"/><path d="M38 34 Q44 26 38 18 M58 34 Q64 26 58 18" stroke="#94a3b8" stroke-width="4" fill="none"/>`;
    case "salad":return `<path d="M16 56 L84 56 Q80 88 50 90 Q20 88 16 56Z" fill="#7c3aed"/><circle cx="34" cy="48" r="13" fill="#22c55e"/><circle cx="54" cy="42" r="14" fill="#86efac"/><circle cx="68" cy="50" r="11" fill="#16a34a"/><circle cx="46" cy="50" r="7" fill="#ef4444"/><circle cx="64" cy="44" r="6" fill="#f97316"/>`;
    case "yogurt":return `<path d="M30 36 L70 36 L64 86 L36 86Z" fill="#fff" stroke="#f9a8d4" stroke-width="3"/><ellipse cx="50" cy="36" rx="20" ry="8" fill="#fdf2f8"/><circle cx="50" cy="62" r="11" fill="#f9a8d4"/>`;
    case "butter":return `<rect x="20" y="58" width="60" height="22" rx="5" fill="#fde68a"/><path d="M28 58 L42 40 L82 40 L68 58Z" fill="#fef08a"/><rect x="14" y="80" width="72" height="7" rx="3" fill="#93c5fd"/>`;
    case "sandwich":return `<path d="M18 44 L82 44 L50 84Z" fill="#fde68a"/><path d="M24 50 L76 50 L50 80Z" fill="#fff7ed"/><path d="M30 56 Q50 48 70 56" stroke="#22c55e" stroke-width="6" fill="none"/><circle cx="50" cy="62" r="7" fill="#ef4444"/>`;
    case "biscuit":return `<circle cx="50" cy="54" r="36" fill="#d97706"/>`+[[36,42],[58,38],[66,60],[44,68],[52,54]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#7c2d12"/>`).join("");
    case "eye":return `<path d="M10 52 Q50 16 90 52 Q50 88 10 52Z" fill="#fff" stroke="#111827" stroke-width="3"/><circle cx="50" cy="52" r="17" fill="#92400e"/><circle cx="50" cy="52" r="8" fill="#111827"/><circle cx="56" cy="46" r="3" fill="#fff"/>`;
    case "ear":return `<path d="M62 14 Q88 28 80 58 Q74 84 48 88 Q28 84 34 60 Q38 44 52 40 Q40 30 48 20 Q54 12 62 14Z" fill="#f2c49b"/><path d="M58 34 Q70 44 62 62 Q54 72 46 64" fill="none" stroke="#b45309" stroke-width="4"/>`;
    case "nose":return `<path d="M56 12 Q48 42 38 62 Q34 76 50 78 L72 78" fill="none" stroke="#d97706" stroke-width="9" stroke-linecap="round"/><circle cx="62" cy="72" r="4" fill="#92400e"/>`;
    case "hand":return `<path d="M34 88 L34 48 Q34 38 42 40 L42 24 Q42 16 49 18 L50 38 L52 18 Q59 16 60 24 L60 40 L64 24 Q71 24 70 34 L68 52 Q78 44 84 52 Q82 78 62 88Z" fill="#f2c49b"/>`;
    case "foot":return `<path d="M38 14 Q58 12 58 42 Q58 62 74 74 Q86 84 74 90 L36 90 Q26 88 30 72 L36 44Z" fill="#f2c49b"/>`+[[34,16],[46,12],[57,14]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#f2c49b"/>`).join("");
    case "hair":return `<circle cx="50" cy="56" r="30" fill="#f2c49b"/><path d="M20 54 Q16 16 50 14 Q84 16 80 54 Q70 34 50 34 Q30 34 20 54Z" fill="#3f2d20"/>${eyes(56)}${smile(66)}`;
    case "mouth":return `<path d="M18 52 Q36 30 50 44 Q64 30 82 52 Q66 82 50 80 Q34 82 18 52Z" fill="#dc2626"/><path d="M30 52 Q50 64 70 52 Q62 72 50 71 Q38 72 30 52Z" fill="#7f1d1d"/><rect x="38" y="50" width="24" height="9" fill="#fff"/>`;
    case "teeth":return `<path d="M20 34 Q50 22 80 34 L76 66 Q68 88 58 66 L50 78 L42 66 Q32 88 24 66Z" fill="#fff" stroke="#d1d5db" stroke-width="3"/><path d="M20 34 Q50 46 80 34" fill="none" stroke="#f472b6" stroke-width="8"/>`;
    case "leg":return `<path d="M40 10 L62 10 L58 58 L76 78 Q82 88 68 90 L40 90Z" fill="#2563eb"/><ellipse cx="62" cy="90" rx="18" ry="7" fill="#111827"/>`;
    case "arm":return `<path d="M26 16 Q52 30 62 58 L78 78" fill="none" stroke="#f2c49b" stroke-width="20" stroke-linecap="round"/><path d="M20 10 L44 22 L36 42 L14 30Z" fill="#22c55e"/><circle cx="80" cy="80" r="11" fill="#f2c49b"/>`;
    case "finger":return `<rect x="42" y="12" width="17" height="58" rx="8" fill="#f2c49b"/><path d="M30 88 L30 58 Q30 48 42 52 L59 52 Q72 52 70 66 L68 88Z" fill="#f2c49b"/><ellipse cx="50" cy="22" rx="6" ry="8" fill="#fde68a"/>`;
    case "toe":return `<path d="M24 84 Q24 50 52 44 L82 60 Q90 78 72 84Z" fill="#f2c49b"/>`+[[30,52],[44,44],[58,46],[70,54]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${9-i}" fill="#f2c49b"/>`).join("");
    case "knee":return `<path d="M36 8 L64 8 L60 44 Q76 56 62 70 L64 94 L38 94 L42 66 Q28 54 40 42Z" fill="#f2c49b"/><circle cx="51" cy="56" r="13" fill="#e8b07d"/>`;
    case "shoulder":return `<circle cx="42" cy="30" r="17" fill="#f2c49b"/><path d="M24 92 L28 58 Q30 44 48 44 L66 48 Q82 54 84 92Z" fill="#7c3aed"/><circle cx="66" cy="54" r="13" fill="#8b5cf6"/>`;
    case "neck":return `<circle cx="50" cy="28" r="20" fill="#f2c49b"/><rect x="41" y="44" width="18" height="24" fill="#e8b07d"/><path d="M22 92 L30 70 Q50 62 70 70 L78 92Z" fill="#0284c7"/>`;
    case "cheek":return `<circle cx="50" cy="52" r="36" fill="#f2c49b"/>${eyes(46)}${smile(62)}<circle cx="30" cy="60" r="9" fill="#f9a8d4"/><circle cx="70" cy="60" r="9" fill="#f9a8d4"/>`;
    case "mother":return person(`<path d="M28 40 Q24 8 50 8 Q76 8 72 40 L76 66 L64 66 L64 34 Q50 24 36 34 L36 66 L24 66Z" fill="#3f2d20"/>`,"#db2777");
    case "father":return person(`<path d="M30 32 Q34 12 50 12 Q66 12 70 32 Q58 22 50 24 Q40 22 30 32Z" fill="#111827"/>`,"#2563eb");
    case "sister":return person(`<path d="M30 38 Q28 12 50 12 Q72 12 70 38 L72 56 L62 56 L62 32 Q50 24 38 32 L38 56 L28 56Z" fill="#92400e"/><path d="M62 16 L78 8 L76 24Z M62 16 L48 8 L50 24Z" fill="#f472b6"/>`,"#f472b6");
    case "brother":return person(`<path d="M32 30 Q38 13 52 15 Q66 17 68 30 Q54 21 42 24 Q34 26 32 30Z" fill="#111827"/>`,"#f97316",`<circle cx="74" cy="78" r="13" fill="#ef4444"/><path d="M64 70 Q74 78 84 70" fill="none" stroke="#fff" stroke-width="3"/>`);
    case "baby":return `<circle cx="50" cy="44" r="28" fill="#fde2c4"/><path d="M50 16 Q58 6 66 14" fill="none" stroke="#92400e" stroke-width="4"/>${eyes(42)}<circle cx="50" cy="58" r="9" fill="#38bdf8"/><circle cx="50" cy="58" r="4" fill="#fff"/><path d="M30 92 Q36 72 50 72 Q64 72 70 92Z" fill="#facc15"/>`;
    case "grandmother":return person(`<circle cx="50" cy="12" r="11" fill="#e5e7eb"/><path d="M30 34 Q34 14 50 14 Q66 14 70 34 Q58 24 50 26 Q40 24 30 34Z" fill="#e5e7eb"/>`,"#7c3aed",`<circle cx="41" cy="34" r="8" fill="none" stroke="#111827" stroke-width="2"/><circle cx="59" cy="34" r="8" fill="none" stroke="#111827" stroke-width="2"/>`);
    case "grandfather":return person(`<path d="M32 28 Q40 14 50 16 Q60 14 68 28 Q58 20 50 22 Q40 20 32 28Z" fill="#e5e7eb"/>`,"#0f766e",`<path d="M36 44 Q50 66 64 44 Q62 68 50 70 Q38 68 36 44Z" fill="#e5e7eb"/><circle cx="41" cy="34" r="8" fill="none" stroke="#111827" stroke-width="2"/><circle cx="59" cy="34" r="8" fill="none" stroke="#111827" stroke-width="2"/>`);
    case "uncle":return person(`<path d="M30 32 Q36 12 52 13 Q68 15 70 32 Q56 22 44 25 Q34 27 30 32Z" fill="#374151"/>`,"#0ea5e9",`<path d="M38 46 Q50 54 62 46 L60 54 Q50 60 40 54Z" fill="#374151"/>`);
    case "aunt":return person(`<circle cx="29" cy="44" r="4" fill="#facc15"/><circle cx="71" cy="44" r="4" fill="#facc15"/><path d="M28 42 Q26 10 50 10 Q74 10 72 42 L74 60 L64 60 L64 32 Q50 22 36 32 L36 60 L26 60Z" fill="#7c2d12"/>`,"#f59e0b");
    case "cousin":return person(`<path d="M31 31 Q38 13 54 15 Q68 18 69 31 Q54 21 42 25 Q34 27 31 31Z" fill="#b45309"/>`,"#22c55e");
    case "daughter":return person(`<path d="M50 14 L34 6 L36 22Z M50 14 L66 6 L64 22Z" fill="#f472b6"/><circle cx="28" cy="30" r="11" fill="#3f2d20"/><circle cx="72" cy="30" r="11" fill="#3f2d20"/><path d="M32 32 Q38 14 50 14 Q62 14 68 32 Q56 23 50 25 Q42 23 32 32Z" fill="#3f2d20"/>`,"#ec4899");
    case "son":return person(`<path d="M32 30 Q40 14 52 15 Q66 17 68 30 Q54 21 42 24 Q34 26 32 30Z" fill="#111827"/>`,"#38bdf8");
    case "chair":return `<rect x="30" y="14" width="12" height="44" fill="#92400e"/><rect x="30" y="52" width="46" height="11" fill="#b45309"/><rect x="34" y="63" width="9" height="27" fill="#92400e"/><rect x="64" y="63" width="9" height="27" fill="#92400e"/><rect x="30" y="24" width="34" height="9" fill="#b45309"/>`;
    case "table":return `<rect x="14" y="38" width="72" height="11" rx="4" fill="#92400e"/><rect x="22" y="49" width="9" height="40" fill="#78350f"/><rect x="69" y="49" width="9" height="40" fill="#78350f"/><rect x="34" y="28" width="32" height="8" rx="3" fill="#f59e0b"/>`;
    case "door":return `<rect x="28" y="10" width="44" height="82" rx="5" fill="#b45309"/><rect x="36" y="20" width="28" height="26" fill="#92400e"/><rect x="36" y="54" width="28" height="26" fill="#92400e"/><circle cx="64" cy="52" r="4" fill="#facc15"/>`;
    case "bed":return `<rect x="12" y="38" width="13" height="44" fill="#92400e"/><rect x="12" y="58" width="76" height="20" rx="6" fill="#38bdf8"/><rect x="24" y="48" width="26" height="15" rx="6" fill="#fff"/><rect x="48" y="58" width="40" height="20" fill="#f472b6"/>`;
    case "lamp":return `<path d="M34 16 L66 16 L76 46 L24 46Z" fill="#facc15"/><rect x="47" y="46" width="6" height="34" fill="#92400e"/><rect x="32" y="80" width="36" height="8" rx="4" fill="#78350f"/><circle cx="50" cy="34" r="8" fill="#fef08a"/>`;
    case "clock":return `<circle cx="50" cy="52" r="38" fill="#fff" stroke="#2563eb" stroke-width="6"/><path d="M50 52 L50 30 M50 52 L66 60" stroke="#111827" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#dc2626"/>`;
    case "sofa":return `<rect x="22" y="34" width="56" height="34" rx="13" fill="#7c3aed"/><rect x="12" y="50" width="20" height="30" rx="10" fill="#8b5cf6"/><rect x="68" y="50" width="20" height="30" rx="10" fill="#8b5cf6"/><rect x="28" y="62" width="44" height="18" rx="8" fill="#a78bfa"/>`;
    case "window":return `<rect x="22" y="14" width="56" height="72" fill="#bae6fd" stroke="#92400e" stroke-width="6"/><path d="M50 14 L50 86 M22 50 L78 50" stroke="#92400e" stroke-width="5"/><circle cx="36" cy="32" r="8" fill="#facc15"/>`;
    case "fridge":return `<rect x="30" y="10" width="40" height="82" rx="7" fill="#e5e7eb" stroke="#94a3b8" stroke-width="3"/><path d="M30 38 L70 38" stroke="#94a3b8" stroke-width="3"/><rect x="62" y="20" width="4" height="12" fill="#64748b"/><rect x="62" y="46" width="4" height="16" fill="#64748b"/>`;
    case "fan":return `<circle cx="50" cy="42" r="31" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>`+[0,120,240].map(a=>`<ellipse cx="50" cy="28" rx="10" ry="17" fill="#38bdf8" transform="rotate(${a} 50 42)"/>`).join("")+`<circle cx="50" cy="42" r="7" fill="#0369a1"/><path d="M50 73 L50 88 M34 92 L66 92" stroke="#0369a1" stroke-width="6"/>`;
    case "television":return `<rect x="14" y="24" width="72" height="48" rx="7" fill="#111827"/><rect x="20" y="30" width="60" height="36" fill="#38bdf8"/><path d="M36 24 L24 8 M64 24 L76 8" stroke="#374151" stroke-width="4"/><rect x="40" y="78" width="20" height="7" fill="#374151"/>`;
    case "cup":return `<path d="M28 32 L72 32 L66 84 L34 84Z" fill="#f472b6"/><path d="M72 42 Q90 46 82 62 Q76 72 68 68" fill="none" stroke="#db2777" stroke-width="6"/><ellipse cx="50" cy="32" rx="22" ry="7" fill="#fbcfe8"/>`;
    case "plate":return `<circle cx="50" cy="54" r="38" fill="#fff" stroke="#93c5fd" stroke-width="4"/><circle cx="50" cy="54" r="25" fill="#eff6ff"/><circle cx="50" cy="54" r="13" fill="#dbeafe"/>`;
    case "spoon":return `<ellipse cx="50" cy="28" rx="16" ry="21" fill="#cbd5e1"/><rect x="46" y="44" width="8" height="46" rx="4" fill="#94a3b8"/>`;
    case "key":return `<circle cx="34" cy="38" r="19" fill="none" stroke="#f59e0b" stroke-width="9"/><path d="M48 52 L84 88 M70 74 L82 64 M60 64 L72 54" stroke="#f59e0b" stroke-width="9" stroke-linecap="round"/>`;
    case "bag":return `<path d="M26 38 L74 38 L80 90 L20 90Z" fill="#22c55e"/><path d="M38 38 Q38 16 50 16 Q62 16 62 38" fill="none" stroke="#15803d" stroke-width="7"/><rect x="38" y="56" width="24" height="20" rx="5" fill="#bbf7d0"/>`;
    case "shirt":return `<path d="M36 18 L18 34 L30 48 L30 86 L70 86 L70 48 L82 34 L64 18 Q50 30 36 18Z" fill="#38bdf8"/><path d="M38 18 Q50 30 62 18" fill="none" stroke="#0369a1" stroke-width="4"/>`;
    case "shoes":return `<path d="M14 68 Q34 58 44 68 L46 80 L14 80Z" fill="#dc2626"/><path d="M54 68 Q74 58 86 68 L88 80 L54 80Z" fill="#dc2626"/><rect x="12" y="80" width="36" height="7" fill="#fff"/><rect x="52" y="80" width="38" height="7" fill="#fff"/>`;
    case "cap":return `<path d="M24 58 Q28 28 50 28 Q72 28 76 58Z" fill="#22c55e"/><path d="M16 58 L84 58 Q88 70 72 70 L28 70 Q12 70 16 58Z" fill="#15803d"/><circle cx="50" cy="27" r="6" fill="#facc15"/>`;
    case "dress":return `<path d="M38 14 L62 14 L58 42 L78 88 L22 88 L42 42Z" fill="#ec4899"/><path d="M42 42 L58 42" stroke="#be185d" stroke-width="6"/><circle cx="50" cy="64" r="6" fill="#fde68a"/>`;
    case "socks":return `<path d="M58 14 L74 14 L74 50 Q74 60 82 66 Q90 74 82 84 L62 84 Q54 82 56 70 L58 50Z" fill="#38bdf8"/><path d="M34 14 L52 14 L52 52 Q52 62 62 68 Q72 76 62 86 L38 86 Q28 84 30 72 L34 52Z" fill="#f97316"/><path d="M34 28 L52 28" stroke="#fff" stroke-width="7"/>`;
    case "jacket":return `<path d="M36 16 L20 30 L28 52 L28 88 L72 88 L72 52 L80 30 L64 16 Q50 28 36 16Z" fill="#2563eb"/><path d="M50 28 L50 88" stroke="#1e3a8a" stroke-width="5"/><rect x="34" y="66" width="12" height="12" fill="#1d4ed8"/><rect x="56" y="66" width="12" height="12" fill="#1d4ed8"/>`;
    case "pants":return `<path d="M32 14 L68 14 L74 88 L56 88 L50 46 L44 88 L26 88Z" fill="#334155"/><rect x="32" y="14" width="36" height="10" fill="#1e293b"/>`;
    case "gloves":return `<path d="M58 88 L58 46 Q58 34 66 38 L68 26 Q75 24 76 36 L78 24 Q85 24 85 38 L88 30 Q94 32 92 46 L90 88Z" fill="#2563eb"/><path d="M30 88 L30 42 Q30 30 38 34 L40 22 Q47 20 48 32 L50 20 Q57 20 57 34 L60 26 Q67 28 64 42 L62 88Z" fill="#dc2626"/><rect x="28" y="82" width="36" height="10" fill="#991b1b"/>`;
    case "coat":return `<path d="M36 14 L20 28 L28 50 L28 92 L72 92 L72 50 L80 28 L64 14 L50 34Z" fill="#7c3aed"/><circle cx="50" cy="52" r="4" fill="#fde68a"/><circle cx="50" cy="68" r="4" fill="#fde68a"/>`;
    case "scarf":return `<path d="M28 30 Q50 46 72 30 L72 48 Q50 62 28 48Z" fill="#f472b6"/><path d="M58 48 L66 88 L46 88 L44 54Z" fill="#ec4899"/><path d="M48 76 L64 76" stroke="#fde68a" stroke-width="5"/>`;
    case "belt":return `<rect x="12" y="42" width="76" height="18" rx="9" fill="#92400e"/><rect x="42" y="38" width="18" height="26" rx="4" fill="none" stroke="#facc15" stroke-width="6"/>`;
    case "watch":return `<rect x="42" y="8" width="16" height="84" rx="7" fill="#2563eb"/><circle cx="50" cy="50" r="27" fill="#fff" stroke="#1e3a8a" stroke-width="5"/><path d="M50 50 L50 34 M50 50 L62 56" stroke="#111827" stroke-width="4" stroke-linecap="round"/>`;
    case "car":return vehicle("#ef4444");
    case "bus":return `<rect x="16" y="22" width="68" height="52" rx="10" fill="#facc15"/><rect x="24" y="30" width="14" height="16" fill="#bae6fd"/><rect x="43" y="30" width="14" height="16" fill="#bae6fd"/><rect x="62" y="30" width="14" height="16" fill="#bae6fd"/><circle cx="32" cy="78" r="10" fill="#111827"/><circle cx="68" cy="78" r="10" fill="#111827"/>`;
    case "train":return `<rect x="24" y="16" width="52" height="58" rx="12" fill="#2563eb"/><rect x="34" y="26" width="32" height="20" fill="#bae6fd"/><circle cx="38" cy="60" r="6" fill="#fde68a"/><circle cx="62" cy="60" r="6" fill="#fde68a"/><path d="M28 88 L44 74 M72 88 L56 74 M22 88 L78 88" stroke="#374151" stroke-width="5"/>`;
    case "bicycle":return `<circle cx="28" cy="70" r="17" fill="none" stroke="#111827" stroke-width="5"/><circle cx="74" cy="70" r="17" fill="none" stroke="#111827" stroke-width="5"/><path d="M28 70 L46 44 L74 70 L52 70 L40 44 M46 44 L66 44 M66 44 L74 70" fill="none" stroke="#dc2626" stroke-width="5"/><path d="M36 38 L48 38 M66 44 L70 34 L80 34" stroke="#111827" stroke-width="5" fill="none"/>`;
    case "aeroplane":return `<path d="M12 58 Q50 44 88 30 Q92 42 78 52 L58 62 L66 84 L52 84 L42 66 L24 72 L28 60Z" fill="#38bdf8"/><path d="M42 54 L30 34 L44 34 L54 50Z" fill="#2563eb"/><circle cx="66" cy="46" r="4" fill="#fff"/><circle cx="54" cy="50" r="4" fill="#fff"/>`;
    case "boat":return `<path d="M16 66 L84 66 L72 86 L28 86Z" fill="#b45309"/><path d="M50 64 L50 18 L76 58Z" fill="#fff"/><path d="M46 64 L46 28 L26 58Z" fill="#fde68a"/><path d="M12 92 Q26 84 40 92 Q54 100 68 92 Q80 86 90 92" fill="none" stroke="#0284c7" stroke-width="5"/>`;
    case "truck":return `<rect x="12" y="30" width="46" height="40" fill="#22c55e"/><path d="M58 44 L76 44 L88 60 L88 70 L58 70Z" fill="#16a34a"/><rect x="64" y="48" width="14" height="12" fill="#bae6fd"/><circle cx="30" cy="76" r="10" fill="#111827"/><circle cx="72" cy="76" r="10" fill="#111827"/>`;
    case "motorcycle":return `<circle cx="26" cy="72" r="16" fill="none" stroke="#111827" stroke-width="6"/><circle cx="76" cy="72" r="16" fill="none" stroke="#111827" stroke-width="6"/><path d="M26 72 L44 48 L62 48 L76 72 M44 48 L38 36 L54 36" fill="none" stroke="#dc2626" stroke-width="6"/><path d="M62 48 L72 34 L84 34" stroke="#111827" stroke-width="5" fill="none"/>`;
    case "helicopter":return `<ellipse cx="46" cy="56" rx="28" ry="20" fill="#f97316"/><path d="M70 52 L92 42 L92 58 L72 62Z" fill="#ea580c"/><path d="M14 24 L86 24 M50 24 L50 38" stroke="#374151" stroke-width="5"/><circle cx="38" cy="52" r="10" fill="#bae6fd"/><path d="M30 84 L66 84" stroke="#374151" stroke-width="5"/>`;
    case "ship":return `<path d="M12 68 L88 68 L76 88 L24 88Z" fill="#334155"/><rect x="30" y="44" width="38" height="24" fill="#fff"/><rect x="58" y="28" width="12" height="20" fill="#dc2626"/><circle cx="40" cy="56" r="4" fill="#38bdf8"/><circle cx="54" cy="56" r="4" fill="#38bdf8"/>`;
    case "scooter":return `<circle cx="28" cy="78" r="12" fill="#111827"/><circle cx="76" cy="78" r="12" fill="#111827"/><path d="M28 78 L48 78 Q62 78 66 58 L72 40" fill="none" stroke="#7c3aed" stroke-width="7"/><path d="M62 38 L84 38" stroke="#111827" stroke-width="6"/><rect x="36" y="52" width="24" height="9" rx="4" fill="#111827"/>`;
    case "rickshaw":return `<path d="M24 70 L28 40 Q30 26 50 26 Q70 26 74 42 L78 70Z" fill="#facc15"/><rect x="36" y="34" width="28" height="24" fill="#bae6fd"/><circle cx="28" cy="78" r="9" fill="#111827"/><circle cx="74" cy="78" r="9" fill="#111827"/><circle cx="50" cy="82" r="7" fill="#111827"/><path d="M24 70 L78 70" stroke="#16a34a" stroke-width="7"/><path d="M28 42 Q50 24 74 42" fill="none" stroke="#16a34a" stroke-width="6"/>`;
    case "ambulance":return vehicle("#ffffff",`<rect x="16" y="60" width="70" height="7" fill="#dc2626"/><path d="M46 40 L54 40 L54 46 L60 46 L60 54 L54 54 L54 60 L46 60 L46 54 L40 54 L40 46 L46 46Z" fill="#dc2626"/>`);
    case "firetruck":return `<rect x="12" y="36" width="48" height="34" fill="#dc2626"/><path d="M60 46 L78 46 L88 60 L88 70 L60 70Z" fill="#b91c1c"/><path d="M20 30 L56 18" stroke="#e5e7eb" stroke-width="6"/><circle cx="30" cy="76" r="10" fill="#111827"/><circle cx="72" cy="76" r="10" fill="#111827"/>`;
    case "sun":return `<circle cx="50" cy="50" r="24" fill="#facc15"/>`+Array.from({length:8},(_,i)=>{const a=i/8*6.28;return `<path d="M${50+30*Math.cos(a)} ${50+30*Math.sin(a)} L${50+42*Math.cos(a)} ${50+42*Math.sin(a)}" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>`}).join("")+eyes(46)+smile(56);
    case "rain":return `<ellipse cx="42" cy="40" rx="26" ry="18" fill="#cbd5e1"/><ellipse cx="62" cy="36" rx="22" ry="16" fill="#e2e8f0"/><path d="M32 64 L26 80 M50 64 L44 80 M68 64 L62 80" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>`;
    case "cloud":return `<ellipse cx="40" cy="56" rx="27" ry="19" fill="#e2e8f0"/><ellipse cx="62" cy="48" rx="24" ry="21" fill="#f1f5f9"/><rect x="24" y="54" width="54" height="20" rx="10" fill="#e2e8f0"/>`;
    case "snow":return `<g stroke="#38bdf8" stroke-width="6" stroke-linecap="round"><path d="M50 14 L50 86 M19 32 L81 68 M81 32 L19 68"/><path d="M50 14 L40 26 M50 14 L60 26 M50 86 L40 74 M50 86 L60 74"/></g>`;
    case "wind":return `<path d="M14 38 Q54 28 72 38 Q86 46 76 58 Q66 66 58 56 M10 62 Q44 54 78 62" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>`;
    case "rainbow":return `<path d="M14 78 Q50 8 86 78" fill="none" stroke="#ef4444" stroke-width="9"/><path d="M24 78 Q50 24 76 78" fill="none" stroke="#facc15" stroke-width="9"/><path d="M34 78 Q50 40 66 78" fill="none" stroke="#22c55e" stroke-width="9"/><ellipse cx="20" cy="80" rx="16" ry="10" fill="#e2e8f0"/><ellipse cx="80" cy="80" rx="16" ry="10" fill="#e2e8f0"/>`;
    case "lightning":return `<ellipse cx="50" cy="34" rx="32" ry="20" fill="#94a3b8"/><path d="M56 42 L34 74 L50 74 L42 96 L72 60 L55 60Z" fill="#facc15"/>`;
    case "fog":return `<ellipse cx="50" cy="36" rx="32" ry="18" fill="#e2e8f0"/><path d="M18 62 L82 62 M26 76 L74 76 M34 90 L66 90" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>`;
    case "storm":return `<ellipse cx="50" cy="36" rx="34" ry="21" fill="#64748b"/><path d="M30 62 L24 78 M52 62 L46 78 M72 62 L66 78" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/><path d="M56 48 L42 70 L54 70 L48 88 L68 62 L55 62Z" fill="#facc15"/>`;
    case "hail":return `<ellipse cx="50" cy="34" rx="32" ry="20" fill="#cbd5e1"/>`+[[30,66],[50,74],[70,66],[40,86],[62,88]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>`).join("");
    case "hotweather":return `<circle cx="50" cy="44" r="25" fill="#f97316"/><path d="M50 6 L50 14 M18 20 L24 28 M82 20 L76 28" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><path d="M28 84 Q38 76 48 84 Q58 92 72 84" fill="none" stroke="#dc2626" stroke-width="5"/>`;
    case "coldweather":return `<circle cx="50" cy="46" r="28" fill="#e0f2fe"/><path d="M50 24 L50 68 M31 35 L69 57 M69 35 L31 57" stroke="#38bdf8" stroke-width="5"/><path d="M24 88 L76 88" stroke="#bae6fd" stroke-width="7" stroke-linecap="round"/>`;
    case "day":return `<rect x="10" y="14" width="80" height="72" rx="14" fill="#bae6fd"/><circle cx="50" cy="42" r="17" fill="#facc15"/><path d="M10 76 Q32 60 50 74 Q68 60 90 76 L90 86 L10 86Z" fill="#22c55e"/>`;
    case "night":return `<rect x="10" y="14" width="80" height="72" rx="14" fill="#1e3a8a"/><path d="M64 24 Q42 34 46 56 Q50 76 70 78 Q52 88 36 72 Q22 52 36 32 Q48 18 64 24Z" fill="#fde68a"/><circle cx="72" cy="30" r="3" fill="#fff"/><circle cx="80" cy="52" r="3" fill="#fff"/>`;
    case "morning":return `<rect x="10" y="14" width="80" height="72" rx="14" fill="#fde68a"/><circle cx="50" cy="66" r="18" fill="#fb923c"/><path d="M10 72 L90 72" stroke="#92400e" stroke-width="5"/><path d="M50 34 L50 24 M28 44 L22 36 M72 44 L78 36" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>`;
    case "evening":return `<rect x="10" y="14" width="80" height="72" rx="14" fill="#c084fc"/><circle cx="50" cy="68" r="17" fill="#f97316"/><path d="M10 74 L90 74" stroke="#581c87" stroke-width="5"/><circle cx="74" cy="30" r="3" fill="#fff"/>`;
    case "sunrise":return `<path d="M82 52 L82 28 M74 38 L82 28 L90 38" fill="none" stroke="#16a34a" stroke-width="5"/>`+ `<path d="M16 76 Q50 34 84 76Z" fill="#fb923c"/><path d="M50 22 L50 34 M24 36 L32 46 M76 36 L68 46" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><path d="M10 82 L90 82" stroke="#16a34a" stroke-width="7"/>`;
    case "sunset":return `<path d="M82 28 L82 52 M74 42 L82 52 L90 42" fill="none" stroke="#7c3aed" stroke-width="5"/>`+ `<path d="M16 78 Q50 38 84 78Z" fill="#dc2626"/><rect x="10" y="78" width="80" height="10" fill="#7c2d12"/><path d="M24 30 Q32 24 40 30 M60 24 Q68 18 76 24" fill="none" stroke="#374151" stroke-width="3"/>`;
    case "noon":return `<circle cx="50" cy="34" r="20" fill="#facc15"/><path d="M50 6 L50 12 M20 16 L26 22 M80 16 L74 22" stroke="#f59e0b" stroke-width="5"/><path d="M18 86 L82 86" stroke="#16a34a" stroke-width="7"/><path d="M50 60 L50 84" stroke="#92400e" stroke-width="5"/>`;
    case "midnight":return `<circle cx="50" cy="50" r="38" fill="#172554"/><path d="M62 28 Q44 38 48 56 Q52 72 68 72 Q52 82 38 68 Q28 50 40 34 Q50 24 62 28Z" fill="#fde68a"/><path d="M50 50 L50 34 M50 50 L62 56" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    case "happy":return face(smile(60),eyes(46));
    case "sad":return face(`<path d="M38 72 Q50 62 62 72" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/><path d="M28 52 Q24 64 30 68 Q36 64 32 52Z" fill="#38bdf8"/>`,eyes(46),"#bae6fd");
    case "angry":return face(`<path d="M38 72 Q50 64 62 72" fill="none" stroke="#111827" stroke-width="3"/><path d="M28 38 L44 46 M72 38 L56 46" stroke="#991b1b" stroke-width="5" stroke-linecap="round"/>`,eyes(52),"#fecaca");
    case "sleepy":return face(`<ellipse cx="50" cy="68" rx="8" ry="10" fill="#92400e"/><path d="M28 46 Q36 52 44 46 M56 46 Q64 52 72 46" fill="none" stroke="#111827" stroke-width="4"/><text x="70" y="30" font-size="24" font-weight="900" fill="#2563eb">Z</text>`,"","#ddd6fe");
    case "surprised":return face(`<circle cx="50" cy="70" r="10" fill="#7f1d1d"/><path d="M28 34 Q36 28 44 34 M56 34 Q64 28 72 34" fill="none" stroke="#111827" stroke-width="4"/>`,eyes(48));
    case "scared":return face(`<path d="M38 74 Q44 68 50 74 Q56 80 62 74" fill="none" stroke="#111827" stroke-width="4"/><circle cx="24" cy="62" r="9" fill="#f2c49b"/><circle cx="76" cy="62" r="9" fill="#f2c49b"/><ellipse cx="50" cy="72" rx="7" ry="5" fill="#7f1d1d"/><path d="M28 36 L44 42 M72 36 L56 42" stroke="#111827" stroke-width="4"/>`,eyes(50),"#e0e7ff");
    case "hungry":return face(smile(58),eyes(44))+`<path d="M28 88 L72 88 Q68 76 50 76 Q32 76 28 88Z" fill="#2563eb"/>`;
    case "thirsty":return face(smile(58),eyes(44))+`<path d="M66 66 L84 66 L80 92 L70 92Z" fill="#38bdf8"/>`;
    case "proud":return face(smile(60),eyes(46))+`<path d="M50 78 L56 90 L68 90 L59 97 L62 108 L50 101 L38 108 L41 97 L32 90 L44 90Z" fill="#f59e0b" transform="translate(0,-18)"/>`;
    case "shy":return face(`<path d="M42 68 Q50 74 58 68" fill="none" stroke="#111827" stroke-width="3"/><circle cx="30" cy="60" r="9" fill="#f9a8d4"/><circle cx="70" cy="60" r="9" fill="#f9a8d4"/>`,eyes(46),"#fde2c4");
    case "sick":return face(`<path d="M38 72 Q50 64 62 72" fill="none" stroke="#111827" stroke-width="3"/><rect x="34" y="22" width="32" height="13" rx="6" fill="#bae6fd"/>`,eyes(50),"#bbf7d0");
    case "tired":return face(`<ellipse cx="50" cy="70" rx="11" ry="8" fill="#92400e"/><path d="M28 48 Q36 53 44 48 M56 48 Q64 53 72 48" fill="none" stroke="#111827" stroke-width="4"/>`,"","#e7e5e4");
    case "salaam":return `<circle cx="38" cy="38" r="20" fill="#f2c49b"/>${eyes(36)}<path d="M62 82 Q58 50 74 34 Q84 26 88 36 Q86 62 74 82Z" fill="#f2c49b"/><path d="M20 92 L28 64 Q42 56 54 66 L58 92Z" fill="#16a34a"/>`;
    case "thanks":return `<path d="M50 84 Q16 58 24 34 Q32 18 50 32 Q68 18 76 34 Q84 58 50 84Z" fill="#ef4444"/><path d="M30 78 Q40 64 50 78 Q60 64 70 78" fill="none" stroke="#f2c49b" stroke-width="9"/>`;
    case "please":return `<path d="M42 88 L46 34 Q50 24 54 34 L58 88Z" fill="#f2c49b"/><path d="M34 88 L42 44 M66 88 L58 44" stroke="#e8b07d" stroke-width="10" stroke-linecap="round"/>`;
    case "sorry":return face(`<path d="M38 72 Q50 62 62 72" fill="none" stroke="#111827" stroke-width="3"/><path d="M42 92 L48 72 M58 92 L52 72" stroke="#f2c49b" stroke-width="9" stroke-linecap="round"/>`,eyes(46),"#fde2c4");
    case "wash":return `<path d="M28 70 Q30 44 46 40 L46 28 Q54 26 55 38 L58 28 Q66 28 64 42 L70 34 Q78 38 72 54 Q66 78 46 84 Q30 84 28 70Z" fill="#f2c49b"/><circle cx="28" cy="34" r="9" fill="#bae6fd"/><circle cx="72" cy="24" r="7" fill="#bae6fd"/><circle cx="58" cy="16" r="6" fill="#e0f2fe"/>`;
    case "brush":return `<rect x="24" y="58" width="52" height="26" rx="12" fill="#fff" stroke="#d1d5db" stroke-width="3"/><path d="M30 66 L70 66" stroke="#f472b6" stroke-width="5"/><path d="M62 58 L84 22" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/><rect x="74" y="12" width="18" height="14" rx="4" fill="#38bdf8" transform="rotate(35 83 19)"/>`;
    case "eat":return `<circle cx="50" cy="58" r="34" fill="#fff" stroke="#93c5fd" stroke-width="4"/><circle cx="50" cy="58" r="21" fill="#fdba74"/><path d="M84 24 L84 52 M76 24 L76 40 Q76 50 84 50" stroke="#64748b" stroke-width="5" fill="none"/>`;
    case "sleep":return `<rect x="14" y="62" width="72" height="22" rx="8" fill="#38bdf8"/><rect x="20" y="50" width="28" height="16" rx="7" fill="#fff"/><path d="M72 18 Q58 26 62 40 Q66 52 78 50 Q64 60 52 48 Q44 32 56 22 Q64 16 72 18Z" fill="#fde68a"/>`;
    case "share":return `<circle cx="34" cy="44" r="20" fill="#ef4444"/><path d="M34 24 Q38 12 50 12" fill="none" stroke="#92400e" stroke-width="4"/><path d="M58 62 Q74 50 84 62 Q76 80 60 78Z" fill="#f2c49b"/>`;
    case "help":return `<path d="M24 78 Q24 52 44 46 L56 46 Q76 52 76 78Z" fill="#38bdf8"/><circle cx="50" cy="34" r="17" fill="#f2c49b"/><path d="M50 76 L50 58 M41 67 L59 67" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
    case "listen":return `<path d="M62 16 Q88 30 80 60 Q74 86 48 90 Q28 86 34 62 Q38 46 52 42 Q40 32 48 22 Q54 14 62 16Z" fill="#f2c49b"/><path d="M18 38 Q10 52 18 66 M26 32 Q14 52 26 72" fill="none" stroke="#2563eb" stroke-width="5"/>`;
    case "tidy":return `<rect x="24" y="44" width="52" height="44" rx="7" fill="#f59e0b"/><path d="M24 58 L76 58" stroke="#92400e" stroke-width="5"/><circle cx="38" cy="34" r="12" fill="#ef4444"/><rect x="54" y="22" width="20" height="20" rx="4" fill="#38bdf8"/>`;
    case "road":return `<path d="M34 92 L46 34 L54 34 L66 92Z" fill="#374151"/><path d="M50 42 L50 54 M50 64 L50 78" stroke="#fff" stroke-width="5"/><rect x="62" y="14" width="26" height="26" rx="5" fill="#dc2626"/><text x="75" y="34" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">!</text>`;
    case "hot":return `<rect x="44" y="12" width="13" height="58" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="3"/><rect x="48" y="34" width="5" height="36" fill="#dc2626"/><circle cx="50" cy="80" r="15" fill="#dc2626"/><path d="M62 24 L74 24 M62 38 L74 38 M62 52 L74 52" stroke="#64748b" stroke-width="4"/><circle cx="24" cy="28" r="11" fill="#f97316"/>`;
    case "parents":return `<circle cx="34" cy="30" r="15" fill="#f2c49b"/><path d="M18 88 L24 52 Q34 44 44 52 L48 88Z" fill="#2563eb"/><circle cx="66" cy="44" r="12" fill="#fde2c4"/><path d="M54 88 L58 62 Q66 56 74 62 L78 88Z" fill="#f472b6"/><path d="M44 62 Q52 58 58 64" stroke="#f2c49b" stroke-width="7" fill="none"/>`;
    case "school":return `<path d="M18 44 L50 20 L82 44Z" fill="#dc2626"/><rect x="26" y="44" width="48" height="44" fill="#fde68a"/><rect x="43" y="62" width="14" height="26" fill="#92400e"/><rect x="32" y="52" width="10" height="10" fill="#bae6fd"/><rect x="58" y="52" width="10" height="10" fill="#bae6fd"/><path d="M50 20 L50 8 L64 12 L50 17" fill="#2563eb"/>`;
    case "look":return `<path d="M14 84 L34 84 M26 76 L14 84 L26 92 M86 84 L66 84 M74 76 L86 84 L74 92" fill="none" stroke="#16a34a" stroke-width="5"/>`+ `<path d="M10 50 Q28 28 46 50 Q28 70 10 50Z" fill="#fff" stroke="#111827" stroke-width="3"/><circle cx="28" cy="50" r="8" fill="#2563eb"/><path d="M54 50 Q72 28 90 50 Q72 70 54 50Z" fill="#fff" stroke="#111827" stroke-width="3"/><circle cx="72" cy="50" r="8" fill="#2563eb"/>`;
    case "holdhand":return `<path d="M18 30 Q34 44 46 58 Q54 68 66 62 L82 48" fill="none" stroke="#e8b07d" stroke-width="17" stroke-linecap="round"/><path d="M82 78 Q68 68 56 72" fill="none" stroke="#fde2c4" stroke-width="13" stroke-linecap="round"/><circle cx="50" cy="64" r="13" fill="#f2c49b"/>`;
    case "seatbelt":return `<rect x="28" y="18" width="44" height="64" rx="14" fill="#2563eb"/><path d="M32 24 L70 78" stroke="#111827" stroke-width="11"/><rect x="58" y="66" width="16" height="16" rx="3" fill="#dc2626"/>`;
    case "fire":return `<path d="M50 12 Q66 36 76 50 Q84 74 62 86 Q40 94 28 74 Q20 54 36 40 Q44 30 50 12Z" fill="#ef4444"/><path d="M50 48 Q62 62 54 78 Q42 84 38 68 Q40 56 50 48Z" fill="#facc15"/><circle cx="50" cy="52" r="43" fill="none" stroke="#991b1b" stroke-width="6"/><path d="M20 82 L80 22" stroke="#991b1b" stroke-width="6"/>`;
    case "helmet":return `<path d="M20 62 Q24 24 50 24 Q76 24 80 62Z" fill="#facc15"/><rect x="14" y="60" width="72" height="12" rx="6" fill="#f59e0b"/><path d="M50 24 L50 60" stroke="#d97706" stroke-width="6"/>`;
    case "norun":return `<circle cx="58" cy="20" r="10" fill="#f2c49b"/><path d="M54 32 L42 54 L58 64 L50 86 M42 54 L24 66 M54 40 L74 48" fill="none" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="52" r="43" fill="none" stroke="#dc2626" stroke-width="6"/><path d="M20 82 L80 22" stroke="#dc2626" stroke-width="6"/>`;
    case "stayparents":return `<circle cx="30" cy="30" r="14" fill="#f2c49b"/><path d="M16 88 L22 52 Q30 45 38 52 L42 88Z" fill="#16a34a"/><circle cx="68" cy="30" r="14" fill="#f2c49b"/><path d="M54 88 L60 52 Q68 45 76 52 L82 88Z" fill="#db2777"/><circle cx="49" cy="56" r="10" fill="#fde2c4"/><path d="M40 88 L44 70 Q49 66 54 70 L58 88Z" fill="#facc15"/>`;
    case "crossing":return `<rect x="14" y="58" width="72" height="32" fill="#374151"/>`+[0,1,2,3].map(i=>`<path d="M${24+i*17} 62 L${34+i*17} 62 L${28+i*17} 86 L${18+i*17} 86Z" fill="#fff"/>`).join("")+`<circle cx="50" cy="24" r="10" fill="#f2c49b"/><path d="M50 36 L50 54 M50 44 L36 52 M50 44 L64 52" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>`;
    case "big":return `<circle cx="50" cy="52" r="40" fill="#7c3aed"/>${eyes(46)}${smile(60)}`;
    case "small":return `<circle cx="50" cy="58" r="17" fill="#38bdf8"/><circle cx="44" cy="54" r="3" fill="#111827"/><circle cx="56" cy="54" r="3" fill="#111827"/><path d="M44 64 Q50 69 56 64" fill="none" stroke="#111827" stroke-width="3"/>`;
    case "more":return [[28,34],[50,28],[72,34],[28,58],[50,54],[72,58],[39,80],[61,80]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#f59e0b"/>`).join("");
    case "less":return `<circle cx="38" cy="54" r="13" fill="#38bdf8"/><circle cx="64" cy="54" r="13" fill="#38bdf8"/>`;
    case "up":return `<path d="M50 12 L78 44 L60 44 L60 88 L40 88 L40 44 L22 44Z" fill="#22c55e"/>`;
    case "down":return `<path d="M50 88 L22 56 L40 56 L40 12 L60 12 L60 56 L78 56Z" fill="#2563eb"/>`;
    case "inside":return `<rect x="20" y="24" width="60" height="60" rx="8" fill="none" stroke="#92400e" stroke-width="7"/><circle cx="50" cy="54" r="15" fill="#ef4444"/>`;
    case "outside":return `<rect x="16" y="28" width="48" height="52" rx="8" fill="none" stroke="#92400e" stroke-width="7"/><circle cx="78" cy="66" r="14" fill="#ef4444"/>`;
    case "fast":return `<path d="M14 38 L52 38 M8 54 L48 54 M16 70 L52 70" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/><path d="M56 30 L88 54 L56 78Z" fill="#dc2626"/>`;
    case "slow":return `<ellipse cx="46" cy="62" rx="30" ry="20" fill="#22c55e"/><path d="M28 58 Q46 38 66 58 Q46 72 28 58Z" fill="#15803d"/><circle cx="80" cy="52" r="11" fill="#86efac"/><circle cx="83" cy="50" r="3" fill="#111827"/>`;
    case "open":return `<rect x="30" y="16" width="42" height="72" fill="#b45309"/><path d="M30 16 L14 28 L14 92 L30 88Z" fill="#92400e"/><circle cx="64" cy="54" r="4" fill="#facc15"/>`;
    case "closed":return `<rect x="28" y="14" width="44" height="76" rx="5" fill="#92400e"/><rect x="36" y="24" width="28" height="24" fill="#78350f"/><circle cx="64" cy="54" r="4" fill="#facc15"/><rect x="42" y="58" width="16" height="14" rx="3" fill="#374151"/>`;
    default:return letterTile(pic[0].toUpperCase(),c1);
  }
}
function svgPicture(category, name, pic) {
  if (category === "counting") {
    const n = Number(pic); let dots = "";
    for (let i = 0; i < n; i++) dots += `<circle cx="${18 + (i % 10) * 7}" cy="${80 + Math.floor(i / 10) * 9}" r="3" fill="#0b4f9c"/>`;
    return svgWrap(letterTile(pic, "#0b4f9c") + dots, name);
  }
  if (category === "urdu" || category === "arabic") return svgWrap(letterTile(pic, "#15803d"), name);
  if (category === "abc") return svgWrap(letterTile(pic, "#7c3aed"), name);
  if (category === "colours") {
    const fills = { red:"#ef4444", blue:"#2563eb", green:"#22c55e", yellow:"#facc15", pink:"#f472b6",
      purple:"#9333ea", white:"#ffffff", brown:"#92400e", orangecolour:"#f97316", grey:"#9ca3af",
      black:"#111827", golden:"#d4af37" };
    return svgWrap(`<circle cx="50" cy="50" r="37" fill="${fills[pic]}" stroke="#111827" stroke-width="3"/><ellipse cx="37" cy="36" rx="10" ry="7" fill="#fff" opacity=".45"/>`+(pic==="golden"?`<path d="M72 18 L76 30 L88 34 L76 38 L72 50 L68 38 L56 34 L68 30Z" fill="#fff7cc"/>`:""), name);
  }
  if (category === "shapes") {
    const shapes = {
      circle:`<circle cx="50" cy="52" r="36" fill="#f97316"/>`,
      square:`<rect x="20" y="22" width="60" height="60" rx="8" fill="#2563eb"/>`,
      triangle:`<path d="M50 16 L88 84 L12 84Z" fill="#22c55e"/>`,
      star:`<path d="M50 10 L62 38 L92 40 L68 58 L77 88 L50 70 L23 88 L32 58 L8 40 L38 38Z" fill="#facc15"/>`,
      rectangle:`<rect x="12" y="30" width="76" height="44" rx="7" fill="#db2777"/>`,
      oval:`<ellipse cx="50" cy="52" rx="40" ry="27" fill="#0ea5e9"/>`,
      diamond:`<path d="M50 10 L84 50 L50 92 L16 50Z" fill="#38bdf8"/><path d="M16 50 L84 50 M50 10 L36 50 L50 92 L64 50 L50 10" fill="none" stroke="#e0f2fe" stroke-width="3"/>`,
      heart:`<path d="M50 88 Q12 58 22 32 Q32 14 50 30 Q68 14 78 32 Q88 58 50 88Z" fill="#ef4444"/>`,
      pentagon:`<path d="M50 12 L88 40 L74 86 L26 86 L12 40Z" fill="#7c3aed"/>`,
      hexagon:`<path d="M32 16 L68 16 L88 50 L68 86 L32 86 L12 50Z" fill="#0f766e"/>`,
      crescent:`<path d="M68 14 Q34 28 36 54 Q38 82 70 88 Q42 96 24 72 Q10 46 28 26 Q44 10 68 14Z" fill="#f59e0b"/>`,
      cross:`<path d="M40 12 L60 12 L60 40 L88 40 L88 62 L60 62 L60 90 L40 90 L40 62 L12 62 L12 40 L40 40Z" fill="#dc2626"/>`
    };
    return svgWrap(shapes[pic] || shapes.circle, name);
  }
  const style = PIC_STYLE[pic] || ["#7c3aed", "#f59e0b"];
  if (category === "animals") return svgWrap(animalArt(pic, style[0], style[1]), name);
  if (category === "fruits" || category === "vegetables") return svgWrap(produceArt(pic, style[0], style[1]), name);
  return svgWrap(objectArt(pic, style[0], style[1]), name);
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
  tile.classList.remove("bounce");
  void tile.offsetWidth; // restart the gentle bounce animation
  tile.classList.add("bounce");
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
  match:{title:"Matching game",prompt:"Find the same picture!",next:"Next",tryAgain:"Try again, you can do it!"},diff:{title:"Find the different one",prompt:"Three are the same. Tap the different picture!",next:"Next",tryAgain:"Try again, you can do it!"},trace:{title:"Trace the letter",prompt:"Draw over the dotted letter with your finger!",clear:"Clear",next:"Next"}},
 ur:{dir:"rtl",heading:"دباؤ، کلک کرو اور سیکھو!",
  intro:"چھوٹے بچوں کے لیے بڑی خوش تصاویر۔ چھونا، ماؤس کلک اور کی بورڈ سب چلتے ہیں۔ پہلی بار کھلنے کے بعد آف لائن بھی چلے گا۔",
  language:"زبان",age:"عمر",years:"سال",close:"بند کریں",installBtn:"ایپ لگائیں",voiceNote:"نوٹ: اس فون میں اس زبان کی آواز نہیں ہے، اس لیے ابھی نہیں بول سکتا۔ فون کی ٹیکسٹ ٹو اسپیچ ترتیبات میں آواز لگائیں۔",
  groups:{identification:"پہچان — چیزیں",learning:"سیکھنا",habitsSafety:"عادات اور حفاظت",goodHabits:"اچھی عادات",staySafe:"محفوظ رہو",animalsNature:"جانور اور قدرت",foodGroup:"کھانے کی چیزیں",bodyFamily:"جسم اور خاندان",homeThings:"گھر اور چیزیں",coloursShapes:"رنگ اور شکلیں",timeFeelings:"دن، رات اور احساسات",wordsNumbers:"الفاظ اور گنتی",lettersGroup:"حروف"},catsLabel:"گروپ",cats:{animals:"جانور",fruits:"پھل",vegetables:"سبزیاں",food:"کھانا",colours:"رنگ",shapes:"شکلیں",body:"جسم",family:"خاندان",home:"گھر",clothes:"کپڑے",transport:"سواریاں",weather:"موسم",dayNight:"دن رات",feelings:"احساسات",habits:"عادات",safety:"حفاظت",opposites:"الٹ الفاظ",counting:"گنتی",abc:"انگریزی حروف",urdu:"اردو حروف",arabic:"عربی حروف"},
  match:{title:"ملانے والا کھیل",prompt:"وہی تصویر تلاش کرو!",next:"اگلا",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},diff:{title:"الگ تصویر تلاش کرو",prompt:"تین ایک جیسی ہیں۔ الگ تصویر دباؤ!",next:"اگلا",tryAgain:"پھر کوشش کرو، تم کر سکتے ہو!"},trace:{title:"حرف پر لکیر پھیرو",prompt:"نقطوں والے حرف پر انگلی سے لکیر پھیرو!",clear:"صاف کرو",next:"اگلا"}},
 ar:{dir:"rtl",heading:"المس وانقر وتعلّم!",
  intro:"صور كبيرة سعيدة للمتعلمين الصغار. اللمس ونقر الفأرة ولوحة المفاتيح كلها تعمل. بعد أول تحميل يعمل دون إنترنت.",
  language:"اللغة",age:"العمر",years:"سنوات",close:"إغلاق",installBtn:"تثبيت التطبيق",voiceNote:"ملاحظة: لا يوجد صوت لهذه اللغة في هذا الهاتف، لذلك لا يستطيع النطق بعد. ثبّت الصوت من إعدادات تحويل النص إلى كلام في الهاتف.",
  groups:{identification:"التعرّف — الأشياء",learning:"التعلّم",habitsSafety:"العادات والسلامة",goodHabits:"العادات الحسنة",staySafe:"ابقَ آمناً",animalsNature:"الحيوانات والطبيعة",foodGroup:"الطعام",bodyFamily:"الجسم والعائلة",homeThings:"البيت والأشياء",coloursShapes:"الألوان والأشكال",timeFeelings:"النهار والليل والمشاعر",wordsNumbers:"الكلمات والعدّ",lettersGroup:"الحروف"},catsLabel:"المجموعات",cats:{animals:"الحيوانات",fruits:"الفواكه",vegetables:"الخضروات",food:"الطعام",colours:"الألوان",shapes:"الأشكال",body:"الجسم",family:"العائلة",home:"البيت",clothes:"الملابس",transport:"المواصلات",weather:"الطقس",dayNight:"النهار والليل",feelings:"المشاعر",habits:"العادات",safety:"السلامة",opposites:"الأضداد",counting:"العد",abc:"الحروف الإنجليزية",urdu:"الحروف الأردية",arabic:"الحروف العربية"},
  match:{title:"لعبة المطابقة",prompt:"ابحث عن الصورة نفسها!",next:"التالي",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},diff:{title:"ابحث عن المختلفة",prompt:"ثلاث صور متشابهة. المس الصورة المختلفة!",next:"التالي",tryAgain:"حاول مرة أخرى، أنت تستطيع!"},trace:{title:"تتبّع الحرف",prompt:"ارسم فوق الحرف المنقّط بإصبعك!",clear:"امسح",next:"التالي"}}
};
function uiLang() { return UI_STRINGS[$("language").value] ? $("language").value : "en"; }
function updateAgeLine() {
  // Age note removed by Sultan: no visible footer age line.
}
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
    en: "FirstStep96 – Free Learning App for Kids Ages 2 to 5 | Urdu, English, Arabic",
    ur: "FirstStep96 – بچوں کے لیے مفت تعلیمی ایپ | اردو، انگریزی، عربی",
    ar: "FirstStep96 – تطبيق تعليمي مجاني للأطفال | العربية والأردية والإنجليزية"
  };
  document.title = SEO_TITLES[lang] || SEO_TITLES.en;
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set("mainHeading", t.heading); set("introText", t.intro);
  set("languageLabel", t.language); set("ageLabel", t.age);
  set("installBtn", t.installBtn);
  if (t.match) { set("matchingTitle", t.match.title); set("matchingPrompt", t.match.prompt); set("matchingNext", t.match.next); } if (t.diff) { set("differentTitle", t.diff.title); set("differentPrompt", t.diff.prompt); set("differentNext", t.diff.next); } if (t.trace) { set("tracingTitle", t.trace.title); set("tracingPrompt", t.trace.prompt); set("tracingClear", t.trace.clear); set("tracingNext", t.trace.next); }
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
  updateAgeLine();
  renderPraise();
}
function restoreSettings() {
  try {
    const urlLang = new URLSearchParams(location.search).get("lang");
    const lang = (urlLang && UI_STRINGS[urlLang]) ? urlLang : localStorage.getItem("firststep96-lang");
    if (lang && UI_STRINGS[lang]) $("language").value = lang;
    let age = localStorage.getItem("firststep96-age");
    if (age === "1-2") age = "2-3";
    if (age === "3-4" || age === "4-5") age = "3-5";
    if (age && ["2-3", "3-5"].includes(age)) $("ageMode").value = age;
  } catch (e) { /* storage unavailable: English first-time default */ }
}
function saveSettings() {
  try {
    localStorage.setItem("firststep96-lang", $("language").value);
    localStorage.setItem("firststep96-age", $("ageMode").value);
  } catch (e) { /* ignore */ }
}

let phoneVoices = [];
function loadVoices() {
  if (!("speechSynthesis" in window) || !speechSynthesis.getVoices) return;
  phoneVoices = speechSynthesis.getVoices() || [];
  updateVoiceNote();
}
function pickVoice(lang) {
  const prefix = langs[lang].split("-")[0];
  return phoneVoices.find((v) => (v.lang || "").toLowerCase() === langs[lang].toLowerCase()) ||
    phoneVoices.find((v) => (v.lang || "").toLowerCase().startsWith(prefix)) || null;
}
function updateVoiceNote() {
  const note = $("voiceNote");
  if (!note) return;
  // Recorded name audio downloads on item tap only, so no voice
  // note is shown and nothing is fetched here.
  note.textContent = ""; note.hidden = true;
}
function speakText(text, lang) {
  if (!("speechSynthesis" in window)) return;
  loadVoices();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langs[lang];
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
// Recorded name audio, click-only: tapping an item downloads only
// that one clip (packs/audio/<lang>/<key>.js, an embedded Opus data
// URI so text-only pushes work), then the service worker cache keeps
// it for offline play. Phone TTS is fallback only.
const audioClipLoads = {};
let currentAudio = null;
function audioKey(category, name) {
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug(category) + "-" + slug(name);
}
function loadAudioClip(key, lang) {
  const id = lang + "/" + key;
  const clips = window.FIRSTSTEP_AUDIO_CLIPS || {};
  if (clips[id]) return Promise.resolve(clips[id]);
  if (audioClipLoads[id]) return audioClipLoads[id];
  audioClipLoads[id] = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "packs/audio/" + lang + "/" + key + ".js?v=46";
    script.onload = () => resolve((window.FIRSTSTEP_AUDIO_CLIPS || {})[id] || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return audioClipLoads[id];
}
async function playRecorded(category, name, lang) {
  return playAudioKey(audioKey(category, name), lang);
}
async function playAudioKey(key, lang) {
  const clip = await loadAudioClip(key, lang);
  // The audio/ file fallback only exists in the local/Android bundle
  // (file:), never on the website, so do not request it over http(s).
  const src = clip ||
    (location.protocol === "file:" ? "audio/" + lang + "/" + key + ".opus" : "");
  if (!src) return false;
  return new Promise((resolve) => {
    try {
      if (currentAudio) { currentAudio.pause(); }
      currentAudio = new Audio(src);
      currentAudio.onended = () => resolve(true);
      currentAudio.onerror = () => resolve(false);
      const p = currentAudio.play();
      if (p && p.catch) p.catch(() => resolve(false));
      setTimeout(() => resolve(true), 9000);
    } catch (e) { resolve(false); }
  });
}
function speakItem(category, name, sound) {
  // Sultan lock: click speaks ONLY the localized name. No animal sound
  // (no Meow/Woof/Roar), no praise spoken, no English fallback pretending.
  const selected = $("language").value;
  const lang = category === "abc" ? "en" : category === "urdu" ? "ur" :
    category === "arabic" ? "ar" : selected;
  const local = localizedName(category, name, lang);
  $("spoken").textContent = local;
  // Recorded pack first (attached offline), phone TTS only as fallback.
  playRecorded(category, name, lang).then((played) => {
    if (played) return;
    speakWithPhoneVoice(category, name, lang, local);
  });
}
function speakWithPhoneVoice(category, name, lang, local) {
  loadVoices();
  if (lang !== "en" && !pickVoice(lang)) {
    // Voices may still be loading (voiceschanged). Retry once, then show
    // the note and stay silent instead of speaking English.
    setTimeout(() => {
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
  "body","family","home","clothes","transport","weather","dayNight"]);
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
  return data[file] ||
    (location.protocol === "file:" ? "photos/" + file : "");
}
function loadPhoto(category, name) {
  // Download only this one photo, first time it is needed; the
  // service worker caches the pack file for offline play after that.
  if (!PHOTO_CATS.has(category) || location.protocol === "file:")
    return Promise.resolve(photoSrc(category, name));
  const file = photoFile(category, name);
  const data = window.FIRSTSTEP_PHOTO_DATA || {};
  if (data[file]) return Promise.resolve(data[file]);
  if (photoLoads[file]) return photoLoads[file];
  photoLoads[file] = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "packs/photos/" + file.replace(/\.webp$/, ".js") + "?v=46";
    script.onload = () => resolve((window.FIRSTSTEP_PHOTO_DATA || {})[file] || "");
    script.onerror = () => resolve("");
    document.head.appendChild(script);
  });
  return photoLoads[file];
}
function photoPicture(category, name) {
  const src = photoSrc(category, name);
  if (!src) return "";
  const alt = localizedName(category, name, $("language").value);
  return '<img class="photo" src="' + src + '" alt="' + alt +
    '" width="256" height="256" loading="lazy" decoding="async">';
}
function lazyPhotoInto(el, category, name, pic, labelText) {
  // Card shows its SVG instantly; the real photo swaps in when its
  // own pack file arrives. Nothing else is downloaded.
  if (photoSrc(category, name) || !PHOTO_CATS.has(category)) return;
  loadPhoto(category, name).then((src) => {
    if (!src) return;
    el.innerHTML = photoPicture(category, name) || svgPicture(category, name, pic);
    if (labelText !== undefined) {
      const span = document.createElement("span");
      span.textContent = labelText;
      el.appendChild(span);
    }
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
  // Recorded explanation first, phone TTS only as honest fallback:
  // never speak English pretending it is Urdu/Arabic.
  playAudioKey(groupAudioKey(id), lang).then((played) => {
    if (played) return;
    speakWithPhoneVoice("group", id, lang, text);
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
function agePlan() { return AGE_PLAN[$("ageMode").value] || AGE_PLAN["3-5"]; }
function ageItems(category) {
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
  button.className = "tile tile-c" + (index % 6);
  button.dataset.itemCategory = category;
  const label = localizedName(category, name,
    category === "urdu" ? "ur" : category === "arabic" ? "ar" : $("language").value);
  button.setAttribute("aria-label", label);
  // Native button + click: works with mouse click, touch tap and keyboard.
  button.innerHTML = photoPicture(category, name) || svgPicture(category, name, pic);
  const labelText = label === "Orange colour" ? "Orange" : label;
  const labelSpan = document.createElement("span");
  labelSpan.textContent = labelText;
  button.appendChild(labelSpan);
  lazyPhotoInto(button, category, name, pic, labelText);
  const img = button.querySelector("img.photo");
  if (img) img.addEventListener("error", () => {
    // Photo not uploaded yet / offline first load: clear SVG fallback,
    // never a broken-image icon for the child.
    button.innerHTML = svgPicture(category, name, pic);
    const span = document.createElement("span");
    span.textContent = labelText;
    button.appendChild(span);
  });
  button.addEventListener("click", () => {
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
    const show = !!activeCategory &&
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
  // Buttons never hide: pressing a subgroup only colours it and
  // scrolls to it. Cards stay as the pressed category left them.
  openSubgroup = id;
  refreshCategories();
  const section = document.querySelectorAll(
    '#categories .category-subgroup[data-subgroup="' + id + '"]')[0];
  if (section && section.scrollIntoView)
    section.scrollIntoView({ behavior: "smooth", block: "start" });
}
function toggleCategory(category) {
  // Pressed button: strong colouring + its cards open underneath.
  // Another button switches cards; same button again closes them.
  openSubgroup = CATEGORY_SUBGROUP[category];
  activeCategory = activeCategory === category ? null : category;
  refreshCategories();
  if (activeCategory) {
    const section = document.getElementById("cards-" + category);
    if (section && section.scrollIntoView)
      section.scrollIntoView({ behavior: "smooth", block: "start" });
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
  applyMatchingVisibility(); applyDifferentVisibility(); applyTracingVisibility();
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
  card.innerHTML = photoPicture(item.cat, item.name) || svgPicture(item.cat, item.name, item.pic);
  lazyPhotoInto(card, item.cat, item.name, item.pic, label);
  const text = document.createElement("span");
  text.textContent = label;
  card.appendChild(text);
  const img = card.querySelector("img.photo");
  if (img) img.addEventListener("error", () => {
    card.innerHTML = svgPicture(item.cat, item.name, item.pic);
    card.appendChild(text);
  });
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
  matchRound.choices.forEach((item) => {
    const card = makeMatchCard(item, true);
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
  if (typeof IntersectionObserver === "undefined") { newMatchRound(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); newMatchRound(); }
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
  diffRound.choices.forEach((item) => {
    const card = makeMatchCard(item, true);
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
  if (typeof IntersectionObserver === "undefined") { newDiffRound(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); newDiffRound(); }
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
function traceItems() {
  const lang = uiLang();
  if (lang === "ur") return data.urdu.map(([name, glyph]) =>
    ({ cat: "urdu", name, glyph }));
  if (lang === "ar") return data.arabic.map(([name, glyph]) =>
    ({ cat: "arabic", name, glyph }));
  return data.abc.map(([name, glyph]) => ({ cat: "abc", name, glyph }))
    .concat(data.counting.slice(0, 9).map(([name, glyph]) =>
      ({ cat: "counting", name, glyph })));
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
  ctx.font = "900 340px Arial, sans-serif";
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
    $("tracingNext").textContent = t.next; }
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

function openPopup(category, name, pic, label) {
  const popup = $("photoPopup");
  if (!popup) return;
  $("popupPicture").innerHTML = photoPicture(category, name) || svgPicture(category, name, pic);
  if (!photoSrc(category, name) && PHOTO_CATS.has(category)) {
    loadPhoto(category, name).then((src) => {
      if (src && $("popupName").textContent === label)
        $("popupPicture").innerHTML = photoPicture(category, name);
    });
  }
  const img = $("popupPicture").querySelector("img.photo");
  if (img) img.addEventListener("error", () => {
    $("popupPicture").innerHTML = svgPicture(category, name, pic);
  });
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
  if (typeof popup.close === "function" && popup.open) popup.close();
  else popup.removeAttribute("open");
  if (currentAudio) currentAudio.pause();
  updateAgeLine();
  renderPraise();
}

// Separate box per main group, exactly like Sultan's photo:
// Identification box, Learning box, Habits & Safety box. Inside each
// box: subgroup pills with 🔊, then bright category buttons.
// Sultan 2026-12-21: every category button its own colour, no two
// buttons on the page share a colour (21 categories, 21 hues).
const CATEGORY_COLOUR = {animals:0, fruits:1, vegetables:2, food:3, colours:4, shapes:5, body:6, family:7, home:8, clothes:9, transport:10, weather:11, dayNight:12, feelings:13, opposites:14, counting:15, abc:16, urdu:17, arabic:18, habits:19, safety:20};
CATEGORY_GROUPS.forEach((group) => {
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
  groupSound.className = "group-sound-btn";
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
    subHeading.className = "category-subgroup-heading";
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
    subSound.className = "group-sound-btn";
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
      btn.setAttribute("aria-controls", "cards-" + category);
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
  if (group.id === "habitsSafety") { $("categories").appendChild($("matchingGame")); $("categories").appendChild($("differentGame")); $("categories").appendChild($("tracingGame")); }
});

$("popupClose").addEventListener("click", closePopup);
$("photoPopup").addEventListener("click", (event) => {
  const r = $("photoPopup").getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) closePopup();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePopup();
});
$("language").addEventListener("change", () => {
  activeCategory = null; openSubgroup = null; // language change: buttons stay visible, cards close
  saveSettings(); applyLanguage(); loadVoices(); refreshCategories(); applyMatchingVisibility(); applyDifferentVisibility(); applyTracingVisibility();
});
$("ageMode").addEventListener("change", () => {
  activeCategory = null; openSubgroup = null; // age change: buttons visible age-wise, cards close
  saveSettings(); applyAge();
  // Sultan 2026-12-21: selected age button colour changes on click,
  // never on refresh. Sync highlight now, at click time.
  syncChoiceButtons();
  updateAgeLine();
});
if ($("matchingNext")) $("matchingNext").addEventListener("click", newMatchRound);
if ($("differentNext")) $("differentNext").addEventListener("click", newDiffRound);
if ($("tracingNext")) $("tracingNext").addEventListener("click", () => { traceIndex++; renderTrace(); });
if ($("tracingClear")) $("tracingClear").addEventListener("click", resetTrace);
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
// learning/habits category switches the age to 3-5 first.
try {
  const wanted = new URLSearchParams(location.search).get("category");
  if (wanted && ALL_CATEGORIES.includes(wanted)) {
    if ($("ageMode").value === "2-3" &&
        !CATEGORY_GROUPS[0].cats.includes(wanted)) {
      $("ageMode").value = "3-5";
      saveSettings(); applyAge();
    }
    openSubgroup = CATEGORY_SUBGROUP[wanted];
    activeCategory = wanted;
    refreshCategories();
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
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js?v=46").then((reg) => reg.update()).catch(() => {
      // Offline cache is optional in the prototype; the page still works online.
    });
  });
}
