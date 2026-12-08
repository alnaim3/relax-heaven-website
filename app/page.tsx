
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Clock3,
  Flower2,
  Heart,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";

// =====================================
// رقم واتساب ريلاكس هيفن
// =====================================

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966502151513";

// =====================================
// صور وخدمات ريلاكس هيفن
// جميع صور العملاء مخصصة للرجال
// =====================================

const services = [
  {
    id: "relax",
    name: "مساج استرخاء",
    duration: "60 دقيقة",
    price: "149 ريال",
    description: "جلسة مخصصة للاسترخاء والراحة وتجديد النشاط.",
    image:
      "https://images.pexels.com/photos/6186743/pexels-photo-6186743.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "استرخاء",
  },
  {
    id: "swedish",
    name: "مساج سويدي",
    duration: "60 دقيقة",
    price: "159 ريال",
    description: "جلسة مساج سويدي بأجواء هادئة ومريحة.",
    image:
      "https://images.pexels.com/photos/7365398/pexels-photo-7365398.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "الأكثر طلباً",
  },
  {
    id: "thai",
    name: "مساج تايلندي",
    duration: "60 دقيقة",
    price: "169 ريال",
    description: "تجربة مساج تايلندي تمنح الجسم شعوراً بالراحة.",
    image:
      "https://sagaspaformen.ae/images/thai-massage.jpeg",
    tag: "تجربة مميزة",
  },
  {
    id: "special",
    name: "مساج سبيشال",
    duration: "60 دقيقة",
    price: "199 ريال",
    description: "جلسة عناية واسترخاء مميزة.",
    image:
      "https://images.pexels.com/photos/6187428/pexels-photo-6187428.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "سبيشال",
  },
  {
    id: "feet",
    name: "مساج أقدام",
    duration: "60 دقيقة",
    price: "159 ريال",
    description: "جلسة مخصصة للعناية بالقدمين وتخفيف الإجهاد.",
    image:
      "https://images.pexels.com/photos/19695935/pexels-photo-19695935.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "راحة القدمين",
  },
  {
    id: "mix",
    name: "مساج ميكس",
    duration: "60 دقيقة",
    price: "189 ريال",
    description: "جلسة تجمع بين تقنيات المساج المختلفة.",
    image:
      "https://images.pexels.com/photos/5888130/pexels-photo-5888130.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "ميكس",
  },
  {
    id: "hot-stone",
    name: "مساج أحجار ساخنة",
    duration: "60 دقيقة",
    price: "200 ريال",
    description: "جلسة مساج باستخدام الأحجار الساخنة.",
    image:
      "https://images.pexels.com/photos/5240636/pexels-photo-5240636.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "أحجار ساخنة",
  },
 {
  id: 8,
  name: "مساج كاسات هواء",
  duration: "60 دقيقة",
  price: 200,
  description: "جلسة كاسات هواء للمساعدة على الاسترخاء وتخفيف الشد العضلي",
  image: "https://www.elyzee.ae/uploads/image/specialties/hijama/pain-relief-hijama-therapy.jpg",
  tag: "مميز",
},
  {
    id: "pedicure",
    name: "بادكير أيدي وأقدام",
    duration: null,
    price: "179 ريال",
    description: "خدمة عناية ونظافة للأيدي والأقدام.",
    image:
      "https://images.pexels.com/photos/14267563/pexels-photo-14267563.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tag: "عناية",
  },
  {
    id: "face",
    name: "صنفرة وجه أو قناع فحم",
    duration: null,
    price: "40 ريال",
    description: "اختيار بين صنفرة الوجه أو قناع الفحم.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5616c8cde4b0bbc1cabb7c79/d3ec7c59-b495-4742-bb9e-d073070637dc/Rectangle%2B18%2B%281%29.png",
    tag: "عناية بالبشرة",
  },
];


// =====================================
// مميزات ريلاكس هيفن
// =====================================

const benefits = [
  {
    icon: ShieldCheck,
    title: "اهتمام بالتفاصيل",
    text: "نحرص على تجربة مرتبة ومريحة من لحظة الحجز.",
  },
  {
    icon: Heart,
    title: "تجربة تراعي راحتك",
    text: "اختر نوع الجلسة والمدة المناسبة لاحتياجك.",
  },
  {
    icon: Sparkles,
    title: "أجواء هادئة",
    text: "تفاصيل بسيطة تصنع مساحة من الهدوء والاسترخاء.",
  },
];

// =====================================
// آراء العملاء
// استبدلها بتقييمات حقيقية قبل النشر
// =====================================

