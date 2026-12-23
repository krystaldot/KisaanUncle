
function send_order(product) {
    const num = '919416172794';
    const win = window.open(`https://wa.me/${num}?text=I%20wanted%20to%20order%20product%20${product}`, '_blank');
}
let slideIndex = 0;
let slideIndexDirectors = 0;

window.onload = function () {
    showSlides();
    showDirectors();
};



function showSlides() {
    var slides = document.getElementsByClassName("mySlides");

    var i;
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000); // Change image every 2 seconds
}

function showDirectors() {
    var slides = document.getElementsByClassName("myshowDirectorSlides");
    var i;
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndexDirectors++;
    if (slideIndexDirectors > slides.length) { slideIndexDirectors = 1 }

    slides[slideIndexDirectors - 1].style.display = "block";

    setTimeout(showDirectors, 6000); // Change image every 2 seconds
}
function closeAllModels() {
    const vidmodal = document.getElementById("videoModal");
    const ytvideoFrame = document.getElementById("videoFrame");
    vidmodal.style.display = "none";
    ytvideoFrame.src = "";

    const productModal = document.getElementById("productModal");
    productModal.style.display = "none";

    const faqModal = document.getElementById("productModal");
    faqModal.style.display = "none";
}


document.addEventListener("DOMContentLoaded", function () {

    var blink = document.getElementById('blink');
    setInterval(function () {
        blink.style.opacity = (blink.style.opacity == 0 ? 1 : 0);
    }, 500);

    const videos = [
        "https://www.youtube.com/watch?v=jCwhPkpiIXY",
        "https://www.youtube.com/watch?v=3rkE1a3yOlk"
    ];
    const gallery = document.getElementById("videoGallery");;
    const modal = document.getElementById("videoModal");
    const videoFrame = document.getElementById("videoFrame");
    const closeBtn = document.getElementById("closeVidPopUp");

    // Extract YouTube ID
    function getYoutubeID(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    // Render thumbnails
    videos.forEach(url => {
        const id = getYoutubeID(url);
        if (id) {
            const div = document.createElement("div");
            div.className = "video-thumb";
            div.innerHTML = `<img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="Video Thumbnail">`;
            div.addEventListener("click", () => {
                videoFrame.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
                modal.style.display = "flex";
            });
            gallery.appendChild(div);
        }
    });
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeAllModels();
        }
    });

});
const productsData = [
    {
        image: "images/products/FestiveCombo1.jpg",
        title: "1 LT YELLOW AND BLACK MUSTARD OIL, 1 KG COW GHEE",
        name: "Kisaan Uncle Oil/GHEE",
        size: "1 Ltr/KG Each, Free Disp.",
        discountedPrice: 3735,
        actualPrice: 4150,
        discount: "SAVE 10%",
        badge: "Special Combo",
        badgeColor: "",
        desc: "Kisaan Uncle Rooted in India’s traditions, pure yellow mustard oil, black mustard oil, and cow ghee bring authentic taste, nutrition, and wellness to every kitchen.Yellow Mustard Oil is extracted from select yellow mustard seeds, offering a milder pungency and light aroma.Ideal for cooking, sautéing, and pickling, it adds natural sharpness while supporting heart health with good fats.Black Mustard Oil comes from robust black mustard seeds, known for their strong flavor and intense aroma.Cow Ghee, crafted by slow- cooking cow’s milk butter, delivers golden richness with a nutty aroma.Together, these staples embody purity, tradition, and nourishment—perfect for wholesome living.",
        buyText: "1 LT YELLOW AND BLACK MUSTARD OIL, 1 KG COW GHEE - ₹3735 ",
        highlight: "Natural nutrients",
        groupClass: "ks_group-7",
        folder: 'Combo1'
    },
    {
        image: "images/products/White-Mustard-s.png",
        modalImage: "images/products/White-Mustard.png",
        title: "YELLOW MUSTARD OIL - 1 Ltr",
        name: "YELLOW MUSTARD Oil",
        size: "1 Ltr",
        discountedPrice: 570,
        actualPrice: 600,
        discount: "SAVE 5%",
        badge: "Best Seller",
        badgeColor: "",
        desc: "Kisaan Uncle Yellow Mustard Oil is nature s golden gift, bringing together purity, taste, and health in every drop. Cold-pressed to preserve its natural nutrients, it is rich in Omega-3 and powerful antioxidants that support a healthy lifestyle. Its authentic aroma and flavor make it perfect for everyday cooking, from frying and sautéing to enhancing traditional pickles. A spoonful of Yellow Mustard Oil not only adds a distinctive taste but also brings the essence of India’s culinary heritage to your kitchen. Choose Yellow Mustard Oil – a wholesome choice for both health and flavor.",
        buyText: "YELLOW MUSTARD OIL- 1 Ltr - ₹570 ",
        highlight: "Natural nutrients",
        groupClass: "ks_group-7",
        folder: 'Mustard_Y'
    },
    {
        image: "images/products/Black-Mustard-s.png",
        modalImage: "images/products/Black-Mustard.png",
        title: "BLACK MUSTARD OIL - 1 Ltr",
        name: "BLACK MUSTARD OIL",
        size: "1 Ltr",
        discountedPrice: 475,
        actualPrice: 500,
        discount: "SAVE 5%",
        badge: "Best Seller",
        badgeColor: "",
        desc: "Kisaan Uncle Black Mustard Oil is a powerhouse of tradition and wellness, offering purity, strength, and authentic taste in every drop. Cold-pressed to lock in its natural nutrients, it is enriched with Omega-3, antioxidants, and essential minerals that boost overall health. Its strong aroma and bold flavor make it ideal for everyday cooking, especially for frying, sautéing, and preparing flavorful pickles. A spoonful of Black Mustard Oil not only elevates the taste of your food but also carries forward the essence of India’s rich culinary heritage. Choose Black Mustard Oil – a natural choice for stronger flavor and healthier living.",
        buyText: "BLACK MUSTARD OIL - 1 Ltr - ₹475",
        highlight: "Good for health",
        groupClass: "ks_group-7-copy",
        folder: 'Mustard_B'
    },
    {
        image: "images/products/Cow-Ghee.png",
        modalImage: "images/products/Cow-Ghee.png",
        title: "COW GHEE - 1 KG",
        name: "COW GHEE",
        size: "1 KG",
        discountedPrice: 2850,
        actualPrice: 3000,
        discount: "SAVE 5%",
        badge: "Exclusive Price",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Cow Ghee is the essence of purity and tradition, bringing health, taste, and nourishment to every meal. Made from fresh cow’s milk, it is rich in essential vitamins, good fats, and antioxidants that promote overall wellness. Its golden aroma and rich flavor enhance your cooking, whether used for daily meals, sweets, or rituals. A spoonful of Cow Ghee not only boosts immunity but also connects you to India’s timeless culinary heritage. Choose Cow Ghee – a natural choice for health, flavor, and tradition.",
        buyText: "COW GHEE - 1 KG - ₹2850",
        highlight: "Boosts immunity",
        groupClass: "ks_group-7-copy-2",
        folder: 'CowGhee'
    },
    {
        image: "images/products/Buffalo-Ghee.png",
        modalImage: "images/products/Buffalo-Ghee.png",
        title: "BUFFALO GHEE - 1 KG",
        name: "BUFFALO GHEE",
        size: "1 KG",
        discountedPrice: 1900,
        actualPrice: 2000,
        discount: "SAVE 5%",
        badge: "Best Seller",
        badgeColor: "",
        desc: "Kisaan Uncle Buffalo Ghee is a symbol of strength and richness, crafted from pure buffalo milk for a bold taste and wholesome nutrition. Packed with energy, good fats, and essential nutrients, it supports stamina and a healthy lifestyle. Its dense texture and deep flavor make it perfect for traditional sweets, hearty meals, and festive cooking. Every drop adds richness and nourishment to your food. Choose Buffalo Ghee – for a stronger taste, long-lasting energy, and authentic tradition.",
        buyText: "BUFFALO GHEE - 1 KG - ₹1900",
        highlight: "A symbol of strength",
        groupClass: "ks_group-7-copy-3",
        folder: 'BuffaloGhee'
    },
    {
        image: "images/products/LemonMPickle.png",
        modalImage: "images/products/LemonMPickle.png",
        title: "Lemon Meetha Pickle- 200 Gm",
        name: "Lemon Meetha Pickle",
        size: "200 Gm",
        discountedPrice: 40,
        actualPrice: 50,
        discount: "SAVE 20%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Lemon Meetha Pickle is a delightful blend of tangy lemons and natural sweetness, prepared using a traditional slow-curing method for rich flavor and perfect texture. Made with handpicked lemons, jaggery, and aromatic spices, it offers a balanced mix of sour, sweet, and mildly spiced notes. This pickle supports digestion, enhances meals, and pairs perfectly with everyday Indian dishes like parathas, dal-chawal, khichdi, or curd rice. Free from artificial colors and preservatives, it brings pure homemade goodness to your plate. Enjoy it as a zesty, energizing side that brightens every bite with authentic, nostalgic taste.",
        buyText: "Lemon Meetha Pickle - 200 GM - ₹40",
        highlight: "Digestion, Enhances Meals",
        groupClass: "ks_group-7-copy-3",
        folder: 'LemonM'
    },
    {
        image: "images/products/LemonKPickle.png",
        modalImage: "images/products/LemonKPickle.png",
        title: "Lemon Khatta Pickle- 200 Gm",
        name: "Lemon Khatta Pickle",
        size: "200 Gm",
        discountedPrice: 40,
        actualPrice: 50,
        discount: "SAVE 20%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Lemon Khatta Pickle is a classic, tangy Indian condiment made from sun-cured, handpicked lemons blended with traditional spices and minimal oil. Known for its bold sourness and refreshing zing, this pickle enhances the flavor of any meal—parathas, dal-chawal, curd rice, or khichdi. Its natural acidity supports digestion and adds a lively burst of taste to everyday dishes. Crafted without artificial preservatives or colors, it delivers pure, homemade-style authenticity. Each bite offers a sharp, citrusy punch with aromatic spices that awaken the palate. Perfect for those who love strong, tangy flavors rooted in Indian culinary tradition.",
        buyText: "Lemon Khatta Pickle - 200 GM - ₹40",
        highlight: "Digestion",
        groupClass: "ks_group-7",
        folder: 'LemonK'
    },
    {
        image: "images/products/Jaggery-Powder.png",
        modalImage: "images/products/Jaggery-Powder.png",
        title: "Jaggery-Powder - 1 KG",
        name: "Jaggery-Powder",
        size: "1 KG",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Jaggery Powder is nature’s sweet blessing, a healthier alternative to refined sugar. Made from pure sugarcane, it retains essential minerals like iron and calcium that support better digestion and energy. Its natural sweetness and earthy flavor make it perfect for tea, sweets, and daily cooking. Every spoonful adds health and taste to your meals. Choose Jaggery Powder – a natural sweetener for a healthier and tastier life.",
        buyText: "Jaggery-Powder - 1000 GM - ₹180",
        highlight: "Digestion and Energy",
        groupClass: "ks_group-7-copy",
        folder: 'Gud'
    },
    {
        image: "images/products/Jeera-Gud.png",
        modalImage: "images/products/Jeera-Gud.png",
        title: "JEERA GUD - 750 GM",
        name: "JEERA GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Jeera Gud Candy is a tasty blend of jaggery and cumin, bringing you a digestive delight with every bite. Packed with minerals and natural sweetness, it supports digestion, boosts immunity, and refreshes the taste buds. Its earthy flavor and mild spice make it a perfect post-meal treat. Choose Jeera Gud – a healthy and flavorful candy for everyday wellness.",
        buyText: "JEERA GUD - 750 GM - ₹180",
        highlight: "A digestive delight",
        groupClass: "ks_group-7",
        folder: 'Gud'
    },
    {
        image: "images/products/Ajwain-Gud.png",
        modalImage: "images/products/Ajwain-Gud.png",
        title: "AJWAIN GUD - 750 GM",
        name: "AJWAIN GUD",
        size: "750GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Ajwain Gud Candy is a natural remedy with taste, combining pure jaggery with the goodness of carom seeds. Known for aiding digestion and relieving acidity, Ajwain with jaggery creates a perfect balance of sweetness and health. Its unique flavor makes it a wonderful traditional mouth freshener. Choose Ajwain Gud – a sweet and healthy choice for your family.",
        buyText: "AJWAIN GUD - 750 GM - ₹180",
        highlight: "A natural remedy",
        groupClass: "ks_group-7-copy",
        folder: 'Gud'
    },
    {
        image: "images/products/ALASI-Gud.png",
        modalImage: "images/products/ALASI-Gud.png",
        title: "ALASI GUD - 750 GM",
        name: "ALASI GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Alasi Gud Candy is a powerhouse of nutrition, blending flaxseeds with the richness of jaggery. Loaded with Omega-3, fiber, and natural minerals, it supports heart health, digestion, and overall wellness. Its nutty crunch with sweet jaggery makes it a tasty and healthy snack for all ages. Choose Alasi Gud – a crunchy sweet that’s both delicious and nutritious.",
        buyText: "ALASI GUD - 750 GM - ₹180",
        highlight: "A powerhouse of nutrition",
        groupClass: "ks_group-7-copy-2",
        folder: 'Gud'
    },
    {
        image: "images/products/Gajar-Gud.png",
        modalImage: "images/products/Gajar-Gud.png",
        title: "GAJAR GUD - 750 GM",
        name: "GAJAR GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Gajar Gud Candy is a unique fusion of carrots and jaggery, offering natural sweetness with wholesome nutrition. Packed with Vitamin A, iron, and minerals, it supports better vision, immunity, and overall energy. Its earthy, sweet taste makes it an irresistible and healthy treat for all age groups. Choose Gajar Gud – a delicious way to enjoy health and tradition together.",
        buyText: "GAJAR GUD - 750 GM - ₹180",
        highlight: "A healthy treat",
        groupClass: "ks_group-7-copy-3",
        folder: 'Gud'
    },
    {
        image: "images/products/Moong-Gud.png",
        modalImage: "images/products/Moong-Gud.png",
        title: "MOONGFALI GUD - 750 GM",
        name: "MOONGFALI GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Moongfali Gud Candy is a traditional energy booster, made with crunchy peanuts and pure jaggery. Rich in protein, iron, and good fats, it provides instant energy and strength. Loved by kids and adults alike, this sweet and crunchy delight is perfect for winters, snacks, or festive times. Choose Moongfali Gud – a healthy treat that combines taste and energy.",
        buyText: "MOONGFALI GUD - 750 GM - ₹180",
        highlight: "A traditional energy booster",
        groupClass: "ks_group-7",
        folder: 'Gud'
    },
    {
        image: "images/products/Saunf-Gud.png",
        modalImage: "images/products/Saunf-Gud.png",
        title: "SAUNF GUD - 750 GM",
        name: "SAUNF GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Saunf Gud Candy is a refreshing mix of jaggery and fennel, offering natural sweetness with a cooling effect. Known for aiding digestion and freshening breath, this candy is perfect after meals or as a light snack. Its soothing flavor makes it a favorite for all age groups. Choose Saunf Gud – a sweet and refreshing way to stay healthy.",
        buyText: "SAUNF GUD - 750 GM - ₹180",
        highlight: "Digestion and Freshening breath",
        groupClass: "ks_group-7-copy",
        folder: 'Gud'
    },
    {
        image: "images/products/Saunth-Gud.png",
        modalImage: "images/products/Saunth-Gud.png",
        title: "SAUNTH GUD - 750 GM",
        name: "SAUNTH GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Saunth Gud Candy is a timeless Ayurvedic delight, made with the natural warmth of dry ginger and the sweetness of pure jaggery. Rich in antioxidants and known for boosting immunity, it helps relieve cough, cold, and aids digestion. Its spicy-sweet taste is perfect for winters and adds a touch of health to your daily life. Choose Saunth Gud – a traditional treat for wellness.",
        buyText: "SAUNTH GUD - 750 GM - ₹180",
        highlight: "Boosts immunity",
        groupClass: "ks_group-7-copy-2",
        folder: 'Gud'
    },
    {
        image: "images/products/Coco-Gud.png",
        modalImage: "images/products/Coco-Gud.png",
        title: "COCONUT GUD - 750 GM",
        name: "COCONUT GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Pure coconut jaggery (coconut gud) is a natural, chemical-free sweetener rich in iron, calcium, magnesium and potassium. It provides quick energy, supports digestion, and helps relieve constipation. Its antioxidants boost immunity and promote healthier skin and hair. With a lower glycemic index than refined sugar, it is a slightly healthier alternative, though it should still be consumed in moderation. Coconut gud can also support metabolism and mildly help improve hemoglobin levels due to its iron content. Always choose pure, unadulterated jaggery and store it properly to maintain freshness.",
        buyText: "COCONUT GUD - 750 GM - ₹180",
        highlight: "Improve hemoglobin levels",
        groupClass: "ks_group-7-copy-3",
        folder: 'Gud'
    },
    {
        image: "images/products/TIL-Gud.png",
        modalImage: "images/products/TIL-Gud.png",
        title: "TIL GUD - 750 GM",
        name: "TIL GUD",
        size: "750 GM",
        discountedPrice: 180,
        actualPrice: 200,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Til gud (sesame jaggery) is a nutritious combination of sesame seeds and jaggery, known for generating warmth and energy in the body. It is rich in calcium, iron, healthy fats, and antioxidants, which help strengthen bones, improve digestion, and support heart health. The iron and minerals in jaggery aid in boosting hemoglobin and immunity. Sesame’s healthy fats nourish skin and hair, while its fibre helps regulate digestion. Til gud also provides sustained energy and supports hormonal balance. It is especially beneficial during winter for maintaining body heat. Consume in moderation due to its natural sugar content.",
        buyText: "TIL GUD - 750 GM - ₹180",
        highlight: "Maintaining body heat",
        groupClass: "ks_group-7",
        folder: 'Gud'
    },  
    {
        image: "images/products/TilLaddo.png",
        modalImage: "images/products/TilLaddo.png",
        title: "Til ke Laddoo - 200 Gm",
        name: "Til ke Laddoo",
        size: "200 Gm",
        discountedPrice: 90,
        actualPrice: 100,
        discount: "SAVE 10%",
        badge: "In Stock",
        badgeColor: "color:red",
        desc: "Kisaan Uncle Til ke Laddoo are traditional, wholesome sweets made from premium sesame seeds. These laddoos are handcrafted in small batches to preserve authentic taste, aroma, and nutrition. Rich in calcium, iron, and natural healthy fats, they provide energy, strengthen bones, and support overall wellness. Made without preservatives or refined sugar, they are a perfect guilt-free snack for all ages. Their natural warmth makes them especially beneficial during winters. Enjoy them as a nutritious sweet treat, a festive delight, or a daily energy booster—pure, simple, and rooted in Indian tradition.",
        buyText: "Til ke Laddoo - 200 GM - ₹90",
        highlight: "Strengthen Bones",
        groupClass: "ks_group-7-copy-2",
        folder: 'TilLaddo'
    }
];

