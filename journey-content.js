"use strict";
const JOURNEYS=[
 {
  "id": "visit",
  "tier": "easy",
  "icon": "☕",
  "title": {
   "en": "An afternoon with an old friend",
   "bn": "পুরনো বন্ধুর সঙ্গে এক বিকেল",
   "hi": "पुराने मित्र के साथ एक दोपहर"
  },
  "goal": {
   "en": "Welcome an old friend and spend a pleasant afternoon together.",
   "bn": "পুরনো বন্ধুকে বাড়িতে স্বাগত জানিয়ে একসঙ্গে সুন্দর একটি বিকেল কাটান।",
   "hi": "पुराने मित्र का स्वागत करें और साथ में एक सुखद दोपहर बिताएँ।"
  },
  "chapters": [
   {
    "id": "invite",
    "domain": "source",
    "title": {
     "en": "A welcome phone call",
     "bn": "একটি আনন্দের ফোন",
     "hi": "एक सुखद फ़ोन कॉल"
    },
    "goal": {
     "en": "Make a plan for the visit.",
     "bn": "দেখা করার পরিকল্পনা করুন।",
     "hi": "मुलाक़ात की योजना बनाएँ।"
    },
    "scene": {
     "en": "Your old friend {person} calls. “I will come {time}. I would love some tea without sugar. It has been years since we sat together.” You are delighted.",
     "bn": "পুরনো বন্ধু {person} ফোন করে বললেন, “আমি {time} আসব। চিনি ছাড়া চা হলে ভালো হয়। কত বছর একসঙ্গে বসে গল্প করিনি!” শুনে আপনার খুব ভালো লাগল।",
     "hi": "पुराने मित्र {person} का फ़ोन आया। “मेरे आने का समय {time} है। बिना चीनी की चाय अच्छी रहेगी। कितने साल हो गए साथ बैठकर बातें किए!” आपको बहुत खुशी हुई।"
    },
    "choice": {
     "en": "Where would you like to sit together?",
     "bn": "আপনি কোথায় বসে গল্প করতে চান?",
     "hi": "आप कहाँ बैठकर बातें करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "By the window",
      "bn": "জানালার পাশে",
      "hi": "खिड़की के पास"
     },
     {
      "en": "On the veranda",
      "bn": "বারান্দায়",
      "hi": "बरामदे में"
     }
    ],
    "outcomes": [
     {
      "en": "You arrange two chairs by the window.",
      "bn": "আপনি জানালার পাশে দুটি চেয়ার রাখলেন।",
      "hi": "आप खिड़की के पास दो कुर्सियाँ रखते हैं।"
     },
     {
      "en": "You arrange two chairs on the veranda.",
      "bn": "আপনি বারান্দায় দুটি চেয়ার রাখলেন।",
      "hi": "आप बरामदे में दो कुर्सियाँ रखते हैं।"
     }
    ],
    "finish": {
     "en": "The chairs are ready. Next, prepare for the visit.",
     "bn": "বসার ব্যবস্থা হয়ে গেল। এবার অতিথির জন্য প্রস্তুতি নেওয়া যাক।",
     "hi": "बैठने की व्यवस्था हो गई। अब मेहमान के आने की तैयारी करें।"
    },
    "tasks": [
     {
      "text": {
       "en": "What time shall we keep free for the visit?",
       "bn": "বন্ধুর জন্য কোন সময়টা খালি রাখব?",
       "hi": "मुलाक़ात के लिए कौन-सा समय खाली रखें?"
      },
      "options": [
       {
        "en": "{time}",
        "bn": "{time}",
        "hi": "{time}"
       },
       {
        "en": "{otherTime}",
        "bn": "{otherTime}",
        "hi": "{otherTime}"
       }
      ],
      "resolve": {
       "en": "We keep the agreed time free and put a note by the telephone.",
       "bn": "আমরা ঠিক করা সময়টা খালি রাখলাম, আর ফোনের পাশে একটি চিরকুট রাখলাম।",
       "hi": "हम तय समय खाली रखते हैं और फ़ोन के पास एक पर्ची रख देते हैं।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "tea",
    "domain": "market",
    "title": {
     "en": "Getting the tea ready",
     "bn": "চায়ের আয়োজন",
     "hi": "चाय की तैयारी"
    },
    "goal": {
     "en": "Prepare something your friend will enjoy.",
     "bn": "বন্ধুর পছন্দমতো আপ্যায়নের ব্যবস্থা করুন।",
     "hi": "मित्र की पसंद के अनुसार तैयारी करें।"
    },
    "scene": {
     "en": "There is time before {person} arrives. The tea leaves are in the kitchen. You have fresh biscuits and fruit. You want to make the visit comfortable.",
     "bn": "{person} আসার আগে এখনও সময় আছে। চা-পাতা রান্নাঘরে রাখা আছে। বাড়িতে বিস্কুট আর ফল রয়েছে। আপনি চান বন্ধুর আপ্যায়ন ভালোভাবে হোক।",
     "hi": "{person} के आने में अभी समय है। चाय की पत्ती रसोई में है। घर में बिस्कुट और फल हैं। आप मित्र का अच्छे से स्वागत करना चाहते हैं।"
    },
    "choice": {
     "en": "What would you serve with the tea?",
     "bn": "চায়ের সঙ্গে কী দিতে চান?",
     "hi": "चाय के साथ क्या परोसना चाहेंगे?"
    },
    "choices": [
     {
      "en": "Biscuits",
      "bn": "বিস্কুট",
      "hi": "बिस्कुट"
     },
     {
      "en": "Fresh fruit",
      "bn": "তাজা ফল",
      "hi": "ताज़े फल"
     }
    ],
    "outcomes": [
     {
      "en": "A plate of biscuits is ready.",
      "bn": "এক থালা বিস্কুট সাজানো হলো।",
      "hi": "बिस्कुट की प्लेट तैयार है।"
     },
     {
      "en": "A plate of fruit is ready.",
      "bn": "এক থালা ফল সাজানো হলো।",
      "hi": "फलों की प्लेट तैयार है।"
     }
    ],
    "finish": {
     "en": "The tray is ready. The doorbell rings.",
     "bn": "চায়ের ট্রে তৈরি। দরজার ঘণ্টা বাজল।",
     "hi": "चाय की ट्रे तैयार है। दरवाज़े की घंटी बजती है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Prepare the tea that your friend requested.",
       "bn": "বন্ধু যে ধরনের চা চেয়েছিলেন, সেটি তৈরি করুন।",
       "hi": "मित्र की बताई हुई चाय तैयार करें।"
      },
      "options": [
       {
        "en": "Tea without sugar",
        "bn": "চিনি ছাড়া চা",
        "hi": "बिना चीनी की चाय"
       },
       {
        "en": "Sweet tea",
        "bn": "চিনি দেওয়া চা",
        "hi": "चीनी वाली चाय"
       }
      ],
      "resolve": {
       "en": "We make tea without sugar, as requested.",
       "bn": "বন্ধুর কথামতো চিনি ছাড়া চা তৈরি হলো।",
       "hi": "मित्र की पसंद के अनुसार बिना चीनी की चाय तैयार है।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "conversation",
    "domain": "album",
    "title": {
     "en": "Time to catch up",
     "bn": "জমে উঠল গল্প",
     "hi": "बातों का सिलसिला"
    },
    "goal": {
     "en": "Enjoy a meaningful conversation and say goodbye.",
     "bn": "মন খুলে গল্প করুন এবং বন্ধুকে বিদায় জানান।",
     "hi": "मन खोलकर बातें करें और मित्र को विदा करें।"
    },
    "scene": {
     "en": "{person} arrives. You settle down together. “Do you remember how we used to talk for hours?” your friend asks with a smile.",
     "bn": "{person} এসে পৌঁছলেন। দুজনে বসে পড়লেন। বন্ধু হেসে বললেন, “মনে আছে, আগে কতক্ষণ ধরে গল্প করতাম?”",
     "hi": "{person} का आगमन हो गया है। आप दोनों बैठते हैं। मित्र मुस्कराकर पूछते हैं, “याद है, हम पहले कितनी देर बातें करते थे?”"
    },
    "choice": {
     "en": "Which topic would you enjoy talking about?",
     "bn": "কোন বিষয় নিয়ে গল্প করতে ভালো লাগবে?",
     "hi": "किस विषय पर बात करना पसंद करेंगे?"
    },
    "choices": [
     {
      "en": "Favourite journeys",
      "bn": "পছন্দের বেড়ানোর স্মৃতি",
      "hi": "पसंदीदा यात्राएँ"
     },
     {
      "en": "Music from earlier days",
      "bn": "পুরনো দিনের গান",
      "hi": "पुराने दिनों का संगीत"
     }
    ],
    "outcomes": [
     {
      "en": "You share stories of journeys, without needing to recall exact dates.",
      "bn": "সঠিক তারিখ মনে করার চাপ ছাড়াই বেড়ানোর গল্প জমে ওঠে।",
      "hi": "सटीक तारीख़ याद करने की ज़रूरत के बिना यात्राओं की बातें होती हैं।"
     },
     {
      "en": "You share the joy of songs you have enjoyed over the years.",
      "bn": "পুরনো দিনের পছন্দের গান নিয়ে গল্প জমে ওঠে।",
      "hi": "पुराने पसंदीदा गीतों की चर्चा होती है।"
     }
    ],
    "finish": {
     "en": "Your friend leaves smiling. A warm afternoon becomes a new shared memory.",
     "bn": "বন্ধু হাসিমুখে বিদায় নিলেন। সুন্দর বিকেলটি দুজনের নতুন স্মৃতি হয়ে রইল।",
     "hi": "मित्र मुस्कराते हुए विदा लेते हैं। यह सुखद दोपहर एक नई साझा याद बन जाती है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Your friend asks about the next visit. Which time was agreed for today’s visit?",
       "bn": "বন্ধু আবার আসার কথা বললেন। আজকের দেখা করার জন্য কোন সময়টা ঠিক হয়েছিল?",
       "hi": "मित्र फिर आने की बात करते हैं। आज की मुलाक़ात के लिए कौन-सा समय तय हुआ था?"
      },
      "options": [
       {
        "en": "{time}",
        "bn": "{time}",
        "hi": "{time}"
       },
       {
        "en": "{otherTime}",
        "bn": "{otherTime}",
        "hi": "{otherTime}"
       }
      ],
      "resolve": {
       "en": "You note the time of today’s visit. You agree to arrange the next one when convenient.",
       "bn": "আজকের দেখা করার সময়টি লিখে রাখা হলো। দুজনের সুবিধামতো আবার দেখা করার কথা ঠিক হলো।",
       "hi": "आज की मुलाक़ात का समय लिख लिया जाता है। अगली मुलाक़ात सुविधा के अनुसार तय होगी।"
      },
      "recall": true,
      "origin": 0
     }
    ],
    "branches": [
     {
      "fromChapter": 0,
      "texts": [
       {
        "en": "You and your friend sit beside the window as you planned.",
        "bn": "আগের পরিকল্পনামতো দুজনে জানালার পাশে বসলেন।",
        "hi": "पहले की योजना के अनुसार आप दोनों खिड़की के पास बैठते हैं।"
       },
       {
        "en": "You and your friend settle on the veranda as planned.",
        "bn": "আগের পরিকল্পনামতো দুজনে বারান্দায় বসলেন।",
        "hi": "पहले की योजना के अनुसार आप दोनों बरामदे में बैठते हैं।"
       }
      ]
     },
     {
      "fromChapter": 1,
      "texts": [
       {
        "en": "The biscuits are on the tea tray.",
        "bn": "চায়ের ট্রেতে বিস্কুট রাখা আছে।",
        "hi": "चाय की ट्रे में बिस्कुट हैं।"
       },
       {
        "en": "The fresh fruit is on the tea tray.",
        "bn": "চায়ের ট্রেতে তাজা ফল রাখা আছে।",
        "hi": "चाय की ट्रे में ताज़े फल हैं।"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "letters",
  "tier": "easy",
  "icon": "✉",
  "title": {
   "en": "A letter from the past",
   "bn": "পুরনো দিনের একটি চিঠি",
   "hi": "बीते दिनों का एक पत्र"
  },
  "goal": {
   "en": "Find an old letter, read it and reconnect with a friend.",
   "bn": "একটি পুরনো চিঠি খুঁজে পড়ুন, তারপর বন্ধুর সঙ্গে আবার যোগাযোগ করুন।",
   "hi": "एक पुराना पत्र खोजें, पढ़ें और मित्र से फिर जुड़ें।"
  },
  "chapters": [
   {
    "id": "drawer",
    "domain": "key",
    "title": {
     "en": "Sorting the writing desk",
     "bn": "লেখার টেবিল গুছিয়ে নেওয়া",
     "hi": "लिखने की मेज़ सँवारना"
    },
    "goal": {
     "en": "Locate the old correspondence.",
     "bn": "পুরনো চিঠিপত্র খুঁজে বের করুন।",
     "hi": "पुराने पत्र खोजें।"
    },
    "scene": {
     "en": "You are sorting a writing desk. A note says: “Letters from {person} are in the blue folder.” A photograph and a fountain pen lie nearby.",
     "bn": "লেখার টেবিল গুছিয়ে নিচ্ছেন। একটি চিরকুটে লেখা, “{person} যে চিঠিগুলি পাঠিয়েছিলেন, সেগুলি নীল ফাইলে রাখা আছে।” পাশে একটি ছবি আর একটি ফাউন্টেন পেন।",
     "hi": "आप लिखने की मेज़ सँवार रहे हैं। एक पर्ची पर लिखा है, “{person} के पत्र नीली फ़ाइल में हैं।” पास में एक तस्वीर और फ़ाउंटेन पेन है।"
    },
    "choice": {
     "en": "What would you keep on the desk?",
     "bn": "টেবিলের উপর কোনটি রাখতে চান?",
     "hi": "मेज़ पर क्या रखना चाहेंगे?"
    },
    "choices": [
     {
      "en": "The photograph",
      "bn": "ছবিটি",
      "hi": "तस्वीर"
     },
     {
      "en": "The pen",
      "bn": "কলমটি",
      "hi": "कलम"
     }
    ],
    "outcomes": [
     {
      "en": "The photograph stays on the desk.",
      "bn": "ছবিটি টেবিলেই রইল।",
      "hi": "तस्वीर मेज़ पर रहती है।"
     },
     {
      "en": "The pen stays on the desk.",
      "bn": "কলমটি টেবিলেই রইল।",
      "hi": "कलम मेज़ पर रहती है।"
     }
    ],
    "finish": {
     "en": "You have the folder. Next, open the letter.",
     "bn": "ফাইলটি পাওয়া গেল। এবার চিঠিটি খুলে দেখা যাক।",
     "hi": "फ़ाइल मिल गई। अब पत्र खोलें।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which folder shall we open?",
       "bn": "কোন ফাইলটি খুলব?",
       "hi": "कौन-सी फ़ाइल खोलें?"
      },
      "options": [
       {
        "en": "Blue folder",
        "bn": "নীল ফাইল",
        "hi": "नीली फ़ाइल"
       },
       {
        "en": "Brown folder",
        "bn": "বাদামি ফাইল",
        "hi": "भूरी फ़ाइल"
       }
      ],
      "resolve": {
       "en": "The blue folder contains the correspondence.",
       "bn": "নীল ফাইলেই চিঠিপত্রগুলি পাওয়া গেল।",
       "hi": "नीली फ़ाइल में पुराने पत्र मिल जाते हैं।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "read",
    "domain": "story",
    "title": {
     "en": "The message inside",
     "bn": "চিঠির ভিতরের কথা",
     "hi": "पत्र का संदेश"
    },
    "goal": {
     "en": "Discover the invitation in the letter.",
     "bn": "চিঠির আমন্ত্রণটির কথা বুঝে নিন।",
     "hi": "पत्र में दिए निमंत्रण को समझें।"
    },
    "scene": {
     "en": "The letter says: “Dear friend, I often think of our evenings at the library. If you have time, shall we meet {place}?” It is signed {person}.",
     "bn": "চিঠিতে লেখা, “প্রিয় বন্ধু, গ্রন্থাগারে কাটানো সন্ধ্যাগুলির কথা প্রায়ই মনে পড়ে। সময় হলে {place} দেখা করব?” নিচে প্রেরকের স্বাক্ষর রয়েছে: {person}।",
     "hi": "पत्र में लिखा है, “प्रिय मित्र, पुस्तकालय में बिताई शामें अक्सर याद आती हैं। समय हो तो {place} मिलें?” नीचे {person} के हस्ताक्षर हैं।"
    },
    "choice": {
     "en": "How would you prefer to reconnect?",
     "bn": "কীভাবে আবার যোগাযোগ করতে চান?",
     "hi": "आप फिर संपर्क कैसे करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "Write a note",
      "bn": "চিঠি লিখে",
      "hi": "एक पत्र लिखकर"
     },
     {
      "en": "Make a phone call",
      "bn": "ফোন করে",
      "hi": "फ़ोन करके"
     }
    ],
    "outcomes": [
     {
      "en": "You set aside a sheet of paper.",
      "bn": "আপনি লেখার কাগজ বের করলেন।",
      "hi": "आप लिखने के लिए काग़ज़ निकालते हैं।"
     },
     {
      "en": "You put the telephone nearby.",
      "bn": "আপনি ফোনটি কাছে রাখলেন।",
      "hi": "आप फ़ोन पास रखते हैं।"
     }
    ],
    "finish": {
     "en": "Now you can decide what to say to your friend.",
     "bn": "এবার বন্ধুকে কী বলবেন, তা ভাবা যাক।",
     "hi": "अब सोचें कि मित्र से क्या कहना है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Where did the letter suggest meeting?",
       "bn": "চিঠিতে কোথায় দেখা করার কথা বলা হয়েছিল?",
       "hi": "पत्र में कहाँ मिलने का सुझाव था?"
      },
      "options": [
       {
        "en": "{place}",
        "bn": "{place}",
        "hi": "{place}"
       },
       {
        "en": "{otherPlace}",
        "bn": "{otherPlace}",
        "hi": "{otherPlace}"
       }
      ],
      "resolve": {
       "en": "We will meet {place}. We keep the letter handy.",
       "bn": "ঠিক হলো, {place} দেখা হবে। চিঠিটি হাতের কাছে রাখা হলো।",
       "hi": "मिलने का स्थान तय था: {place}। पत्र पास रख लेते हैं।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "reply",
    "domain": "inference",
    "title": {
     "en": "A new conversation",
     "bn": "নতুন করে কথাবার্তা",
     "hi": "नई बातचीत"
    },
    "goal": {
     "en": "Respond warmly without needing to remember exact dates.",
     "bn": "সঠিক তারিখ মনে রাখার চাপ ছাড়াই আন্তরিক উত্তর দিন।",
     "hi": "सटीक तारीख़ याद करने के दबाव के बिना आत्मीय जवाब दें।"
    },
    "scene": {
     "en": "You are ready to reconnect. You need not remember every detail of the old days; a warm greeting is enough.",
     "bn": "আবার যোগাযোগের জন্য আপনি প্রস্তুত। পুরনো দিনের সব খুঁটিনাটি মনে করার দরকার নেই; আন্তরিক শুভেচ্ছাই যথেষ্ট।",
     "hi": "आप फिर संपर्क करने को तैयार हैं। पुराने दिनों की हर बात याद होना ज़रूरी नहीं; एक आत्मीय अभिवादन ही काफ़ी है।"
    },
    "choice": {
     "en": "How would you like to begin?",
     "bn": "কী বলে শুরু করতে চান?",
     "hi": "कैसे शुरुआत करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "I was happy to read your letter.",
      "bn": "তোমার চিঠি পড়ে খুব ভালো লাগল।",
      "hi": "तुम्हारा पत्र पढ़कर बहुत खुशी हुई।"
     },
     {
      "en": "I often think of our conversations.",
      "bn": "আমাদের পুরনো কথাবার্তা প্রায়ই মনে পড়ে।",
      "hi": "हमारी पुरानी बातचीत अक्सर याद आती है।"
     }
    ],
    "outcomes": [
     {
      "en": "Your greeting brings a smile.",
      "bn": "আপনার শুভেচ্ছায় বন্ধুর মুখে হাসি ফুটল।",
      "hi": "आपका अभिवादन मुस्कान ले आता है।"
     },
     {
      "en": "The conversation begins warmly.",
      "bn": "আন্তরিকভাবে কথাবার্তা শুরু হলো।",
      "hi": "बातचीत आत्मीयता से शुरू होती है।"
     }
    ],
    "finish": {
     "en": "An old letter has led to a new connection.",
     "bn": "পুরনো চিঠির সূত্র ধরে আবার যোগাযোগ হলো।",
     "hi": "एक पुराने पत्र से नया संपर्क जुड़ गया।"
    },
    "tasks": [
     {
      "text": {
       "en": "Before arranging the next meeting, locate the place mentioned in the letter.",
       "bn": "আবার দেখা করার ব্যবস্থা করার আগে চিঠিতে লেখা জায়গাটি বেছে নিন।",
       "hi": "अगली मुलाक़ात तय करने से पहले पत्र में बताए स्थान को चुनें।"
      },
      "options": [
       {
        "en": "{place}",
        "bn": "{place}",
        "hi": "{place}"
       },
       {
        "en": "{otherPlace}",
        "bn": "{otherPlace}",
        "hi": "{otherPlace}"
       }
      ],
      "resolve": {
       "en": "You keep the suggested meeting place in mind and arrange a convenient day.",
       "bn": "চিঠিতে লেখা জায়গাটি মনে রেখে সুবিধামতো দিন ঠিক করা হলো।",
       "hi": "पत्र में बताए स्थान को ध्यान में रखकर सुविधाजनक दिन तय किया जाता है।"
      },
      "recall": true,
      "origin": 1
     }
    ],
    "branches": [
     {
      "fromChapter": 1,
      "texts": [
       {
        "en": "The sheet of paper is ready for your reply.",
        "bn": "উত্তর লেখার জন্য কাগজ প্রস্তুত।",
        "hi": "जवाब लिखने के लिए काग़ज़ तैयार है।"
       },
       {
        "en": "You pick up the telephone to begin the conversation.",
        "bn": "কথা বলার জন্য আপনি ফোনটি হাতে নিলেন।",
        "hi": "बातचीत शुरू करने के लिए आप फ़ोन उठाते हैं।"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "reading",
  "tier": "middle",
  "icon": "📚",
  "title": {
   "en": "An evening at the reading circle",
   "bn": "পাঠচক্রের এক সন্ধ্যা",
   "hi": "पाठक मंडली की एक शाम"
  },
  "goal": {
   "en": "Bring neighbours together for a comfortable reading session.",
   "bn": "প্রতিবেশীদের নিয়ে একটি সুন্দর পাঠচক্রের আয়োজন করুন।",
   "hi": "पड़ोसियों के लिए एक सुखद पाठक मंडली आयोजित करें।"
  },
  "chapters": [
   {
    "id": "booking",
    "domain": "promise",
    "title": {
     "en": "Booking the room",
     "bn": "ঘর বুক করার পালা",
     "hi": "कमरे की व्यवस्था"
    },
    "goal": {
     "en": "Reserve a room and remember the promised arrangements.",
     "bn": "ঘর ঠিক করুন এবং প্রতিশ্রুত ব্যবস্থাগুলি মনে রাখুন।",
     "hi": "कमरा तय करें और किए गए वादे ध्यान में रखें।"
    },
    "scene": {
     "en": "{person} proposes a reading circle {time}. Six people will attend. The library has a quiet room with six chairs and a larger room shared with a music class. Please also bring the reading list.",
     "bn": "{person} প্রস্তাব দিলেন, {time} পাঠচক্র বসবে। ছয়জন আসবেন। গ্রন্থাগারের একটি শান্ত ঘরে ছয়টি চেয়ার রয়েছে, আর বড় ঘরটিতে গানের ক্লাস হয়। বইয়ের তালিকাটিও নিয়ে আসতে হবে।",
     "hi": "{person} का सुझाव है कि {time} पाठक मंडली हो। छह लोग आएँगे। पुस्तकालय में छह कुर्सियों वाला शांत कमरा है और बड़ा कमरा संगीत कक्षा के साथ साझा है। पठन सूची भी लानी है।"
    },
    "choice": {
     "en": "Choose the subject of the reading session.",
     "bn": "পাঠচক্রের বিষয় বেছে নিন।",
     "hi": "पाठक मंडली का विषय चुनें।"
    },
    "choices": [
     {
      "en": "Travel essays",
      "bn": "ভ্রমণকাহিনি",
      "hi": "यात्रा-वृत्तांत"
     },
     {
      "en": "Short stories",
      "bn": "ছোটগল্প",
      "hi": "लघुकथाएँ"
     }
    ],
    "outcomes": [
     {
      "en": "You plan a discussion about journeys.",
      "bn": "বেড়ানোর অভিজ্ঞতা নিয়ে আলোচনার পরিকল্পনা হলো।",
      "hi": "यात्राओं पर चर्चा की योजना बनती है।"
     },
     {
      "en": "You plan a discussion about short stories.",
      "bn": "ছোটগল্প নিয়ে আলোচনার পরিকল্পনা হলো।",
      "hi": "लघुकथाओं पर चर्चा की योजना बनती है।"
     }
    ],
    "finish": {
     "en": "The booking is settled. Now prepare a message to the group.",
     "bn": "ঘর ঠিক হলো। এবার সকলকে খবর দিতে হবে।",
     "hi": "कमरा तय हो गया। अब समूह को संदेश भेजें।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which room meets the group’s needs?",
       "bn": "কোন ঘরটি পাঠচক্রের জন্য উপযুক্ত?",
       "hi": "कौन-सा कमरा मंडली के लिए उपयुक्त है?"
      },
      "options": [
       {
        "en": "Quiet room",
        "bn": "শান্ত ঘর",
        "hi": "शांत कमरा"
       },
       {
        "en": "Shared music room",
        "bn": "গানের ক্লাসের ঘর",
        "hi": "संगीत कक्षा वाला कमरा"
       },
       {
        "en": "Outdoor steps",
        "bn": "বাইরের সিঁড়ি",
        "hi": "बाहर की सीढ़ियाँ"
       }
      ],
      "resolve": {
       "en": "The quiet room has seats for everyone.",
       "bn": "শান্ত ঘরটিতে সকলের বসার ব্যবস্থা রয়েছে।",
       "hi": "शांत कमरे में सभी के लिए बैठने की जगह है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "What should you take to the meeting?",
       "bn": "পাঠচক্রে কী নিয়ে যেতে হবে?",
       "hi": "मंडली में क्या लेकर जाना है?"
      },
      "options": [
       {
        "en": "Reading list",
        "bn": "বইয়ের তালিকা",
        "hi": "पठन सूची"
       },
       {
        "en": "Room payment receipt",
        "bn": "ঘরের ভাড়ার রসিদ",
        "hi": "कमरे के किराये की रसीद"
       },
       {
        "en": "Newspaper subscription form",
        "bn": "সংবাদপত্রের গ্রাহক ফর্ম",
        "hi": "अख़बार की सदस्यता का फ़ॉर्म"
       }
      ],
      "resolve": {
       "en": "The reading list is in your bag.",
       "bn": "বইয়ের তালিকাটি ব্যাগে রাখা হলো।",
       "hi": "पठन सूची बैग में रख दी जाती है।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "message",
    "domain": "error",
    "title": {
     "en": "A message to the group",
     "bn": "সকলের জন্য বার্তা",
     "hi": "मंडली के लिए संदेश"
    },
    "goal": {
     "en": "Check the message before sending it.",
     "bn": "পাঠানোর আগে বার্তাটি মিলিয়ে নিন।",
     "hi": "संदेश भेजने से पहले उसकी जाँच करें।"
    },
    "scene": {
     "en": "The booking is {time}, with six seats in the quiet room. The draft message mentions the quiet room but says {otherTime}. You want to avoid confusing anyone.",
     "bn": "শান্ত ঘরটিতে ছয়জনের বসার ব্যবস্থা করা হয়েছে {time}। খসড়া বার্তায় ঘরের নাম ঠিক আছে, কিন্তু সময় লেখা হয়েছে {otherTime}। কাউকে বিভ্রান্ত করতে চান না।",
     "hi": "शांत कमरे में छह लोगों की बैठक {time} तय है। मसौदे में कमरा सही है, लेकिन समय {otherTime} लिखा है। आप किसी को भ्रमित नहीं करना चाहते।"
    },
    "choice": {
     "en": "How would you send the invitation?",
     "bn": "আমন্ত্রণ কীভাবে জানাতে চান?",
     "hi": "निमंत्रण कैसे भेजना चाहेंगे?"
    },
    "choices": [
     {
      "en": "A short written message",
      "bn": "ছোট একটি লিখিত বার্তা",
      "hi": "एक छोटा लिखित संदेश"
     },
     {
      "en": "A phone call",
      "bn": "ফোন করে",
      "hi": "फ़ोन करके"
     }
    ],
    "outcomes": [
     {
      "en": "You prepare a short message.",
      "bn": "আপনি ছোট একটি বার্তা তৈরি করলেন।",
      "hi": "आप एक छोटा संदेश तैयार करते हैं।"
     },
     {
      "en": "You prepare to call the group.",
      "bn": "আপনি সকলকে ফোন করার প্রস্তুতি নিলেন।",
      "hi": "आप समूह को फ़ोन करने की तैयारी करते हैं।"
     }
    ],
    "finish": {
     "en": "Everyone receives the corrected details. The group is on its way.",
     "bn": "সকলেই ঠিক খবরটি পেলেন। এবার সবাই আসছেন।",
     "hi": "सभी को सही जानकारी मिलती है। लोग आने वाले हैं।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which detail needs changing?",
       "bn": "কোন তথ্যটি বদলাতে হবে?",
       "hi": "कौन-सी जानकारी बदलनी है?"
      },
      "options": [
       {
        "en": "Time",
        "bn": "সময়",
        "hi": "समय"
       },
       {
        "en": "Room",
        "bn": "ঘর",
        "hi": "कमरा"
       },
       {
        "en": "Number of seats",
        "bn": "চেয়ারের সংখ্যা",
        "hi": "कुर्सियों की संख्या"
       }
      ],
      "resolve": {
       "en": "The time is corrected: {time}.",
       "bn": "সময় সংশোধন করে {time} লেখা হলো।",
       "hi": "समय सुधारकर {time} किया जाता है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "Which invitation should go out?",
       "bn": "কোন বার্তাটি পাঠানো উচিত?",
       "hi": "कौन-सा निमंत्रण भेजें?"
      },
      "options": [
       {
        "en": "Quiet room, {time}",
        "bn": "শান্ত ঘর, {time}",
        "hi": "शांत कमरा, {time}"
       },
       {
        "en": "Quiet room, {otherTime}",
        "bn": "শান্ত ঘর, {otherTime}",
        "hi": "शांत कमरा, {otherTime}"
       },
       {
        "en": "Large room, {time}",
        "bn": "বড় ঘর, {time}",
        "hi": "बड़ा कमरा, {time}"
       }
      ],
      "resolve": {
       "en": "The message now matches the booking.",
       "bn": "এবার বার্তাটি ঘর বুক করার তথ্যের সঙ্গে মিলে গেল।",
       "hi": "अब संदेश बुकिंग से मेल खाता है।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "meeting",
    "domain": "switch",
    "title": {
     "en": "Making room for one more",
     "bn": "আরও একজনের বসার ব্যবস্থা",
     "hi": "एक और सदस्य के लिए जगह"
    },
    "goal": {
     "en": "Adapt the meeting so nobody is left out.",
     "bn": "পাঠচক্রের ব্যবস্থা বদলে সবাইকে জায়গা দিন।",
     "hi": "बैठक की व्यवस्था बदलें ताकि कोई छूट न जाए।"
    },
    "scene": {
     "en": "A seventh reader arrives. The quiet room has six chairs, but a spare chair is available nearby. The music class is still running in the larger room.",
     "bn": "সপ্তম একজন পাঠক এলেন। শান্ত ঘরে ছয়টি চেয়ার, তবে কাছেই একটি অতিরিক্ত চেয়ার আছে। বড় ঘরে এখনও গানের ক্লাস চলছে।",
     "hi": "सातवाँ पाठक आता है। शांत कमरे में छह कुर्सियाँ हैं, लेकिन पास में एक अतिरिक्त कुर्सी उपलब्ध है। बड़े कमरे में संगीत कक्षा अभी चल रही है।"
    },
    "choice": {
     "en": "How would you open the discussion?",
     "bn": "আলোচনা কীভাবে শুরু করতে চান?",
     "hi": "चर्चा कैसे शुरू करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "Invite a reader to begin",
      "bn": "একজনকে পড়তে আমন্ত্রণ জানিয়ে",
      "hi": "किसी पाठक को शुरुआत के लिए आमंत्रित करके"
     },
     {
      "en": "Begin with a brief introduction",
      "bn": "সংক্ষিপ্ত ভূমিকা দিয়ে",
      "hi": "संक्षिप्त परिचय से"
     }
    ],
    "outcomes": [
     {
      "en": "A reader prepares to share a passage.",
      "bn": "একজন পাঠক একটি অংশ পড়ার প্রস্তুতি নিলেন।",
      "hi": "एक पाठक अंश पढ़ने की तैयारी करता है।"
     },
     {
      "en": "You introduce the evening’s discussion.",
      "bn": "আপনি আলোচনার সংক্ষিপ্ত ভূমিকা দিলেন।",
      "hi": "आप शाम की चर्चा का परिचय देते हैं।"
     }
    ],
    "finish": {
     "en": "The reading circle ends with a friendly discussion and plans for another meeting.",
     "bn": "সুন্দর আলোচনার পর আবার দেখা করার পরিকল্পনা নিয়ে পাঠচক্র শেষ হলো।",
     "hi": "सुखद चर्चा और अगली बैठक की योजना के साथ मंडली समाप्त होती है।"
    },
    "tasks": [
     {
      "text": {
       "en": "What is the best way to include the new reader without disturbing the music class?",
       "bn": "গানের ক্লাসে ব্যাঘাত না ঘটিয়ে নতুন পাঠককে কীভাবে বসানো যায়?",
       "hi": "संगीत कक्षा में बाधा डाले बिना नए पाठक को कैसे शामिल करें?"
      },
      "options": [
       {
        "en": "Bring the spare chair",
        "bn": "অতিরিক্ত চেয়ারটি নিয়ে আসা",
        "hi": "अतिरिक्त कुर्सी लाएँ"
       },
       {
        "en": "Move to the shared music room",
        "bn": "গানের ক্লাসের ঘরে চলে যাওয়া",
        "hi": "संगीत कक्षा वाले कमरे में जाएँ"
       },
       {
        "en": "Ask the new reader to leave",
        "bn": "নতুন পাঠককে চলে যেতে বলা",
        "hi": "नए पाठक को जाने के लिए कहें"
       }
      ],
      "resolve": {
       "en": "The spare chair makes room for everyone.",
       "bn": "অতিরিক্ত চেয়ারটি আনার ফলে সকলের বসার ব্যবস্থা হলো।",
       "hi": "अतिरिक्त कुर्सी से सभी के बैठने की व्यवस्था हो जाती है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "How many readers are present now?",
       "bn": "এখন কতজন পাঠক রয়েছেন?",
       "hi": "अब कितने पाठक हैं?"
      },
      "options": [
       {
        "en": "Seven",
        "bn": "সাতজন",
        "hi": "सात"
       },
       {
        "en": "Six",
        "bn": "ছয়জন",
        "hi": "छह"
       },
       {
        "en": "Eight",
        "bn": "আটজন",
        "hi": "आठ"
       }
      ],
      "resolve": {
       "en": "Seven people can take part comfortably.",
       "bn": "সাতজনই স্বচ্ছন্দে অংশ নিতে পারলেন।",
       "hi": "सातों लोग आराम से भाग ले सकते हैं।"
      },
      "recall": true
     }
    ]
   }
  ]
 },
 {
  "id": "heritage",
  "tier": "middle",
  "icon": "📷",
  "title": {
   "en": "Preserving a family archive",
   "bn": "পারিবারিক স্মৃতির সংগ্রহশালা",
   "hi": "पारिवारिक स्मृतियों का संग्रह"
  },
  "goal": {
   "en": "Prepare a small, well-organised collection of fictional family memories.",
   "bn": "একটি কাল্পনিক পরিবারের স্মৃতির ছোট সংগ্রহ সাজিয়ে তুলুন।",
   "hi": "एक काल्पनिक परिवार की स्मृतियों का छोटा, व्यवस्थित संग्रह तैयार करें।"
  },
  "chapters": [
   {
    "id": "sort",
    "domain": "time",
    "title": {
     "en": "Photographs through the years",
     "bn": "বিভিন্ন সময়ের ছবি",
     "hi": "वर्षों की तस्वीरें"
    },
    "goal": {
     "en": "Organise photographs in chronological order.",
     "bn": "ছবিগুলি সময়ের ক্রমে সাজান।",
     "hi": "तस्वीरों को समयक्रम में रखें।"
    },
    "scene": {
     "en": "Three fictional family photographs are labelled: school reunion — 1975; family picnic — 1985; retirement celebration — 2005. {person} has asked you to organise them for a small album.",
     "bn": "কাল্পনিক পরিবারের তিনটি ছবির নিচে লেখা রয়েছে: স্কুলের পুনর্মিলন — ১৯৭৫; পারিবারিক বনভোজন — ১৯৮৫; অবসর গ্রহণের অনুষ্ঠান — ২০০৫। {person} অনুরোধ করলেন, একটি ছোট অ্যালবামে ছবিগুলি সাজিয়ে দিতে।",
     "hi": "काल्पनिक परिवार की तीन तस्वीरों पर लिखा है: स्कूल का पुनर्मिलन — 1975; पारिवारिक पिकनिक — 1985; सेवानिवृत्ति समारोह — 2005। {person} ने इन्हें छोटे एल्बम में सजाने को कहा है।"
    },
    "choice": {
     "en": "Choose a style for the album.",
     "bn": "অ্যালবামের ধরন বেছে নিন।",
     "hi": "एल्बम की शैली चुनें।"
    },
    "choices": [
     {
      "en": "A simple album",
      "bn": "সাদামাটা অ্যালবাম",
      "hi": "सादा एल्बम"
     },
     {
      "en": "An album with decorative borders",
      "bn": "নকশা করা পাড়ের অ্যালবাম",
      "hi": "सजावटी किनारों वाला एल्बम"
     }
    ],
    "outcomes": [
     {
      "en": "You choose a simple layout.",
      "bn": "সাদামাটা নকশা বেছে নেওয়া হলো।",
      "hi": "आप सादा प्रारूप चुनते हैं।"
     },
     {
      "en": "You choose decorative borders.",
      "bn": "নকশা করা পাড় বেছে নেওয়া হলো।",
      "hi": "आप सजावटी किनारे चुनते हैं।"
     }
    ],
    "finish": {
     "en": "The photographs are arranged. Next, write useful captions.",
     "bn": "ছবিগুলি সাজানো হলো। এবার ছবির বিবরণ লেখা যাক।",
     "hi": "तस्वीरें सज गईं। अब उनके विवरण लिखें।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which photograph belongs first?",
       "bn": "কোন ছবিটি প্রথমে রাখা উচিত?",
       "hi": "कौन-सी तस्वीर पहले रखें?"
      },
      "options": [
       {
        "en": "School reunion",
        "bn": "স্কুলের পুনর্মিলন",
        "hi": "स्कूल का पुनर्मिलन"
       },
       {
        "en": "Family picnic",
        "bn": "পারিবারিক বনভোজন",
        "hi": "पारिवारिक पिकनिक"
       },
       {
        "en": "Retirement celebration",
        "bn": "অবসর গ্রহণের অনুষ্ঠান",
        "hi": "सेवानिवृत्ति समारोह"
       }
      ],
      "resolve": {
       "en": "The reunion from 1975 goes first.",
       "bn": "১৯৭৫ সালের পুনর্মিলনের ছবিটি প্রথমে রাখা হলো।",
       "hi": "1975 के पुनर्मिलन की तस्वीर पहले आती है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "Which photograph goes between the other two?",
       "bn": "অন্য দুটি ছবির মাঝখানে কোনটি থাকবে?",
       "hi": "बाक़ी दो तस्वीरों के बीच कौन-सी तस्वीर आएगी?"
      },
      "options": [
       {
        "en": "Family picnic",
        "bn": "পারিবারিক বনভোজন",
        "hi": "पारिवारिक पिकनिक"
       },
       {
        "en": "Retirement celebration",
        "bn": "অবসর গ্রহণের অনুষ্ঠান",
        "hi": "सेवानिवृत्ति समारोह"
       },
       {
        "en": "School reunion",
        "bn": "স্কুলের পুনর্মিলন",
        "hi": "स्कूल का पुनर्मिलन"
       }
      ],
      "resolve": {
       "en": "The 1985 picnic fills the middle page.",
       "bn": "১৯৮৫ সালের বনভোজনের ছবি মাঝের পাতায় রাখা হলো।",
       "hi": "1985 की पिकनिक की तस्वीर बीच के पन्ने पर आती है।"
      },
      "recall": true
     }
    ]
   },
   {
    "id": "caption",
    "domain": "word",
    "title": {
     "en": "Words beneath the photographs",
     "bn": "ছবির নিচের কথাগুলি",
     "hi": "तस्वीरों के नीचे लिखे शब्द"
    },
    "goal": {
     "en": "Write accurate, respectful captions.",
     "bn": "নির্ভুল ও যথাযথ বিবরণ লিখুন।",
     "hi": "सटीक और सम्मानजनक विवरण लिखें।"
    },
    "scene": {
     "en": "A photo shows former colleagues gathering to celebrate a person’s retirement. Their names are not recorded. Another photo has a date and a location, but no names.",
     "bn": "একটি ছবিতে অবসর গ্রহণ উপলক্ষে পুরনো সহকর্মীদের সমাবেশ দেখা যাচ্ছে। তাঁদের নাম লেখা নেই। অন্য একটি ছবিতে তারিখ আর স্থান লেখা আছে, কিন্তু নাম নেই।",
     "hi": "एक तस्वीर में सेवानिवृत्ति के अवसर पर पुराने सहकर्मी इकट्ठे हुए हैं। उनके नाम दर्ज नहीं हैं। दूसरी तस्वीर पर तारीख़ और स्थान हैं, लेकिन नाम नहीं।"
    },
    "choice": {
     "en": "How would you describe the collection?",
     "bn": "সংগ্রহটির পরিচয় কীভাবে দিতে চান?",
     "hi": "संग्रह का परिचय कैसे देना चाहेंगे?"
    },
    "choices": [
     {
      "en": "Our shared history",
      "bn": "আমাদের যৌথ ইতিহাস",
      "hi": "हमारा साझा इतिहास"
     },
     {
      "en": "Moments worth keeping",
      "bn": "স্মরণীয় কিছু মুহূর্ত",
      "hi": "सहेजने योग्य पल"
     }
    ],
    "outcomes": [
     {
      "en": "You choose a title about shared history.",
      "bn": "যৌথ ইতিহাসের শিরোনামটি বেছে নেওয়া হলো।",
      "hi": "साझा इतिहास वाला शीर्षक चुना जाता है।"
     },
     {
      "en": "You choose a title about meaningful moments.",
      "bn": "স্মরণীয় মুহূর্তের শিরোনামটি বেছে নেওয়া হলো।",
      "hi": "यादगार पलों वाला शीर्षक चुना जाता है।"
     }
    ],
    "finish": {
     "en": "The captions are complete. Now decide how to share the album.",
     "bn": "বিবরণ লেখা শেষ। এবার অ্যালবামটি কীভাবে দেখানো হবে তা ঠিক করুন।",
     "hi": "विवरण तैयार हैं। अब तय करें कि एल्बम कैसे साझा करना है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which caption is accurate without inventing details?",
       "bn": "কল্পনা করে তথ্য না জুড়ে কোন বিবরণটি যথাযথ?",
       "hi": "बिना जानकारी गढ़े कौन-सा विवरण सटीक है?"
      },
      "options": [
       {
        "en": "Colleagues at a retirement celebration",
        "bn": "অবসর গ্রহণের অনুষ্ঠানে সহকর্মীরা",
        "hi": "सेवानिवृत्ति समारोह में सहकर्मी"
       },
       {
        "en": "A school reunion in 1975",
        "bn": "১৯৭৫ সালে স্কুলের পুনর্মিলন",
        "hi": "1975 का स्कूल पुनर्मिलन"
       },
       {
        "en": "The family’s annual picnic",
        "bn": "পরিবারের বার্ষিক বনভোজন",
        "hi": "परिवार की वार्षिक पिकनिक"
       }
      ],
      "resolve": {
       "en": "The caption describes what is known.",
       "bn": "যেটুকু জানা আছে, বিবরণে সেটুকুই লেখা হলো।",
       "hi": "विवरण में वही लिखा जाता है जो ज्ञात है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "What is a respectful way to handle unknown names?",
       "bn": "অজানা নামের ক্ষেত্রে কী করা উচিত?",
       "hi": "अज्ञात नामों को कैसे दर्ज करें?"
      },
      "options": [
       {
        "en": "Leave them unrecorded",
        "bn": "নামগুলি না লেখা",
        "hi": "नाम दर्ज न करें"
       },
       {
        "en": "Guess from appearance",
        "bn": "চেহারা দেখে অনুমান করা",
        "hi": "चेहरे से अनुमान लगाएँ"
       },
       {
        "en": "Copy names from another photograph",
        "bn": "অন্য ছবির নাম নকল করা",
        "hi": "दूसरी तस्वीर के नाम लिखें"
       }
      ],
      "resolve": {
       "en": "Uncertain names are left blank.",
       "bn": "অনিশ্চিত নামগুলি ফাঁকা রাখা হলো।",
       "hi": "अनिश्चित नाम खाली छोड़ दिए जाते हैं।"
      },
      "recall": false
     }
    ]
   },
   {
    "id": "share",
    "domain": "inference",
    "title": {
     "en": "Sharing the collection",
     "bn": "সংগ্রহটি সকলকে দেখানো",
     "hi": "संग्रह साझा करना"
    },
    "goal": {
     "en": "Respect privacy while arranging a viewing.",
     "bn": "গোপনীয়তা বজায় রেখে ছবি দেখার ব্যবস্থা করুন।",
     "hi": "निजता का सम्मान करते हुए संग्रह दिखाएँ।"
    },
    "scene": {
     "en": "{person} wants to see the finished album. One fictional relative has asked that their photograph be shown only to family members. You can arrange a family viewing or a public exhibition.",
     "bn": "{person} তৈরি অ্যালবামটি দেখতে চান। কাল্পনিক পরিবারের একজন সদস্য অনুরোধ করেছেন, তাঁর ছবি যেন কেবল পরিবারের মধ্যেই দেখানো হয়। পারিবারিকভাবে বা প্রকাশ্য প্রদর্শনীতে অ্যালবাম দেখানোর ব্যবস্থা করা যায়।",
     "hi": "{person} तैयार एल्बम देखना चाहते हैं। एक काल्पनिक रिश्तेदार ने कहा है कि उनकी तस्वीर केवल परिवार को दिखाई जाए। परिवार में दिखाने या सार्वजनिक प्रदर्शनी का विकल्प है।"
    },
    "choice": {
     "en": "How would you invite the family?",
     "bn": "পরিবারের সদস্যদের কীভাবে ডাকতে চান?",
     "hi": "परिवार को कैसे आमंत्रित करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "A small gathering",
      "bn": "ছোট একটি পারিবারিক আসর",
      "hi": "एक छोटी पारिवारिक बैठक"
     },
     {
      "en": "Individual visits",
      "bn": "আলাদা আলাদা করে দেখা",
      "hi": "अलग-अलग मुलाक़ातें"
     }
    ],
    "outcomes": [
     {
      "en": "You plan a small gathering.",
      "bn": "ছোট একটি পারিবারিক আসরের পরিকল্পনা হলো।",
      "hi": "एक छोटी बैठक की योजना बनती है।"
     },
     {
      "en": "You plan individual visits.",
      "bn": "আলাদা করে দেখার পরিকল্পনা হলো।",
      "hi": "अलग-अलग मुलाक़ातों की योजना बनती है।"
     }
    ],
    "finish": {
     "en": "The album is ready to be enjoyed, with everyone’s wishes respected.",
     "bn": "সকলের ইচ্ছাকে সম্মান জানিয়ে অ্যালবামটি দেখানোর জন্য প্রস্তুত হলো।",
     "hi": "सभी की इच्छाओं का सम्मान करते हुए एल्बम तैयार है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Where should the complete album be shown?",
       "bn": "পুরো অ্যালবামটি কোথায় দেখানো উচিত?",
       "hi": "पूरा एल्बम कहाँ दिखाना चाहिए?"
      },
      "options": [
       {
        "en": "Within the family",
        "bn": "পরিবারের মধ্যেই",
        "hi": "केवल परिवार में"
       },
       {
        "en": "At a public exhibition",
        "bn": "প্রকাশ্য প্রদর্শনীতে",
        "hi": "सार्वजनिक प्रदर्शनी में"
       },
       {
        "en": "On a public website",
        "bn": "সর্বজনীন ওয়েবসাইটে",
        "hi": "सार्वजनिक वेबसाइट पर"
       }
      ],
      "resolve": {
       "en": "The complete album stays within the family.",
       "bn": "পুরো অ্যালবামটি পরিবারের মধ্যেই রইল।",
       "hi": "पूरा एल्बम परिवार के भीतर ही रहता है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "If you later make a public version, what should you do first?",
       "bn": "পরে প্রকাশ্য সংস্করণ তৈরি করলে প্রথমে কী করবেন?",
       "hi": "बाद में सार्वजनिक संस्करण बनाएँ तो पहले क्या करें?"
      },
      "options": [
       {
        "en": "Obtain permission",
        "bn": "অনুমতি নেওয়া",
        "hi": "अनुमति लें"
       },
       {
        "en": "Publish everything immediately",
        "bn": "সবকিছু সঙ্গে সঙ্গে প্রকাশ করা",
        "hi": "सब कुछ तुरंत प्रकाशित करें"
       },
       {
        "en": "Assume nobody will mind",
        "bn": "কারও আপত্তি থাকবে না ধরে নেওয়া",
        "hi": "मान लें कि किसी को आपत्ति नहीं होगी"
       }
      ],
      "resolve": {
       "en": "A public version requires permission first.",
       "bn": "প্রকাশ্য সংস্করণের জন্য আগে অনুমতি নেওয়া হবে।",
       "hi": "सार्वजनिक संस्करण के लिए पहले अनुमति ली जाएगी।"
      },
      "recall": false
     }
    ]
   }
  ]
 },
 {
  "id": "event",
  "tier": "hard",
  "icon": "🎙",
  "title": {
   "en": "The neighbourhood cultural evening",
   "bn": "পাড়ার সাংস্কৃতিক সন্ধ্যা",
   "hi": "मोहल्ले की सांस्कृतिक संध्या"
  },
  "goal": {
   "en": "Arrange a fictional cultural programme within a ₹1,000 budget, with accessible seating and a reliable schedule.",
   "bn": "১,০০০ টাকার কাল্পনিক বাজেটের মধ্যে সহজে পৌঁছনো যায় এমন বসার ব্যবস্থা ও নির্ভরযোগ্য সময়সূচি রেখে সাংস্কৃতিক অনুষ্ঠানের আয়োজন করুন।",
   "hi": "₹1,000 के काल्पनिक बजट में सुलभ बैठने की व्यवस्था और विश्वसनीय समय-सारणी के साथ सांस्कृतिक कार्यक्रम आयोजित करें।"
  },
  "chapters": [
   {
    "id": "budget",
    "domain": "market",
    "title": {
     "en": "Allocate the event budget",
     "bn": "অনুষ্ঠানের বাজেট ভাগ করা",
     "hi": "कार्यक्रम का बजट बाँटना"
    },
    "goal": {
     "en": "Reserve seating and equipment; keep ₹200 for unexpected costs.",
     "bn": "বসার ব্যবস্থা ও সরঞ্জামের জন্য টাকা বরাদ্দ করুন; হঠাৎ প্রয়োজনের জন্য ২০০ টাকা রাখুন।",
     "hi": "बैठने की व्यवस्था और उपकरण के लिए राशि रखें; अप्रत्याशित ख़र्च के लिए ₹200 बचाएँ।"
    },
    "scene": {
     "en": "The committee has ₹1,000. There must be a ₹200 reserve. Chairs cost ₹{chairs}, sound equipment ₹{sound}. The remaining spendable money may be used for refreshments. {person} is coordinating the performers.",
     "bn": "কমিটির হাতে ১,০০০ টাকা। তার মধ্যে ২০০ টাকা জরুরি প্রয়োজনের জন্য রাখতে হবে। চেয়ারের ভাড়া {chairs} টাকা, শব্দযন্ত্রের ভাড়া {sound} টাকা। এই দুটির পর খরচ করার মতো যে টাকা বাঁচবে, তা দিয়ে জলখাবারের ব্যবস্থা করা যাবে। শিল্পীদের সঙ্গে যোগাযোগ করছেন {person}।",
     "hi": "समिति के पास ₹1,000 हैं। ₹200 आपात ख़र्च के लिए रखने हैं। कुर्सियों का किराया ₹{chairs} और ध्वनि उपकरण का किराया ₹{sound} है। बची हुई खर्च योग्य राशि जलपान पर लग सकती है। कलाकारों से संपर्क की ज़िम्मेदारी {person} की है।"
    },
    "choice": {
     "en": "Which programme style would you prefer?",
     "bn": "কোন ধরনের অনুষ্ঠান করতে চান?",
     "hi": "किस तरह का कार्यक्रम पसंद करेंगे?"
    },
    "choices": [
     {
      "en": "Poetry and conversation",
      "bn": "কবিতা ও আলাপচারিতা",
      "hi": "कविता और बातचीत"
     },
     {
      "en": "Music and conversation",
      "bn": "গান ও আলাপচারিতা",
      "hi": "संगीत और बातचीत"
     }
    ],
    "outcomes": [
     {
      "en": "The programme will centre on poetry.",
      "bn": "অনুষ্ঠানে কবিতাকে গুরুত্ব দেওয়া হবে।",
      "hi": "कार्यक्रम में कविता को प्राथमिकता मिलेगी।"
     },
     {
      "en": "The programme will centre on music.",
      "bn": "অনুষ্ঠানে গানকে গুরুত্ব দেওয়া হবে।",
      "hi": "कार्यक्रम में संगीत को प्राथमिकता मिलेगी।"
     }
    ],
    "finish": {
     "en": "The budget is agreed. The programme can now be scheduled.",
     "bn": "বাজেট ঠিক হলো। এবার অনুষ্ঠানের সময়সূচি তৈরি করা যাবে।",
     "hi": "बजट तय हो गया। अब कार्यक्रम की समय-सारणी बनाएँ।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which budget line must be protected?",
       "bn": "বাজেটের কোন বরাদ্দটি অক্ষত রাখতে হবে?",
       "hi": "बजट में कौन-सी राशि सुरक्षित रखनी है?"
      },
      "options": [
       {
        "en": "₹200 reserve",
        "bn": "জরুরি প্রয়োজনের ২০০ টাকা",
        "hi": "₹200 की आरक्षित राशि"
       },
       {
        "en": "Refreshments first",
        "bn": "আগে জলখাবারের টাকা",
        "hi": "पहले जलपान की राशि"
       },
       {
        "en": "All ₹1,000 for equipment",
        "bn": "সরঞ্জামের জন্য পুরো ১,০০০ টাকা",
        "hi": "उपकरण के लिए पूरे ₹1,000"
       }
      ],
      "resolve": {
       "en": "₹200 remains reserved.",
       "bn": "জরুরি প্রয়োজনের জন্য ২০০ টাকা আলাদা থাকল।",
       "hi": "₹200 आरक्षित रहते हैं।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "After reserving the ₹200, what is the maximum total spending allowed?",
       "bn": "২০০ টাকা আলাদা রাখার পর সর্বোচ্চ কত টাকা খরচ করা যাবে?",
       "hi": "₹200 सुरक्षित रखने के बाद अधिकतम कितना खर्च कर सकते हैं?"
      },
      "options": [
       {
        "en": "₹800",
        "bn": "৮০০ টাকা",
        "hi": "₹800"
       },
       {
        "en": "₹1,000",
        "bn": "১,০০০ টাকা",
        "hi": "₹1,000"
       },
       {
        "en": "₹600",
        "bn": "৬০০ টাকা",
        "hi": "₹600"
       }
      ],
      "resolve": {
       "en": "The spending limit is ₹800.",
       "bn": "সর্বোচ্চ খরচের সীমা ৮০০ টাকা।",
       "hi": "खर्च की सीमा ₹800 है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "What is the maximum amount left for refreshments after paying for chairs and sound?",
       "bn": "চেয়ার ও শব্দযন্ত্রের ভাড়া দেওয়ার পর জলখাবারের জন্য সর্বোচ্চ কত টাকা থাকবে?",
       "hi": "कुर्सियों और ध्वनि उपकरण का किराया देने के बाद जलपान के लिए अधिकतम कितनी राशि बचेगी?"
      },
      "options": [
       {
        "en": "₹{left}",
        "bn": "{left} টাকা",
        "hi": "₹{left}"
       },
       {
        "en": "₹{leftPlus}",
        "bn": "{leftPlus} টাকা",
        "hi": "₹{leftPlus}"
       },
       {
        "en": "₹{leftMinus}",
        "bn": "{leftMinus} টাকা",
        "hi": "₹{leftMinus}"
       }
      ],
      "resolve": {
       "en": "We set aside ₹{left} for refreshments. The reserve is intact.",
       "bn": "জলখাবারের জন্য {left} টাকা বরাদ্দ হলো। জরুরি তহবিল অক্ষত রইল।",
       "hi": "जलपान के लिए ₹{left} रखे जाते हैं। आरक्षित राशि सुरक्षित है।"
      },
      "recall": false
     }
    ]
   },
   {
    "id": "schedule",
    "domain": "time",
    "title": {
     "en": "Build the programme schedule",
     "bn": "অনুষ্ঠানের সময়সূচি তৈরি",
     "hi": "कार्यक्रम की समय-सारणी"
    },
    "goal": {
     "en": "Create a schedule that includes the opening, main performance and closing before 7 pm.",
     "bn": "সন্ধ্যা সাতটার আগে উদ্বোধন, মূল অনুষ্ঠান ও সমাপ্তি রেখে সময়সূচি তৈরি করুন।",
     "hi": "शाम 7 बजे से पहले उद्घाटन, मुख्य प्रस्तुति और समापन की समय-सारणी बनाएँ।"
    },
    "scene": {
     "en": "The hall is available from 5 pm to 7 pm. Opening remarks take 15 minutes, the main performance takes 45 minutes, and the closing conversation takes 20 minutes. {person} says the performer cannot arrive before 5:30 pm.",
     "bn": "বিকেল ৫টা থেকে সন্ধ্যা ৭টা পর্যন্ত হলঘর পাওয়া যাবে। উদ্বোধনে ১৫ মিনিট, মূল অনুষ্ঠানে ৪৫ মিনিট, শেষের আলাপচারিতায় ২০ মিনিট লাগবে। {person} জানালেন, শিল্পী সাড়ে ৫টার আগে আসতে পারবেন না।",
     "hi": "हॉल शाम 5 से 7 बजे तक उपलब्ध है। उद्घाटन में 15 मिनट, मुख्य प्रस्तुति में 45 मिनट और समापन चर्चा में 20 मिनट लगेंगे। {person} के अनुसार कलाकार 5:30 बजे से पहले नहीं पहुँच सकते।"
    },
    "choice": {
     "en": "How would you use the opening interval?",
     "bn": "উদ্বোধনের পর অপেক্ষার সময়টুকু কীভাবে কাটাবেন?",
     "hi": "उद्घाटन के बाद के अंतराल का उपयोग कैसे करेंगे?"
    },
    "choices": [
     {
      "en": "Informal introductions",
      "bn": "পারস্পরিক পরিচয়",
      "hi": "अनौपचारिक परिचय"
     },
     {
      "en": "A quiet welcome break",
      "bn": "স্বাগত জানানোর বিরতি",
      "hi": "स्वागत का शांत अंतराल"
     }
    ],
    "outcomes": [
     {
      "en": "People introduce themselves before the performance.",
      "bn": "মূল অনুষ্ঠানের আগে সকলের পরিচয়পর্ব হলো।",
      "hi": "प्रस्तुति से पहले लोग अपना परिचय देते हैं।"
     },
     {
      "en": "Guests settle in comfortably before the performance.",
      "bn": "মূল অনুষ্ঠান শুরুর আগে অতিথিরা স্বচ্ছন্দে বসে পড়লেন।",
      "hi": "प्रस्तुति से पहले अतिथि आराम से बैठते हैं।"
     }
    ],
    "finish": {
     "en": "The timetable is ready. Now make sure the room works for all guests.",
     "bn": "সময়সূচি তৈরি। এবার সকলের সুবিধামতো ঘরটি সাজাতে হবে।",
     "hi": "समय-सारणी तैयार है। अब सभी अतिथियों के लिए हॉल की व्यवस्था करें।"
    },
    "tasks": [
     {
      "text": {
       "en": "When is the earliest possible start for the main performance?",
       "bn": "মূল অনুষ্ঠান সর্বপ্রথম কখন শুরু হতে পারে?",
       "hi": "मुख्य प्रस्तुति सबसे पहले कब शुरू हो सकती है?"
      },
      "options": [
       {
        "en": "5:30 pm",
        "bn": "বিকেল ৫টা ৩০",
        "hi": "शाम 5:30"
       },
       {
        "en": "5:15 pm",
        "bn": "বিকেল ৫টা ১৫",
        "hi": "शाम 5:15"
       },
       {
        "en": "5:00 pm",
        "bn": "বিকেল ৫টা",
        "hi": "शाम 5:00"
       }
      ],
      "resolve": {
       "en": "We schedule the performance at 5:30 pm.",
       "bn": "মূল অনুষ্ঠান সাড়ে ৫টায় রাখা হলো।",
       "hi": "मुख्य प्रस्तुति 5:30 बजे तय होती है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "If the performance starts at 5:30 pm, when does it end?",
       "bn": "সাড়ে ৫টায় শুরু হলে মূল অনুষ্ঠান কখন শেষ হবে?",
       "hi": "यदि प्रस्तुति 5:30 बजे शुरू हो तो कब समाप्त होगी?"
      },
      "options": [
       {
        "en": "6:15 pm",
        "bn": "সন্ধ্যা ৬টা ১৫",
        "hi": "शाम 6:15"
       },
       {
        "en": "6:00 pm",
        "bn": "সন্ধ্যা ৬টা",
        "hi": "शाम 6:00"
       },
       {
        "en": "6:45 pm",
        "bn": "সন্ধ্যা ৬টা ৪৫",
        "hi": "शाम 6:45"
       }
      ],
      "resolve": {
       "en": "The performance ends at 6:15 pm.",
       "bn": "মূল অনুষ্ঠান সন্ধ্যা ৬টা ১৫ মিনিটে শেষ হবে।",
       "hi": "प्रस्तुति 6:15 बजे समाप्त होती है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "Can the 20-minute closing conversation finish before 7 pm?",
       "bn": "শেষের ২০ মিনিটের আলাপচারিতা কি সন্ধ্যা ৭টার আগে শেষ হবে?",
       "hi": "क्या 20 मिनट की समापन चर्चा शाम 7 बजे से पहले पूरी हो सकती है?"
      },
      "options": [
       {
        "en": "Yes, at 6:35 pm",
        "bn": "হ্যাঁ, ৬টা ৩৫ মিনিটে",
        "hi": "हाँ, 6:35 बजे"
       },
       {
        "en": "No, it ends at 7:05 pm",
        "bn": "না, ৭টা ৫ মিনিটে শেষ হবে",
        "hi": "नहीं, 7:05 बजे समाप्त होगी"
       },
       {
        "en": "Yes, at 6:15 pm",
        "bn": "হ্যাঁ, ৬টা ১৫ মিনিটে",
        "hi": "हाँ, 6:15 बजे"
       }
      ],
      "resolve": {
       "en": "The full programme ends at 6:35 pm.",
       "bn": "সম্পূর্ণ অনুষ্ঠান ৬টা ৩৫ মিনিটে শেষ হবে।",
       "hi": "पूरा कार्यक्रम 6:35 बजे समाप्त होगा।"
      },
      "recall": false
     },
     {
      "type": "sequence",
      "text": {
       "en": "Arrange the programme in the order in which it will take place.",
       "bn": "অনুষ্ঠানের অংশগুলি যে ক্রমে হবে, সেই ক্রমে সাজান।",
       "hi": "कार्यक्रम के हिस्सों को होने के क्रम में लगाएँ।"
      },
      "options": [
       {
        "en": "Opening remarks",
        "bn": "উদ্বোধনী বক্তব্য",
        "hi": "उद्घाटन वक्तव्य"
       },
       {
        "en": "Main performance",
        "bn": "মূল অনুষ্ঠান",
        "hi": "मुख्य प्रस्तुति"
       },
       {
        "en": "Closing conversation",
        "bn": "শেষের আলাপচারিতা",
        "hi": "समापन चर्चा"
       }
      ],
      "resolve": {
       "en": "The programme now has a complete running order.",
       "bn": "অনুষ্ঠানের সম্পূর্ণ ক্রম তৈরি হলো।",
       "hi": "कार्यक्रम का पूरा क्रम तैयार है।"
      },
      "recall": false
     }
    ],
    "branches": [
     {
      "fromChapter": 0,
      "texts": [
       {
        "en": "The poetry readers are expecting a confirmed time for their readings.",
        "bn": "কবিতা পাঠের সময়টি নিশ্চিত হওয়ার অপেক্ষায় আছেন আবৃত্তিকাররা।",
        "hi": "कविता पाठ करने वाले अपनी प्रस्तुति के तय समय की प्रतीक्षा कर रहे हैं।"
       },
       {
        "en": "The musicians are waiting for their confirmed performance time.",
        "bn": "গানের শিল্পীরা অনুষ্ঠানের সময়টি নিশ্চিত হওয়ার অপেক্ষায় আছেন।",
        "hi": "संगीतकार प्रस्तुति के तय समय की प्रतीक्षा कर रहे हैं।"
       }
      ]
     }
    ]
   },
   {
    "id": "access",
    "domain": "switch",
    "title": {
     "en": "The final change of plan",
     "bn": "শেষ মুহূর্তের পরিকল্পনা বদল",
     "hi": "अंतिम समय का बदलाव"
    },
    "goal": {
     "en": "Keep the budget and timetable intact while accommodating a guest who uses a wheelchair.",
     "bn": "হুইলচেয়ার ব্যবহারকারী অতিথির সুবিধা করে দিন, বাজেট ও সময়সূচি অক্ষত রেখে।",
     "hi": "व्हीलचेयर का उपयोग करने वाले अतिथि के लिए बजट और समय-सारणी बनाए रखते हुए व्यवस्था करें।"
    },
    "scene": {
     "en": "A guest uses a wheelchair. The main entrance has steps; a side entrance has a ramp. The hall has space beside the first row. A nearby hall has a ramp but costs ₹300 extra. The existing sound equipment works.",
     "bn": "একজন অতিথি হুইলচেয়ার ব্যবহার করেন। প্রধান প্রবেশপথে সিঁড়ি আছে, পাশের প্রবেশপথে ঢালু পথ রয়েছে। হলঘরের প্রথম সারির পাশে জায়গা আছে। কাছের আরেকটি হলঘরে ঢালু পথ আছে, কিন্তু ভাড়া ৩০০ টাকা বেশি। আগের শব্দযন্ত্রটি ঠিকমতো চলছে।",
     "hi": "एक अतिथि व्हीलचेयर का उपयोग करते हैं। मुख्य प्रवेश पर सीढ़ियाँ हैं, बगल के प्रवेश पर रैंप है। हॉल में पहली पंक्ति के पास जगह है। पास के दूसरे हॉल में रैंप है, लेकिन ₹300 अतिरिक्त लगेंगे। मौजूदा ध्वनि उपकरण काम कर रहे हैं।"
    },
    "choice": {
     "en": "How would you welcome the audience?",
     "bn": "দর্শকদের কীভাবে স্বাগত জানাতে চান?",
     "hi": "दर्शकों का स्वागत कैसे करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "A brief personal greeting",
      "bn": "সংক্ষিপ্ত আন্তরিক শুভেচ্ছা",
      "hi": "एक छोटा आत्मीय अभिवादन"
     },
     {
      "en": "A printed programme",
      "bn": "ছাপানো অনুষ্ঠানসূচি",
      "hi": "छपा कार्यक्रम"
     }
    ],
    "outcomes": [
     {
      "en": "You greet guests as they arrive.",
      "bn": "অতিথিরা আসতেই আপনি শুভেচ্ছা জানালেন।",
      "hi": "आप आते हुए अतिथियों का स्वागत करते हैं।"
     },
     {
      "en": "You place the programme at the entrance.",
      "bn": "প্রবেশপথে অনুষ্ঠানসূচি রাখা হলো।",
      "hi": "आप प्रवेश पर कार्यक्रम रखते हैं।"
     }
    ],
    "finish": {
     "en": "The cultural evening is ready: the budget is protected, the schedule works and everyone can enter comfortably.",
     "bn": "সাংস্কৃতিক সন্ধ্যার আয়োজন সম্পূর্ণ: বাজেট অক্ষত, সময়সূচি ঠিক এবং সকলের প্রবেশের সুবিধা রয়েছে।",
     "hi": "सांस्कृतिक संध्या तैयार है: बजट सुरक्षित है, समय-सारणी ठीक है और सभी आराम से प्रवेश कर सकते हैं।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which plan accommodates the guest without extra hall costs?",
       "bn": "বাড়তি হলভাড়া ছাড়াই অতিথির সুবিধা কীভাবে করা যাবে?",
       "hi": "अतिरिक्त हॉल किराये के बिना अतिथि के लिए कौन-सी व्यवस्था उचित है?"
      },
      "options": [
       {
        "en": "Use the side entrance and first-row space",
        "bn": "পাশের প্রবেশপথ ও প্রথম সারির পাশের জায়গা ব্যবহার",
        "hi": "बगल का प्रवेश और पहली पंक्ति के पास की जगह"
       },
       {
        "en": "Rent the other hall",
        "bn": "অন্য হলঘর ভাড়া নেওয়া",
        "hi": "दूसरा हॉल किराये पर लें"
       },
       {
        "en": "Use only the main entrance",
        "bn": "শুধু প্রধান প্রবেশপথ ব্যবহার",
        "hi": "केवल मुख्य प्रवेश का उपयोग करें"
       }
      ],
      "resolve": {
       "en": "The side ramp and first-row space are available.",
       "bn": "পাশের ঢালু পথ ও প্রথম সারির পাশের জায়গাটি ব্যবহার করা যাবে।",
       "hi": "बगल का रैंप और पहली पंक्ति के पास की जगह उपलब्ध हैं।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "Which expense was reserved for unexpected needs?",
       "bn": "হঠাৎ প্রয়োজনের জন্য কত টাকা আলাদা রাখা হয়েছিল?",
       "hi": "अप्रत्याशित ज़रूरतों के लिए कितनी राशि रखी गई थी?"
      },
      "options": [
       {
        "en": "₹200",
        "bn": "২০০ টাকা",
        "hi": "₹200"
       },
       {
        "en": "₹300",
        "bn": "৩০০ টাকা",
        "hi": "₹300"
       },
       {
        "en": "₹800",
        "bn": "৮০০ টাকা",
        "hi": "₹800"
       }
      ],
      "resolve": {
       "en": "The ₹200 reserve remains untouched.",
       "bn": "২০০ টাকার জরুরি তহবিল অক্ষত রইল।",
       "hi": "₹200 की आरक्षित राशि सुरक्षित रहती है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "The sound equipment works. What is the sensible next step?",
       "bn": "শব্দযন্ত্রটি ঠিকমতো চলছে। এরপর কী করা যুক্তিযুক্ত?",
       "hi": "ध्वनि उपकरण काम कर रहे हैं। अगला उचित कदम क्या है?"
      },
      "options": [
       {
        "en": "Keep it and check the accessible seating",
        "bn": "সেটি রেখে সকলের বসার সুবিধা যাচাই করা",
        "hi": "उसे रखें और सुलभ बैठने की व्यवस्था जाँचें"
       },
       {
        "en": "Replace it using the reserve",
        "bn": "জরুরি তহবিল দিয়ে সেটি বদলানো",
        "hi": "आरक्षित राशि से उसे बदलें"
       },
       {
        "en": "Delay the programme to rent another",
        "bn": "অন্যটি ভাড়া নিতে অনুষ্ঠান পিছিয়ে দেওয়া",
        "hi": "दूसरा उपकरण लेने के लिए कार्यक्रम टालें"
       }
      ],
      "resolve": {
       "en": "The existing equipment is retained and seating checked.",
       "bn": "আগের শব্দযন্ত্রটি রাখা হলো এবং বসার ব্যবস্থা দেখে নেওয়া হলো।",
       "hi": "मौजूदा उपकरण रखे जाते हैं और बैठने की व्यवस्था जाँची जाती है।"
      },
      "recall": false
     }
    ]
   }
  ]
 },
 {
  "id": "journey",
  "tier": "hard",
  "icon": "🚆",
  "title": {
   "en": "A journey to a reunion",
   "bn": "পুনর্মিলনের উদ্দেশে যাত্রা",
   "hi": "पुनर्मिलन की यात्रा"
  },
  "goal": {
   "en": "Plan a fictional reunion journey, reach the venue before 11:30 am and stay within a ₹600 budget.",
   "bn": "পুনর্মিলনের জন্য একটি কাল্পনিক যাত্রার পরিকল্পনা করুন, সকাল ১১টা ৩০ মিনিটের আগে পৌঁছন এবং ৬০০ টাকার বাজেট বজায় রাখুন।",
   "hi": "पुनर्मिलन की एक काल्पनिक यात्रा की योजना बनाएँ, सुबह 11:30 से पहले पहुँचें और ₹600 के बजट में रहें।"
  },
  "chapters": [
   {
    "id": "tickets",
    "domain": "route",
    "title": {
     "en": "Choose the journey",
     "bn": "যাত্রার পথ বেছে নেওয়া",
     "hi": "यात्रा का विकल्प चुनना"
    },
    "goal": {
     "en": "Choose a service that arrives with enough time for a transfer and fits the budget.",
     "bn": "যান বদলের যথেষ্ট সময় রেখে বাজেটের মধ্যে পৌঁছনোর পথ বেছে নিন।",
     "hi": "बजट में ऐसा विकल्प चुनें जिसमें आगे के सफ़र के लिए पर्याप्त समय मिले।"
    },
    "scene": {
     "en": "A fictional reunion begins at 11:30 am. From the station, the venue is 30 minutes away and costs ₹100. You have ₹600 in total, including ₹100 for contingencies. Train A arrives at 10:30 and costs ₹350; train B arrives at 11:15 and costs ₹250; train C arrives at 10:00 and costs ₹500. {person} will meet you at the venue.",
     "bn": "কাল্পনিক পুনর্মিলন শুরু হবে সকাল ১১টা ৩০ মিনিটে। স্টেশন থেকে অনুষ্ঠানস্থলে যেতে ৩০ মিনিট লাগে, ভাড়া ১০০ টাকা। মোট ৬০০ টাকার মধ্যে ১০০ টাকা জরুরি প্রয়োজনে রাখতে হবে। A ট্রেন পৌঁছয় ১০টা ৩০ মিনিটে, ভাড়া ৩৫০ টাকা; B ট্রেন পৌঁছয় ১১টা ১৫ মিনিটে, ভাড়া ২৫০ টাকা; C ট্রেন পৌঁছয় ১০টায়, ভাড়া ৫০০ টাকা। অনুষ্ঠানস্থলে {person} আপনার সঙ্গে দেখা করবেন।",
     "hi": "काल्पनिक पुनर्मिलन सुबह 11:30 बजे शुरू होगा। स्टेशन से कार्यक्रम स्थल तक 30 मिनट लगते हैं और ₹100 खर्च होते हैं। कुल ₹600 में से ₹100 आकस्मिक ख़र्च के लिए रखने हैं। ट्रेन A 10:30 बजे पहुँचती है, किराया ₹350; ट्रेन B 11:15 बजे, किराया ₹250; ट्रेन C 10:00 बजे, किराया ₹500। कार्यक्रम स्थल पर आपकी मुलाक़ात {person} से होगी।"
    },
    "choice": {
     "en": "What would you like to take for the journey?",
     "bn": "যাত্রায় কী সঙ্গে নিতে চান?",
     "hi": "यात्रा के लिए क्या साथ लेना चाहेंगे?"
    },
    "choices": [
     {
      "en": "A book",
      "bn": "একটি বই",
      "hi": "एक किताब"
     },
     {
      "en": "A small album",
      "bn": "ছোট একটি অ্যালবাম",
      "hi": "एक छोटा एल्बम"
     }
    ],
    "outcomes": [
     {
      "en": "A book goes into your travel bag.",
      "bn": "ব্যাগে একটি বই রাখা হলো।",
      "hi": "यात्रा के बैग में किताब रखी जाती है।"
     },
     {
      "en": "An album goes into your travel bag.",
      "bn": "ব্যাগে একটি অ্যালবাম রাখা হলো।",
      "hi": "यात्रा के बैग में एल्बम रखा जाता है।"
     }
    ],
    "finish": {
     "en": "The travel plan is ready. Next, deal with a change in the timetable.",
     "bn": "যাত্রার পরিকল্পনা তৈরি। এবার সময়সূচির পরিবর্তন সামলাতে হবে।",
     "hi": "यात्रा की योजना तैयार है। अब समय-सारणी में बदलाव सँभालें।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which train meets both the time and budget requirements?",
       "bn": "সময় ও বাজেটের দুটি শর্তই কোন ট্রেন পূরণ করে?",
       "hi": "कौन-सी ट्रेन समय और बजट की दोनों शर्तें पूरी करती है?"
      },
      "options": [
       {
        "en": "Train A",
        "bn": "A ট্রেন",
        "hi": "ट्रेन A"
       },
       {
        "en": "Train B",
        "bn": "B ট্রেন",
        "hi": "ट्रेन B"
       },
       {
        "en": "Train C",
        "bn": "C ট্রেন",
        "hi": "ट्रेन C"
       }
      ],
      "resolve": {
       "en": "Train A meets both conditions.",
       "bn": "A ট্রেন দুটি শর্তই পূরণ করে।",
       "hi": "ट्रेन A दोनों शर्तें पूरी करती है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "When will you reach the venue with train A and the 30-minute transfer?",
       "bn": "A ট্রেন ও পরের ৩০ মিনিটের যাত্রা ধরে অনুষ্ঠানস্থলে কখন পৌঁছবেন?",
       "hi": "ट्रेन A और 30 मिनट के अगले सफ़र के बाद कार्यक्रम स्थल पर कब पहुँचेंगे?"
      },
      "options": [
       {
        "en": "11:00 am",
        "bn": "সকাল ১১টা",
        "hi": "सुबह 11:00"
       },
       {
        "en": "11:30 am",
        "bn": "সকাল ১১টা ৩০",
        "hi": "सुबह 11:30"
       },
       {
        "en": "10:45 am",
        "bn": "সকাল ১০টা ৪৫",
        "hi": "सुबह 10:45"
       }
      ],
      "resolve": {
       "en": "The expected arrival is 11 am.",
       "bn": "সকাল ১১টায় পৌঁছনোর কথা।",
       "hi": "अपेक्षित आगमन सुबह 11 बजे है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "How much remains after paying ₹350, ₹100 and keeping the ₹100 reserve?",
       "bn": "৩৫০ ও ১০০ টাকা খরচ করে এবং ১০০ টাকা আলাদা রাখলে আর কত টাকা থাকবে?",
       "hi": "₹350 और ₹100 चुकाने तथा ₹100 सुरक्षित रखने के बाद कितना बचेगा?"
      },
      "options": [
       {
        "en": "₹50",
        "bn": "৫০ টাকা",
        "hi": "₹50"
       },
       {
        "en": "₹150",
        "bn": "১৫০ টাকা",
        "hi": "₹150"
       },
       {
        "en": "₹100",
        "bn": "১০০ টাকা",
        "hi": "₹100"
       }
      ],
      "resolve": {
       "en": "₹50 remains available beyond the reserve.",
       "bn": "জরুরি তহবিলের বাইরে আরও ৫০ টাকা রইল।",
       "hi": "आरक्षित राशि के अतिरिक्त ₹50 बचते हैं।"
      },
      "recall": false
     }
    ]
   },
   {
    "id": "delay",
    "domain": "detective",
    "title": {
     "en": "A change on the noticeboard",
     "bn": "নোটিস বোর্ডে নতুন খবর",
     "hi": "सूचना पट्ट पर बदलाव"
    },
    "goal": {
     "en": "Replan the transfer using the updated arrival time without exceeding the budget.",
     "bn": "নতুন সময় অনুযায়ী বাজেটের মধ্যে থেকে পরের যাত্রার পরিকল্পনা বদলান।",
     "hi": "नए आगमन समय के अनुसार बजट में आगे का सफ़र फिर तय करें।"
    },
    "scene": {
     "en": "Train A will now arrive at 11:00 am. The usual transfer takes 30 minutes and costs ₹100. An express shared shuttle takes 15 minutes and costs ₹140. Your train fare is already ₹350. You must arrive before 11:30 and keep the ₹100 reserve.",
     "bn": "A ট্রেন এখন সকাল ১১টায় পৌঁছবে। সাধারণ গাড়িতে ৩০ মিনিট লাগে, ভাড়া ১০০ টাকা। দ্রুত শেয়ার গাড়িতে ১৫ মিনিট লাগে, ভাড়া ১৪০ টাকা। ট্রেনের ভাড়া ৩৫০ টাকা। ১১টা ৩০ মিনিটের আগে পৌঁছতে হবে এবং ১০০ টাকা আলাদা রাখতে হবে।",
     "hi": "ट्रेन A अब सुबह 11 बजे पहुँचेगी। सामान्य वाहन में 30 मिनट और ₹100 लगते हैं। तेज़ साझा वाहन में 15 मिनट और ₹140 लगते हैं। ट्रेन का किराया ₹350 है। 11:30 से पहले पहुँचना है और ₹100 सुरक्षित रखने हैं।"
    },
    "choice": {
     "en": "How will you let your friend know about the change?",
     "bn": "সময় বদলের খবর বন্ধুকে কীভাবে জানাবেন?",
     "hi": "समय बदलने की सूचना मित्र को कैसे देंगे?"
    },
    "choices": [
     {
      "en": "Send a message",
      "bn": "বার্তা পাঠিয়ে",
      "hi": "संदेश भेजकर"
     },
     {
      "en": "Make a short call",
      "bn": "একবার ফোন করে",
      "hi": "छोटा फ़ोन कॉल करके"
     }
    ],
    "outcomes": [
     {
      "en": "A message is prepared for your friend.",
      "bn": "বন্ধুর জন্য বার্তা তৈরি হলো।",
      "hi": "मित्र के लिए संदेश तैयार होता है।"
     },
     {
      "en": "You prepare to call your friend.",
      "bn": "বন্ধুকে ফোন করার প্রস্তুতি নিলেন।",
      "hi": "आप मित्र को फ़ोन करने की तैयारी करते हैं।"
     }
    ],
    "finish": {
     "en": "The revised transfer is arranged. The final stage is finding the meeting point.",
     "bn": "পরের যাত্রার নতুন ব্যবস্থা হলো। এবার দেখা করার জায়গায় পৌঁছতে হবে।",
     "hi": "आगे के सफ़र की नई व्यवस्था हो गई। अब मिलने की जगह पहुँचें।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which transfer meets the new deadline and budget?",
       "bn": "নতুন সময় ও বাজেটের শর্ত কোন গাড়িটি পূরণ করে?",
       "hi": "कौन-सा वाहन नई समय-सीमा और बजट की शर्तें पूरी करता है?"
      },
      "options": [
       {
        "en": "Express shared shuttle",
        "bn": "দ্রুত শেয়ার গাড়ি",
        "hi": "तेज़ साझा वाहन"
       },
       {
        "en": "Usual transfer",
        "bn": "সাধারণ গাড়ি",
        "hi": "सामान्य वाहन"
       },
       {
        "en": "Wait at the station",
        "bn": "স্টেশনে অপেক্ষা",
        "hi": "स्टेशन पर इंतज़ार"
       }
      ],
      "resolve": {
       "en": "The express shuttle reaches the venue at 11:15 am.",
       "bn": "দ্রুত শেয়ার গাড়িটি সকাল ১১টা ১৫ মিনিটে পৌঁছবে।",
       "hi": "तेज़ साझा वाहन 11:15 बजे पहुँचता है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "What total will be spent on train and shuttle?",
       "bn": "ট্রেন ও শেয়ার গাড়ি মিলিয়ে মোট কত টাকা খরচ হবে?",
       "hi": "ट्रेन और साझा वाहन पर कुल कितना खर्च होगा?"
      },
      "options": [
       {
        "en": "₹490",
        "bn": "৪৯০ টাকা",
        "hi": "₹490"
       },
       {
        "en": "₹450",
        "bn": "৪৫০ টাকা",
        "hi": "₹450"
       },
       {
        "en": "₹590",
        "bn": "৫৯০ টাকা",
        "hi": "₹590"
       }
      ],
      "resolve": {
       "en": "The travel cost is ₹490.",
       "bn": "যাতায়াতের খরচ ৪৯০ টাকা।",
       "hi": "यात्रा का खर्च ₹490 है।"
      },
      "recall": false
     },
     {
      "text": {
       "en": "How much remains after the ₹100 reserve is protected?",
       "bn": "১০০ টাকার জরুরি তহবিল অক্ষত রাখলে আর কত টাকা বাঁচবে?",
       "hi": "₹100 सुरक्षित रखने के बाद कितना बचेगा?"
      },
      "options": [
       {
        "en": "₹10",
        "bn": "১০ টাকা",
        "hi": "₹10"
       },
       {
        "en": "₹110",
        "bn": "১১০ টাকা",
        "hi": "₹110"
       },
       {
        "en": "₹50",
        "bn": "৫০ টাকা",
        "hi": "₹50"
       }
      ],
      "resolve": {
       "en": "₹10 remains beyond the protected reserve.",
       "bn": "জরুরি তহবিলের বাইরে ১০ টাকা রইল।",
       "hi": "आरक्षित राशि के अतिरिक्त ₹10 बचते हैं।"
      },
      "recall": false
     }
    ]
   },
   {
    "id": "arrival",
    "domain": "dual",
    "title": {
     "en": "Find the reunion entrance",
     "bn": "পুনর্মিলনের প্রবেশপথ খুঁজে নেওয়া",
     "hi": "पुनर्मिलन का प्रवेश ढूँढ़ना"
    },
    "goal": {
     "en": "Find the agreed meeting point, keep the reserve and arrive on time.",
     "bn": "ঠিক করা দেখা করার জায়গায় পৌঁছন, জরুরি তহবিল অক্ষত রাখুন এবং সময়মতো হাজির হন।",
     "hi": "तय स्थान पर पहुँचें, आरक्षित राशि सुरक्षित रखें और समय पर आएँ।"
    },
    "scene": {
     "en": "It is 11:15 am. A sign says that Gate 1 leads to a private meeting; Gate 2 leads to the reunion registration desk. The reunion organiser’s message says to meet beside the registration desk. A helper is available at Gate 2.",
     "bn": "সকাল ১১টা ১৫ মিনিট। একটি নির্দেশিকায় লেখা: ১ নম্বর গেট দিয়ে একটি ব্যক্তিগত সভায় যেতে হয়; ২ নম্বর গেট দিয়ে পুনর্মিলনের নিবন্ধন টেবিলে যাওয়া যায়। আয়োজকের বার্তায় বলা হয়েছে, নিবন্ধন টেবিলের পাশে দেখা করতে। ২ নম্বর গেটে একজন সহায়ক রয়েছেন।",
     "hi": "सुबह 11:15 बजे हैं। सूचना के अनुसार द्वार 1 निजी बैठक की ओर जाता है; द्वार 2 पुनर्मिलन के पंजीकरण डेस्क की ओर। आयोजक का संदेश है कि पंजीकरण डेस्क के पास मिलें। द्वार 2 पर एक सहायक उपलब्ध है।"
    },
    "choice": {
     "en": "How would you like to greet the group?",
     "bn": "সকলকে কীভাবে অভিবাদন জানাতে চান?",
     "hi": "समूह का अभिवादन कैसे करना चाहेंगे?"
    },
    "choices": [
     {
      "en": "Greet people individually",
      "bn": "সকলকে আলাদা করে শুভেচ্ছা জানিয়ে",
      "hi": "सभी का अलग-अलग अभिवादन करके"
     },
     {
      "en": "Greet everyone together",
      "bn": "একসঙ্গে সকলকে শুভেচ্ছা জানিয়ে",
      "hi": "सभी का एक साथ अभिवादन करके"
     }
    ],
    "outcomes": [
     {
      "en": "You plan individual greetings.",
      "bn": "আলাদা করে সকলের সঙ্গে কথা বলার কথা ভাবলেন।",
      "hi": "आप अलग-अलग अभिवादन की योजना बनाते हैं।"
     },
     {
      "en": "You prepare a warm greeting for the group.",
      "bn": "সকলকে একসঙ্গে আন্তরিক শুভেচ্ছা জানানোর কথা ভাবলেন।",
      "hi": "आप समूह के लिए आत्मीय अभिवादन तैयार करते हैं।"
     }
    ],
    "finish": {
     "en": "You reach the reunion before it starts, with the reserve intact. The journey has achieved its purpose.",
     "bn": "পুনর্মিলন শুরুর আগেই পৌঁছে গেলেন, জরুরি তহবিলও অক্ষত। যাত্রার উদ্দেশ্য সফল হলো।",
     "hi": "आप कार्यक्रम शुरू होने से पहले पहुँचते हैं और आरक्षित राशि सुरक्षित है। यात्रा का उद्देश्य पूरा होता है।"
    },
    "tasks": [
     {
      "text": {
       "en": "Which entrance leads to the agreed meeting point?",
       "bn": "ঠিক করা দেখা করার জায়গায় কোন গেট দিয়ে পৌঁছনো যাবে?",
       "hi": "तय मुलाक़ात की जगह कौन-से द्वार से पहुँचा जा सकता है?"
      },
      "options": [
       {
        "en": "Gate 2",
        "bn": "২ নম্বর গেট",
        "hi": "द्वार 2"
       },
       {
        "en": "Gate 1",
        "bn": "১ নম্বর গেট",
        "hi": "द्वार 1"
       },
       {
        "en": "Return to the station",
        "bn": "স্টেশনে ফিরে যাওয়া",
        "hi": "स्टेशन लौटें"
       }
      ],
      "resolve": {
       "en": "Gate 2 leads to the registration desk.",
       "bn": "২ নম্বর গেট দিয়ে নিবন্ধন টেবিলে পৌঁছনো যায়।",
       "hi": "द्वार 2 पंजीकरण डेस्क की ओर जाता है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "Who was going to meet you at the venue?",
       "bn": "অনুষ্ঠানস্থলে কার সঙ্গে দেখা করার কথা ছিল?",
       "hi": "कार्यक्रम स्थल पर किससे मिलने की बात थी?"
      },
      "options": [
       {
        "en": "{person}",
        "bn": "{person}",
        "hi": "{person}"
       },
       {
        "en": "{otherPerson}",
        "bn": "{otherPerson}",
        "hi": "{otherPerson}"
       },
       {
        "en": "The train conductor",
        "bn": "ট্রেনের টিকিট পরীক্ষক",
        "hi": "ट्रेन का टिकट निरीक्षक"
       }
      ],
      "resolve": {
       "en": "You meet {person} beside the registration desk.",
       "bn": "নিবন্ধন টেবিলের পাশে {person} আপনার সঙ্গে দেখা করলেন।",
       "hi": "पंजीकरण डेस्क के पास आपकी मुलाक़ात {person} से होती है।"
      },
      "recall": true
     },
     {
      "text": {
       "en": "How much time is available before the programme starts at 11:30?",
       "bn": "১১টা ৩০ মিনিটে অনুষ্ঠান শুরুর আগে কত সময় আছে?",
       "hi": "11:30 बजे कार्यक्रम शुरू होने से पहले कितना समय है?"
      },
      "options": [
       {
        "en": "15 minutes",
        "bn": "১৫ মিনিট",
        "hi": "15 मिनट"
       },
       {
        "en": "30 minutes",
        "bn": "৩০ মিনিট",
        "hi": "30 मिनट"
       },
       {
        "en": "5 minutes",
        "bn": "৫ মিনিট",
        "hi": "5 मिनट"
       }
      ],
      "resolve": {
       "en": "There are 15 minutes to settle in.",
       "bn": "বসে নেওয়ার জন্য ১৫ মিনিট সময় আছে।",
       "hi": "आराम से बैठने के लिए 15 मिनट हैं।"
      },
      "recall": false
     },
     {
      "type": "sequence",
      "text": {
       "en": "Arrange the three stages of your journey in the order you followed.",
       "bn": "যাত্রার তিনটি ধাপ যে ক্রমে ঘটেছে, সেই ক্রমে সাজান।",
       "hi": "यात्रा के तीन चरणों को उसी क्रम में लगाएँ जिस क्रम में वे हुए।"
      },
      "options": [
       {
        "en": "Train A",
        "bn": "A ট্রেন",
        "hi": "ट्रेन A"
       },
       {
        "en": "Express shared shuttle",
        "bn": "দ্রুত শেয়ার গাড়ি",
        "hi": "तेज़ साझा वाहन"
       },
       {
        "en": "Registration at Gate 2",
        "bn": "২ নম্বর গেটে নিবন্ধন",
        "hi": "द्वार 2 पर पंजीकरण"
       }
      ],
      "resolve": {
       "en": "Your travel plan is complete, from train to reunion entrance.",
       "bn": "ট্রেনে ওঠা থেকে পুনর্মিলনের প্রবেশপথ পর্যন্ত যাত্রার পরিকল্পনা সম্পূর্ণ হলো।",
       "hi": "ट्रेन से पुनर्मिलन के प्रवेश तक यात्रा की योजना पूरी है।"
      },
      "recall": true,
      "origin": 0
     }
    ],
    "branches": [
     {
      "fromChapter": 0,
      "texts": [
       {
        "en": "You still have the book you packed for the journey.",
        "bn": "যাত্রার জন্য সঙ্গে নেওয়া বইটি এখনও আপনার কাছে আছে।",
        "hi": "यात्रा के लिए रखी किताब अब भी आपके पास है।"
       },
       {
        "en": "You still have the album you packed to share at the reunion.",
        "bn": "পুনর্মিলনে দেখানোর জন্য সঙ্গে নেওয়া অ্যালবামটি এখনও আপনার কাছে আছে।",
        "hi": "पुनर्मिलन में दिखाने के लिए रखा एल्बम अब भी आपके पास है।"
       }
      ]
     }
    ]
   }
  ]
 }
];
if(typeof module!=="undefined")module.exports=JOURNEYS;