const reviews = [
  {
    name: "أحمد",
    text: "تجربة مريحة جداً، والحجز كان سهلاً وسريعاً. شكراً لكم.",
    stars: 5,
  },
  {
    name: "محمد",
    text: "تنظيم ممتاز واهتمام بالتفاصيل. كانت جلسة استرخاء جميلة.",
    stars: 5,
  },
  {
    name: "أحد عملائنا",
    text: "أجواء هادئة وخدمة راقية. بالتأكيد سأكرر التجربة.",
    stars: 5,
  },
];

// =====================================
// الصفحة الرئيسية
// =====================================

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================
  // فتح واتساب مباشرة مع تفاصيل الخدمة
  // =====================================

  function openWhatsApp(selectedService?: string) {
    const selected = services.find(
      (item) => item.name === selectedService
    );

    const message = [
      "مرحباً RELAX HEAVEN 🌿",
      "",
      "أرغب في حجز موعد لديكم.",
      selected
        ? `الخدمة: ${selected.name}`
        : "أرغب في الاستفسار عن الخدمات المتاحة.",
      selected ? `السعر: ${selected.price}` : "",
      selected?.duration ? `المدة: ${selected.duration}` : "",
      "",
      "يرجى إفادتي بالمواعيد المتاحة.",
      "شكراً لكم.",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setMenuOpen(false);
  }

  return (
    <main>
      {/* الشريط العلوي */}

      <div className="top-strip">
        لحظتك الخاصة من الراحة تبدأ من هنا
        <span>✦</span>
        احجز جلستك الآن
      </div>

      {/* Header */}

      <header className="header">
        <a
          className="brand"
          href="#home"
          aria-label="Relax Heaven الصفحة الرئيسية"
        >
          <img
            className="brand-logo"
            src="/logo.png"
            alt="Relax Heaven ريلاكس هيفن"
          />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="القائمة"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            الرئيسية
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            عن ريلاكس هيفن
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            الخدمات
          </a>

          <a href="#reviews" onClick={() => setMenuOpen(false)}>
            آراء العملاء
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            تواصل معنا
          </a>
        </nav>

        <button
          className="header-cta"
          onClick={() => openWhatsApp()}
        >
          احجز الآن <ArrowLeft size={16} />
        </button>
      </header>

      {/* Hero */}

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />

        <div className="hero-content">
          <div className="eyebrow light">
            <span />
            مساحة لك… وراحة تستحقها
          </div>

          <h1>
            استعد هدوءك،
            <br />
            <em>واستمتع بلحظتك.</em>
          </h1>

          <p>
            تجربة مساج واسترخاء صُممت لتمنحك وقتاً لنفسك،
            بعيداً عن ضغوط اليوم وتفاصيله.
          </p>

          <div className="hero-actions">
            <button
              className="button button-gold"
              onClick={() => openWhatsApp()}
            >
              احجز جلستك <ArrowLeft size={17} />
            </button>

            <a className="text-link light-link" href="#services">
              اكتشف الخدمات <ArrowUpLeft size={17} />
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            عناية هادئة. تفاصيل مدروسة. لحظة تخصك.
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 — 03</span>
          <span className="hero-bottom-line" />
          <span>SPA EXPERIENCE</span>
        </div>
      </section>

      {/* About */}

      <section className="intro section" id="about">
        <div className="intro-photo-wrap">
          <video
            className="intro-photo"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/spa-poster.jpg"
          >
            <source src="/new1.mp4" type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>

          <div className="photo-caption">
            <Flower2 size={22} />

            <span>
              لحظات من الهدوء
              <br />
              <b>تستحق أن تعيشها</b>
            </span>
          </div>
        </div>

        <div className="intro-copy">
          <div className="eyebrow">
            <span />
            مرحباً بك في ريلاكس هيفن
          </div>

          <h2>
            لأن راحتك
            <br />
            <em>ليست رفاهية.</em>
          </h2>

          <p>
            في ريلاكس هيفن، نؤمن أن تخصيص وقت للاسترخاء جزء مهم
            من العناية بنفسك. لذلك نهتم بتفاصيل التجربة، من اختيار
            الجلسة المناسبة إلى الأجواء التي تساعدك على الشعور بالراحة.
          </p>

          <p>
            اكتشف مجموعة من جلسات المساج المصممة لتناسب احتياجات مختلفة،
            واختر اللحظة التي تناسبك.
          </p>

          <a href="#services" className="under-link">
            تعرّف على جلساتنا <ArrowLeft size={16} />
          </a>
        </div>
      </section>

      {/* Services */}

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span />
              خدماتنا وأسعارنا
            </div>

            <h2>
              اختر تجربتك <em>الخاصة</em>
            </h2>
          </div>

          <p>
            مجموعة من الجلسات والخدمات لتجد ما يناسب يومك واحتياجك.
          </p>
        </div>

        <div className="service-grid">
          {services.map((item, index) => (
            <article className="service-card" key={item.id}>
              <div className="service-image-wrap">
                <img
                  src={item.image}
                  alt={`${item.name} - صورة توضيحية لخدمة الرجال`}
                  loading="lazy"
                />

                <span className="service-tag">{item.tag}</span>

                <span className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="service-info">
                <div className="service-meta">
                  {item.duration && (
                    <span>
                      <Clock3 size={14} />
                      {item.duration}
                    </span>
                  )}

                  <span>{item.price}</span>
                </div>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <button
                  className="service-link"
                  onClick={() => openWhatsApp(item.name)}
                >
                  احجز هذه الخدمة <ArrowLeft size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quote */}

      <section className="quote-band">
        <div className="quote-inner">
          <span className="quote-mark">“</span>

          <p>
            امنح نفسك الإذن
            <br />
            بأن <em>تتوقف قليلاً.</em>
          </p>

          <span className="quote-sub">
            نحن هنا لنجعل لحظتك أكثر هدوءاً.
          </span>
        </div>
      </section>

      {/* Benefits */}

      <section className="benefits section">
        <div className="section-heading centered">
          <div className="eyebrow">
            <span />
            تجربة ريلاكس هيفن
          </div>

          <h2>
            تفاصيل صغيرة، <em>فرق كبير</em>
          </h2>

          <p>
            نهتم بأن تكون تجربتك مريحة وواضحة من البداية حتى النهاية.
          </p>
        </div>

        <div className="benefit-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="benefit" key={title}>
              <div className="benefit-icon">
                <Icon size={24} strokeWidth={1.4} />
              </div>

              <h3>{title}</h3>

              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}

      <section className="reviews section" id="reviews">
        <div className="section-heading centered">
          <div className="eyebrow">
            <span />
            كلمات من عملائنا
          </div>

          <h2>
            تجارب <em>نعتز بها</em>
          </h2>

          <p>
            يمكن إضافة تقييمات العملاء الحقيقية هنا.
          </p>
        </div>

        <div className="review-grid">
          {reviews.map((r) => (
            <article className="review-card" key={r.name}>
              <div className="stars">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p>“{r.text}”</p>

              <b>{r.name}</b>
            </article>
          ))}
        </div>
      </section>

      {/* Booking Banner */}

      <section className="booking-banner" id="contact">
        <div className="booking-banner-bg" />

        <div className="booking-banner-content">
          <div className="eyebrow light">
            <span />
            وقتك يبدأ الآن
          </div>

          <h2>
            جاهز تمنح نفسك
            <br />
            <em>لحظة من الراحة؟</em>
          </h2>

          <p>
            تواصل معنا وحدد الجلسة والموعد المناسب لك.
          </p>

          <button
            className="button button-gold"
            onClick={() => openWhatsApp()}
          >
            ابدأ الحجز <ArrowLeft size={17} />
          </button>
        </div>
      </section>

      {/* Footer */}

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#home">
              <img
                className="brand-logo"
                src="/logo.png"
                alt="Relax Heaven ريلاكس هيفن"
              />
            </a>

            <p>
              مساحة هادئة للعناية بنفسك واستعادة توازنك.
            </p>
          </div>

          <div>
            <h4>روابط سريعة</h4>

            <a href="#about">عن ريلاكس هيفن</a>
            <a href="#services">الخدمات والأسعار</a>
            <a href="#reviews">آراء العملاء</a>
          </div>

          <div>
            <h4>تواصل معنا</h4>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "مرحباً RELAX HEAVEN، أرغب في الاستفسار عن الخدمات والحجز."
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              واتساب
            </a>

            <a href="tel:+966502151513">
              <Phone size={15} />
              0502151513
            </a>

            <a
              href="https://www.instagram.com/RelaxHeaven.Massage/"
              target="_blank"
              rel="noreferrer"
            >
              إنستغرام: RelaxHeaven.Massage
            </a>

            <span>الرياض، المملكة العربية السعودية</span>
          </div>

          <div>
            <h4>ساعات العمل</h4>
            <span>يومياً</span>
            <span>من 10 صباحاً إلى 10 مساءً</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Relax Heaven. جميع الحقوق محفوظة.
          </span>

          <span>صُمم بعناية لراحتك</span>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}

      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "مرحباً RELAX HEAVEN، أرغب في الاستفسار عن الخدمات والحجز."
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}
