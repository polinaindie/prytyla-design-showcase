import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Breadcrumbs } from "../../design-system/Breadcrumbs";
import { Button } from "../../design-system/Button";
import { Footer } from "../../design-system/Footer";
import type { FooterSocialLink } from "../../design-system/Footer";
import { GeneralWidget } from "../../design-system/GeneralWidget";
import type { GeneralWidgetPaymentTab } from "../../design-system/GeneralWidget";
import { IconArrowLeft } from "../../design-system/Icons";
import { Menu } from "../../design-system/Menu";
import { NewsCard } from "../../design-system/NewsCard";
import { PartnerLogo } from "../../design-system/PartnerLogo";
import type { PartnerLogoVariant } from "../../design-system/PartnerLogo";
import { ProjectCard } from "../../design-system/ProjectCard";
import { GENERAL_WIDGET_SCROLL_RANGE } from "../../design-system/GeneralWidget/generalWidgetScroll";
import { publicAssetUrl } from "../../lib/publicAssetUrl";
import styles from "./ProjectPageDesktop.module.css";

/**
 * Figma «Project Page» 915:15189 (desktop 1920).
 * Контент 1110 + sticky GeneralWidget 329 (Figma 915:15674), секції через 56px.
 */

const img = (name: string) => publicAssetUrl(`/images/project-page/${name}`);

const HERO = publicAssetUrl("/images/general-widget-chyste-nebo-thumb.png");

const BREADCRUMBS = [
  { label: "Головна", href: "/" },
  { label: "Активні проєкти", href: "/projects" },
  { label: "Чисте небо" },
];

const PROGRESS = {
  value: 69,
  title: "Чисте небо",
  thumbnailSrc: HERO,
  thumbnailAlt: "Чисте небо — збір на перехоплювачі ворожих БПЛА",
  collectedAmount: "48 388 780 ₴",
  goalAmount: "20 000 000 ₴",
};

const WHY_STATS = [
  { title: "60+ хв в повітрі", text: "В режимі патрулювання чи перехоплення цілі" },
  { title: "35+ км зв’язок", text: "Далекобійний захищений цифровий відео звʼязок на відстані 35+ км" },
  { title: "160 км/год швидкість", text: "Максимальна швидкість польоту 160 км/год" },
  { title: "Вдень та вночі", text: "Працюють вдень та вночі" },
];

type Crop = { h: string; l: string; t: string; w: string };

/** Aircraft icons (Figma Underline 915:15299…): crop у відсотках кадру 117×77. */
const AIRCRAFT: { name: string; count: string; file: string; crop?: Crop; cover?: boolean }[] = [
  { name: "SUPERCAM S350", count: "226", file: "aircraft-1.png" },
  { name: "CKAT 350M", count: "13", file: "aircraft-2.png" },
  { name: "MERLIN", count: "7", file: "aircraft-3.png", crop: { h: "220.43", l: "-32.84", t: "-61.29", w: "174.97" } },
  { name: "АЛЬБАТРОС", count: "1", file: "aircraft-4.png", crop: { h: "183.45", l: "0", t: "-50.34", w: "100" } },
  { name: "ZALA-16", count: "196", file: "aircraft-5.png", cover: true },
  { name: "ORLAN-30", count: "130", file: "aircraft-6.png", crop: { h: "118.9", l: "0", t: "-5.43", w: "100" } },
  { name: "ORLAN-10", count: "13", file: "aircraft-7.png", cover: true },
  { name: "ELERON-7", count: "1", file: "aircraft-8.png", cover: true },
  { name: "КНЯЗЬ ВІЩИЙ ОЛЕГ", count: "1", file: "aircraft-9.png", crop: { h: "135.64", l: "-52.47", t: "22.72", w: "208.89" } },
  { name: "ГЕРБЕРА", count: "10", file: "aircraft-10.png", crop: { h: "146.84", l: "13.76", t: "-46.25", w: "72.48" } },
  { name: "МОЛНІЯ", count: "10", file: "aircraft-11.png", crop: { h: "233.77", l: "-63.41", t: "-60.39", w: "228.26" } },
  { name: "LANCET", count: "30", file: "aircraft-12.png", crop: { h: "138.94", l: "-11.09", t: "-19.76", w: "121.89" } },
];

const GALLERY_THUMBS = ["result-thumb-1.png", "result-thumb-2.png", "result-thumb-3.png", "result-thumb-4.png"];

