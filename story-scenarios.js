'use strict';
const MW_SCENARIOS=[
 {
  "tier": "easy",
  "id": "balcony",
  "icon": "🪴",
  "title": {
   "en": "A morning on the balcony",
   "bn": "বারান্দায় এক সকাল",
   "hi": "बरामदे की एक सुबह"
  },
  "goal": {
   "en": "Spend a quiet morning tending the plants.",
   "bn": "গাছের যত্ন নিয়ে একটি শান্ত সকাল কাটান।",
   "hi": "पौधों की देखभाल करते हुए एक शांत सुबह बिताएँ।"
  },
  "first": {
   "en": "Check the soil",
   "bn": "মাটি পরীক্ষা করুন",
   "hi": "मिट्टी देखें"
  },
  "second": {
   "en": "Water the dry pots",
   "bn": "শুকনো টবে জল দিন",
   "hi": "सूखे गमलों में पानी दें"
  },
  "third": {
   "en": "Sit beside the plants",
   "bn": "গাছের পাশে বসুন",
   "hi": "पौधों के पास बैठें"
  },
  "alternative": {
   "en": "Water every pot again",
   "bn": "সব টবে আবার জল দিন",
   "hi": "हर गमले में फिर पानी दें"
  },
  "change": {
   "en": "The sun becomes quite strong.",
   "bn": "রোদ বেশ চড়া হয়ে উঠল।",
   "hi": "धूप तेज़ हो गई।"
  },
  "backup": {
   "en": "Move into the shade",
   "bn": "ছায়ায় গিয়ে বসুন",
   "hi": "छाँव में बैठें"
  }
 },
 {
  "tier": "easy",
  "id": "tea_shop",
  "icon": "☕",
  "title": {
   "en": "A familiar tea shop",
   "bn": "চেনা চায়ের দোকান",
   "hi": "जानी-पहचानी चाय की दुकान"
  },
  "goal": {
   "en": "Enjoy a conversation over tea.",
   "bn": "চায়ের সঙ্গে কিছুক্ষণ গল্প করুন।",
   "hi": "चाय के साथ थोड़ी बातचीत का आनंद लें।"
  },
  "first": {
   "en": "Find a quiet table",
   "bn": "শান্ত একটি টেবিল বেছে নিন",
   "hi": "शांत मेज़ चुनें"
  },
  "second": {
   "en": "Order tea",
   "bn": "চায়ের বরাত দিন",
   "hi": "चाय मँगाएँ"
  },
  "third": {
   "en": "Talk about the neighbourhood",
   "bn": "পাড়ার কথা বলুন",
   "hi": "मोहल्ले की बातें करें"
  },
  "alternative": {
   "en": "Order another meal",
   "bn": "আরেকটি খাবারের বরাত দিন",
   "hi": "एक और भोजन मँगाएँ"
  },
  "change": {
   "en": "The usual table is occupied.",
   "bn": "চেনা টেবিলটিতে অন্য কেউ বসে আছেন।",
   "hi": "हमेशा वाली मेज़ पर कोई बैठा है।"
  },
  "backup": {
   "en": "Choose a nearby table",
   "bn": "পাশের টেবিলটি বেছে নিন",
   "hi": "पास की मेज़ चुनें"
  }
 },
 {
  "tier": "easy",
  "id": "radio",
  "icon": "📻",
  "title": {
   "en": "Music on the radio",
   "bn": "রেডিয়োয় গানের আসর",
   "hi": "रेडियो पर संगीत"
  },
  "goal": {
   "en": "Listen to a favourite programme together.",
   "bn": "একসঙ্গে পছন্দের অনুষ্ঠান শুনুন।",
   "hi": "साथ में पसंदीदा कार्यक्रम सुनें।"
  },
  "first": {
   "en": "Find the station",
   "bn": "রেডিয়োর কেন্দ্রটি খুঁজুন",
   "hi": "रेडियो स्टेशन खोजें"
  },
  "second": {
   "en": "Adjust the volume",
   "bn": "শব্দের মাত্রা ঠিক করুন",
   "hi": "आवाज़ ठीक करें"
  },
  "third": {
   "en": "Enjoy the music",
   "bn": "গান শুনুন",
   "hi": "संगीत सुनें"
  },
  "alternative": {
   "en": "Switch off before listening",
   "bn": "শোনার আগেই বন্ধ করুন",
   "hi": "सुनने से पहले बंद करें"
  },
  "change": {
   "en": "There is some background noise.",
   "bn": "পাশে একটু শব্দ হচ্ছে।",
   "hi": "आसपास थोड़ा शोर है।"
  },
  "backup": {
   "en": "Choose a quieter room",
   "bn": "শান্ত ঘরে যান",
   "hi": "शांत कमरे में जाएँ"
  }
 },
 {
  "tier": "easy",
  "id": "postcard",
  "icon": "✉️",
  "title": {
   "en": "A postcard for a friend",
   "bn": "বন্ধুর জন্য পোস্টকার্ড",
   "hi": "मित्र के लिए पोस्टकार्ड"
  },
  "goal": {
   "en": "Send a fictional greeting to a friend.",
   "bn": "গল্পের বন্ধুকে শুভেচ্ছা পাঠানোর আয়োজন করুন।",
   "hi": "कहानी के मित्र को शुभकामनाएँ भेजने की तैयारी करें।"
  },
  "first": {
   "en": "Choose a postcard",
   "bn": "একটি পোস্টকার্ড বেছে নিন",
   "hi": "पोस्टकार्ड चुनें"
  },
  "second": {
   "en": "Write a greeting",
   "bn": "শুভেচ্ছাবার্তা লিখুন",
   "hi": "शुभकामना लिखें"
  },
  "third": {
   "en": "Set it aside for posting",
   "bn": "ডাকে দেওয়ার জন্য রেখে দিন",
   "hi": "डाक के लिए अलग रखें"
  },
  "alternative": {
   "en": "Throw the card away",
   "bn": "কার্ডটি ফেলে দিন",
   "hi": "कार्ड फेंक दें"
  },
  "change": {
   "en": "The pen has run out of ink.",
   "bn": "কলমের কালি ফুরিয়ে গেল।",
   "hi": "कलम की स्याही खत्म हो गई।"
  },
  "backup": {
   "en": "Use another pen",
   "bn": "অন্য কলম ব্যবহার করুন",
   "hi": "दूसरी कलम लें"
  }
 },
 {
  "tier": "easy",
  "id": "flowers",
  "icon": "🌼",
  "title": {
   "en": "Flowers for the sitting room",
   "bn": "বসার ঘরের জন্য ফুল",
   "hi": "बैठक के लिए फूल"
  },
  "goal": {
   "en": "Arrange flowers for a pleasant afternoon.",
   "bn": "বিকেলের জন্য ফুল সাজান।",
   "hi": "सुखद दोपहर के लिए फूल सजाएँ।"
  },
  "first": {
   "en": "Choose a vase",
   "bn": "ফুলদানি বেছে নিন",
   "hi": "फूलदान चुनें"
  },
  "second": {
   "en": "Pour fresh water into it",
   "bn": "তাতে টাটকা জল ঢালুন",
   "hi": "उसमें ताज़ा पानी डालें"
  },
  "third": {
   "en": "Arrange the flowers",
   "bn": "ফুলগুলি সাজান",
   "hi": "फूल सजाएँ"
  },
  "alternative": {
   "en": "Leave the vase empty",
   "bn": "ফুলদানি খালি রাখুন",
   "hi": "फूलदान खाली रखें"
  },
  "change": {
   "en": "The first vase is too narrow.",
   "bn": "প্রথম ফুলদানিটির মুখ খুব সরু।",
   "hi": "पहले फूलदान का मुँह बहुत सँकरा है।"
  },
  "backup": {
   "en": "Choose a wider vase",
   "bn": "চওড়া মুখের ফুলদানি নিন",
   "hi": "चौड़े मुँह वाला फूलदान लें"
  }
 },
 {
  "tier": "easy",
  "id": "newspaper",
  "icon": "📰",
  "title": {
   "en": "The Sunday newspaper",
   "bn": "রবিবারের খবরের কাগজ",
   "hi": "रविवार का अख़बार"
  },
  "goal": {
   "en": "Share an interesting piece of news.",
   "bn": "একটি আকর্ষণীয় খবর নিয়ে আলাপ করুন।",
   "hi": "किसी दिलचस्प ख़बर पर बातचीत करें।"
  },
  "first": {
   "en": "Open the newspaper",
   "bn": "খবরের কাগজ খুলুন",
   "hi": "अख़बार खोलें"
  },
  "second": {
   "en": "Find the cultural page",
   "bn": "সংস্কৃতির পাতাটি খুঁজুন",
   "hi": "संस्कृति वाला पन्ना खोजें"
  },
  "third": {
   "en": "Discuss an article",
   "bn": "একটি লেখা নিয়ে আলোচনা করুন",
   "hi": "किसी लेख पर चर्चा करें"
  },
  "alternative": {
   "en": "Fold the paper away unread",
   "bn": "না পড়েই কাগজ ভাঁজ করুন",
   "hi": "बिना पढ़े अख़बार मोड़ दें"
  },
  "change": {
   "en": "The light near the chair is dim.",
   "bn": "চেয়ারের কাছে আলো কম।",
   "hi": "कुर्सी के पास रोशनी कम है।"
  },
  "backup": {
   "en": "Read near the window",
   "bn": "জানালার কাছে পড়ুন",
   "hi": "खिड़की के पास पढ़ें"
  }
 },
 {
  "tier": "easy",
  "id": "cloth",
  "icon": "🧵",
  "title": {
   "en": "The sewing basket",
   "bn": "সেলাইয়ের ঝুড়ি",
   "hi": "सिलाई की टोकरी"
  },
  "goal": {
   "en": "Sort a few sewing supplies for later use.",
   "bn": "পরে ব্যবহারের জন্য সেলাইয়ের কিছু জিনিস গুছিয়ে রাখুন।",
   "hi": "बाद के उपयोग के लिए सिलाई का सामान व्यवस्थित करें।"
  },
  "first": {
   "en": "Open the basket",
   "bn": "ঝুড়ি খুলুন",
   "hi": "टोकरी खोलें"
  },
  "second": {
   "en": "Group the threads",
   "bn": "সুতোগুলি আলাদা করে সাজান",
   "hi": "धागों को अलग करके रखें"
  },
  "third": {
   "en": "Put the supplies away",
   "bn": "জিনিসগুলি গুছিয়ে রাখুন",
   "hi": "सामान समेटकर रखें"
  },
  "alternative": {
   "en": "Mix everything together",
   "bn": "সব জিনিস মিশিয়ে দিন",
   "hi": "सब सामान मिला दें"
  },
  "change": {
   "en": "A spool has rolled aside.",
   "bn": "সুতোর একটি রিল পাশে গড়িয়ে গেল।",
   "hi": "धागे की एक रील लुढ़क गई।"
  },
  "backup": {
   "en": "Place the spool back in the basket",
   "bn": "রিলটি ঝুড়িতে ফিরিয়ে রাখুন",
   "hi": "रील वापस टोकरी में रखें"
  }
 },
 {
  "tier": "easy",
  "id": "book",
  "icon": "📖",
  "title": {
   "en": "A poem by the window",
   "bn": "জানালার পাশে কবিতা",
   "hi": "खिड़की के पास कविता"
  },
  "goal": {
   "en": "Read a short poem with a companion.",
   "bn": "সঙ্গীর সঙ্গে একটি ছোট কবিতা পড়ুন।",
   "hi": "साथी के साथ एक छोटी कविता पढ़ें।"
  },
  "first": {
   "en": "Choose a book",
   "bn": "একটি বই বেছে নিন",
   "hi": "किताब चुनें"
  },
  "second": {
   "en": "Open the marked page",
   "bn": "চিহ্ন দেওয়া পাতা খুলুন",
   "hi": "निशान वाला पन्ना खोलें"
  },
  "third": {
   "en": "Read and talk about the poem",
   "bn": "কবিতা পড়ে আলোচনা করুন",
   "hi": "कविता पढ़कर बात करें"
  },
  "alternative": {
   "en": "Close the book immediately",
   "bn": "সঙ্গে সঙ্গে বই বন্ধ করুন",
   "hi": "तुरंत किताब बंद करें"
  },
  "change": {
   "en": "The page is difficult to see.",
   "bn": "পাতাটি দেখতে অসুবিধা হচ্ছে।",
   "hi": "पन्ना देखने में कठिनाई हो रही है।"
  },
  "backup": {
   "en": "Ask for a reading lamp",
   "bn": "পড়ার আলো চেয়ে নিন",
   "hi": "पढ़ने के लिए दीपक माँगें"
  }
 },
 {
  "tier": "easy",
  "id": "walk",
  "icon": "🚶",
  "title": {
   "en": "A stroll in the courtyard",
   "bn": "উঠোনে একটু হাঁটাহাঁটি",
   "hi": "आँगन में सैर"
  },
  "goal": {
   "en": "Enjoy a short fictional walk and conversation.",
   "bn": "গল্পের উঠোনে একটু হেঁটে গল্প করুন।",
   "hi": "कहानी के आँगन में थोड़ी सैर और बातचीत करें।"
  },
  "first": {
   "en": "Choose the level path",
   "bn": "সমতল পথ বেছে নিন",
   "hi": "समतल रास्ता चुनें"
  },
  "second": {
   "en": "Pause near the bench",
   "bn": "বেঞ্চের কাছে একটু থামুন",
   "hi": "बेंच के पास रुकें"
  },
  "third": {
   "en": "Return to the sitting room",
   "bn": "বসার ঘরে ফিরে যান",
   "hi": "बैठक में लौटें"
  },
  "alternative": {
   "en": "Take the slippery path",
   "bn": "পিচ্ছিল পথ ধরুন",
   "hi": "फिसलन वाला रास्ता लें"
  },
  "change": {
   "en": "A patch of the path is wet.",
   "bn": "পথের এক জায়গা ভেজা।",
   "hi": "रास्ते का एक हिस्सा गीला है।"
  },
  "backup": {
   "en": "Use the dry route",
   "bn": "শুকনো পথ ধরুন",
   "hi": "सूखा रास्ता लें"
  }
 },
 {
  "tier": "easy",
  "id": "album",
  "icon": "📷",
  "title": {
   "en": "An album of holidays",
   "bn": "বেড়ানোর ছবির অ্যালবাম",
   "hi": "छुट्टियों की तस्वीरों का ऐल्बम"
  },
  "goal": {
   "en": "Look through fictional travel photographs together.",
   "bn": "একসঙ্গে গল্পের বেড়ানোর ছবি দেখুন।",
   "hi": "साथ में कहानी की यात्रा की तस्वीरें देखें।"
  },
  "first": {
   "en": "Open the album",
   "bn": "অ্যালবাম খুলুন",
   "hi": "ऐल्बम खोलें"
  },
  "second": {
   "en": "Choose a favourite photograph",
   "bn": "পছন্দের ছবি বেছে নিন",
   "hi": "पसंदीदा तस्वीर चुनें"
  },
  "third": {
   "en": "Share a thought about it",
   "bn": "ছবিটি নিয়ে কিছু বলুন",
   "hi": "तस्वीर के बारे में कुछ कहें"
  },
  "alternative": {
   "en": "Put the album away unseen",
   "bn": "না দেখেই অ্যালবাম সরিয়ে রাখুন",
   "hi": "बिना देखे ऐल्बम रख दें"
  },
  "change": {
   "en": "One photograph is loose.",
   "bn": "একটি ছবি আলগা হয়ে গেছে।",
   "hi": "एक तस्वीर ढीली हो गई है।"
  },
  "backup": {
   "en": "Place it in a sleeve",
   "bn": "ছবিটি খাপে রাখুন",
   "hi": "तस्वीर को आवरण में रखें"
  }
 },
 {
  "tier": "easy",
  "id": "scarf",
  "icon": "🧣",
  "title": {
   "en": "A shawl for the evening",
   "bn": "সন্ধ্যার জন্য শাল",
   "hi": "शाम के लिए शॉल"
  },
  "goal": {
   "en": "Prepare a comfortable sitting place for the evening.",
   "bn": "সন্ধ্যায় আরামে বসার ব্যবস্থা করুন।",
   "hi": "शाम के लिए आराम से बैठने की व्यवस्था करें।"
  },
  "first": {
   "en": "Choose a comfortable chair",
   "bn": "আরামদায়ক চেয়ার বেছে নিন",
   "hi": "आरामदायक कुर्सी चुनें"
  },
  "second": {
   "en": "Keep a shawl nearby",
   "bn": "পাশে একটি শাল রাখুন",
   "hi": "पास में शॉल रखें"
  },
  "third": {
   "en": "Settle down for a conversation",
   "bn": "গল্প করতে বসুন",
   "hi": "बातचीत के लिए बैठें"
  },
  "alternative": {
   "en": "Leave everything outside",
   "bn": "সবকিছু বাইরে রেখে দিন",
   "hi": "सब कुछ बाहर छोड़ दें"
  },
  "change": {
   "en": "A cool breeze begins.",
   "bn": "ঠান্ডা হাওয়া দিতে শুরু করল।",
   "hi": "ठंडी हवा चलने लगी।"
  },
  "backup": {
   "en": "Wrap the shawl around your shoulders",
   "bn": "কাঁধে শাল জড়ান",
   "hi": "कंधों पर शॉल ओढ़ें"
  }
 },
 {
  "tier": "easy",
  "id": "fruit",
  "icon": "🍊",
  "title": {
   "en": "Fruit for the afternoon",
   "bn": "বিকেলের জন্য ফল",
   "hi": "दोपहर के लिए फल"
  },
  "goal": {
   "en": "Prepare a simple fruit plate for a fictional guest.",
   "bn": "গল্পের অতিথির জন্য ফলের থালা সাজান।",
   "hi": "कहानी के अतिथि के लिए फलों की थाली सजाएँ।"
  },
  "first": {
   "en": "Choose ripe fruit",
   "bn": "পাকা ফল বেছে নিন",
   "hi": "पके फल चुनें"
  },
  "second": {
   "en": "Wash the fruit",
   "bn": "ফল ধুয়ে নিন",
   "hi": "फल धो लें"
  },
  "third": {
   "en": "Serve on a clean plate",
   "bn": "পরিষ্কার থালায় সাজান",
   "hi": "साफ़ थाली में परोसें"
  },
  "alternative": {
   "en": "Serve unwashed fruit",
   "bn": "না ধুয়ে ফল পরিবেশন করুন",
   "hi": "बिना धोए फल परोसें"
  },
  "change": {
   "en": "The plate is too small.",
   "bn": "থালাটি খুব ছোট।",
   "hi": "थाली बहुत छोटी है।"
  },
  "backup": {
   "en": "Choose a larger plate",
   "bn": "বড় থালা বেছে নিন",
   "hi": "बड़ी थाली चुनें"
  }
 },
 {
  "tier": "easy",
  "id": "calendar",
  "icon": "📅",
  "title": {
   "en": "A birthday note",
   "bn": "জন্মদিনের চিরকুট",
   "hi": "जन्मदिन की पर्ची"
  },
  "goal": {
   "en": "Prepare a fictional birthday greeting.",
   "bn": "গল্পের জন্মদিনের শুভেচ্ছা প্রস্তুত করুন।",
   "hi": "कहानी के जन्मदिन की शुभकामना तैयार करें।"
  },
  "first": {
   "en": "Open the calendar",
   "bn": "ক্যালেন্ডার খুলুন",
   "hi": "कैलेंडर खोलें"
  },
  "second": {
   "en": "Mark the agreed day",
   "bn": "ঠিক করা দিনটি চিহ্নিত করুন",
   "hi": "तय दिन पर निशान लगाएँ"
  },
  "third": {
   "en": "Prepare the greeting",
   "bn": "শুভেচ্ছাবার্তা তৈরি করুন",
   "hi": "शुभकामना तैयार करें"
  },
  "alternative": {
   "en": "Erase the reminder",
   "bn": "স্মারকটি মুছে দিন",
   "hi": "याद दिलाने वाला निशान मिटाएँ"
  },
  "change": {
   "en": "The first calendar is from last year.",
   "bn": "প্রথম ক্যালেন্ডারটি গত বছরের।",
   "hi": "पहला कैलेंडर पिछले साल का है।"
  },
  "backup": {
   "en": "Use this year's calendar",
   "bn": "এ বছরের ক্যালেন্ডার নিন",
   "hi": "इस साल का कैलेंडर लें"
  }
 },
 {
  "tier": "easy",
  "id": "record",
  "icon": "🎶",
  "title": {
   "en": "An evening of old songs",
   "bn": "পুরনো গানের এক সন্ধ্যা",
   "hi": "पुराने गीतों की एक शाम"
  },
  "goal": {
   "en": "Choose songs for a relaxed evening.",
   "bn": "আরামদায়ক সন্ধ্যার জন্য গান বেছে নিন।",
   "hi": "सुकून भरी शाम के लिए गीत चुनें।"
  },
  "first": {
   "en": "Choose a recording",
   "bn": "একটি গানের রেকর্ডিং বেছে নিন",
   "hi": "एक रिकॉर्डिंग चुनें"
  },
  "second": {
   "en": "Play it at a comfortable volume",
   "bn": "আরামদায়ক শব্দমাত্রায় চালান",
   "hi": "आरामदायक आवाज़ में चलाएँ"
  },
  "third": {
   "en": "Talk about the song",
   "bn": "গানটি নিয়ে কথা বলুন",
   "hi": "गीत के बारे में बात करें"
  },
  "alternative": {
   "en": "Play two recordings at once",
   "bn": "একসঙ্গে দুটি গান চালান",
   "hi": "दो रिकॉर्डिंग एक साथ चलाएँ"
  },
  "change": {
   "en": "The first recording is unclear.",
   "bn": "প্রথম রেকর্ডিংটি স্পষ্ট নয়।",
   "hi": "पहली रिकॉर्डिंग स्पष्ट नहीं है।"
  },
  "backup": {
   "en": "Choose a clearer recording",
   "bn": "স্পষ্ট রেকর্ডিং বেছে নিন",
   "hi": "स्पष्ट रिकॉर्डिंग चुनें"
  }
 },
 {
  "tier": "easy",
  "id": "cupboard",
  "icon": "🗄️",
  "title": {
   "en": "A tidy reading corner",
   "bn": "গোছানো পড়ার কোণ",
   "hi": "सलीकेदार पढ़ने का कोना"
  },
  "goal": {
   "en": "Make the reading corner pleasant and easy to use.",
   "bn": "পড়ার কোণটি সুন্দর ও ব্যবহারযোগ্য করুন।",
   "hi": "पढ़ने के कोने को सुखद और सुविधाजनक बनाएँ।"
  },
  "first": {
   "en": "Clear the side table",
   "bn": "পাশের টেবিল খালি করুন",
   "hi": "बगल की मेज़ खाली करें"
  },
  "second": {
   "en": "Arrange the books",
   "bn": "বইগুলি সাজান",
   "hi": "किताबें सजाएँ"
  },
  "third": {
   "en": "Keep the reading glasses nearby",
   "bn": "পড়ার চশমা কাছে রাখুন",
   "hi": "पढ़ने का चश्मा पास रखें"
  },
  "alternative": {
   "en": "Put the glasses out of reach",
   "bn": "চশমা নাগালের বাইরে রাখুন",
   "hi": "चश्मा पहुँच से दूर रखें"
  },
  "change": {
   "en": "There is no room on the shelf.",
   "bn": "তাকে আর জায়গা নেই।",
   "hi": "शेल्फ़ पर जगह नहीं है।"
  },
  "backup": {
   "en": "Use a second shelf",
   "bn": "অন্য তাক ব্যবহার করুন",
   "hi": "दूसरी शेल्फ़ लें"
  }
 },
 {
  "tier": "easy",
  "id": "neighbour",
  "icon": "🏡",
  "title": {
   "en": "A neighbour stops by",
   "bn": "প্রতিবেশীর সঙ্গে আলাপ",
   "hi": "पड़ोसी से मुलाक़ात"
  },
  "goal": {
   "en": "Welcome a fictional neighbour for a short chat.",
   "bn": "গল্পের প্রতিবেশীকে কিছুক্ষণ গল্প করার জন্য স্বাগত জানান।",
   "hi": "कहानी के पड़ोसी का थोड़ी बातचीत के लिए स्वागत करें।"
  },
  "first": {
   "en": "Welcome the visitor",
   "bn": "অতিথিকে স্বাগত জানান",
   "hi": "आगंतुक का स्वागत करें"
  },
  "second": {
   "en": "Offer a seat",
   "bn": "বসতে বলুন",
   "hi": "बैठने को कहें"
  },
  "third": {
   "en": "Share local news",
   "bn": "পাড়ার খবর নিয়ে আলাপ করুন",
   "hi": "मोहल्ले की ख़बरों पर बात करें"
  },
  "alternative": {
   "en": "Leave the visitor standing",
   "bn": "অতিথিকে দাঁড় করিয়ে রাখুন",
   "hi": "आगंतुक को खड़ा रखें"
  },
  "change": {
   "en": "The courtyard is noisy today.",
   "bn": "আজ উঠোনে বেশ শব্দ হচ্ছে।",
   "hi": "आज आँगन में शोर है।"
  },
  "backup": {
   "en": "Talk indoors",
   "bn": "ঘরের ভিতরে গল্প করুন",
   "hi": "अंदर बैठकर बात करें"
  }
 },
 {
  "tier": "easy",
  "id": "recipe",
  "icon": "📒",
  "title": {
   "en": "A recipe notebook",
   "bn": "রান্নার খাতা",
   "hi": "व्यंजनों की डायरी"
  },
  "goal": {
   "en": "Look at a fictional family recipe notebook.",
   "bn": "গল্পের পারিবারিক রান্নার খাতা দেখুন।",
   "hi": "कहानी की पारिवारिक व्यंजन डायरी देखें।"
  },
  "first": {
   "en": "Open the notebook",
   "bn": "খাতাটি খুলুন",
   "hi": "डायरी खोलें"
  },
  "second": {
   "en": "Find the chosen recipe",
   "bn": "পছন্দের রান্নার পদ্ধতি খুঁজুন",
   "hi": "पसंदीदा व्यंजन की विधि खोजें"
  },
  "third": {
   "en": "Read it together",
   "bn": "একসঙ্গে পড়ুন",
   "hi": "साथ में पढ़ें"
  },
  "alternative": {
   "en": "Skip all the pages",
   "bn": "সব পাতা এড়িয়ে যান",
   "hi": "सारे पन्ने छोड़ दें"
  },
  "change": {
   "en": "The handwriting is small.",
   "bn": "হাতের লেখাটি ছোট।",
   "hi": "लिखावट छोटी है।"
  },
  "backup": {
   "en": "Ask your companion to read it aloud",
   "bn": "সঙ্গীকে পড়ে শোনাতে বলুন",
   "hi": "साथी से पढ़कर सुनाने को कहें"
  }
 },
 {
  "tier": "easy",
  "id": "rain",
  "icon": "🌧️",
  "title": {
   "en": "A rainy afternoon",
   "bn": "বৃষ্টির বিকেল",
   "hi": "बारिश की दोपहर"
  },
  "goal": {
   "en": "Spend a comfortable afternoon indoors.",
   "bn": "ঘরে আরামে একটি বিকেল কাটান।",
   "hi": "घर के अंदर आराम से दोपहर बिताएँ।"
  },
  "first": {
   "en": "Choose a dry seat",
   "bn": "শুকনো জায়গায় বসুন",
   "hi": "सूखी जगह चुनें"
  },
  "second": {
   "en": "Listen to the rain",
   "bn": "বৃষ্টির শব্দ শুনুন",
   "hi": "बारिश की आवाज़ सुनें"
  },
  "third": {
   "en": "Share an old story",
   "bn": "পুরনো গল্প বলুন",
   "hi": "कोई पुरानी कहानी सुनाएँ"
  },
  "alternative": {
   "en": "Sit beside the wet doorway",
   "bn": "ভেজা দরজার পাশে বসুন",
   "hi": "गीले दरवाज़े के पास बैठें"
  },
  "change": {
   "en": "Wind blows rain through the open window.",
   "bn": "খোলা জানালা দিয়ে বৃষ্টির ছাঁট আসছে।",
   "hi": "खुली खिड़की से बारिश की बूँदें आ रही हैं।"
  },
  "backup": {
   "en": "Move away from the window",
   "bn": "জানালা থেকে একটু সরে বসুন",
   "hi": "खिड़की से थोड़ा दूर बैठें"
  }
 },
 {
  "tier": "middle",
  "id": "book_swap",
  "icon": "📚",
  "title": {
   "en": "The neighbourhood book exchange",
   "bn": "পাড়ার বই বিনিময়",
   "hi": "मोहल्ले का पुस्तक विनिमय"
  },
  "goal": {
   "en": "Coordinate a small book exchange.",
   "bn": "ছোট বই বিনিময়ের আয়োজন করুন।",
   "hi": "छोटे पुस्तक विनिमय का आयोजन करें।"
  },
  "first": {
   "en": "List the available books",
   "bn": "বইয়ের তালিকা করুন",
   "hi": "किताबों की सूची बनाएँ"
  },
  "second": {
   "en": "Assign a collection table",
   "bn": "বই সংগ্রহের টেবিল ঠিক করুন",
   "hi": "किताबें लेने की मेज़ तय करें"
  },
  "third": {
   "en": "Notify the group",
   "bn": "দলকে খবর দিন",
   "hi": "समूह को सूचित करें"
  },
  "alternative": {
   "en": "Announce before choosing a table",
   "bn": "টেবিল ঠিক করার আগেই ঘোষণা করুন",
   "hi": "मेज़ तय करने से पहले घोषणा करें"
  },
  "change": {
   "en": "The collection table is needed elsewhere.",
   "bn": "বই সংগ্রহের টেবিলটি অন্য কাজে লাগবে।",
   "hi": "किताबें लेने वाली मेज़ कहीं और चाहिए।"
  },
  "backup": {
   "en": "Arrange another table and update the group",
   "bn": "অন্য টেবিল ঠিক করে দলকে জানান",
   "hi": "दूसरी मेज़ तय करके समूह को बताएँ"
  }
 },
 {
  "tier": "middle",
  "id": "lunch",
  "icon": "🍽️",
  "title": {
   "en": "Lunch with former colleagues",
   "bn": "প্রাক্তন সহকর্মীদের সঙ্গে মধ্যাহ্নভোজ",
   "hi": "पूर्व सहकर्मियों के साथ दोपहर का भोजन"
  },
  "goal": {
   "en": "Arrange a fictional reunion lunch.",
   "bn": "সহকর্মীদের গল্পের মধ্যাহ্নভোজের আয়োজন করুন।",
   "hi": "कहानी के सहकर्मियों के मिलन-भोज का आयोजन करें।"
  },
  "first": {
   "en": "Confirm the guest count",
   "bn": "অতিথির সংখ্যা নিশ্চিত করুন",
   "hi": "मेहमानों की संख्या तय करें"
  },
  "second": {
   "en": "Agree on a menu",
   "bn": "খাবারের তালিকা ঠিক করুন",
   "hi": "खाने की सूची तय करें"
  },
  "third": {
   "en": "Reserve enough seats",
   "bn": "যথেষ্ট আসন রাখুন",
   "hi": "पर्याप्त सीटें रखें"
  },
  "alternative": {
   "en": "Reserve seats without counting",
   "bn": "সংখ্যা না জেনেই আসন রাখুন",
   "hi": "बिना गिने सीटें रखें"
  },
  "change": {
   "en": "Two more colleagues accept the invitation.",
   "bn": "আরও দুজন সহকর্মী আমন্ত্রণ গ্রহণ করলেন।",
   "hi": "दो और सहकर्मियों ने निमंत्रण स्वीकार किया।"
  },
  "backup": {
   "en": "Increase the seating and meal count",
   "bn": "আসন ও খাবারের সংখ্যা বাড়ান",
   "hi": "सीटों और भोजन की संख्या बढ़ाएँ"
  }
 },
 {
  "tier": "middle",
  "id": "museum",
  "icon": "🏛️",
  "title": {
   "en": "A museum afternoon",
   "bn": "জাদুঘরে এক বিকেল",
   "hi": "संग्रहालय में एक दोपहर"
  },
  "goal": {
   "en": "Plan a comfortable fictional museum visit.",
   "bn": "আরামদায়ক জাদুঘর ভ্রমণের পরিকল্পনা করুন।",
   "hi": "आरामदायक संग्रहालय यात्रा की योजना बनाएँ।"
  },
  "first": {
   "en": "Check opening hours",
   "bn": "খোলার সময় দেখুন",
   "hi": "खुलने का समय देखें"
  },
  "second": {
   "en": "Choose the accessible gallery",
   "bn": "সহজে যাওয়া যায় এমন প্রদর্শনীকক্ষ বেছে নিন",
   "hi": "सुलभ दीर्घा चुनें"
  },
  "third": {
   "en": "Agree on a meeting point",
   "bn": "দেখা করার জায়গা ঠিক করুন",
   "hi": "मिलने की जगह तय करें"
  },
  "alternative": {
   "en": "Choose a closed gallery",
   "bn": "বন্ধ প্রদর্শনীকক্ষ বেছে নিন",
   "hi": "बंद दीर्घा चुनें"
  },
  "change": {
   "en": "The lift is temporarily unavailable.",
   "bn": "লিফটটি সাময়িকভাবে বন্ধ।",
   "hi": "लिफ़्ट कुछ समय के लिए बंद है।"
  },
  "backup": {
   "en": "Choose a ground-floor gallery",
   "bn": "একতলার প্রদর্শনীকক্ষ বেছে নিন",
   "hi": "भूतल की दीर्घा चुनें"
  }
 },
 {
  "tier": "middle",
  "id": "garden_club",
  "icon": "🌿",
  "title": {
   "en": "The garden club meeting",
   "bn": "বাগানপ্রেমীদের সভা",
   "hi": "बागवानी समूह की बैठक"
  },
  "goal": {
   "en": "Organise a discussion of seasonal plants.",
   "bn": "ঋতুভিত্তিক গাছ নিয়ে আলোচনার আয়োজন করুন।",
   "hi": "मौसमी पौधों पर चर्चा आयोजित करें।"
  },
  "first": {
   "en": "Choose a topic",
   "bn": "আলোচনার বিষয় বেছে নিন",
   "hi": "विषय चुनें"
  },
  "second": {
   "en": "Invite a knowledgeable member",
   "bn": "অভিজ্ঞ সদস্যকে আমন্ত্রণ জানান",
   "hi": "जानकार सदस्य को बुलाएँ"
  },
  "third": {
   "en": "Share the meeting plan",
   "bn": "সভার পরিকল্পনা জানান",
   "hi": "बैठक की योजना साझा करें"
  },
  "alternative": {
   "en": "Send an invitation without a topic",
   "bn": "বিষয় না জানিয়ে আমন্ত্রণ পাঠান",
   "hi": "विषय के बिना निमंत्रण भेजें"
  },
  "change": {
   "en": "The invited member is unavailable.",
   "bn": "আমন্ত্রিত সদস্য আসতে পারবেন না।",
   "hi": "आमंत्रित सदस्य उपलब्ध नहीं हैं।"
  },
  "backup": {
   "en": "Ask another experienced member",
   "bn": "অন্য অভিজ্ঞ সদস্যকে অনুরোধ করুন",
   "hi": "दूसरे अनुभवी सदस्य से अनुरोध करें"
  }
 },
 {
  "tier": "middle",
  "id": "tailor",
  "icon": "🧵",
  "title": {
   "en": "A visit to the tailor",
   "bn": "দর্জির দোকানে",
   "hi": "दर्ज़ी की दुकान पर"
  },
  "goal": {
   "en": "Coordinate a fictional alteration order.",
   "bn": "গল্পের পোশাক মেরামতের বরাত গুছিয়ে নিন।",
   "hi": "कहानी में कपड़े की मरम्मत का काम तय करें।"
  },
  "first": {
   "en": "Inspect the garment",
   "bn": "পোশাকটি দেখুন",
   "hi": "कपड़ा देखें"
  },
  "second": {
   "en": "Explain the alteration",
   "bn": "কী বদলাতে হবে বুঝিয়ে বলুন",
   "hi": "बदलाव समझाएँ"
  },
  "third": {
   "en": "Agree on a collection date",
   "bn": "নিয়ে যাওয়ার দিন ঠিক করুন",
   "hi": "ले जाने की तारीख़ तय करें"
  },
  "alternative": {
   "en": "Leave without explaining the alteration",
   "bn": "বদল বুঝিয়ে না বলেই চলে যান",
   "hi": "बदलाव बताए बिना चले जाएँ"
  },
  "change": {
   "en": "The original collection day is a holiday.",
   "bn": "ঠিক করা দিনটি ছুটির দিন।",
   "hi": "तय दिन छुट्टी है।"
  },
  "backup": {
   "en": "Agree on another date",
   "bn": "অন্য দিন ঠিক করুন",
   "hi": "दूसरी तारीख़ तय करें"
  }
 },
 {
  "tier": "middle",
  "id": "concert",
  "icon": "🎵",
  "title": {
   "en": "A small music gathering",
   "bn": "ছোট গানের আসর",
   "hi": "छोटी संगीत सभा"
  },
  "goal": {
   "en": "Coordinate a relaxed music session.",
   "bn": "আরামদায়ক গানের আসর সাজান।",
   "hi": "सुकून भरी संगीत सभा आयोजित करें।"
  },
  "first": {
   "en": "Ask for song preferences",
   "bn": "গানের পছন্দ জেনে নিন",
   "hi": "गीतों की पसंद पूछें"
  },
  "second": {
   "en": "Prepare a playlist",
   "bn": "গানের তালিকা তৈরি করুন",
   "hi": "गीतों की सूची बनाएँ"
  },
  "third": {
   "en": "Confirm the session time",
   "bn": "আসরের সময় নিশ্চিত করুন",
   "hi": "सभा का समय तय करें"
  },
  "alternative": {
   "en": "Choose songs without asking",
   "bn": "পছন্দ না জেনেই গান বাছুন",
   "hi": "बिना पूछे गीत चुनें"
  },
  "change": {
   "en": "The speaker is not working.",
   "bn": "স্পিকারটি কাজ করছে না।",
   "hi": "स्पीकर काम नहीं कर रहा।"
  },
  "backup": {
   "en": "Arrange a small acoustic session",
   "bn": "বাদ্যযন্ত্র ছাড়াই ছোট গানের আসর করুন",
   "hi": "बिना स्पीकर छोटी संगीत सभा रखें"
  }
 },
 {
  "tier": "middle",
  "id": "mail",
  "icon": "📦",
  "title": {
   "en": "A parcel for an old friend",
   "bn": "পুরনো বন্ধুর জন্য পার্সেল",
   "hi": "पुराने मित्र के लिए पार्सल"
  },
  "goal": {
   "en": "Prepare a fictional parcel and delivery plan.",
   "bn": "গল্পের পার্সেল পাঠানোর ব্যবস্থা করুন।",
   "hi": "कहानी का पार्सल भेजने की योजना बनाएँ।"
  },
  "first": {
   "en": "Check the address",
   "bn": "ঠিকানা যাচাই করুন",
   "hi": "पता जाँचें"
  },
  "second": {
   "en": "Pack the contents securely",
   "bn": "জিনিসগুলি ভালো করে প্যাক করুন",
   "hi": "सामान सुरक्षित बाँधें"
  },
  "third": {
   "en": "Arrange dispatch",
   "bn": "পাঠানোর ব্যবস্থা করুন",
   "hi": "भेजने की व्यवस्था करें"
  },
  "alternative": {
   "en": "Dispatch before checking the address",
   "bn": "ঠিকানা না দেখেই পাঠান",
   "hi": "पता देखे बिना भेजें"
  },
  "change": {
   "en": "The address has changed.",
   "bn": "ঠিকানা বদলে গেছে।",
   "hi": "पता बदल गया है।"
  },
  "backup": {
   "en": "Confirm and write the updated address",
   "bn": "নতুন ঠিকানা নিশ্চিত করে লিখুন",
   "hi": "नया पता तय करके लिखें"
  }
 },
 {
  "tier": "middle",
  "id": "club_minutes",
  "icon": "📝",
  "title": {
   "en": "Minutes of the residents' meeting",
   "bn": "আবাসিক সভার কার্যবিবরণী",
   "hi": "निवासी बैठक का विवरण"
  },
  "goal": {
   "en": "Prepare a clear fictional meeting record.",
   "bn": "গল্পের সভার স্পষ্ট কার্যবিবরণী তৈরি করুন।",
   "hi": "कहानी की बैठक का स्पष्ट विवरण तैयार करें।"
  },
  "first": {
   "en": "Gather the agenda",
   "bn": "আলোচ্যসূচি সংগ্রহ করুন",
   "hi": "कार्यसूची लें"
  },
  "second": {
   "en": "Record the decisions",
   "bn": "সিদ্ধান্তগুলি লিখুন",
   "hi": "निर्णय लिखें"
  },
  "third": {
   "en": "Share the draft",
   "bn": "খসড়া পাঠান",
   "hi": "मसौदा साझा करें"
  },
  "alternative": {
   "en": "Share an incomplete draft",
   "bn": "অসম্পূর্ণ খসড়া পাঠান",
   "hi": "अधूरा मसौदा साझा करें"
  },
  "change": {
   "en": "A decision was recorded incorrectly.",
   "bn": "একটি সিদ্ধান্ত ভুলভাবে লেখা হয়েছে।",
   "hi": "एक निर्णय ग़लत दर्ज हुआ है।"
  },
  "backup": {
   "en": "Verify and correct the record",
   "bn": "যাচাই করে লেখা সংশোধন করুন",
   "hi": "जाँचकर विवरण सुधारें"
  }
 },
 {
  "tier": "middle",
  "id": "film",
  "icon": "🎬",
  "title": {
   "en": "A classic film afternoon",
   "bn": "পুরনো ছবির বিকেল",
   "hi": "पुरानी फ़िल्म की दोपहर"
  },
  "goal": {
   "en": "Plan a fictional film screening.",
   "bn": "গল্পের চলচ্চিত্র প্রদর্শনের পরিকল্পনা করুন।",
   "hi": "कहानी में फ़िल्म प्रदर्शन की योजना बनाएँ।"
  },
  "first": {
   "en": "Select a film",
   "bn": "ছবি বেছে নিন",
   "hi": "फ़िल्म चुनें"
  },
  "second": {
   "en": "Check subtitles and sound",
   "bn": "সাবটাইটেল ও শব্দ যাচাই করুন",
   "hi": "उपशीर्षक और आवाज़ जाँचें"
  },
  "third": {
   "en": "Tell the viewers the plan",
   "bn": "দর্শকদের পরিকল্পনা জানান",
   "hi": "दर्शकों को योजना बताएँ"
  },
  "alternative": {
   "en": "Begin without checking sound",
   "bn": "শব্দ যাচাই না করেই শুরু করুন",
   "hi": "आवाज़ जाँचे बिना शुरू करें"
  },
  "change": {
   "en": "The chosen copy has no subtitles.",
   "bn": "বেছে নেওয়া কপিতে সাবটাইটেল নেই।",
   "hi": "चुनी प्रति में उपशीर्षक नहीं हैं।"
  },
  "backup": {
   "en": "Find a subtitled copy",
   "bn": "সাবটাইটেলসহ কপি খুঁজুন",
   "hi": "उपशीर्षक वाली प्रति खोजें"
  }
 },
 {
  "tier": "middle",
  "id": "craft",
  "icon": "🧺",
  "title": {
   "en": "The craft exhibition table",
   "bn": "হস্তশিল্প প্রদর্শনীর টেবিল",
   "hi": "हस्तशिल्प प्रदर्शनी की मेज़"
  },
  "goal": {
   "en": "Prepare a small display of fictional crafts.",
   "bn": "গল্পের হস্তশিল্পের ছোট প্রদর্শনী সাজান।",
   "hi": "कहानी के हस्तशिल्प की छोटी प्रदर्शनी सजाएँ।"
  },
  "first": {
   "en": "List the pieces",
   "bn": "জিনিসের তালিকা করুন",
   "hi": "वस्तुओं की सूची बनाएँ"
  },
  "second": {
   "en": "Arrange labels beside the pieces",
   "bn": "জিনিসের পাশে পরিচয়পত্র রাখুন",
   "hi": "वस्तुओं के पास परिचय-पर्ची रखें"
  },
  "third": {
   "en": "Check the display layout",
   "bn": "প্রদর্শনীর বিন্যাস দেখুন",
   "hi": "प्रदर्शनी की व्यवस्था देखें"
  },
  "alternative": {
   "en": "Mix up the labels",
   "bn": "পরিচয়পত্রগুলি গুলিয়ে ফেলুন",
   "hi": "परिचय-पर्चियाँ मिला दें"
  },
  "change": {
   "en": "One item is withdrawn from display.",
   "bn": "একটি জিনিস প্রদর্শনী থেকে সরানো হলো।",
   "hi": "एक वस्तु प्रदर्शनी से हट गई।"
  },
  "backup": {
   "en": "Update the list and layout",
   "bn": "তালিকা ও বিন্যাস বদলান",
   "hi": "सूची और व्यवस्था बदलें"
  }
 },
 {
  "tier": "middle",
  "id": "library_donation",
  "icon": "📕",
  "title": {
   "en": "Books for the public library",
   "bn": "সাধারণ গ্রন্থাগারের জন্য বই",
   "hi": "सार्वजनिक पुस्तकालय के लिए किताबें"
  },
  "goal": {
   "en": "Coordinate a fictional book donation.",
   "bn": "গল্পের বইদান কর্মসূচি গুছিয়ে নিন।",
   "hi": "कहानी के पुस्तक दान का समन्वय करें।"
  },
  "first": {
   "en": "Check the donation guidelines",
   "bn": "বইদানের নিয়ম দেখুন",
   "hi": "दान के नियम देखें"
  },
  "second": {
   "en": "Sort the eligible books",
   "bn": "উপযুক্ত বইগুলি আলাদা করুন",
   "hi": "योग्य किताबें अलग करें"
  },
  "third": {
   "en": "Schedule the delivery",
   "bn": "পৌঁছে দেওয়ার সময় ঠিক করুন",
   "hi": "पहुँचाने का समय तय करें"
  },
  "alternative": {
   "en": "Include books against the guidelines",
   "bn": "নিয়মবিরুদ্ধ বই রাখুন",
   "hi": "नियम के विरुद्ध किताबें रखें"
  },
  "change": {
   "en": "The library requests fewer books.",
   "bn": "গ্রন্থাগার থেকে কম বই চাওয়া হলো।",
   "hi": "पुस्तकालय ने कम किताबें माँगीं।"
  },
  "backup": {
   "en": "Select the most suitable books",
   "bn": "সবচেয়ে উপযুক্ত বই বেছে নিন",
   "hi": "सबसे उपयुक्त किताबें चुनें"
  }
 },
 {
  "tier": "middle",
  "id": "visitor",
  "icon": "🚪",
  "title": {
   "en": "Welcoming a guest speaker",
   "bn": "অতিথি বক্তাকে স্বাগত",
   "hi": "अतिथि वक्ता का स्वागत"
  },
  "goal": {
   "en": "Prepare a fictional community talk.",
   "bn": "গল্পের আলোচনাসভার আয়োজন করুন।",
   "hi": "कहानी की परिचर्चा का आयोजन करें।"
  },
  "first": {
   "en": "Confirm the topic",
   "bn": "বিষয় নিশ্চিত করুন",
   "hi": "विषय तय करें"
  },
  "second": {
   "en": "Prepare the seating",
   "bn": "বসার ব্যবস্থা করুন",
   "hi": "बैठने की व्यवस्था करें"
  },
  "third": {
   "en": "Confirm the speaker's arrival",
   "bn": "বক্তার আসার সময় নিশ্চিত করুন",
   "hi": "वक्ता के आने का समय तय करें"
  },
  "alternative": {
   "en": "Invite listeners without a topic",
   "bn": "বিষয় না জানিয়ে শ্রোতাদের ডাকুন",
   "hi": "विषय बताए बिना श्रोताओं को बुलाएँ"
  },
  "change": {
   "en": "The speaker will arrive later.",
   "bn": "বক্তা দেরিতে আসবেন।",
   "hi": "वक्ता देर से आएँगे।"
  },
  "backup": {
   "en": "Inform listeners of the revised time",
   "bn": "শ্রোতাদের নতুন সময় জানান",
   "hi": "श्रोताओं को नया समय बताएँ"
  }
 },
 {
  "tier": "middle",
  "id": "repair",
  "icon": "🛠️",
  "title": {
   "en": "A repair appointment",
   "bn": "মেরামতের সময় নির্ধারণ",
   "hi": "मरम्मत का समय तय करना"
  },
  "goal": {
   "en": "Coordinate a fictional household repair appointment.",
   "bn": "গল্পের বাড়ির মেরামতের সময় ঠিক করুন।",
   "hi": "कहानी में घर की मरम्मत का समय तय करें।"
  },
  "first": {
   "en": "Describe the problem",
   "bn": "সমস্যাটি বুঝিয়ে বলুন",
   "hi": "समस्या बताएँ"
  },
  "second": {
   "en": "Agree on a visit time",
   "bn": "আসার সময় ঠিক করুন",
   "hi": "आने का समय तय करें"
  },
  "third": {
   "en": "Keep the area accessible",
   "bn": "জায়গাটি খালি রাখুন",
   "hi": "जगह खुली रखें"
  },
  "alternative": {
   "en": "Block access to the repair area",
   "bn": "মেরামতের জায়গা আটকে রাখুন",
   "hi": "मरम्मत की जगह रोकें"
  },
  "change": {
   "en": "The technician requests another time.",
   "bn": "মেরামতকারী অন্য সময় চাইলেন।",
   "hi": "तकनीशियन ने दूसरा समय माँगा।"
  },
  "backup": {
   "en": "Agree on a convenient new time",
   "bn": "সুবিধামতো নতুন সময় ঠিক করুন",
   "hi": "सुविधाजनक नया समय तय करें"
  }
 },
 {
  "tier": "middle",
  "id": "picnic",
  "icon": "🧺",
  "title": {
   "en": "A reunion picnic",
   "bn": "পুনর্মিলনের বনভোজন",
   "hi": "मिलन की पिकनिक"
  },
  "goal": {
   "en": "Plan a comfortable fictional picnic.",
   "bn": "আরামদায়ক বনভোজনের পরিকল্পনা করুন।",
   "hi": "आरामदायक पिकनिक की योजना बनाएँ।"
  },
  "first": {
   "en": "Confirm attendance",
   "bn": "কারা আসবেন নিশ্চিত করুন",
   "hi": "उपस्थिति तय करें"
  },
  "second": {
   "en": "Choose a sheltered place",
   "bn": "ছাউনি আছে এমন জায়গা বেছে নিন",
   "hi": "छायादार जगह चुनें"
  },
  "third": {
   "en": "Share the plan",
   "bn": "পরিকল্পনা জানান",
   "hi": "योजना साझा करें"
  },
  "alternative": {
   "en": "Choose an exposed site",
   "bn": "খোলা রোদে জায়গা বেছে নিন",
   "hi": "खुली धूप वाली जगह चुनें"
  },
  "change": {
   "en": "Rain is forecast.",
   "bn": "বৃষ্টির পূর্বাভাস রয়েছে।",
   "hi": "बारिश का अनुमान है।"
  },
  "backup": {
   "en": "Arrange an indoor alternative",
   "bn": "ঘরের ভিতরে বিকল্প ব্যবস্থা করুন",
   "hi": "अंदर का विकल्प तय करें"
  }
 },
 {
  "tier": "middle",
  "id": "archive_audio",
  "icon": "🎙️",
  "title": {
   "en": "Recording a fictional oral history",
   "bn": "কাল্পনিক মৌখিক ইতিহাস রেকর্ড",
   "hi": "काल्पनिक मौखिक इतिहास की रिकॉर्डिंग"
  },
  "goal": {
   "en": "Plan a respectful fictional recording session.",
   "bn": "গল্পের কথোপকথন রেকর্ডের সম্মানজনক আয়োজন করুন।",
   "hi": "कहानी की बातचीत रिकॉर्ड करने की सम्मानजनक योजना बनाएँ।"
  },
  "first": {
   "en": "Ask permission",
   "bn": "অনুমতি চান",
   "hi": "अनुमति लें"
  },
  "second": {
   "en": "Choose a quiet room",
   "bn": "শান্ত ঘর বেছে নিন",
   "hi": "शांत कमरा चुनें"
  },
  "third": {
   "en": "Check the recording equipment",
   "bn": "রেকর্ডিংয়ের যন্ত্র দেখুন",
   "hi": "रिकॉर्डिंग उपकरण जाँचें"
  },
  "alternative": {
   "en": "Record without permission",
   "bn": "অনুমতি ছাড়া রেকর্ড করুন",
   "hi": "बिना अनुमति रिकॉर्ड करें"
  },
  "change": {
   "en": "The speaker prefers not to be recorded.",
   "bn": "বক্তা রেকর্ড করতে চান না।",
   "hi": "वक्ता रिकॉर्डिंग नहीं चाहते।"
  },
  "backup": {
   "en": "Respect the choice and talk without recording",
   "bn": "পছন্দকে সম্মান করে রেকর্ড ছাড়া কথা বলুন",
   "hi": "पसंद का सम्मान करके बिना रिकॉर्डिंग बात करें"
  }
 },
 {
  "tier": "middle",
  "id": "exhibition",
  "icon": "🖼️",
  "title": {
   "en": "A photograph exhibition",
   "bn": "ছবির প্রদর্শনী",
   "hi": "तस्वीरों की प्रदर्शनी"
  },
  "goal": {
   "en": "Plan a small fictional exhibition.",
   "bn": "গল্পের ছোট ছবির প্রদর্শনী সাজান।",
   "hi": "कहानी की छोटी तस्वीर प्रदर्शनी सजाएँ।"
  },
  "first": {
   "en": "Choose a theme",
   "bn": "বিষয় বেছে নিন",
   "hi": "विषय चुनें"
  },
  "second": {
   "en": "Arrange the photographs by theme",
   "bn": "বিষয় অনুযায়ী ছবি সাজান",
   "hi": "विषय के अनुसार तस्वीरें सजाएँ"
  },
  "third": {
   "en": "Prepare captions",
   "bn": "ছবির পরিচিতি লিখুন",
   "hi": "तस्वीरों के परिचय लिखें"
  },
  "alternative": {
   "en": "Put unrelated captions on photos",
   "bn": "ছবিতে সম্পর্কহীন পরিচিতি দিন",
   "hi": "तस्वीरों पर असंबंधित परिचय लगाएँ"
  },
  "change": {
   "en": "One caption is missing.",
   "bn": "একটি ছবির পরিচিতি নেই।",
   "hi": "एक तस्वीर का परिचय गायब है।"
  },
  "backup": {
   "en": "Check the details and write a caption",
   "bn": "তথ্য দেখে পরিচিতি লিখুন",
   "hi": "जानकारी जाँचकर परिचय लिखें"
  }
 },
 {
  "tier": "middle",
  "id": "newsletter",
  "icon": "🗞️",
  "title": {
   "en": "The neighbourhood newsletter",
   "bn": "পাড়ার সংবাদপত্রিকা",
   "hi": "मोहल्ले का समाचारपत्र"
  },
  "goal": {
   "en": "Prepare an issue of a fictional newsletter.",
   "bn": "গল্পের সংবাদপত্রিকার একটি সংখ্যা তৈরি করুন।",
   "hi": "कहानी के समाचारपत्र का अंक तैयार करें।"
  },
  "first": {
   "en": "Collect the contributions",
   "bn": "লেখাগুলি সংগ্রহ করুন",
   "hi": "लेख इकट्ठे करें"
  },
  "second": {
   "en": "Check dates and names",
   "bn": "তারিখ ও নাম যাচাই করুন",
   "hi": "तारीख़ और नाम जाँचें"
  },
  "third": {
   "en": "Prepare the final issue",
   "bn": "চূড়ান্ত সংখ্যা তৈরি করুন",
   "hi": "अंतिम अंक तैयार करें"
  },
  "alternative": {
   "en": "Publish before checking details",
   "bn": "তথ্য না দেখেই প্রকাশ করুন",
   "hi": "जानकारी जाँचे बिना प्रकाशित करें"
  },
  "change": {
   "en": "A meeting date has changed.",
   "bn": "একটি সভার তারিখ বদলেছে।",
   "hi": "एक बैठक की तारीख़ बदली है।"
  },
  "backup": {
   "en": "Correct the date before publication",
   "bn": "প্রকাশের আগে তারিখ ঠিক করুন",
   "hi": "प्रकाशन से पहले तारीख़ सुधारें"
  }
 },
 {
  "tier": "middle",
  "id": "volunteer",
  "icon": "🤝",
  "title": {
   "en": "A volunteer afternoon",
   "bn": "স্বেচ্ছাসেবার এক বিকেল",
   "hi": "स्वयंसेवा की एक दोपहर"
  },
  "goal": {
   "en": "Coordinate fictional volunteers for a community centre.",
   "bn": "গল্পের কমিউনিটি সেন্টারে স্বেচ্ছাসেবকদের কাজ গুছিয়ে নিন।",
   "hi": "कहानी के सामुदायिक केंद्र में स्वयंसेवकों का काम तय करें।"
  },
  "first": {
   "en": "Find out who is available",
   "bn": "কারা সময় দিতে পারবেন জানুন",
   "hi": "कौन उपलब्ध है पता करें"
  },
  "second": {
   "en": "Assign suitable roles",
   "bn": "উপযুক্ত কাজ ভাগ করুন",
   "hi": "उपयुक्त काम बाँटें"
  },
  "third": {
   "en": "Confirm the roster",
   "bn": "কাজের তালিকা নিশ্চিত করুন",
   "hi": "काम की सूची तय करें"
  },
  "alternative": {
   "en": "Assign roles without checking availability",
   "bn": "সময় না জেনেই কাজ দিন",
   "hi": "उपलब्धता जाँचे बिना काम दें"
  },
  "change": {
   "en": "One volunteer cannot attend.",
   "bn": "একজন স্বেচ্ছাসেবক আসতে পারবেন না।",
   "hi": "एक स्वयंसेवक नहीं आ पाएँगे।"
  },
  "backup": {
   "en": "Redistribute the remaining work",
   "bn": "বাকি কাজ ভাগ করে দিন",
   "hi": "बाकी काम फिर बाँटें"
  }
 },
 {
  "tier": "hard",
  "id": "aid_fair",
  "icon": "🎪",
  "title": {
   "en": "A community charity fair",
   "bn": "পাড়ার দাতব্য মেলা",
   "hi": "सामुदायिक दान मेला"
  },
  "goal": {
   "en": "Open the fair on time without exceeding the available budget.",
   "bn": "বরাদ্দের মধ্যে সময়মতো মেলা শুরু করুন।",
   "hi": "बजट के भीतर समय पर मेला शुरू करें।"
  },
  "first": {
   "en": "Confirm the venue and budget",
   "bn": "স্থান ও বরাদ্দ নিশ্চিত করুন",
   "hi": "स्थान और बजट तय करें"
  },
  "second": {
   "en": "Allocate stall space",
   "bn": "দোকানের জায়গা ভাগ করুন",
   "hi": "स्टॉल की जगह बाँटें"
  },
  "third": {
   "en": "Publish the final stall plan",
   "bn": "চূড়ান্ত বিন্যাস জানান",
   "hi": "स्टॉल की अंतिम योजना बताएँ"
  },
  "alternative": {
   "en": "Book additional stalls before checking space",
   "bn": "জায়গা না দেখেই আরও দোকানের বরাত দিন",
   "hi": "जगह जाँचे बिना अतिरिक्त स्टॉल लें"
  },
  "change": {
   "en": "One stall blocks the main entrance.",
   "bn": "একটি দোকান মূল প্রবেশপথ আটকে দিচ্ছে।",
   "hi": "एक स्टॉल मुख्य प्रवेश रोक रहा है।"
  },
  "backup": {
   "en": "Move the stall and revise the layout",
   "bn": "দোকানটি সরিয়ে বিন্যাস বদলান",
   "hi": "स्टॉल हटाकर व्यवस्था बदलें"
  }
 },
 {
  "tier": "hard",
  "id": "conference",
  "icon": "🎤",
  "title": {
   "en": "A local history conference",
   "bn": "স্থানীয় ইতিহাস সম্মেলন",
   "hi": "स्थानीय इतिहास सम्मेलन"
  },
  "goal": {
   "en": "Prepare a programme within a fictional venue budget and meet the opening deadline.",
   "bn": "কাল্পনিক স্থানের বরাদ্দের মধ্যে সময়সূচি তৈরি করে সময়মতো শুরু করুন।",
   "hi": "काल्पनिक स्थल के बजट में कार्यक्रम बनाकर समय पर शुरू करें।"
  },
  "first": {
   "en": "Confirm speakers and constraints",
   "bn": "বক্তা ও শর্তগুলি নিশ্চিত করুন",
   "hi": "वक्ताओं और शर्तों की पुष्टि करें"
  },
  "second": {
   "en": "Arrange sessions in available slots",
   "bn": "ফাঁকা সময়ে অধিবেশন সাজান",
   "hi": "उपलब्ध समय में सत्र रखें"
  },
  "third": {
   "en": "Issue the confirmed programme",
   "bn": "নিশ্চিত সময়সূচি জানান",
   "hi": "पुष्ट कार्यक्रम जारी करें"
  },
  "alternative": {
   "en": "Issue overlapping sessions",
   "bn": "একই সময়ে অধিবেশন রাখুন",
   "hi": "एक ही समय पर सत्र रखें"
  },
  "change": {
   "en": "A speaker can only attend the first session.",
   "bn": "একজন বক্তা শুধু প্রথম অধিবেশনে আসতে পারবেন।",
   "hi": "एक वक्ता केवल पहले सत्र में आ सकते हैं।"
  },
  "backup": {
   "en": "Move that speaker to the first available slot",
   "bn": "তাঁকে প্রথম ফাঁকা সময় দিন",
   "hi": "उन्हें पहला उपलब्ध समय दें"
  }
 },
 {
  "tier": "hard",
  "id": "heritage",
  "icon": "🏛️",
  "title": {
   "en": "A heritage exhibition opening",
   "bn": "ঐতিহ্য প্রদর্শনীর উদ্বোধন",
   "hi": "विरासत प्रदर्शनी का उद्घाटन"
  },
  "goal": {
   "en": "Complete a fictional exhibition layout before the opening while preserving access.",
   "bn": "প্রবেশপথ খোলা রেখে উদ্বোধনের আগে কাল্পনিক প্রদর্শনী সাজান।",
   "hi": "प्रवेश खुला रखते हुए उद्घाटन से पहले काल्पनिक प्रदर्शनी सजाएँ।"
  },
  "first": {
   "en": "Verify the exhibit list",
   "bn": "প্রদর্শনীর তালিকা যাচাই করুন",
   "hi": "प्रदर्शनी की सूची जाँचें"
  },
  "second": {
   "en": "Place exhibits along an accessible route",
   "bn": "সহজ চলাচলের পথে প্রদর্শনী সাজান",
   "hi": "सुलभ मार्ग पर वस्तुएँ सजाएँ"
  },
  "third": {
   "en": "Check the final layout and labels",
   "bn": "চূড়ান্ত বিন্যাস ও পরিচিতি যাচাই করুন",
   "hi": "अंतिम व्यवस्था और परिचय जाँचें"
  },
  "alternative": {
   "en": "Block the exit with exhibits",
   "bn": "প্রদর্শনীর জিনিস দিয়ে বেরোনোর পথ বন্ধ করুন",
   "hi": "वस्तुओं से निकास रोकें"
  },
  "change": {
   "en": "A large display obstructs the accessible route.",
   "bn": "একটি বড় প্রদর্শনী চলাচলের পথ আটকে দিচ্ছে।",
   "hi": "एक बड़ा प्रदर्शन सुलभ मार्ग रोक रहा है।"
  },
  "backup": {
   "en": "Reposition it and verify the route again",
   "bn": "সেটি সরিয়ে পথ আবার পরীক্ষা করুন",
   "hi": "उसे हटाकर मार्ग फिर जाँचें"
  }
 },
 {
  "tier": "hard",
  "id": "delivery",
  "icon": "📦",
  "title": {
   "en": "The community delivery route",
   "bn": "কমিউনিটির সরবরাহের পথ",
   "hi": "सामुदायिक वितरण मार्ग"
  },
  "goal": {
   "en": "Plan a fictional delivery route with priority stops and a fixed deadline.",
   "bn": "অগ্রাধিকারের স্থান ও নির্দিষ্ট সময় ধরে গল্পের সরবরাহের পথ সাজান।",
   "hi": "प्राथमिक स्थानों और निश्चित समय के साथ काल्पनिक वितरण मार्ग बनाएँ।"
  },
  "first": {
   "en": "Identify the priority destinations",
   "bn": "অগ্রাধিকারের গন্তব্য চিহ্নিত করুন",
   "hi": "प्राथमिक गंतव्य पहचानें"
  },
  "second": {
   "en": "Arrange the route around closing times",
   "bn": "বন্ধের সময় অনুযায়ী পথ সাজান",
   "hi": "बंद होने के समय के अनुसार मार्ग बनाएँ"
  },
  "third": {
   "en": "Confirm the dispatch list",
   "bn": "সরবরাহের তালিকা নিশ্চিত করুন",
   "hi": "वितरण सूची तय करें"
  },
  "alternative": {
   "en": "Ignore closing times",
   "bn": "বন্ধের সময় উপেক্ষা করুন",
   "hi": "बंद होने का समय अनदेखा करें"
  },
  "change": {
   "en": "The first destination will close early.",
   "bn": "প্রথম গন্তব্যটি আগে বন্ধ হবে।",
   "hi": "पहला गंतव्य जल्दी बंद होगा।"
  },
  "backup": {
   "en": "Give the early-closing destination priority",
   "bn": "আগে বন্ধ হওয়া গন্তব্যকে অগ্রাধিকার দিন",
   "hi": "जल्दी बंद होने वाले गंतव्य को प्राथमिकता दें"
  }
 },
 {
  "tier": "hard",
  "id": "fundraiser",
  "icon": "🤝",
  "title": {
   "en": "A benefit concert",
   "bn": "সহায়তার জন্য গানের অনুষ্ঠান",
   "hi": "सहायता के लिए संगीत कार्यक्रम"
  },
  "goal": {
   "en": "Deliver a fictional benefit concert within budget while keeping admission accessible.",
   "bn": "প্রবেশের সুবিধা রেখে বরাদ্দের মধ্যে গল্পের গানের অনুষ্ঠান সম্পন্ন করুন।",
   "hi": "प्रवेश सुलभ रखते हुए बजट में काल्पनिक संगीत कार्यक्रम पूरा करें।"
  },
  "first": {
   "en": "Reserve the affordable hall",
   "bn": "সাশ্রয়ী হল ঠিক করুন",
   "hi": "किफ़ायती सभागार तय करें"
  },
  "second": {
   "en": "Allocate the remaining funds",
   "bn": "বাকি অর্থ ভাগ করুন",
   "hi": "बची राशि बाँटें"
  },
  "third": {
   "en": "Approve the programme and access plan",
   "bn": "সময়সূচি ও প্রবেশের পরিকল্পনা অনুমোদন করুন",
   "hi": "कार्यक्रम और प्रवेश योजना मंज़ूर करें"
  },
  "alternative": {
   "en": "Spend the remaining funds twice",
   "bn": "বাকি অর্থ দুবার খরচ করুন",
   "hi": "बची राशि दो बार खर्च करें"
  },
  "change": {
   "en": "The hall has fewer seats than expected.",
   "bn": "হলে ভাবনার চেয়ে কম আসন রয়েছে।",
   "hi": "सभागार में उम्मीद से कम सीटें हैं।"
  },
  "backup": {
   "en": "Limit attendance and preserve access",
   "bn": "উপস্থিতির সংখ্যা সীমিত রেখে প্রবেশের সুবিধা বজায় রাখুন",
   "hi": "उपस्थिति सीमित रखकर प्रवेश सुलभ रखें"
  }
 },
 {
  "tier": "hard",
  "id": "publication",
  "icon": "📘",
  "title": {
   "en": "A commemorative booklet",
   "bn": "স্মারক পুস্তিকা",
   "hi": "स्मारिका"
  },
  "goal": {
   "en": "Complete a fictional booklet before printing without exposing private details.",
   "bn": "ব্যক্তিগত তথ্য প্রকাশ না করে ছাপার আগে গল্পের পুস্তিকা সম্পূর্ণ করুন।",
   "hi": "निजी जानकारी उजागर किए बिना छपाई से पहले काल्पनिक स्मारिका पूरी करें।"
  },
  "first": {
   "en": "Verify publication permissions",
   "bn": "প্রকাশের অনুমতি যাচাই করুন",
   "hi": "प्रकाशन की अनुमति जाँचें"
  },
  "second": {
   "en": "Edit and check the manuscript",
   "bn": "লেখা সম্পাদনা ও যাচাই করুন",
   "hi": "पांडुलिपि संपादित और जाँचें"
  },
  "third": {
   "en": "Approve the final proof",
   "bn": "চূড়ান্ত প্রুফ অনুমোদন করুন",
   "hi": "अंतिम प्रूफ़ मंज़ूर करें"
  },
  "alternative": {
   "en": "Print before checking permissions",
   "bn": "অনুমতি না দেখেই ছাপুন",
   "hi": "अनुमति देखे बिना छापें"
  },
  "change": {
   "en": "A contributor withdraws permission.",
   "bn": "একজন লেখক অনুমতি প্রত্যাহার করলেন।",
   "hi": "एक लेखक ने अनुमति वापस ली।"
  },
  "backup": {
   "en": "Remove that contribution and recheck the proof",
   "bn": "সেই লেখা সরিয়ে প্রুফ আবার দেখুন",
   "hi": "वह लेख हटाकर प्रूफ़ फिर जाँचें"
  }
 },
 {
  "tier": "hard",
  "id": "hall_booking",
  "icon": "🏢",
  "title": {
   "en": "Two groups, one hall",
   "bn": "দুটি দল, একটি হল",
   "hi": "दो समूह, एक सभागार"
  },
  "goal": {
   "en": "Fit two fictional groups into one hall without overlapping their sessions.",
   "bn": "সময়ের সংঘর্ষ ছাড়া একটি হলে গল্পের দুটি দলের ব্যবস্থা করুন।",
   "hi": "समय टकराए बिना एक सभागार में कहानी के दो समूहों की व्यवस्था करें।"
  },
  "first": {
   "en": "Collect each group's required time",
   "bn": "প্রতিটি দলের প্রয়োজনীয় সময় জেনে নিন",
   "hi": "हर समूह का आवश्यक समय जानें"
  },
  "second": {
   "en": "Allocate separate time slots",
   "bn": "আলাদা সময় ভাগ করুন",
   "hi": "अलग समय तय करें"
  },
  "third": {
   "en": "Confirm both bookings",
   "bn": "দুটি বরাত নিশ্চিত করুন",
   "hi": "दोनों बुकिंग तय करें"
  },
  "alternative": {
   "en": "Give both groups the same time",
   "bn": "দুই দলকে একই সময় দিন",
   "hi": "दोनों समूहों को एक समय दें"
  },
  "change": {
   "en": "One group needs extra setup time.",
   "bn": "একটি দলের প্রস্তুতির জন্য বাড়তি সময় দরকার।",
   "hi": "एक समूह को तैयारी का अतिरिक्त समय चाहिए।"
  },
  "backup": {
   "en": "Add a buffer and revise the bookings",
   "bn": "ফাঁকা সময় রেখে বরাত বদলান",
   "hi": "अतिरिक्त अंतराल रखकर बुकिंग बदलें"
  }
 },
 {
  "tier": "hard",
  "id": "archive_transfer",
  "icon": "🗃️",
  "title": {
   "en": "Moving a heritage archive",
   "bn": "ঐতিহ্যের সংগ্রহ স্থানান্তর",
   "hi": "विरासत संग्रह का स्थानांतरण"
  },
  "goal": {
   "en": "Move a fictional archive safely before the new room opens.",
   "bn": "নতুন ঘর খোলার আগে গল্পের সংগ্রহ নিরাপদে সরান।",
   "hi": "नया कमरा खुलने से पहले काल्पनिक संग्रह सुरक्षित ले जाएँ।"
  },
  "first": {
   "en": "Inventory the collection",
   "bn": "সংগ্রহের তালিকা করুন",
   "hi": "संग्रह की सूची बनाएँ"
  },
  "second": {
   "en": "Label the packed boxes",
   "bn": "প্যাক করা বাক্সে পরিচিতি লাগান",
   "hi": "बँधे बक्सों पर पहचान लगाएँ"
  },
  "third": {
   "en": "Verify every box at arrival",
   "bn": "পৌঁছে প্রতিটি বাক্স যাচাই করুন",
   "hi": "पहुँचकर हर बक्सा जाँचें"
  },
  "alternative": {
   "en": "Move boxes without labels",
   "bn": "পরিচিতি ছাড়াই বাক্স সরান",
   "hi": "बिना पहचान के बक्से ले जाएँ"
  },
  "change": {
   "en": "One box contains fragile photographs.",
   "bn": "একটি বাক্সে ভঙ্গুর পুরনো ছবি আছে।",
   "hi": "एक बक्से में नाज़ुक पुरानी तस्वीरें हैं।"
  },
  "backup": {
   "en": "Arrange padded packing and a careful transfer",
   "bn": "নরম আবরণে সাবধানে সরান",
   "hi": "गद्देदार पैकिंग और सावधानी से स्थानांतरण करें"
  }
 },
 {
  "tier": "hard",
  "id": "market_schedule",
  "icon": "🧺",
  "title": {
   "en": "A cooperative market day",
   "bn": "সমবায়ের বাজারের দিন",
   "hi": "सहकारी बाज़ार का दिन"
  },
  "goal": {
   "en": "Coordinate a fictional market with a fixed budget and time window.",
   "bn": "নির্দিষ্ট বরাদ্দ ও সময়ের মধ্যে গল্পের বাজার পরিচালনা করুন।",
   "hi": "निश्चित बजट और समय में काल्पनिक बाज़ार का समन्वय करें।"
  },
  "first": {
   "en": "Check vendor availability",
   "bn": "বিক্রেতাদের সময় জেনে নিন",
   "hi": "विक्रेताओं की उपलब्धता जानें"
  },
  "second": {
   "en": "Assign spaces and setup times",
   "bn": "স্থান ও প্রস্তুতির সময় ভাগ করুন",
   "hi": "जगह और तैयारी का समय बाँटें"
  },
  "third": {
   "en": "Confirm opening arrangements",
   "bn": "খোলার ব্যবস্থা নিশ্চিত করুন",
   "hi": "खुलने की व्यवस्था तय करें"
  },
  "alternative": {
   "en": "Assign every vendor the same space",
   "bn": "সব বিক্রেতাকে একই স্থান দিন",
   "hi": "हर विक्रेता को एक जगह दें"
  },
  "change": {
   "en": "A vendor needs a wider accessible space.",
   "bn": "একজন বিক্রেতার চওড়া ও সহজে যাওয়া যায় এমন স্থান দরকার।",
   "hi": "एक विक्रेता को चौड़ी सुलभ जगह चाहिए।"
  },
  "backup": {
   "en": "Reallocate space without blocking the aisle",
   "bn": "চলাচলের পথ খোলা রেখে স্থান বদলান",
   "hi": "रास्ता खुला रखकर जगह फिर बाँटें"
  }
 },
 {
  "tier": "hard",
  "id": "transport",
  "icon": "🚌",
  "title": {
   "en": "Transport for a reunion",
   "bn": "পুনর্মিলনের যাতায়াত",
   "hi": "मिलन के लिए परिवहन"
  },
  "goal": {
   "en": "Arrange fictional transport for all guests within the budget and departure window.",
   "bn": "বরাদ্দ ও রওনার সময় মেনে গল্পের সব অতিথির যাতায়াত সাজান।",
   "hi": "बजट और प्रस्थान समय में सभी काल्पनिक मेहमानों का परिवहन तय करें।"
  },
  "first": {
   "en": "Confirm passenger count and access needs",
   "bn": "যাত্রীর সংখ্যা ও সুবিধার প্রয়োজন নিশ্চিত করুন",
   "hi": "यात्रियों की संख्या और सुविधाएँ तय करें"
  },
  "second": {
   "en": "Choose sufficient accessible transport",
   "bn": "যথেষ্ট সুবিধাজনক যান বেছে নিন",
   "hi": "पर्याप्त सुलभ वाहन चुनें"
  },
  "third": {
   "en": "Share the departure plan",
   "bn": "রওনার পরিকল্পনা জানান",
   "hi": "प्रस्थान योजना बताएँ"
  },
  "alternative": {
   "en": "Choose a vehicle with too few seats",
   "bn": "কম আসনের যান বেছে নিন",
   "hi": "कम सीट वाला वाहन चुनें"
  },
  "change": {
   "en": "One vehicle is cancelled.",
   "bn": "একটি যান বাতিল হয়েছে।",
   "hi": "एक वाहन रद्द हो गया।"
  },
  "backup": {
   "en": "Arrange replacement capacity before departure",
   "bn": "রওনার আগে বিকল্প আসনের ব্যবস্থা করুন",
   "hi": "प्रस्थान से पहले वैकल्पिक क्षमता तय करें"
  }
 },
 {
  "tier": "hard",
  "id": "festival",
  "icon": "🎭",
  "title": {
   "en": "A literary festival schedule",
   "bn": "সাহিত্য উৎসবের সময়সূচি",
   "hi": "साहित्य उत्सव की समय-सारणी"
  },
  "goal": {
   "en": "Build a fictional festival schedule that respects speaker availability and the closing time.",
   "bn": "বক্তাদের সময় ও সমাপ্তির সময় মেনে গল্পের উৎসবের সূচি তৈরি করুন।",
   "hi": "वक्ताओं की उपलब्धता और समापन समय के अनुसार काल्पनिक उत्सव की समय-सारणी बनाएँ।"
  },
  "first": {
   "en": "List speaker availability",
   "bn": "বক্তাদের সময়ের তালিকা করুন",
   "hi": "वक्ताओं की उपलब्धता लिखें"
  },
  "second": {
   "en": "Sequence talks with breaks",
   "bn": "বিরতিসহ আলোচনা সাজান",
   "hi": "विराम सहित वार्ताएँ क्रम में रखें"
  },
  "third": {
   "en": "Check that the programme ends on time",
   "bn": "সময়মতো শেষ হবে কি না দেখুন",
   "hi": "कार्यक्रम समय पर समाप्त होगा या नहीं जाँचें"
  },
  "alternative": {
   "en": "Remove all breaks without agreement",
   "bn": "আলোচনা ছাড়াই সব বিরতি বাদ দিন",
   "hi": "बिना सहमति सारे विराम हटाएँ"
  },
  "change": {
   "en": "One talk needs an extra ten minutes.",
   "bn": "একটি আলোচনায় আরও দশ মিনিট লাগবে।",
   "hi": "एक वार्ता को दस मिनट अतिरिक्त चाहिए।"
  },
  "backup": {
   "en": "Adjust the programme while retaining an agreed break",
   "bn": "সম্মত বিরতি রেখে সময়সূচি বদলান",
   "hi": "सहमत विराम रखते हुए कार्यक्रम बदलें"
  }
 },
 {
  "tier": "hard",
  "id": "library_layout",
  "icon": "📚",
  "title": {
   "en": "A library reading room redesign",
   "bn": "গ্রন্থাগারের পাঠকক্ষের নতুন বিন্যাস",
   "hi": "पुस्तकालय के वाचन कक्ष की नई व्यवस्था"
  },
  "goal": {
   "en": "Create a fictional reading-room layout that fits the budget and leaves clear walking routes.",
   "bn": "বরাদ্দের মধ্যে চলাচলের পথ খোলা রেখে গল্পের পাঠকক্ষ সাজান।",
   "hi": "बजट में रास्ते खुले रखते हुए काल्पनिक वाचन कक्ष सजाएँ।"
  },
  "first": {
   "en": "Measure usable space",
   "bn": "ব্যবহারযোগ্য স্থান মাপুন",
   "hi": "उपयोगी जगह मापें"
  },
  "second": {
   "en": "Allocate seating and clear aisles",
   "bn": "আসন ও খোলা চলাচলের পথ ঠিক করুন",
   "hi": "बैठने और खुले रास्तों की जगह तय करें"
  },
  "third": {
   "en": "Approve a safe final layout",
   "bn": "নিরাপদ চূড়ান্ত বিন্যাস অনুমোদন করুন",
   "hi": "सुरक्षित अंतिम व्यवस्था मंज़ूर करें"
  },
  "alternative": {
   "en": "Fill the aisles with chairs",
   "bn": "চলাচলের পথে চেয়ার রাখুন",
   "hi": "रास्तों में कुर्सियाँ भरें"
  },
  "change": {
   "en": "A shelf cannot be moved.",
   "bn": "একটি তাক সরানো যাবে না।",
   "hi": "एक शेल्फ़ हट नहीं सकती।"
  },
  "backup": {
   "en": "Redesign around the fixed shelf",
   "bn": "স্থির তাকটি রেখে বিন্যাস বদলান",
   "hi": "स्थिर शेल्फ़ के अनुसार व्यवस्था बदलें"
  }
 },
 {
  "tier": "hard",
  "id": "film_schedule",
  "icon": "🎞️",
  "title": {
   "en": "A film society double bill",
   "bn": "চলচ্চিত্র সংসদের জোড়া প্রদর্শনী",
   "hi": "फ़िल्म सभा की दो प्रस्तुतियाँ"
  },
  "goal": {
   "en": "Fit two fictional screenings and a break into the venue booking.",
   "bn": "হলের নির্ধারিত সময়ে দুটি গল্পের প্রদর্শনী ও বিরতি রাখুন।",
   "hi": "स्थल के तय समय में दो काल्पनिक प्रदर्शन और विराम रखें।"
  },
  "first": {
   "en": "Check both running times",
   "bn": "দুটি ছবির দৈর্ঘ্য দেখুন",
   "hi": "दोनों फ़िल्मों की अवधि देखें"
  },
  "second": {
   "en": "Schedule the screenings and break",
   "bn": "প্রদর্শনী ও বিরতির সময় সাজান",
   "hi": "प्रदर्शन और विराम तय करें"
  },
  "third": {
   "en": "Verify the end time",
   "bn": "শেষের সময় যাচাই করুন",
   "hi": "समापन समय जाँचें"
  },
  "alternative": {
   "en": "Start both screenings together",
   "bn": "দুটি প্রদর্শনী একসঙ্গে শুরু করুন",
   "hi": "दोनों प्रदर्शन साथ शुरू करें"
  },
  "change": {
   "en": "The second film is longer than planned.",
   "bn": "দ্বিতীয় ছবিটি ভাবনার চেয়ে দীর্ঘ।",
   "hi": "दूसरी फ़िल्म अनुमान से लंबी है।"
  },
  "backup": {
   "en": "Choose an approved shorter film or extend the booking",
   "bn": "অনুমোদিত ছোট ছবি নিন অথবা হলের সময় বাড়ান",
   "hi": "मंज़ूर छोटी फ़िल्म लें या बुकिंग बढ़ाएँ"
  }
 },
 {
  "tier": "hard",
  "id": "food_service",
  "icon": "🍲",
  "title": {
   "en": "A community lunch timetable",
   "bn": "কমিউনিটির মধ্যাহ্নভোজের সময়সূচি",
   "hi": "सामुदायिक भोजन की समय-सारणी"
  },
  "goal": {
   "en": "Serve a fictional lunch on time while respecting dietary requirements and capacity.",
   "bn": "খাদ্যসংক্রান্ত প্রয়োজন ও ধারণক্ষমতা মেনে গল্পের মধ্যাহ্নভোজ সময়মতো পরিবেশন করুন।",
   "hi": "आहार की आवश्यकताओं और क्षमता का ध्यान रखते हुए काल्पनिक भोजन समय पर परोसें।"
  },
  "first": {
   "en": "Confirm guest needs and counts",
   "bn": "অতিথির প্রয়োজন ও সংখ্যা নিশ্চিত করুন",
   "hi": "मेहमानों की आवश्यकताएँ और संख्या तय करें"
  },
  "second": {
   "en": "Allocate meals and service slots",
   "bn": "খাবার ও পরিবেশনের সময় ভাগ করুন",
   "hi": "भोजन और परोसने का समय बाँटें"
  },
  "third": {
   "en": "Check the final service plan",
   "bn": "পরিবেশনের চূড়ান্ত পরিকল্পনা দেখুন",
   "hi": "अंतिम परोसने की योजना जाँचें"
  },
  "alternative": {
   "en": "Ignore dietary requirements",
   "bn": "খাদ্যসংক্রান্ত প্রয়োজন উপেক্ষা করুন",
   "hi": "आहार की आवश्यकताएँ अनदेखी करें"
  },
  "change": {
   "en": "Several guests need a different meal.",
   "bn": "কয়েকজন অতিথির অন্য ধরনের খাবার প্রয়োজন।",
   "hi": "कई मेहमानों को अलग भोजन चाहिए।"
  },
  "backup": {
   "en": "Arrange suitable alternatives and update counts",
   "bn": "উপযুক্ত বিকল্প দিয়ে সংখ্যা সংশোধন করুন",
   "hi": "उपयुक्त विकल्प तय करके संख्या बदलें"
  }
 },
 {
  "tier": "hard",
  "id": "translation",
  "icon": "📝",
  "title": {
   "en": "A multilingual event brochure",
   "bn": "বহুভাষিক অনুষ্ঠানের পুস্তিকা",
   "hi": "बहुभाषी कार्यक्रम की पुस्तिका"
  },
  "goal": {
   "en": "Deliver a fictional brochure in three languages by the agreed deadline.",
   "bn": "নির্ধারিত সময়ে তিন ভাষায় গল্পের পুস্তিকা তৈরি করুন।",
   "hi": "तय समय तक तीन भाषाओं में काल्पनिक पुस्तिका तैयार करें।"
  },
  "first": {
   "en": "Approve the source text",
   "bn": "মূল লেখা অনুমোদন করুন",
   "hi": "मूल पाठ मंज़ूर करें"
  },
  "second": {
   "en": "Translate and review each version",
   "bn": "প্রতিটি অনুবাদ তৈরি ও যাচাই করুন",
   "hi": "हर अनुवाद बनाकर जाँचें"
  },
  "third": {
   "en": "Check the final multilingual layout",
   "bn": "চূড়ান্ত বহুভাষিক বিন্যাস দেখুন",
   "hi": "अंतिम बहुभाषी व्यवस्था जाँचें"
  },
  "alternative": {
   "en": "Print an unreviewed translation",
   "bn": "যাচাই না করে অনুবাদ ছাপুন",
   "hi": "बिना जाँचे अनुवाद छापें"
  },
  "change": {
   "en": "The venue changes after translation.",
   "bn": "অনুবাদের পরে অনুষ্ঠানস্থল বদলেছে।",
   "hi": "अनुवाद के बाद स्थल बदल गया है।"
  },
  "backup": {
   "en": "Update the venue in all three versions",
   "bn": "তিন ভাষাতেই নতুন স্থান লিখুন",
   "hi": "तीनों संस्करणों में नया स्थल लिखें"
  }
 },
 {
  "tier": "hard",
  "id": "oral_archive",
  "icon": "🎙️",
  "title": {
   "en": "A community voices archive",
   "bn": "কমিউনিটির কণ্ঠস্বরের সংগ্রহ",
   "hi": "सामुदायिक आवाज़ों का संग्रह"
  },
  "goal": {
   "en": "Complete a fictional recording plan within agreed time while respecting each speaker's consent.",
   "bn": "প্রতিটি বক্তার সম্মতি মেনে নির্দিষ্ট সময়ে গল্পের রেকর্ডিং পরিকল্পনা সম্পূর্ণ করুন।",
   "hi": "हर वक्ता की सहमति का सम्मान करते हुए तय समय में काल्पनिक रिकॉर्डिंग योजना पूरी करें।"
  },
  "first": {
   "en": "Confirm recording permissions",
   "bn": "রেকর্ডিংয়ের অনুমতি নিশ্চিত করুন",
   "hi": "रिकॉर्डिंग की अनुमति तय करें"
  },
  "second": {
   "en": "Allocate individual recording slots",
   "bn": "আলাদা রেকর্ডিংয়ের সময় ভাগ করুন",
   "hi": "अलग रिकॉर्डिंग समय बाँटें"
  },
  "third": {
   "en": "Verify permissions before archiving",
   "bn": "সংরক্ষণের আগে অনুমতি যাচাই করুন",
   "hi": "संग्रह से पहले अनुमति जाँचें"
  },
  "alternative": {
   "en": "Archive all recordings regardless of consent",
   "bn": "সম্মতি ছাড়াই সব রেকর্ড সংরক্ষণ করুন",
   "hi": "सहमति की परवाह किए बिना सभी रिकॉर्ड रखें"
  },
  "change": {
   "en": "One speaker agrees to a conversation but not storage.",
   "bn": "একজন বক্তা আলাপে রাজি, কিন্তু সংরক্ষণে রাজি নন।",
   "hi": "एक वक्ता बातचीत को तैयार हैं, संग्रह को नहीं।"
  },
  "backup": {
   "en": "Exclude that recording from the archive",
   "bn": "সেই রেকর্ড সংগ্রহ থেকে বাদ দিন",
   "hi": "वह रिकॉर्ड संग्रह से बाहर रखें"
  }
 },
 {
  "tier": "hard",
  "id": "craft_orders",
  "icon": "🧵",
  "title": {
   "en": "A cooperative craft order",
   "bn": "সমবায়ের হস্তশিল্পের বরাত",
   "hi": "सहकारी हस्तशिल्प का ऑर्डर"
  },
  "goal": {
   "en": "Fulfil a fictional craft order within available materials and the delivery deadline.",
   "bn": "উপকরণ ও সরবরাহের সময় মেনে গল্পের হস্তশিল্পের বরাত পূরণ করুন।",
   "hi": "सामग्री और वितरण समय के भीतर काल्पनिक हस्तशिल्प ऑर्डर पूरा करें।"
  },
  "first": {
   "en": "Check materials and order quantities",
   "bn": "উপকরণ ও বরাতের সংখ্যা যাচাই করুন",
   "hi": "सामग्री और ऑर्डर की संख्या जाँचें"
  },
  "second": {
   "en": "Allocate work by capacity",
   "bn": "ক্ষমতা অনুযায়ী কাজ ভাগ করুন",
   "hi": "क्षमता के अनुसार काम बाँटें"
  },
  "third": {
   "en": "Verify the order before dispatch",
   "bn": "পাঠানোর আগে বরাত যাচাই করুন",
   "hi": "भेजने से पहले ऑर्डर जाँचें"
  },
  "alternative": {
   "en": "Promise more pieces than can be made",
   "bn": "তৈরির ক্ষমতার চেয়ে বেশি জিনিসের প্রতিশ্রুতি দিন",
   "hi": "क्षमता से अधिक वस्तुओं का वादा करें"
  },
  "change": {
   "en": "One material is unavailable.",
   "bn": "একটি উপকরণ পাওয়া যাচ্ছে না।",
   "hi": "एक सामग्री उपलब्ध नहीं है।"
  },
  "backup": {
   "en": "Agree on an acceptable substitute before production",
   "bn": "তৈরির আগে গ্রহণযোগ্য বিকল্প ঠিক করুন",
   "hi": "निर्माण से पहले स्वीकार्य विकल्प तय करें"
  }
 },
 {
  "tier": "hard",
  "id": "weather_event",
  "icon": "🌦️",
  "title": {
   "en": "An outdoor event with a backup plan",
   "bn": "বিকল্পসহ খোলা আকাশের অনুষ্ঠান",
   "hi": "वैकल्पिक योजना वाला खुला कार्यक्रम"
  },
  "goal": {
   "en": "Complete a fictional outdoor event plan that can move indoors before opening.",
   "bn": "উদ্বোধনের আগে ঘরের ভিতরে সরানো যায় এমন গল্পের বাইরের অনুষ্ঠানের পরিকল্পনা করুন।",
   "hi": "उद्घाटन से पहले अंदर ले जाया जा सकने वाला काल्पनिक खुला कार्यक्रम तय करें।"
  },
  "first": {
   "en": "Check the outdoor and indoor capacities",
   "bn": "বাইরের ও ভিতরের ধারণক্ষমতা দেখুন",
   "hi": "बाहर और अंदर की क्षमता देखें"
  },
  "second": {
   "en": "Reserve an indoor alternative",
   "bn": "ঘরের ভিতরে বিকল্প স্থান ঠিক করুন",
   "hi": "अंदर का वैकल्पिक स्थल तय करें"
  },
  "third": {
   "en": "Share the contingency plan",
   "bn": "বিকল্প পরিকল্পনা জানান",
   "hi": "वैकल्पिक योजना साझा करें"
  },
  "alternative": {
   "en": "Proceed without a backup",
   "bn": "বিকল্প ছাড়াই এগিয়ে যান",
   "hi": "बिना विकल्प आगे बढ़ें"
  },
  "change": {
   "en": "Heavy rain is forecast before opening.",
   "bn": "শুরুর আগে প্রবল বৃষ্টির পূর্বাভাস রয়েছে।",
   "hi": "उद्घाटन से पहले तेज़ बारिश का अनुमान है।"
  },
  "backup": {
   "en": "Move indoors and inform participants",
   "bn": "ঘরের ভিতরে সরিয়ে অংশগ্রহণকারীদের জানান",
   "hi": "अंदर जाएँ और प्रतिभागियों को सूचित करें"
  }
 }
];
if(typeof module!=='undefined')module.exports=MW_SCENARIOS;
