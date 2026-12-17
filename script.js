// القرقشندي — منيو المطعم (HTML + CSS + JS فقط)

// رقم الواتساب اللي الطلبات بتوصله
const WHATSAPP_NUMBER = "201070071158";

// المنيو: الأقسام والأصناف والأسعار بالجنيه
const MENU = [
  {
    "name": "الصواني",
    "note": "طاجن مجاني مع أي صينية داخل المطعم: عكاوي بالبصل، مسقعة بالبشاميل، ورق عنب كوارع، مكرونة بشاميل.",
    "items": [
      {
        "id": "0-0",
        "name": "صينية الكابلز",
        "description": "فردين · ربع كفتة + ربع كبدة + ربع سجق + نص فرخة، أرز، سمبوسك، محاشي",
        "price": 1285,
        "image": "assets/grills-0.webp"
      },
      {
        "id": "0-1",
        "name": "صينية الأصدقاء",
        "description": "٤ أفراد · ٤ فرد حمام + نصف كيلو كفتة وسجق وكبدة + شوربة لسان + أرز",
        "price": 2575,
        "image": "assets/grills-0.webp"
      },
      {
        "id": "0-4",
        "name": "صينية العيلة",
        "description": "بطة محشية + ٤ فرد حمام + ربع كفتة وسجق وكبدة + ٦ شوربة لسان + أرز + سمبوسك",
        "price": 3510,
        "image": "assets/grills-0.webp"
      }
    ]
  },
  {
    "name": "المندي",
    "note": "",
    "items": [
      {
        "id": "1-0",
        "name": "مندي الدار",
        "description": "نصف فرخة مندي + أرز بسمتي + خبز + دقوس + سلطة متبلة",
        "price": 250,
        "image": "assets/grills-1.webp"
      },
      {
        "id": "1-1",
        "name": "مندي الهوانم",
        "description": "فرخة مندي + أرز بسمتي + خبز + دقوس + سلطة خضرة",
        "price": 425,
        "image": "assets/grills-1.webp"
      },
      {
        "id": "1-2",
        "name": "كرم المندي",
        "description": "طلب تيس مندي + أرز بسمتي + خبز + دقوس + سلطة",
        "price": 650,
        "image": "assets/grills-2.webp"
      },
      {
        "id": "1-3",
        "name": "مندي الملكة مع محشي",
        "description": "نصف كيلو لحم تيس + أرز بسمتي + خبز + سلطة بلدي + محشي مشكل",
        "price": 875,
        "image": "assets/grills-2.webp"
      },
      {
        "id": "1-4",
        "name": "مندي أورجينال",
        "description": "كيلو لحم تيس + أرز بسمتي + خبز + دقوس + سلطة + محشي ورق عنب",
        "price": 1350,
        "image": "assets/grills-2.webp"
      },
      {
        "id": "1-5",
        "name": "مندي البحار",
        "description": "٢ كيلو لحم تيس + أرز بسمتي + خبز + دقوس + سلطة + محشي مشكل",
        "price": 3100,
        "image": "assets/grills-2.webp"
      }
    ]
  },
  {
    "name": "مشويات",
    "note": "",
    "items": [
      {
        "id": "2-0",
        "name": "فرخة مشوية مع أرز وسلطة",
        "description": "",
        "price": 400,
        "image": "assets/grills-3.webp"
      },
      {
        "id": "2-1",
        "name": "نص فرخة مشوية",
        "description": "",
        "price": 205,
        "image": "assets/grills-3.webp"
      },
      {
        "id": "2-2",
        "name": "طلب كفتة مشوي",
        "description": "",
        "price": 375,
        "image": "assets/grills-4.webp"
      },
      {
        "id": "2-3",
        "name": "كيلو كفتة مشوي",
        "description": "",
        "price": 1150,
        "image": "assets/grills-4.webp"
      },
      {
        "id": "2-4",
        "name": "طلب كباب",
        "description": "",
        "price": 445,
        "image": "assets/grills-5.webp"
      },
      {
        "id": "2-5",
        "name": "كيلو كباب",
        "description": "",
        "price": 1300,
        "image": "assets/grills-5.webp"
      },
      {
        "id": "2-6",
        "name": "طلب طرب",
        "description": "",
        "price": 435,
        "image": "assets/grills-6.webp"
      },
      {
        "id": "2-7",
        "name": "كيلو طرب",
        "description": "",
        "price": 1170,
        "image": "assets/grills-8.webp"
      },
      {
        "id": "2-8",
        "name": "طلب ريش مشوي",
        "description": "",
        "price": 470,
        "image": "assets/grills-7.webp"
      },
      {
        "id": "2-9",
        "name": "كيلو ريش مشوي",
        "description": "",
        "price": 1400,
        "image": "assets/grills-7.webp"
      },
      {
        "id": "2-10",
        "name": "طلب سجق مشوي",
        "description": "",
        "price": 295,
        "image": "assets/grills-6.webp"
      },
      {
        "id": "2-11",
        "name": "كيلو سجق مشوي",
        "description": "",
        "price": 760,
        "image": "assets/grills-8.webp"
      },
      {
        "id": "2-12",
        "name": "طلب كبدة مشوي",
        "description": "",
        "price": 400,
        "image": "assets/grills-9.webp"
      },
      {
        "id": "2-13",
        "name": "كيلو كبدة مشوي",
        "description": "",
        "price": 1050,
        "image": "assets/grills-9.webp"
      },
      {
        "id": "2-14",
        "name": "طلب شيش طاووق",
        "description": "",
        "price": 350,
        "image": "assets/grills-10.webp"
      },
      {
        "id": "2-15",
        "name": "كيلو شيش طاووق",
        "description": "",
        "price": 875,
        "image": "assets/grills-10.webp"
      },
      {
        "id": "2-16",
        "name": "طلب ميكس جريل",
        "description": "كفتة + كباب + شيش",
        "price": 445,
        "image": "assets/grills-11.webp"
      },
      {
        "id": "2-17",
        "name": "كيلو ميكس جريل",
        "description": "",
        "price": 1290,
        "image": "assets/grills-11.webp"
      },
      {
        "id": "2-18",
        "name": "طلب ميكس القرقشندي",
        "description": "كفتة + كباب + ريش",
        "price": 490,
        "image": "assets/grills-11.webp"
      },
      {
        "id": "2-19",
        "name": "كيلو ميكس القرقشندي",
        "description": "",
        "price": 1410,
        "image": "assets/grills-11.webp"
      },
      { "id": "2-20", "name": "طلب نيفا مشوي", "description": "", "price": 410, "image": "assets/grills-6.webp" },
      { "id": "2-21", "name": "كيلو نيفا مشوي", "description": "", "price": 1300, "image": "assets/grills-6.webp" },
      { "id": "2-22", "name": "طلب موزة بتلو", "description": "", "price": 435, "image": "assets/grills-7.webp" },
      { "id": "2-23", "name": "كيلو موزة بتلو", "description": "", "price": 1200, "image": "assets/grills-7.webp" },
      { "id": "2-24", "name": "طلب موزة ضاني", "description": "", "price": 450, "image": "assets/grills-7.webp" },
      { "id": "2-25", "name": "كيلو موزة ضاني", "description": "", "price": 1300, "image": "assets/grills-7.webp" }
    ]
  },
  {
    "name": "سندوتشات",
    "note": "",
    "items": [
      { "id": "6-0", "name": "سندوتش كفتة مشوي", "description": "", "price": 140, "image": "assets/grills-4.webp" },
      { "id": "6-1", "name": "سندوتش سجق مشوي", "description": "", "price": 120, "image": "assets/grills-8.webp" },
      { "id": "6-2", "name": "سندوتش كبدة مشوي", "description": "", "price": 140, "image": "assets/grills-9.webp" },
      { "id": "6-3", "name": "سندوتش حواوشي مشوي", "description": "", "price": 175, "image": "assets/grills-4.webp" },
      { "id": "6-4", "name": "سندوتش شيش طاووق", "description": "", "price": 135, "image": "assets/grills-10.webp" }
    ]
  },
  {
    "name": "أطباق مميزة",
    "note": "",
    "items": [
      { "id": "7-0", "name": "فتة سادة محشية", "description": "", "price": 115 },
      { "id": "7-1", "name": "فتة لحمة", "description": "", "price": 410 },
      { "id": "7-2", "name": "فتة كوارع بالخل والثوم", "description": "", "price": 375 },
      { "id": "7-3", "name": "فتة موزة بتلو", "description": "", "price": 470 },
      { "id": "7-4", "name": "فتة موزة ضاني", "description": "", "price": 550 },
      { "id": "7-5", "name": "ورقة لحمة", "description": "", "price": 410, "image": "assets/grills-4.webp" },
      { "id": "7-6", "name": "ورقة سجق", "description": "", "price": 330, "image": "assets/grills-8.webp" },
      { "id": "7-7", "name": "فرد حمام محشي", "description": "", "price": 235 },
      { "id": "7-8", "name": "سمان محشي", "description": "", "price": 280 },
      { "id": "7-9", "name": "بطة محشية مرتة", "description": "", "price": 1100 },
      { "id": "7-10", "name": "نصف بطة محشية مرتة", "description": "", "price": 550 },
      { "id": "7-11", "name": "بطة القرقشندي", "description": "", "price": 1170 },
      { "id": "7-12", "name": "سرفيس المذبح", "description": "", "price": 410 },
      { "id": "7-13", "name": "طاسة كبدة مشوي", "description": "", "price": 350, "image": "assets/grills-9.webp" },
      { "id": "7-14", "name": "طاسة كبدة بالردة", "description": "", "price": 350, "image": "assets/grills-9.webp" }
    ]
  },
  {
    "name": "طواجن",
    "note": "",
    "items": [
      {
        "id": "3-0",
        "name": "طاجن بطاطس سادة",
        "description": "",
        "price": 80,
        "image": "assets/tagine-0.webp"
      },
      {
        "id": "3-1",
        "name": "طاجن بطاطس لحمة",
        "description": "",
        "price": 330,
        "image": "assets/extras-6.webp"
      },
      {
        "id": "3-2",
        "name": "طاجن ملوخية سادة",
        "description": "",
        "price": 95,
        "image": "assets/tagine-1.webp"
      },
      {
        "id": "3-3",
        "name": "طاجن ملوخية لحمة",
        "description": "",
        "price": 315,
        "image": "assets/extras-7.webp"
      },
      {
        "id": "3-4",
        "name": "طاجن خضار مشكل ساده",
        "description": "",
        "price": 90,
        "image": "assets/tagine-2.webp"
      },
      {
        "id": "3-5",
        "name": "طاجن خضار مشكل باللحمة",
        "description": "",
        "price": 330,
        "image": "assets/tagine-2.webp"
      },
      {
        "id": "3-6",
        "name": "طاجن بامية سادة",
        "description": "",
        "price": 110,
        "image": "assets/tagine-3.webp"
      },
      {
        "id": "3-7",
        "name": "طاجن بامية لحمة",
        "description": "",
        "price": 350,
        "image": "assets/tagine-3.webp"
      },
      {
        "id": "3-8",
        "name": "طاجن بسلة بالجزر ساده",
        "description": "",
        "price": 90,
        "image": "assets/tagine-4.webp"
      },
      {
        "id": "3-9",
        "name": "طاجن بسلة بالجزر باللحمه",
        "description": "",
        "price": 330,
        "image": "assets/tagine-4.webp"
      },
      {
        "id": "3-10",
        "name": "طلب محشي كرنب",
        "description": "",
        "price": 75,
        "image": "assets/tagine-5.webp"
      },
      {
        "id": "3-11",
        "name": "كيلو محشي كرنب",
        "description": "",
        "price": 210,
        "image": "assets/tagine-5.webp"
      },
      {
        "id": "3-12",
        "name": "طلب محشي ورق عنب",
        "description": "",
        "price": 110,
        "image": "assets/tagine-6.webp"
      },
      {
        "id": "3-13",
        "name": "كيلو محشي ورق عنب",
        "description": "",
        "price": 260,
        "image": "assets/tagine-6.webp"
      },
      {
        "id": "3-14",
        "name": "طلب محشي باذنجان",
        "description": "",
        "price": 75,
        "image": "assets/tagine-7.webp"
      },
      {
        "id": "3-15",
        "name": "كيلو محشي باذنجان",
        "description": "",
        "price": 210,
        "image": "assets/tagine-7.webp"
      },
      {
        "id": "3-16",
        "name": "طلب ممبار",
        "description": "",
        "price": 130,
        "image": "assets/tagine-8.webp"
      },
      {
        "id": "3-17",
        "name": "كيلو ممبار",
        "description": "",
        "price": 375,
        "image": "assets/tagine-8.webp"
      },
      {
        "id": "3-18",
        "name": "سمبوسك لحمة",
        "description": "",
        "price": 115,
        "image": "assets/tagine-9.webp"
      },
      {
        "id": "3-19",
        "name": "جلاش باللحم المفروم",
        "description": "",
        "price": 115,
        "image": "assets/tagine-10.webp"
      },
      { "id": "3-20", "name": "كيلو جلاش باللحم المفروم", "description": "", "price": 350, "image": "assets/tagine-10.webp" },
      { "id": "3-21", "name": "طلب محشي ورق عنب ديس رمان", "description": "", "price": 160, "image": "assets/tagine-6.webp" },
      { "id": "3-22", "name": "طلب محشي كوسة", "description": "", "price": 95, "image": "assets/tagine-7.webp" },
      { "id": "3-23", "name": "كيلو محشي كوسة", "description": "", "price": 245, "image": "assets/tagine-7.webp" },
      { "id": "3-24", "name": "طلب محشي فلفل", "description": "", "price": 95, "image": "assets/tagine-7.webp" },
      { "id": "3-25", "name": "كيلو محشي فلفل", "description": "", "price": 245, "image": "assets/tagine-7.webp" },
      { "id": "3-26", "name": "طلب محشي مشكل", "description": "", "price": 100, "image": "assets/tagine-7.webp" },
      { "id": "3-27", "name": "كيلو محشي مشكل", "description": "", "price": 235, "image": "assets/tagine-7.webp" },
      { "id": "3-28", "name": "طاجن لسان عصفور باللحم", "description": "", "price": 330, "image": "assets/extras-6.webp" },
      { "id": "3-29", "name": "طاجن مسقعة باللحمة المفرومة", "description": "", "price": 180, "image": "assets/tagine-2.webp" },
      { "id": "3-30", "name": "طاجن داوود باشا", "description": "", "price": 330, "image": "assets/extras-6.webp" },
      { "id": "3-31", "name": "طاجن كباب حلة", "description": "", "price": 375, "image": "assets/extras-6.webp" },
      { "id": "3-32", "name": "طاجن كوارع بورق العنب", "description": "", "price": 350, "image": "assets/extras-6.webp" },
      { "id": "3-33", "name": "طاجن كوارع بالبطاطس", "description": "", "price": 350, "image": "assets/extras-6.webp" },
      { "id": "3-34", "name": "طاجن ريش بالبطاطس", "description": "", "price": 490, "image": "assets/extras-6.webp" },
      { "id": "3-35", "name": "طاجن عكاوي بالبصل أورما", "description": "", "price": 375, "image": "assets/extras-6.webp" },
      { "id": "3-36", "name": "طاجن عكاوي بورق العنب", "description": "", "price": 410, "image": "assets/extras-6.webp" },
      { "id": "3-37", "name": "طاجن عكاوي بالبطاطس", "description": "", "price": 375, "image": "assets/extras-6.webp" },
      { "id": "3-38", "name": "طاجن عكاوي بالمخاخي", "description": "", "price": 410, "image": "assets/extras-6.webp" }
    ]
  },
  {
    "name": "شوربة وأرز",
    "note": "",
    "items": [
      {
        "id": "4-0",
        "name": "شوربة لسان",
        "description": "",
        "price": 40,
        "image": "assets/tagine-11.webp"
      },
      {
        "id": "4-1",
        "name": "شوربة حمام",
        "description": "",
        "price": 175,
        "image": "assets/extras-0.webp"
      },
      {
        "id": "4-2",
        "name": "شوربة بهاريز القرقشندي",
        "description": "",
        "price": 130,
        "image": "assets/extras-1.webp"
      },
      {
        "id": "4-3",
        "name": "شوربة كوارع",
        "description": "",
        "price": 200,
        "image": "assets/extras-2.webp"
      },
      {
        "id": "4-4",
        "name": "سلطة خضراء",
        "description": "",
        "price": 35,
        "image": "assets/sides-0.webp"
      },
      {
        "id": "4-5",
        "name": "سلطة بلدي",
        "description": "",
        "price": 35,
        "image": "assets/sides-0.webp"
      },
      {
        "id": "4-6",
        "name": "فرد مشكل سلطة",
        "description": "",
        "price": 60,
        "image": "assets/sides-0.webp"
      },
      {
        "id": "4-7",
        "name": "طحينة",
        "description": "",
        "price": 30,
        "image": "assets/sides-1.webp"
      },
      {
        "id": "4-8",
        "name": "بابا غنوج",
        "description": "",
        "price": 30,
        "image": "assets/sides-2.webp"
      },
      {
        "id": "4-9",
        "name": "متبل",
        "description": "",
        "price": 30,
        "image": "assets/sides-2.webp"
      },
      {
        "id": "4-10",
        "name": "دقوس",
        "description": "",
        "price": 25,
        "image": "assets/sides-3.webp"
      },
      {
        "id": "4-11",
        "name": "أرز أبيض",
        "description": "",
        "price": 40,
        "image": "assets/sides-4.webp"
      },
      {
        "id": "4-12",
        "name": "أرز أبيض شعرية",
        "description": "",
        "price": 45,
        "image": "assets/sides-4.webp"
      },
      {
        "id": "4-13",
        "name": "أرز بسمتي",
        "description": "",
        "price": 60,
        "image": "assets/sides-5.webp"
      },
      {
        "id": "4-14",
        "name": "أرز بالكبد والمكسرات",
        "description": "",
        "price": 105,
        "image": "assets/sides-6.webp"
      },
      {
        "id": "4-15",
        "name": "أرز معمر فلاحي",
        "description": "",
        "price": 120,
        "image": "assets/sides-7.webp"
      },
      {
        "id": "4-16",
        "name": "أرز معمر فلاحي باللحم",
        "description": "",
        "price": 330,
        "image": "assets/sides-7.webp"
      },
      {
        "id": "4-17",
        "name": "أرز معمر فلاحي بالحمام",
        "description": "",
        "price": 275,
        "image": "assets/sides-7.webp"
      },
      {
        "id": "4-18",
        "name": "مكرونة نابوليتان",
        "description": "",
        "price": 65,
        "image": "assets/sides-8.webp"
      },
      {
        "id": "4-19",
        "name": "مكرونة بلونيز",
        "description": "",
        "price": 140,
        "image": "assets/sides-8.webp"
      },
      {
        "id": "4-20",
        "name": "مكرونة بشاميل",
        "description": "",
        "price": 180,
        "image": "assets/sides-9.webp"
      },
      { "id": "4-21", "name": "بطاطس محمرة", "description": "", "price": 40, "image": "assets/sides-4.webp" }
    ]
  },
  {
    "name": "مشروبات",
    "note": "",
    "items": [
      {
        "id": "5-0",
        "name": "مياه صغيرة",
        "description": "",
        "price": 15,
        "image": "assets/sides-11.webp"
      },
      {
        "id": "5-1",
        "name": "كانز بأنواعه",
        "description": "",
        "price": 35,
        "image": "assets/extras-3.webp"
      },
      {
        "id": "5-2",
        "name": "فيروز بأنواعه",
        "description": "",
        "price": 40,
        "image": "assets/extras-4.webp"
      },
      {
        "id": "5-3",
        "name": "بيريل",
        "description": "",
        "price": 40,
        "image": "assets/extras-5.webp"
      },
      {
        "id": "5-4",
        "name": "شاي",
        "description": "",
        "price": 35,
        "image": "assets/sides-10.webp"
      },
      {
        "id": "5-5",
        "name": "براد شاي",
        "description": "",
        "price": 130,
        "image": "assets/sides-10.webp"
      },
      {
        "id": "5-6",
        "name": "قهوة تركي",
        "description": "",
        "price": 40,
        "image": "assets/sides-10.webp"
      },
      {
        "id": "5-7",
        "name": "ليمون نعناع",
        "description": "",
        "price": 50,
        "image": "assets/sides-11.webp"
      }
    ]
  }
];