const REGIONAL_ANESTHESIA = [
  "Регіонарна анестезія — це вид знеболення, при якому місцевий анестетик вводиться безпосередньо до нервових структур, щоб заблокувати больову чутливість у певній ділянці тіла.",
  "У такому випадку боєць залишається у свідомості, дихає самостійно й не потребує інтубації та постійного моніторингу життєвих показників. Ефект від такого методу може тривати від 6 до 16 годин — значно довше, ніж після стандартних ін'єкцій.",
];

/** Значки підрозділів — вирізки зі спрайтів Figma (відсотки кадру 50×71). */
const MANUFACTURERS: { name: string; text: string; file: string; crop?: Crop }[] = [
  { name: "SIGNUM", text: "53-тя окрема механізована бригада імені князя Володимира Мономаха", file: "mfr-image.png", crop: { h: "347.85", l: "-11.1", t: "-15.9", w: "683.33" } },
  { name: "12 ОЦСП", text: "12-й окремии центр спеціального призначення ТрО ЗСУ", file: "mfr-image.png", crop: { h: "351.51", l: "-332.43", t: "-16.07", w: "683.33" } },
  { name: "ЦСО \"А\"", text: "Центр спеціальних операцій «А» СБУ", file: "mfr-image.png", crop: { h: "412.66", l: "-20.9", t: "-175.85", w: "787.04" } },
  { name: "3 ССО", text: "3-й окремий полк спеціального призначення імені князя Святослава Хороброго", file: "mfr-image.png", crop: { h: "426.41", l: "-353.05", t: "-181.3", w: "720.71" } },
  { name: "92 ОШБР", text: "92-га окрема штурмова бригада імені кошового отамана Івана Сірка", file: "mfr-image.png", crop: { h: "456.2", l: "-17.87", t: "-343.48", w: "764.32" } },
  { name: "82 ОДШБР", text: "82-га окрема десантно-штурмова Буковинська бригада", file: "mfr-image.png", crop: { h: "456.2", l: "-362.22", t: "-343.48", w: "739.43" } },
  { name: "АЗОВ", text: "12-та бригада спеціального призначення «Азов»", file: "mfr-image1.png", crop: { h: "143.34", l: "-20.24", t: "-27.26", w: "140" } },
  { name: "АХІЛЛЕС", text: "429-й окремий полк безпілотних систем", file: "mfr-image2.png", crop: { h: "118.88", l: "-8.29", t: "-8.93", w: "116.11" } },
  { name: "NEMESIS", text: "412-та окрема бригада безпілотних систем", file: "mfr-image3.png" },
  { name: "77 ОАЕБР", text: "77-ма окрема аеромобільна Наддніпрянська бригада", file: "mfr-image4.png" },
  { name: "208 ЗРБР", text: "208-ма зенітна ракетна Херсонська бригада", file: "mfr-image5.png", crop: { h: "113.36", l: "-14.86", t: "-5.36", w: "129.66" } },
  { name: "710 БРО ДССТ", text: "710-та окрема бригада охорони Державної спеціальної служби транспорту", file: "mfr-image6.png", crop: { h: "113.36", l: "-14.86", t: "-5.36", w: "129.66" } },
];

const THANKS_LOGOS: PartnerLogoVariant[] = [
  "dila", "helsi", "uniqa", "work-ua", "easypay-black",
  "fest-black", "eds", "smile", "privatbank", "honey",
];

const SOCIAL_LINKS: FooterSocialLink[] = [
  { network: "facebook", href: "https://facebook.com/", label: "Facebook" },
  { network: "instagram", href: "https://instagram.com/", label: "Instagram" },
  { network: "telegram", href: "https://t.me/", label: "Telegram" },
  { network: "x", href: "https://x.com/", label: "X" },
  { network: "linkedin", href: "https://linkedin.com/", label: "LinkedIn" },
  { network: "youtube", href: "https://youtube.com/", label: "YouTube" },
];

const SISTER_PROJECTS = [
  {
    title: "Чисте небо",
    description: "Збір на літаки-перехоплювачі, що нищать ворожі розвідувальні та ударні дрони.",
    progress: 69,
    collectedAmount: "48 388 780 ₴",
    goalAmount: "20 000 000 ₴",
  },
  {
    title: "Чисте небо",
    description: "Збір на літаки-перехоплювачі, що нищать ворожі розвідувальні та ударні дрони.",
    progress: 69,
    collectedAmount: "48 388 780 ₴",
    goalAmount: "20 000 000 ₴",
  },
];