function renderProducts(products) {
    // Group products in rows of 4 (like your original HTML)
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';
    for (let i = 0; i < products.length; i += 4) {
        const rowDiv = document.createElement('div');
        rowDiv.className = "ks_row match-height group";
        for (let j = i; j < i + 4 && j < products.length; j++) {
            const p = products[j];
            const productDiv = document.createElement('div');
            productDiv.className = p.groupClass + " group";
            productDiv.innerHTML = `
        <img class="ks_layer-2" src="${p.image}" alt="" max-width="134" height="50%"
            onclick="openProductModal('${p.folder}', '${p.title}', '<strong>Price: ₹${p.discountedPrice}</strong><br/>${p.desc}')" style="cursor: pointer;">
            <div class="ks_row-9 group">
                <span class="ks_text-27">
                    <div class="discount-badge">${p.discount}</div>
                    <h7${p.badgeColor ? ` style="${p.badgeColor}"` : ""}>${p.badge}</h7>
                </br>
                <h4>${p.name}</h4>
                <h4>${p.size}</h4>
            </span>
        </div>
        <div class="ks_row-27 group">
            <div class="ks_col-25">
                <p><b> Price ₹${p.discountedPrice} </b> <span class="strike">₹${p.actualPrice}</span></p>
                <p style="font-size:10px;"> ${p.highlight} </p>
            </div>
            <div class="ks_rectangle-633-holder">
                <a onclick="return send_order('${p.buyText}')" href="#"><img class="ks_text-31" src="images/Buy_now_wa.png" alt="Buy Now" width="115" height="25" title="Buy Now"></a>
            </div>
        </div>
        `;
            rowDiv.appendChild(productDiv);
        }
        container.appendChild(rowDiv);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    renderProducts(productsData);
    eventLoad();

    /* FAQ data extracted from uploaded PDF (English + Hindi translations).
   Each entry: {q_en, a_en, q_hi, a_hi}
*/
    const faqs = [
        {
            q_en: "Why are Kisaan Uncle products more expensive than other brands?",
            a_en: "We do not mass-produce. Each product is made using <strong>traditional methods in small batches</strong> — wooden kolhu for oils, slow churning for A2 ghee, and natural boiling for gud. We never use <strong>chemicals or additives</strong>. Our prices reflect <strong>honest quality, farmer welfare, and purity.</strong>",
            q_hi: "किसान अंकल के उत्पाद अन्य ब्रांडों से महंगे क्यों हैं?",
            a_hi: "हम बड़े पैमाने पर नहीं बनाते। <strong>हर उत्पाद पारंपरिक तरीकों से छोटे बैचों में बनता है </strong>— लकड़ी के कोल्हू से तेल, धीरे-धीरे चीरा गया बिलौना घी और पारंपरिक तरीके से गुड़। हम <strong>रसायन या मिलावट</strong> का उपयोग नहीं करते। हमारी कीमतें <strong>गुणवत्ता, किसानों को उचित भुगतान और शुद्धता</strong> को दर्शाती हैं।"
        },
        {
            q_en: "What makes A2 Cow Ghee different from normal ghee?",
            a_en: "Our A2 Cow Ghee is made only from milk of Indian desi cows that naturally produce the A2 protein (easier to digest, rich in nutrition). It is prepared through <strong>the Bilona method</strong> — curd is churned into butter, then slowly heated to extract golden ghee, preserving aroma and beneficial enzymes.",
            q_hi: "A2 गाय का घी सामान्य घी से कैसे अलग है?",
            a_hi: "हमारा A2 गाय का घी केवल देसी गायों के दूध से बनता है जो प्राकृतिक रूप से A2 प्रोटीन देती हैं (पचाने में आसान और पोषक तत्वों से भरपूर)। यह <strong>बिलौना पद्धति</strong> से बनता है — दही से माखन बनाया जाता है और फिर धीरे-धीरे गरम कर घी निकाला जाता है, जिससे सुगंध और पोषक तत्व सुरक्षित रहते हैं।"
        },
        {
            q_en: "How is Kisaan Uncle Mustard Oil different from refined mustard oil?",
            a_en: "Refined oils are processed at high temperature using chemicals which strip nutrients. Our mustard oil is cold-pressed in a wooden kolhu, keeping temperature low so it retains <strong>allyl isothiocyanate, omega-3 fatty acids, vitamin E and the natural pungent flavor.</strong>",
            q_hi: "किसान अंकल का सरसों का तेल परिष्कृत तेल से कैसे अलग है?",
            a_hi: "परिष्कृत तेल उच्च ताप और रसायनों से प्रक्रिया होकर पोषक तत्व खो देते हैं। हमारा तेल लकड़ी के कोल्हू में ठंडे प्रैस (कोल्ड-प्रेस्ड) करके बनाया जाता है जिससे तापमान कम रहता है और <strong>आवश्यक पोषक तत्व व प्राकृतिक तीखापन</strong> बने रहते हैं।"
        },
        {
            q_en: "What is special about your Gud (Jaggery)?",
            a_en: "Our <strong>Gud is handmade</strong> by slowly boiling sugarcane juice in traditional iron kadhais without chemical bleaches or whiteners. It is dark golden-brown, rich in <strong>iron, minerals and antioxidants</strong>, and provides steady, natural energy compared to refined sugar.",
            q_hi: "आपका गुड़ क्या खास है?",
            a_hi: "हमारा गुड़ पारंपरिक लोहे के कड़ाही में धीमी आंच पर गन्ने के रस को उबालकर बनाया जाता है, बिना किसी रासायनिक ब्लीच या सफेदी के। इसका रंग गहरा सुनहरा-भूरा रहता है और यह <strong>आयरन, खनिज और एंटीऑक्सिडेंट</strong> से भरपूर होता है।"
        },
        {
            q_en: "How is your Shakkar different from white sugar?",
            a_en: "Shakkar is a powdered form of natural jaggery, made by sun-drying and grinding solidified gud. It is <strong>unrefined, chemical-free and nutrient-rich.</strong> Unlike white sugar, it does not cause instant energy spikes and is safer for daily use.",
            q_hi: "आपका शक्कर सफेद चीनी से कैसे अलग है?",
            a_hi: "शक्कर गुड़ का सूखा और पीसा हुआ रूप है — सूर्य में सुखाकर और पीसकर बनाया जाता है। यह बिना परिशोधन के, <strong>रासायनिक-मुक्त और पोषक तत्वों</strong> से भरपूर होता है। यह तेजी से ऊर्जा स्पाइक नहीं देता जैसा चीनी करती है।"
        },
        {
            q_en: "Do your products contain any preservatives?",
            a_en: "No. Every Kisaan Uncle product is <strong>100% natural</strong> — free from preservatives, colors, artificial flavors and chemical stabilizers.",
            q_hi: "क्या आपके उत्पादों में कोई प्रिज़रवेटिव हैं?",
            a_hi: "नहीं। किसान अंकल के सभी उत्पाद 100% प्राकृतिक हैं — इनमें कोई प्रिज़रवेटिव, रंग, कृत्रिम फ्लेवर या रासायनिक स्टेबलाइज़र नहीं होते।"
        },
        {
            q_en: "Why does the taste and color of your oils, ghee, or Gud vary sometimes?",
            a_en: "Because we follow <strong>nature’s rhythm, not factories</strong>. Taste, color and texture may change with season, soil and crop quality — that variation is a proof of <strong>authenticity.</strong>",
            q_hi: "आपके तेल, घी या गुड़ का स्वाद और रंग कभी-कभी क्यों बदलता है?",
            a_hi: "हम उद्योगों की तरह स्थिर दिखने के लिए रसायन नहीं लगाते, बल्कि प्राकृतिक चक्र का पालन करते हैं। मौसम, मिट्टी और फसल की गुणवत्ता के आधार पर स्वाद, रंग और बनावट बदल सकती है — यह ही असलीपन का प्रमाण है।"
        },
        {
            q_en: "What are the health benefits of consuming Kisaan Uncle products?",
            a_en: "<strong>A2 Ghee</strong> – improves digestion, boosts immunity, nourishes brain & joints. <strong>Mustard Oil</strong> – supports heart health, immunity and skin. <strong>Gud & Shakkar</strong> – natural energy, iron-rich, blood purifier. Overall these products promote a chemical-free, nutrient-rich lifestyle.",
            q_hi: "किसान अंकल के उत्पाद खाने के क्या स्वास्थ्य लाभ हैं?",
            a_hi: "A2 घी — पाचन सुधारता है, रोग-प्रतिरोधक क्षमता बढ़ाता है और मस्तिष्क व जोड़ों को पोषण देता है। सरसों का तेल — हृदय स्वास्थ्य, प्रतिरक्षा और त्वचा के लिए उपयोगी। गुड़/शक्कर — प्राकृतिक ऊर्जा, आयरन से समृद्ध और रक्त शोधन में सहायक।"
        },
        {
            q_en: "Are your oils safe for frying and daily cooking?",
            a_en: "Yes. Our wood-pressed oils have a <strong>high smoke point</strong> and are rich in natural antioxidants, making them safe for frying, sautéing and everyday cooking while enhancing taste and aroma.",
            q_hi: "क्या आपके तेल तलने और रोज़ाना पकाने के लिए सुरक्षित हैं?",
            a_hi: "हाँ। हमारे लकड़ी प्रेस किए गए तेलों का <strong>स्मोक-पॉइंट अच्छा</strong> होता है और ये प्राकृतिक एंटीऑक्सिडेंट से समृद्ध होते हैं, इसलिए ये तलने, सौते और रोज़ाना पकाने के लिए सुरक्षित हैं और स्वाद-बढ़ाते हैं।"
        },
        {
            q_en: "How can I be sure your products are pure and authentic?",
            a_en: "Transparency is our strength: <strong>single-source raw material</strong> directly from farmers, <strong>small-batch</strong> traditional production, no blending or refining. We invite you to <strong>taste the difference.</strong>",
            q_hi: "मैं कैसे जानूं कि आपके उत्पाद शुद्ध और असली हैं?",
            a_hi: "पारदर्शिता हमारी ताकत है: कच्चा माल सीधे किसानों से, छोटे बैचों में पारंपरिक उत्पादन, कोई मिलावट या परिष्करण नहीं। चखिए और फर्क खुद महसूस कीजिये।"
        },
        {
            q_en: "How should I store A2 Ghee and Oils?",
            a_en: "<strong>A2 Ghee</strong> – keep in an airtight glass jar at room temperature (no refrigeration needed). <strong>Wood-Pressed Oils</strong> – store in a cool, dry place away from sunlight, preferably in glass or steel containers. <strong>Gud & Shakkar</strong> – keep in airtight containers to avoid moisture.",
            q_hi: "A2 घी और तेलों को कैसे संग्रहित करें?",
            a_hi: "<strong>A2 घी</strong> — एयरटाइट ग्लास जार में कमरे के तापमान पर रखें, रेफ्रिजरेशन आवश्यक नहीं। <strong>लकड़ी-प्रेस तेल</strong> — ठंडी, सूखी जगह पर रखें, धूप से दूर और ग्लास/स्टील में बेहतर। <strong>गुड़/शक्कर</strong> — नमी से बचाने के लिए एयरटाइट कंटेनर में रखें।"
        },
        {
            q_en: "What is the shelf life of your products?",
            a_en: "<strong>A2 Cow Ghee – 9 to 12 months. Mustard Oil – 6 to 8 months. Gud & Shakkar – 6 months.</strong> Since we don’t use preservatives, we recommend consuming fresh for maximum benefits.",
            q_hi: "आपके उत्पादों की शेल्फ लाइफ कितनी है?",
            a_hi: "<strong>A2 गाय का घी — 9 से 12 महीने। सरसों का तेल — 6 से 8 महीने। गुड़ व शक्कर — 6 महीने।</strong> चूँकि हम प्रिज़रवेटिव का उपयोग नहीं करते, ताज़गी में उपयोग सर्वोत्तम है।"
        },
        {
            q_en: "Do you deliver pan-India?",
            a_en: "Yes. We deliver across India via reliable courier partners. Orders usually reach within <strong>3–7 working days</strong> depending on location.",
            q_hi: "क्या आप पैन-इंडिया डिलीवरी करते हैं?",
            a_hi: "हाँ। हम पूरे भारत में भरोसेमंद कूरियर पार्टनर्स के माध्यम से डिलीवर करते हैं। स्थान के अनुसार ऑर्डर <strong>3–7 कामकाजी दिनों</strong> में पहुँच जाते हैं।"
        },
        {
            q_en: "Are your products suitable for children and elders?",
            a_en: "Absolutely. Our products are ideal for <strong>family health</strong>: A2 Ghee supports kids' growth and elders' joint health; Mustard Oil strengthens immunity and digestion; Gud & Shakkar are safer sweeteners than refined sugar.",
            q_hi: "क्या आपके उत्पाद बच्चों और बुजुर्गों के लिए उपयुक्त हैं?",
            a_hi: "बिलकुल। ये <strong>परिवार की सेहत</strong> के लिए उपयुक्त हैं: A2 घी बच्चों की वृद्धि और बुजुर्गों के जोड़ों के लिए; सरसों का तेल प्रतिरक्षा और पाचन को मजबूत करता है; गुड़/शक्कर परिष्कृत चीनी से बेहतर विकल्प हैं।"
        },
        {
            q_en: "How does Kisaan Uncle support farmers?",
            a_en: "We work directly with farmers, paying <strong>fair prices</strong> for their crops. By skipping middlemen, farmers earn better and consumers get fresher chemical-free products. Choosing Kisaan Uncle supports <strong>rural India and sustainable food systems.</strong>",
            q_hi: "किसान अंकल किसानों का कैसे समर्थन करता है?",
            a_hi: "हम सीधे किसानों के साथ काम करते हैं और उनकी फसलों के लिए <strong>उचित मूल्य</strong> देते हैं। बिचौलियों को हटाने से किसानों को बेहतर आमदनी और उपभोक्ता को ताज़ा, रासायनिक-मुक्त उत्पाद मिलते हैं। किसान अंकल चुनना <strong>ग्रामीण भारत और टिकाऊ खाद्य प्रणालियों</strong> का समर्थन है।"
        }
    ];

    /* Build accordion items */
    const faqList = document.getElementById('faqList');

    faqs.forEach((f, index) => {
        const item = document.createElement('div');
        item.className = 'accordion-item';
        item.innerHTML = `
        <button class="accordion-header" aria-expanded="false" aria-controls="faqbody${index}" id="faqhead${index}">
            <div class="qnum"><strong>${index + 1}</strong></div>
            <div class="qtext">${f.q_en}</div>
        </button>
        <div id="faqbody${index}" class="accordion-body" role="region" aria-labelledby="faqhead${index}">
            <div class="eng">
                ${f.a_en}
            </div>
            <div class="hin">
                <strong>प्रश्न:</strong> ${f.q_hi}<br />
                <strong>उत्तर:</strong> ${f.a_hi}
            </div>
        </div>
        `;
        faqList.appendChild(item);
    });

    /* Utility to escape HTML (safe insertion) */
    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
            .replace(/\n/g, '<br />');
    }

    /* Accordion behaviour: only one open at a time */
    faqList.addEventListener('click', (e) => {
        const header = e.target.closest('.accordion-header');
        if (!header) return;
        const item = header.parentElement;
        const body = item.querySelector('.accordion-body');
        const isOpen = body.classList.contains('open');

        // close all
        document.querySelectorAll('.accordion-body.open').forEach(b => {
            b.style.maxHeight = null;
            b.classList.remove('open');
            const h = b.previousElementSibling;
            if (h) h.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
            body.classList.add('open');
            body.style.maxHeight = body.scrollHeight + 'px';
            header.setAttribute('aria-expanded', 'true');
            // scroll into view inside modal
            setTimeout(() => {
                header.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
        }
    });

    /* Modal open/close */
    const modal = document.getElementById('faqModal');
    document.getElementById('openFaq').addEventListener('click', () => {
        modal.classList.add('show');
        // optionally open first item
        // const firstBody = document.querySelector('.accordion-body');
        // if(firstBody) {firstBody.classList.add('open'); firstBody.style.maxHeight = firstBody.scrollHeight + 'px'; }
    });
    document.getElementById('closeFaq').addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        // close if clicked on overlay (not the panel)
        const panel = modal.querySelector('.modal-panel');
        if (!panel.contains(e.target)) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    function closeModal() {
        closeAllModels();
        // collapse any open body
        document.querySelectorAll('.accordion-body.open').forEach(b => {
            b.style.maxHeight = null;
            b.classList.remove('open');
            const h = b.previousElementSibling;
            if (h) h.setAttribute('aria-expanded', 'false');
        });
        modal.classList.remove('show');
    }

    document.querySelector(".close").onclick = function () {
        document.getElementById('productModal').style.display = "none";
    };
    document.querySelectorAll(".Openaccordion-header").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.parentElement;
            const accordion = item.parentElement;

            // close all
            accordion.querySelectorAll(".Openaccordion-item").forEach(i => i.classList.remove("active"));

            // toggle clicked
            if (!item.classList.contains("active")) {
                item.classList.add("active");
            }
        });
    });

});





