"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function Home() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  
  // States الخاصة بالشات بوت
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatReply, setChatReply] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg("حدث خطأ ما، يرجى المحاولة مرة أخرى.");
    }
  }

  async function handleChatSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    setIsChatLoading(true);
    setChatReply("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "chat", message: chatMessage }),
      });
      const data = await res.json();
      setChatReply(data.reply);
      setChatMessage("");
    } catch (err) {
      setChatReply("عذراً، حدث خطأ في الاتصال بالشات بوت.");
    } finally {
      setIsChatLoading(false);
    }
  }

  return (
    <main className="min-h-screen relative bg-cream text-ink" dir="rtl">
      {/* NAV BAR — Updated with Tabs */}
      <header className="sticky top-0 z-40 bg-cream bg-opacity-80 backdrop-blur-md border-b border-ink border-opacity-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo & Menu Tabs */}
          <div className="flex items-center gap-12">
            <span className="text-2xl font-bold text-brand-600">Justefy</span>
            <nav className="hidden sm:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium text-ink text-opacity-80 hover:text-brand-600 transition">الرئيسية</a>
              <a href="#services" className="text-sm font-medium text-ink text-opacity-80 hover:text-brand-600 transition">خدماتنا</a>
              <a href="#testimonials" className="text-sm font-medium text-ink text-opacity-80 hover:text-brand-600 transition">آراء العملاء</a>
            </nav>
          </div>
          {/* CTA Button */}
          <a
            href="#contact"
            className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            ابدأ الآن
          </a>
        </div>
      </header>

      {/* HERO — ID added for home link */}
      <section id="home" className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-20 pt-16 text-center scroll-mt-20">
        <span className="mb-6 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-600">
          حلول تسويق رقمي احترافية
        </span>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl text-ink">
          نساعدك على
          <br />
          <span className="text-brand-500">تحقيق نمو حقيقي</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink text-opacity-70 leading-relaxed">
          في Justefy نقدم حلول تسويق رقمي تساعدك على زيادة العملاء، تحسين الظهور، وتحقيق نتائج قابلة للقياس عبر الحملات الإعلانية وإدارة المحتوى والتحليلات.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="rounded-full bg-brand-500 px-7 py-3 font-semibold text-white shadow-lg transition hover:bg-brand-600">
            ابدأ الآن
          </a>
          <a href="#services" className="rounded-full border border-ink border-opacity-15 px-7 py-3 font-semibold text-ink transition hover:border-brand-500 hover:text-brand-600">
            استكشف خدماتنا
          </a>
        </div>
      </section>

      {/* SERVICES — scroll-mt utility added */}
      <section id="services" className="mx-auto max-w-6xl px-6 pb-20 scroll-mt-24">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold text-brand-500 tracking-wide uppercase">خدماتنا المتميزة</span>
          <h2 className="text-3xl font-extrabold mt-2 text-ink">نُدير كل شيء في مكان واحد</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 text-right">
          {[
            { title: "إعلانات السوشيال ميديا", tags: ["Meta & TikTok Ads"], desc: "حملات إعلانية مُدشنة على فيسبوك، إنستغرام، وتيك توك تستهدف جمهورك بدقة ولتحقيق أعلى معدلات التحويل." },
            { title: "إعلانات جوجل", tags: ["Google Ads - Search & Display"], desc: "ظهورك في أعلى نتائج البحث وعلى شبكة العرض لجذب العملاء في اللحظة التي يبحثون فيها عن خدماتك." },
            { title: "إعلانات واتساب", tags: ["WhatsApp Marketing"], desc: "تواصل مباشر مع عملائك عبر واتساب بوت ذكي وحملات مراسلة مخصصة تُحسن معدلات الولاء." },
            { title: "تحسين محركات البحث", tags: ["SEO"], desc: "تصدر نتائج البحث العضوي مع إستراتيجية SEO شاملة تضمن زيارات مستهدفة ومستدامة لموقعك." },
            { title: "تعزيز الهوية البصرية", tags: ["Branding & Visual Identity"], desc: "هوية بصرية متميزة تعكس قيم علامتك التجارية وتترك انطباعاً لا يُنسى في ذهن جمهورك." },
            { title: "بناء المواقع الإلكترونية", tags: ["Web Development"], desc: "مواقع إلكترونية احترافية وسريعة بتصميم عصري وتجربة مستخدم سلسة تُحوّل الزوار إلى عملاء." }
          ].map((s, idx) => (
            <div key={idx} className="rounded-2xl border border-ink border-opacity-10 bg-white bg-opacity-60 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="mb-1 font-bold text-lg text-ink">{s.title}</h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {s.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">{tag}</span>
                  ))}
                </div>
                <p className="text-sm text-ink text-opacity-70 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS — ID changed to testimonials & scroll-mt added */}
      <section id="testimonials" className="bg-peach bg-opacity-30 py-20 border-t border-b border-ink border-opacity-5 scroll-mt-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold text-brand-500 tracking-wide uppercase">آراء عملائنا</span>
            <h2 className="text-3xl font-extrabold mt-2 text-ink">ثقة تُبنى بنتائج حقيقية</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 text-right">
            {[
              {
                name: "أحمد الخالدي",
                role: "CEO - TechStore",
                text: "تعاملت مع العديد من الوكالات، لكن Justefy كانت مختلفة تماماً. النتائج كانت مذهلة وفوق التوقعات، حملتنا حققت 340% عائد على الاستثمار!",
                avatar: "أ"
              },
              {
                name: "كريم الشنطي",
                role: "Founder - FashionHub",
                text: "فريق احترافي يفهم احتياجات السوق. الموقع الجديد زاد مبيعاتنا بنسبة 180% في الشهر الأول. أنصح بالتعامل معهم بشدة.",
                avatar: "ك"
              },
              {
                name: "محمد زقوت",
                role: "Marketing Director - MedicalPlus",
                text: "إستراتيجية SEO التي وضعوها لنا جعلتنا نتصدر نتائج البحث في وقت قياسي. دعم ممتاز وتقارير شفافية.",
                avatar: "م"
              }
            ].map((t, idx) => (
              <div key={idx} className="relative rounded-2xl border border-ink border-opacity-10 bg-white p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-brand-500 text-4xl font-serif leading-none mb-2">“</div>
                  <p className="text-sm text-ink text-opacity-80 leading-relaxed mb-6">{t.text}</p>
                </div>
                <div className="flex items-center gap-3 border-t border-ink border-opacity-5 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-ink">{t.name}</h4>
                    <p className="text-xs text-ink text-opacity-50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM — scroll-mt added */}
      <section id="contact" className="bg-peach bg-opacity-60 py-20 scroll-mt-24">
        <div className="mx-auto max-w-xl px-6">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold text-ink">لنبدأ رحلة النجاح معاً</h2>
            <p className="mt-2 text-ink text-opacity-70">املأ النموذج أدناه وسيقوم فريقنا بالتواصل معك خلال 24 ساعة.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-ink border-opacity-10 bg-white p-8 shadow-sm text-right">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">الاسم الكامل *</label>
              <input name="name" type="text" required placeholder="جون دو" className="w-full rounded-xl border border-ink border-opacity-15 px-4 py-2.5 outline-none focus:border-brand-500 text-right" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">البريد الإلكتروني *</label>
              <input name="email" type="email" required placeholder="you@example.com" className="w-full rounded-xl border border-ink border-opacity-15 px-4 py-2.5 outline-none focus:border-brand-500 text-left" dir="ltr" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">رقم الهاتف</label>
              <input name="phone" type="tel" placeholder="+970 59 123 4567" className="w-full rounded-xl border border-ink border-opacity-15 px-4 py-2.5 outline-none focus:border-brand-500 text-left" dir="ltr" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">الشركة / رابط الموقع الإلكتروني</label>
              <input name="company" type="text" placeholder="https://yourcompany.com" className="w-full rounded-xl border border-ink border-opacity-15 px-4 py-2.5 outline-none focus:border-brand-500 text-left" dir="ltr" />
            </div>
            <button type="submit" disabled={status === "loading"} className="w-full rounded-xl bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60">
              {status === "loading" ? "جاري الإرسال..." : "إرسال الطلب"}
            </button>
            {status === "success" && <p className="text-center text-sm font-medium text-green-600 mt-2">شكراً لك! لقد استلمنا طلبك وسنتواصل معك قريباً.</p>}
            {status === "error" && <p className="text-center text-sm font-medium text-red-600 mt-2">{errorMsg}</p>}
          </form>
        </div>
      </section>

      {/* FLOATING CHATBOT WIDGET — ON THE LEFT (الشمال) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start">
        {isChatOpen && (
          <div className="mb-4 w-80 rounded-2xl border border-ink border-opacity-10 bg-white p-4 shadow-xl text-right">
            <div className="mb-2 border-b border-ink border-opacity-10 pb-2 font-bold text-brand-600 text-right">مساعد الذكاء الاصطناعي</div>
            <div className="mb-3 max-h-40 min-h-[60px] overflow-y-auto text-sm text-ink text-opacity-80 text-right">
              {chatReply ? (
                <p className="rounded-lg bg-brand-50 p-2 text-brand-700"><strong>الرد:</strong> {chatReply}</p>
              ) : (
                <p className="text-gray-400">مرحباً بك! يمكنك الاستفسار عن خدماتنا التسويقية لبدء المحادثة الفورية.</p>
              )}
            </div>
            <form onSubmit={handleChatSubmit} className="flex gap-2 w-full">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="اكتب رسالتك هنا..."
                className="w-full rounded-lg border border-ink border-opacity-15 px-3 py-1.5 text-sm outline-none focus:border-brand-500 text-right"
              />
              <button type="submit" disabled={isChatLoading} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-50">
                {isChatLoading ? "..." : "إرسال"}
              </button>
            </form>
          </div>
        )}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg hover:bg-brand-600 transition"
        >
          💬
        </button>
      </div>

      <footer className="py-8 text-center text-sm text-ink text-opacity-50">
        © 2026 Justefy — جميع الحقوق محفوظة.
      </footer>
    </main>
  );
}