const cropStyle = (crop?: Crop): CSSProperties | undefined =>
  crop
    ? {
        height: `${crop.h}%`,
        left: `${crop.l}%`,
        top: `${crop.t}%`,
        width: `${crop.w}%`,
      }
    : undefined;

const LAPTOP_QUERY = "(max-width: 89.99rem)";

function useIsLaptop(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(LAPTOP_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(LAPTOP_QUERY).matches,
    () => false,
  );
}

/**
 * Висота вʼюпорту, від якої повна картка (фото 374 + форма) вміщається: верх 120 + низ 16 + висота картки.
 * Нижче — зменшена шапка (Figma 287:15090 «Short»): мініатюра + заголовок + прогрес.
 */
const WIDGET_FULL_FIT_H: Record<GeneralWidgetPaymentTab, number> = {
  once: 940,
  subscription: 1030,
  paymentInfo: 1060,
};

function useViewportHeight(): number {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("resize", onChange);
      return () => window.removeEventListener("resize", onChange);
    },
    () => window.innerHeight,
    () => 1080,
  );
}

/** Відстань скролу (px), на якій віджет повністю згортається — довша = плавніше. */
const COLLAPSE_SCROLL_DISTANCE = 520;

/**
 * Прогрес згортання 0…1: ціль із scrollY, а значення наздоганяє її з експоненційним згладжуванням
 * (rAF) — перехід не «рветься» за кроками колеса миші.
 */
const scrollTarget = () => Math.min(1, Math.max(0, window.scrollY / COLLAPSE_SCROLL_DISTANCE));

