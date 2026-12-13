// @/data/products.js
export const products = [
    {
        id: 1,
        name: "অর্গানিক খাঁটি ঘি",
        category: "ঘি",
        image: "/productsImages/ghee.webp",
        description: "খাঁটি দুধ থেকে তৈরি, সম্পূর্ণ ভেজালমুক্ত। স্বাদ ও স্বাস্থ্য একসাথে।",
        detailedDescription: "আমাদের অর্গানিক খাঁটি ঘি সম্পূর্ণ প্রাকৃতিক পদ্ধতিতে তৈরি। এটি খাঁটি গরুর দুধ থেকে তৈরি করা হয় এবং কোনো রাসায়নিক বা সংরক্ষক পদার্থ নেই। এই ঘি রান্নায় ব্যবহার করলে খাবারের স্বাদ বেড়ে যায় এবং স্বাস্থ্যের জন্যও উপকারী।",
        benefits: [
            "হজমশক্তি বৃদ্ধি করে",
            "হাড় ও দাঁত শক্তিশালী করে",
            "ত্বকের জন্য উপকারী",
            "শক্তি বৃদ্ধি করে",
            "মস্তিষ্কের স্বাস্থ্য উন্নত করে"
        ],
        ingredients: "খাঁটি গরুর দুধ",
        origin: "বাংলাদেশের গ্রামীণ এলাকা",
        storage: "ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন",
        shelfLife: "২ বছর",
        nutritionalInfo: {
            calories: "900 kcal/100g",
            fat: "99.5g",
            protein: "0.5g",
            carbs: "0g"
        },
        priceRange: {
            min: 800,
            max: 2800
        },
        weightOptions: ["500 গ্রাম", "1 কেজি", "2 কেজি"],
        rating: 5,
        reviews: 12,
        status: "available",
        inStock: true,
        featured: true
    },
    {
        id: 2,
        name: "নদীর তাজা ইলিশ",
        category: "মাছ",
        image: "/productsImages/elish.webp",
        description: "সরাসরি নদী থেকে আহরণ করা ইলিশ, প্রি-অর্ডার সুবিধা।",
        detailedDescription: "আমরা সরাসরি নদী থেকে তাজা ইলিশ সংগ্রহ করি। প্রতিটি ইলিশ সতর্কতার সাথে নির্বাচন করা হয় এবং ফ্রেশ অবস্থায় আপনার কাছে পৌঁছে দেওয়া হয়। প্রি-অর্ডার সুবিধার মাধ্যমে আপনি নিশ্চিত হতে পারেন যে আপনি সবচেয়ে তাজা ইলিশ পাচ্ছেন।",
        benefits: [
            "ওমেগা-৩ ফ্যাটি অ্যাসিড সমৃদ্ধ",
            "প্রোটিনের উৎকৃষ্ট উৎস",
            "হৃদরোগের জন্য উপকারী",
            "মস্তিষ্কের বিকাশে সহায়ক",
            "ভিটামিন ডি সমৃদ্ধ"
        ],
        ingredients: "তাজা ইলিশ মাছ",
        origin: "বাংলাদেশের নদী",
        storage: "রেফ্রিজারেটরে সংরক্ষণ করুন",
        shelfLife: "২-৩ দিন (রেফ্রিজারেটরে)",
        nutritionalInfo: {
            calories: "180 kcal/100g",
            fat: "12g",
            protein: "18g",
            carbs: "0g"
        },
        priceRange: {
            min: 1200,
            max: 4200
        },
        weightOptions: ["500 গ্রাম", "1 কেজি", "2 কেজি"],
        rating: 5,
        reviews: 30,
        status: "available",
        inStock: true,
        featured: true,
        preOrder: true
    },
    {
        id: 3,
        name: "প্রাকৃতিক সরিষার তেল",
        category: "তেল",
        image: "/productsImages/oil.webp",
        description: "শুধু খাঁটি ও স্বাস্থ্যকর সরিষার তেল।",
        detailedDescription: "আমাদের সরিষার তেল ঘানি ভাঙা পদ্ধতিতে তৈরি করা হয়, যা প্রাচীনতম এবং সবচেয়ে স্বাস্থ্যকর পদ্ধতি। কোনো রাসায়নিক প্রক্রিয়াজাতকরণ নেই, সম্পূর্ণ প্রাকৃতিক। এই তেল রান্নায় ব্যবহার করলে খাবারের স্বাদ ও গন্ধ বেড়ে যায়।",
        benefits: [
            "হৃদরোগের জন্য উপকারী",
            "কোলেস্টেরল নিয়ন্ত্রণ করে",
            "ত্বকের জন্য ভালো",
            "হজমে সহায়ক",
            "প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট"
        ],
        ingredients: "খাঁটি সরিষা",
        origin: "বাংলাদেশের গ্রামীণ এলাকা",
        storage: "ঠান্ডা ও অন্ধকার স্থানে সংরক্ষণ করুন",
        shelfLife: "১ বছর",
        nutritionalInfo: {
            calories: "884 kcal/100ml",
            fat: "100g",
            protein: "0g",
            carbs: "0g"
        },
        priceRange: {
            min: 300,
            max: 1000
        },
        weightOptions: ["500 মিলি", "1 লিটার", "2 লিটার"],
        rating: 4.3,
        reviews: 15,
        status: "available",
        inStock: true,
        featured: false
    },
    {
        id: 4,
        name: "কালোজিরা ফুলের মধু",
        category: "মধু",
        image: "/productsImages/kalojira.webp",
        description: "বিশুদ্ধ কালোজিরা ফুলের মধু, রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি ও স্বাস্থ্যের জন্য উপকারী।",
        detailedDescription: "কালোজিরা ফুল থেকে সংগ্রহ করা এই মধু সম্পূর্ণ প্রাকৃতিক এবং কোনো ভেজাল নেই। এটি রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে এবং বিভিন্ন স্বাস্থ্য সমস্যার জন্য উপকারী। মধুটি সরাসরি মৌমাছির চাক থেকে সংগ্রহ করা হয়।",
        benefits: [
            "রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে",
            "কাশি ও সর্দি নিরাময়ে সহায়ক",
            "হজমশক্তি উন্নত করে",
            "শক্তি বৃদ্ধি করে",
            "অ্যান্টিব্যাকটেরিয়াল গুণসম্পন্ন"
        ],
        ingredients: "কালোজিরা ফুলের মধু",
        origin: "বাংলাদেশের মৌচাক",
        storage: "ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন",
        shelfLife: "অসীম (যদি সঠিকভাবে সংরক্ষণ করা হয়)",
        nutritionalInfo: {
            calories: "304 kcal/100g",
            fat: "0g",
            protein: "0.3g",
            carbs: "82g"
        },
        priceRange: {
            min: 400,
            max: 1400
        },
        weightOptions: ["250 গ্রাম", "500 গ্রাম", "1 কেজি"],
        rating: 4.7,
        reviews: 15,
        status: "available",
        inStock: true,
        featured: true
    },
    {
        id: 5,
        name: "সরিষা ফুলের মধু",
        category: "মধু",
        image: "/productsImages/sorisha.webp",
        description: "প্রাকৃতিক সরিষা ফুলের মধু, সুগন্ধি ও পুষ্টিগুণে সমৃদ্ধ।",
        detailedDescription: "সরিষা ফুল থেকে সংগ্রহ করা এই মধু সুগন্ধি এবং পুষ্টিগুণে সমৃদ্ধ। এটি সম্পূর্ণ প্রাকৃতিক এবং কোনো প্রক্রিয়াজাতকরণ নেই। সরাসরি মৌমাছির চাক থেকে সংগ্রহ করা হয় এবং আপনার কাছে পৌঁছে দেওয়া হয়।",
        benefits: [
            "প্রাকৃতিক এনার্জি বুস্টার",
            "হজমে সহায়ক",
            "ত্বকের জন্য উপকারী",
            "অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ",
            "রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে"
        ],
        ingredients: "সরিষা ফুলের মধু",
        origin: "বাংলাদেশের মৌচাক",
        storage: "ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন",
        shelfLife: "অসীম (যদি সঠিকভাবে সংরক্ষণ করা হয়)",
        nutritionalInfo: {
            calories: "304 kcal/100g",
            fat: "0g",
            protein: "0.3g",
            carbs: "82g"
        },
        priceRange: {
            min: 400,
            max: 1400
        },
        weightOptions: ["250 গ্রাম", "500 গ্রাম", "1 কেজি"],
        rating: 4.5,
        reviews: 18,
        status: "available",
        inStock: true,
        featured: false
    },
    {
        id: 6,
        name: "লিচু ফুলের মধু",
        category: "মধু",
        image: "/productsImages/lichu.webp",
        description: "লিচু ফুল থেকে সংগ্রহ করা বিশুদ্ধ মধু, মিষ্টি ও সুস্বাদু স্বাদের জন্য জনপ্রিয়।",
        detailedDescription: "লিচু ফুল থেকে সংগ্রহ করা এই মধু মিষ্টি ও সুস্বাদু স্বাদের জন্য জনপ্রিয়। এটি সম্পূর্ণ প্রাকৃতিক এবং সরাসরি মৌমাছির চাক থেকে সংগ্রহ করা হয়। কোনো ভেজাল বা প্রক্রিয়াজাতকরণ নেই।",
        benefits: [
            "প্রাকৃতিক মিষ্টি",
            "শক্তি বৃদ্ধি করে",
            "হজমে সহায়ক",
            "ত্বকের জন্য ভালো",
            "অ্যান্টিব্যাকটেরিয়াল গুণসম্পন্ন"
        ],
        ingredients: "লিচু ফুলের মধু",
        origin: "বাংলাদেশের মৌচাক",
        storage: "ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন",
        shelfLife: "অসীম (যদি সঠিকভাবে সংরক্ষণ করা হয়)",
        nutritionalInfo: {
            calories: "304 kcal/100g",
            fat: "0g",
            protein: "0.3g",
            carbs: "82g"
        },
        priceRange: {
            min: 400,
            max: 1400
        },
        weightOptions: ["250 গ্রাম", "500 গ্রাম", "1 কেজি"],
        rating: 4.8,
        reviews: 22,
        status: "available",
        inStock: true,
        featured: true
    },
    {
        id: 7,
        name: "প্রাকৃতিক সূর্যমুখী তেল",
        category: "তেল",
        image: "/oil.png",
        description: "শুধু খাঁটি ও স্বাস্থ্যকর সূর্যমুখী তেল।",
        detailedDescription: "প্রাকৃতিক সূর্যমুখী বীজ থেকে তৈরি এই তেল সম্পূর্ণ প্রাকৃতিক পদ্ধতিতে তৈরি করা হয়। এটি রান্নার জন্য স্বাস্থ্যকর বিকল্প এবং হৃদরোগের জন্য উপকারী।",
        benefits: [
            "হৃদরোগের জন্য উপকারী",
            "ভিটামিন ই সমৃদ্ধ",
            "ত্বকের জন্য ভালো",
            "কোলেস্টেরল নিয়ন্ত্রণ করে",
            "প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট"
        ],
        ingredients: "সূর্যমুখী বীজ",
        origin: "বাংলাদেশের গ্রামীণ এলাকা",
        storage: "ঠান্ডা ও অন্ধকার স্থানে সংরক্ষণ করুন",
        shelfLife: "১ বছর",
        nutritionalInfo: {
            calories: "884 kcal/100ml",
            fat: "100g",
            protein: "0g",
            carbs: "0g"
        },
        priceRange: {
            min: 300,
            max: 1000
        },
        weightOptions: ["500 মিলি", "1 লিটার", "2 লিটার"],
        rating: 0,
        reviews: 0,
        status: "upcoming",
        inStock: false,
        featured: false,
        comingSoon: "শীঘ্রই আসছে"
    },
    {
        id: 8,
        name: "গ্রামের দেশি মুরগী",
        category: "মাংস",
        image: "/murgi.png",
        description: "গ্রামের খাঁটি দেশি মুরগী, স্বাদে অসাধারণ।",
        detailedDescription: "আমাদের দেশি মুরগী গ্রামীণ পরিবেশে বেড়ে ওঠে এবং প্রাকৃতিক খাবার খায়। এটি সম্পূর্ণ প্রাকৃতিক এবং কোনো হরমোন বা অ্যান্টিবায়োটিক নেই। স্বাদে অসাধারণ এবং স্বাস্থ্যের জন্য উপকারী।",
        benefits: [
            "প্রোটিনের উৎকৃষ্ট উৎস",
            "কম ফ্যাট",
            "ভিটামিন বি সমৃদ্ধ",
            "আয়রন সমৃদ্ধ",
            "প্রাকৃতিক ও স্বাস্থ্যকর"
        ],
        ingredients: "দেশি মুরগী",
        origin: "বাংলাদেশের গ্রামীণ এলাকা",
        storage: "রেফ্রিজারেটরে সংরক্ষণ করুন",
        shelfLife: "২-৩ দিন (রেফ্রিজারেটরে)",
        nutritionalInfo: {
            calories: "165 kcal/100g",
            fat: "3.6g",
            protein: "31g",
            carbs: "0g"
        },
        priceRange: {
            min: 600,
            max: 2100
        },
        weightOptions: ["500 গ্রাম", "1 কেজি", "2 কেজি"],
        rating: 0,
        reviews: 0,
        status: "upcoming",
        inStock: false,
        featured: false,
        comingSoon: "শীঘ্রই আসছে"
    }
];