// ===== حساب السلة ورسالة الواتساب =====
function cartTotal(lines) {
  return lines.reduce((s, l) => s + l.price * l.qty, 0);
}

function buildWhatsAppMessage(lines, c) {
  const items = lines.map((l) => `• ${l.qty} × ${l.name} = ${l.qty * l.price} جنيه`).join("\n");
  return [
    "طلب جديد من منيو القرقشندي",
    "",
    items,
    "",
    `الإجمالي: ${cartTotal(lines)} جنيه`,
    `نوع الطلب: ${c.type}`,
    `الاسم: ${c.name}`,
    `الموبايل: ${c.phone}`,
    c.type === "توصيل" ? `العنوان: ${c.address}` : "",
    c.notes ? `ملاحظات: ${c.notes}` : "",
  ]
    .filter((x, i, a) => x !== "" || a[i - 1] !== "")
    .join("\n")
    .trim();
}

// ===== الصفحة =====
function startMenu() {
  const $ = (id) => document.getElementById(id);
  const state = { active: 0, cart: {}, type: "توصيل", query: "" };

  const lines = () => Object.values(state.cart);
  const count = () => lines().reduce((s, l) => s + l.qty, 0);

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function renderTabs() {
    const tabs = $("tabs");
    tabs.innerHTML = "";
    MENU.forEach((c, i) => {
      const b = el("button", "tab" + (i === state.active ? " is-active" : ""), c.name);
      b.type = "button";
      b.addEventListener("click", () => {
        state.active = i;
        renderTabs();
        renderItems();
        b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
      tabs.appendChild(b);
    });
  }

  function change(item, d) {
    const qty = (state.cart[item.id]?.qty ?? 0) + d;
    if (qty <= 0) delete state.cart[item.id];
    else state.cart[item.id] = { id: item.id, name: item.name, price: item.price, qty };
    renderItems();
    renderCart();
  }

  function renderItems() {
    let cat = MENU[state.active] ?? MENU[0];
    const q = state.query.trim();
    if (q) {
      cat = { name: "نتائج البحث", note: "", items: MENU.flatMap((c) => c.items).filter((i) => i.name.includes(q) || (i.description || "").includes(q)) };
    }
    $("cat-title").textContent = cat.name;
    $("cat-note").textContent = q && cat.items.length === 0 ? "مفيش نتائج، جرّب كلمة تانية." : (cat.note || "");
    $("cat-note").hidden = !$("cat-note").textContent;

    const list = $("items");
    list.innerHTML = "";
    cat.items.forEach((item) => {
      const qty = state.cart[item.id]?.qty ?? 0;
      const li = el("li", "item");
      if (item.image) {
        const img = el("img", "item__img");
        img.src = item.image;
        img.alt = item.name;
        img.loading = "lazy";
        img.addEventListener("error", () => img.remove());
        li.appendChild(img);
      }
      const body = el("div", "item__body");
      body.appendChild(el("h3", "item__name", item.name));
      if (item.description) body.appendChild(el("p", "item__desc", item.description));

      const foot = el("div", "item__foot");
      foot.appendChild(el("span", "item__price", `${item.price} جنيه`));
      if (qty === 0) {
        const add = el("button", "add-btn", "أضف");
        add.type = "button";
        add.addEventListener("click", () => change(item, 1));
        foot.appendChild(add);
      } else {
        const box = el("div", "qty");
        const plus = el("button", "qty__btn qty__btn--plus", "+");
        plus.type = "button";
        plus.setAttribute("aria-label", "زيادة الكمية");
        plus.addEventListener("click", () => change(item, 1));
        const minus = el("button", "qty__btn qty__btn--minus", "−");
        minus.type = "button";
        minus.setAttribute("aria-label", "تقليل الكمية");
        minus.addEventListener("click", () => change(item, -1));
        box.append(plus, el("span", "qty__num", String(qty)), minus);
        foot.appendChild(box);
      }
      body.appendChild(foot);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function renderCart() {
    const n = count();
    const total = cartTotal(lines());
    $("cart-bar").hidden = n === 0;
    $("cart-count").textContent = n;
    $("cart-total").textContent = total;
    $("sheet-total").textContent = total;

    const ul = $("sheet-lines");
    ul.innerHTML = "";
    lines().forEach((l) => {
      const li = el("li");
      li.append(el("span", null, `${l.qty} × ${l.name}`), el("b", null, `${l.qty * l.price} جنيه`));
      ul.appendChild(li);
    });
    if (n === 0) closeSheet();
  }

  function openSheet() { $("sheet").hidden = false; document.body.style.overflow = "hidden"; }
  function closeSheet() { $("sheet").hidden = true; document.body.style.overflow = ""; }

  function updateForm() {
    document.querySelectorAll(".type-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.type === state.type));
    $("f-address").hidden = state.type !== "توصيل";
    $("send-btn").disabled = !$("f-name").value.trim() || !$("f-phone").value.trim() || (state.type === "توصيل" && !$("f-address").value.trim());
  }

  $("cart-bar").addEventListener("click", openSheet);
  $("sheet-close").addEventListener("click", closeSheet);
  $("sheet").addEventListener("click", (e) => { if (e.target === $("sheet")) closeSheet(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });
  document.querySelectorAll(".type-btn").forEach((b) =>
    b.addEventListener("click", () => { state.type = b.dataset.type; updateForm(); })
  );
  ["f-name", "f-phone", "f-address"].forEach((id) => {
    ["input", "change", "keyup", "blur"].forEach((ev) => $(id).addEventListener(ev, updateForm));
  });

  $("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildWhatsAppMessage(lines(), {
      name: $("f-name").value.trim(),
      phone: $("f-phone").value.trim(),
      address: $("f-address").value.trim(),
      notes: $("f-notes").value.trim(),
      type: state.type,
    });
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    // لو المتصفح منع فتح نافذة جديدة (شائع على الموبايل) نفتح الرابط في نفس الصفحة
    const w = window.open(url, "_blank");
    if (!w) window.location.href = url;
  });

  $("search").addEventListener("input", (e) => { state.query = e.target.value; renderItems(); });

  renderTabs();
  renderItems();
  renderCart();
  updateForm();
}

if (typeof document !== "undefined" && document.getElementById("items")) startMenu();

// للاختبارات فقط
if (typeof module !== "undefined") module.exports = { MENU, WHATSAPP_NUMBER, cartTotal, buildWhatsAppMessage };