function useScrollProgress(): number {
  const [progress, setProgress] = useState(() => scrollTarget());
  useEffect(() => {
    let frame = 0;
    let current = scrollTarget();
    const target = scrollTarget;
    const tick = () => {
      const goal = target();
      current += (goal - current) * 0.14;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      setProgress(current);
      frame = current === goal ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      window.removeEventListener("scroll", kick);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return progress;
}

const smoothstep = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

function Crop({ file, crop, cover, className }: { file: string; crop?: Crop; cover?: boolean; className?: string }) {
  return (
    <span className={[styles.crop, className].filter(Boolean).join(" ")}>
      <img
        className={[styles.cropImg, crop ? styles.cropImgAbs : cover ? styles.cropImgCover : styles.cropImgContain]
          .filter(Boolean)
          .join(" ")}
        src={img(file)}
        alt=""
        style={cropStyle(crop)}
      />
    </span>
  );
}

export function ProjectPageDesktop() {
  const isLaptop = useIsLaptop();
  const [paymentTab, setPaymentTab] = useState<GeneralWidgetPaymentTab>("once");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("UAH");
  const viewportHeight = useViewportHeight();
  const widgetCollapsed = viewportHeight < (WIDGET_FULL_FIT_H[paymentTab] ?? WIDGET_FULL_FIT_H.once);
  const scrollProgress = useScrollProgress();
  const widgetOffset = widgetCollapsed
    ? GENERAL_WIDGET_SCROLL_RANGE
    : smoothstep(scrollProgress) * GENERAL_WIDGET_SCROLL_RANGE;
  const [activeThumb, setActiveThumb] = useState(GALLERY_THUMBS.length);

  const gallery = [...GALLERY_THUMBS, "result-thumb-5.png"];
  const galleryMain = activeThumb === gallery.length - 1 ? "result-main.png" : gallery[activeThumb];

  return (
    <div className={styles.page}>
      <header className={styles.menu}>
        <Menu size={isLaptop ? "laptop" : "desktop"} />
      </header>

      <div className={styles.layout}>
        <div className={styles.column}>
          <Breadcrumbs items={BREADCRUMBS} />

          <div className={styles.sections}>
            {/* ——— Project Hero ——— */}
            <section className={styles.hero} aria-labelledby="project-title">
              <div className={styles.heroTop}>
                <h1 id="project-title" className={styles.h1}>Чисте небо</h1>
                <p className={styles.lead}>
                  Збір на літаки-перехоплювачі, що нищать ворожі розвідувальні та ударні дрони в
                  прифронових містах та на лінії бойового зіткнення.
                </p>

                <div className={styles.donationNote}>
                  <div className={styles.noteBody}>
                    <p className={styles.noteTitle}>
                      Кожен <span className={styles.accent}>твій донат кратний 33₴ </span>
                      збільшує шанси виграти
                      <br />
                      FORD KUGA від WINNER
                    </p>
                    <div className={styles.noteText}>
                      <p>
                        До 33-го дня народження нашого партнера Winner розігруємо авто від нього для
                        підсилення проєкту.
                      </p>
                      <p>
                        Участь в розіграші беруть донати на Монобанку збору з 19.11.2025 до 19.02.2026.
                      </p>
                      <p>
                        Детальніше про розіграш:{" "}
                        <a className={styles.noteLink} href="#rules">Правила проведення акції</a>
                      </p>
                    </div>
                  </div>
                  <img className={styles.noteCar} src={img("donation-car.png")} alt="Ford Kuga" />
                </div>

                <img className={styles.video} src={img("donation-video.png")} alt="Ford за 33₴ — розіграш від Winner" />
              </div>

              <div className={styles.why}>
                <div className={styles.block}>
                  <h2 className={styles.h3}>Чому це важливо</h2>
                  <p className={styles.body}>
                    Російські дрони щодня атакують українські міста, об’єкти енергетики та критичної
                    інфраструктури.
                    <br />
                    Пілоти-перехоплювачі дозволяють знищувати БПЛА ще в повітрі, зменшуючи кількість
                    влучань і руйнувань.
                  </p>
                </div>

                <figure className={styles.quote}>
                  <span className={styles.quoteMark} aria-hidden>“</span>
                  <div className={styles.quoteBody}>
                    <blockquote className={styles.quoteText}>
                      Відсутність ворожих БПЛА зараз дуже сильно відчувається на низці секторів. Ми
                      бачимо роботу наших крил: адже артилерія почала нарешті нормально працювати,
                      ситуація з переміщенням війсь і логістичними шляхами теж стала кращою
                    </blockquote>
                    <figcaption className={styles.quoteAuthor}>
                      <span className={styles.quoteName}>БОГДАН ДАНИЛІВ</span>
                      <span className={styles.quoteRole}>
                        керівник мілітарного департаменту
                        <br />
                        Фонду Сергія Притули
                      </span>
                    </figcaption>
                  </div>
                  <img className={styles.quotePhoto} src={img("quote-author.png")} alt="Богдан Данилів" />
                </figure>

                <div className={styles.block}>
                  <h3 className={styles.h4}>Літаки-перехоплювачі мають високі льотно-технічні показники:</h3>
                  <div className={styles.body}>
                    <p>Пілоти-перехоплювачі дозволяють знищувати БПЛА ще в повітрі, зменшуючи кількість влучань і руйнувань.</p>
                    <p>Яка конкретна допомога буде закуплена</p>
                    <p>У межах проєкту закуповуються:</p>
                    <ul className={styles.list}>
                      <li>пілоти-перехоплювачі</li>
                      <li>комплектуючі до них</li>
                      <li>запасні частини для ремонту та заміни</li>
                    </ul>
                    <p>Це техніка з обмеженим ресурсом, яка потребує постійного оновлення.</p>
                  </div>
                </div>

                <ul className={styles.whyStats}>
                  {WHY_STATS.map((s) => (
                    <li key={s.title} className={styles.whyStat}>
                      <p className={styles.h4}>{s.title}</p>
                      <p className={styles.caption}>{s.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <img className={styles.projectImage} src={img("project-hero-image.png")} alt="" />

            {/* ——— Project Stats ——— */}
            <section className={styles.stats} aria-label="Статистика проєкту">
              <div className={styles.ratio}>
                <div className={styles.ratioText}>
                  <p className={styles.h0}>
                    1 ₴ = <span className={styles.accent}>41.96 ₴</span>
                  </p>
                  <p className={styles.bodyLarge}>
                    На кожну гривню вашого внеску ворог втрачає майже
                    <br />
                    42 гривні своєї техніки та логістики.
                  </p>
                </div>
                <span className={styles.ratioArt}>
                  <img className={styles.ratioArtImg} src={img("stats-bg.png")} alt="" />
                </span>
              </div>

              <div className={styles.statRow}>
                <div className={styles.statCard}>
                  <div className={styles.statCell}>
                    <p className={styles.h3}>1397 літаків</p>
                    <p className={styles.caption}>Передано</p>
                  </div>
                  <div className={styles.statSplit}>
                    <div className={styles.statCell}>
                      <p className={styles.h3}>1078</p>
                      <p className={styles.caption}>Денні</p>
                    </div>
                    <div className={styles.statCell}>
                      <p className={styles.h3}>318</p>
                      <p className={styles.caption}>Нічні</p>
                    </div>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statCell}>
                    <p className={styles.h3}>58 067 969 ₴</p>
                    <p className={styles.caption}>Витрати фонду</p>
                  </div>
                  <div className={styles.statCell}>
                    <p className={[styles.h3, styles.accent].join(" ")}>2 436 672 500₴</p>
                    <p className={styles.caption}>Збитки ворога</p>
                  </div>
                </div>
                <div className={[styles.statCard, styles.statCardAccent].join(" ")}>
                  <div className={styles.statCell}>
                    <p className={[styles.h2, styles.accent].join(" ")}>~90 167,65 ₴</p>
                    <p className={styles.caption}>Середня ціна ліквідації одного ворожого БПЛА</p>
                  </div>
                </div>
              </div>

              <img className={styles.statsGallery} src={img("stats-gallery.png")} alt="" />
            </section>

            {/* ——— Project Results ——— */}
            <section className={styles.results} aria-labelledby="results-title">
              <div className={styles.block}>
                <h2 id="results-title" className={styles.h3}>Результати роботи</h2>
                <p className={styles.body}>Знищена та знешкоджена техніка ворога</p>
                <ul className={styles.aircraft}>
                  {AIRCRAFT.map((a) => (
                    <li key={a.name + a.file} className={styles.aircraftCard}>
                      <Crop file={a.file} crop={a.crop} cover={a.cover} className={styles.aircraftArt} />
                      <div className={styles.aircraftText}>
                        <p className={styles.h2}>{a.count}</p>
                        <p className={styles.caption}>{a.name}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.anesthesia}>
                <div className={styles.blockTight}>
                  <h3 className={styles.h4}>Що таке регіонарна анестезія</h3>
                  <div className={styles.body}>
                    {REGIONAL_ANESTHESIA.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className={styles.gallery}>
                  <div className={styles.galleryMain}>
                    <img className={styles.galleryMainImg} src={img(galleryMain)} alt="" />
                    <button
                      type="button"
                      className={[styles.galleryArrow, styles.galleryPrev].join(" ")}
                      aria-label="Попереднє фото"
                      onClick={() => setActiveThumb((i) => (i + gallery.length - 1) % gallery.length)}
                    >
                      <IconArrowLeft aria-hidden />
                    </button>
                    <button
                      type="button"
                      className={[styles.galleryArrow, styles.galleryNext].join(" ")}
                      aria-label="Наступне фото"
                      onClick={() => setActiveThumb((i) => (i + 1) % gallery.length)}
                    >
                      <IconArrowLeft aria-hidden />
                    </button>
                  </div>
                  <div className={styles.galleryBar}>
                    <p className={styles.caption18}>
                      20 денних літаків-перехоплювачів для «Signum» 53 ОМБр
                    </p>
                    <ul className={styles.thumbs}>
                      {gallery.map((file, i) => (
                        <li key={file}>
                          <button
                            type="button"
                            className={[styles.thumb, i === activeThumb ? styles.thumbActive : ""].filter(Boolean).join(" ")}
                            aria-label={`Фото ${i + 1}`}
                            aria-current={i === activeThumb || undefined}
                            onClick={() => setActiveThumb(i)}
                          >
                            <img src={img(file)} alt="" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={styles.body}>
                  {REGIONAL_ANESTHESIA.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </section>

            {/* ——— Reports Banner ——— */}
            <section className={styles.reports} aria-labelledby="reports-title">
              <div className={styles.reportsBody}>
                <div className={styles.blockSmall}>
                  <h2 id="reports-title" className={styles.h3}>Актуальна звітність по проєкту</h2>
                  <p className={styles.bodySecondary}>
                    Прозорість та підзвітність є нашими ключовими пріоритетами. Тут ви можете знайти
                    детальну інформацію про всі надходження коштів на проєкт та їх цільове використання.
                  </p>
                </div>
                <div className={styles.reportsActions}>
                  <Button variant="primary" theme="light">Переглянути видачі</Button>
                  <Button variant="secondary" theme="dark">Переглянути надходження</Button>
                </div>
              </div>
              <span className={styles.reportsArt}>
                <img className={styles.reportsArtImg} src={img("reports.png")} alt="" />
              </span>
            </section>

            {/* ——— Project News ——— */}
            <section className={styles.news} aria-labelledby="news-title">
              <div className={styles.newsHead}>
                <h2 id="news-title" className={styles.h3}>Новини по проєкту</h2>
                <Button variant="secondary" theme="dark">Усі новини</Button>
              </div>
              <div className={styles.newsRow}>
                {[0, 1].map((i) => (
                  <NewsCard
                    key={i}
                    href="/news"
                    imageSrc={img("news.png")}
                    date="11/08/2025"
                    category="Проєкт"
                    title="Завершено проєкт «Безпека UA: гуманітарне розмінування та готовність цивільних»"
                    tagLabel="Чисте небо"
                  />
                ))}
              </div>
            </section>

            {/* ——— Manufacturers ——— */}
            <section className={styles.mfr} aria-labelledby="mfr-title">
              <h2 id="mfr-title" className={styles.h3}>Хто вже працює з перехоплювачами:</h2>
              <ul className={styles.mfrGrid}>
                {Array.from({ length: 4 }, () => MANUFACTURERS).flat().map((m, i) => (
                  <li key={`${m.name}-${i}`} className={styles.mfrCard}>
                    <Crop file={m.file} crop={m.crop} className={styles.mfrArt} />
                    <div className={styles.mfrText}>
                      <p className={styles.h5}>{m.name}</p>
                      <p className={styles.caption}>{m.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* ——— General Partners ——— */}
            <section className={styles.general} aria-labelledby="general-title">
              <h2 id="general-title" className={styles.h3}>Генеральні партнери проєкту</h2>
              <div className={styles.generalCard}>
                <div className={styles.generalText}>
                  <div className={styles.blockSmall}>
                    <p className={styles.h0Accent}>11 523 368,39₴</p>
                    <p className={styles.generalLead}>
                      зібрали спільно з мережею АЗК WOG та ПриватБанком в рамках проєкту «WOGОНЬ
                      ДОПОМОГИ. Чисте Небо».
                    </p>
                  </div>
                  <div className={styles.blockTiny}>
                    <p className={styles.caption}>Детальніше про проєкт</p>
                    <a className={styles.generalLink} href="#wogon">«WOGОНЬ ДОПОМОГИ. Чисте НЕБО»</a>
                  </div>
                </div>
                <div className={styles.generalLogos}>
                  <span className={styles.logoCell}><PartnerLogo variant="wog" /></span>
                  <span className={styles.logoCell}><PartnerLogo variant="privatbank" /></span>
                </div>
              </div>
            </section>

            {/* ——— Thanks Partners ——— */}
            <section className={styles.thanks} aria-labelledby="thanks-title">
              <h2 id="thanks-title" className={styles.h3}>Дякуємо всім партнерам що підтримали збір</h2>
              <ul className={styles.thanksGrid}>
                {Array.from({ length: 4 }, () => THANKS_LOGOS).flat().map((variant, i) => (
                  <li key={`${variant}-${i}`} className={styles.logoCell}>
                    <PartnerLogo variant={variant} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <aside className={styles.widget}>
          <GeneralWidget
            layout="article"
            articleColumn="desktop"
            articleScrollOffset={widgetOffset}
            onScrollToFull={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            articleScrollNaturalLayout
            articleHero
            progress={PROGRESS}
            hero={{ src: HERO, alt: "Чисте небо" }}
            paymentTab={paymentTab}
            onPaymentTabChange={setPaymentTab}
            amount={amount}
            onAmountChange={setAmount}
            currency={currency}
            onCurrencyChange={setCurrency}
            onQuickAmountClick={(value) => setAmount(String(value))}
          />
        </aside>
      </div>

      {/* ——— Sister projects ——— */}
      <section className={styles.sister} aria-labelledby="sister-title">
        <div className={styles.sisterInner}>
          <h2 id="sister-title" className={styles.h3}>Інші активні проєкти:</h2>
          <div className={styles.sisterRow}>
            {SISTER_PROJECTS.map((p, i) => (
              <ProjectCard
                key={i}
                size="desktop"
                href="/project-page"
                donateHref="#donate"
                imageSrc={HERO}
                {...p}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer size="desktop" donateHref="/donate/military" socialLinks={SOCIAL_LINKS} />
    </div>
  );
}