//function openProductModal(imageSrc, title, desc) {
//    document.getElementById('modalImage').src = imageSrc;
//    document.getElementById('modalTitle').innerText = title;
//    document.getElementById('modalDesc').innerHTML = desc;
//    document.getElementById('productModal').style.display = 'block';
//}


window.onclick = function (event) {
    if (event.target === document.getElementById('productModal')) {
        document.getElementById('productModal').style.display = "none";
    }
};

function openProductModal(folderName, title, desc) {
    const imageCount = 5;
    const sliderImages = document.getElementById('modalSliderImages');
    sliderImages.innerHTML = '';

    // Load images from folder
    const images = [];
    for (let i = 1; i <= imageCount; i++) {
        images.push(`images/products/${folderName}/${i}.png`);
    }

    // Render images
    images.forEach((src, idx) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'modal-slider-image' + (idx === 0 ? ' active' : '');
        img.style.display = idx === 0 ? 'block' : 'none';
        img.alt = title;
        sliderImages.appendChild(img);
    });

    let current = 0;
    let timer;

    function showImage(idx) {
        const imgs = sliderImages.querySelectorAll('.modal-slider-image');
        imgs.forEach((img, i) => {
            img.classList.toggle('active', i === idx);
            img.style.display = i === idx ? 'block' : 'none';
        });
        current = idx;
    }

    function nextImage() {
        showImage((current + 1) % images.length);
    }

    function prevImage() {
        showImage((current - 1 + images.length) % images.length);
    }

    document.getElementById('modalNextBtn').onclick = function () {
        nextImage();
        resetTimer();
    };
    document.getElementById('modalPrevBtn').onclick = function () {
        prevImage();
        resetTimer();
    };

    function startTimer() {
        timer = setInterval(nextImage, 5000);
    }
    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }
    startTimer();

    // Pause animation on hover
    sliderImages.onmouseenter = () => clearInterval(timer);
    sliderImages.onmouseleave = startTimer;

    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerHTML = desc;
    document.getElementById('productModal').style.display = 'block';
}

function eventLoad() {
    const container = document.getElementById("festival-widget");
    if (!container) return;

    container.innerHTML = `
    <canvas></canvas>
    <h1></h1>
  `;

    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const text = container.querySelector("h1");

    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    /* 🧩 JSON CONFIG */
    const festivals = [
        { name: "🎨 Happy Holi 🎨", month: 3, date: 3, effect: "holi" },
        { name: "🪔 Happy Rakhshabandhan 🪔", month: 8, date: 26, effect: "confetti" },
        { name: "🪔 Happy Diwali 🪔", month: 11, date: 9, effect: "diwali" },
        { name: "🪔 Happy Lohri 🪔", month: 1, date: 12, effect: "diwali" },
        { name: "🎆 Happy Chritsmas 🎆", month: 12, date: 24, effect: "confetti" },
        { name: "🎆 Happy New Year 🎆", month: 1, date: 1, effect: "confetti" },
        { name: "🎆 Happy Independence Day 🎆", month: 8, date: 14, effect: "confetti" },
        { name: "🎆 Happy Teacher's Day 🎆", month: 9, date: 4, effect: "confetti" },
        { name: "🪔 Happy Dussehra 🪔", month: 10, date: 19, effect: "diwali" }
    ];

    const today = new Date();

    function within3Days(fDate) {
        return Math.abs(today - fDate) / 86400000 <= 3;
    }

    const festival = festivals.find(f =>
        within3Days(new Date(today.getFullYear(), f.month - 1, f.date))
    );

    if (!festival) { container.style.display = "none"; return; }

    text.innerText = festival.name;

    if (festival.effect === "holi") holiEffect();
    if (festival.effect === "diwali") diwaliEffect();
    if (festival.effect === "confetti") confettiEffect();

    /* 🎨 HOLI */
    function holiEffect() {
        const colors = ["red", "yellow", "blue", "green", "pink"];
        setInterval(() => {
            const splash = document.createElement("div");
            splash.className = "splash";
            splash.style.background = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 80 + 40;
            splash.style.width = splash.style.height = size + "px";
            splash.style.left = Math.random() * canvas.width + "px";
            splash.style.top = Math.random() * canvas.height + "px";
            container.appendChild(splash);
            setTimeout(() => splash.remove(), 2000);
        }, 350);
    }

    /* 🪔 DIWALI */
    function diwaliEffect() {
        const diya = document.createElement("div");
        diya.className = "diya";
        diya.innerHTML = `<div class="flame"></div>`;
        container.appendChild(diya);
        confettiEffect();
    }

    /* 🎊 CONFETTI */
    const particles = [];
    function confettiEffect() {
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 3,
                d: Math.random() * 2 + 1,
                c: ["#fce18a", "#ff726d", "#7cffcb"][Math.floor(Math.random() * 3)]
            });
        }

        setInterval(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.fillStyle = p.c;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
                p.y += p.d;
                if (p.y > canvas.height) p.y = 0;
            });
        }, 30);
    }
};
