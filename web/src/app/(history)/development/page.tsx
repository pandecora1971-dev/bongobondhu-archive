import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { CLS_LABEL, commonsImg, commonsPage, type Photo } from "@/lib/history-extra";
import { PROGRAMMES, STATUS, TERMS, eventsOfTerm } from "@/lib/dev-timeline";
import SiteHeader from "@/components/forms/SiteHeader";
import DevTimeline, { type DevGroup } from "@/components/history/DevTimeline";
import PhotoLightbox from "@/components/ui/PhotoLightbox";
import s from "@/components/forms/forms.module.css";
import { pick } from "../shared";
import "./development.css";

export const metadata: Metadata = {
  title: "শেখ হাসিনা ও বাংলাদেশ: উন্নয়নের সময়রেখা",
  description: "১৯৯৬–২০০১ এবং ২০০৯–২০২৪ সময়কালে শেখ হাসিনার সরকারের উন্নয়নমূলক উদ্যোগ, অবকাঠামো প্রকল্প ও জনকল্যাণমূলক কর্মসূচি — তারিখ, অবস্থা, আলোকচিত্র ও তথ্যসূত্রসহ।",
};

const shot = (p: Photo, en: boolean) => ({
  full: commonsImg(p.file, 1600), thumb: commonsImg(p.file, 960), alt: p.alt, credit: p.credit, license: p.license, source: commonsPage(p.file),
  cls: p.cls ? CLS_LABEL[p.cls][en ? 1 : 0] : "", date: p.date ?? "",
});

export default async function Development() {
  const lang = await getLang();
  const en = lang === "en";
  const p = pick(en);

  const groups: DevGroup[] = TERMS.map((tm) => ({
    id: `term-${tm.n}`,
    title: `${p(tm.labelBn, tm.labelEn)} — ${p(tm.nameBn, tm.nameEn)}`,
    sub: `${p(tm.startBn, tm.startEn)} · ${p(tm.endBn, tm.endEn)}`,
    dates: "",
    items: eventsOfTerm(tm).map((e, k) => ({
      id: `t${tm.n}-${k}`,
      date: p(e.dateBn, e.dateEn),
      text: p(e.bn, e.en),
      status: p(...STATUS[e.status]),
      photo: e.photo ? shot(e.photo, en) : undefined,
      ref: e.ref,
    })),
  }));
  groups.push({
    id: "programmes",
    title: p("প্রধান প্রকল্প ও কর্মসূচি", "Major projects and programmes"),
    sub: p("অবস্থা ২০২৪ সালের ৫ আগস্ট পর্যন্ত", "Status as of 5 August 2024"),
    dates: "",
    items: PROGRAMMES.map((x) => ({
      id: `prog-${x.id}`,
      date: p(x.bn, x.en),
      text: `${p(x.sinceBn, x.sinceEn)}। ${p(x.textBn, x.textEn)}`,
      status: p(...STATUS[x.status]),
      photo: x.photo ? shot(x.photo, en) : undefined,
      ref: x.ref,
    })),
  });

  return (
    <div className={s.page}>
      <SiteHeader lang={lang} />
      <section className={`${s.hero} ${s.gut}`} style={{ paddingBottom: 16 }}>
        <div style={{ flex: "1 1 560px", maxWidth: 820 }}>
          <div className={s.eyebrow}>{p("উন্নয়ন অধ্যায়", "The development chapter")}</div>
          <h1 className={s.h1}>{p("শেখ হাসিনা ও বাংলাদেশ", "Sheikh Hasina and Bangladesh")}</h1>
          <p className={s.lead} style={{ fontWeight: 600 }}>{p("উন্নয়ন, আধুনিকায়ন ও জাতীয় অর্জন", "Development, modernisation and national achievement")}</p>
          <p className={s.lead}>
            {p(
              "১৯৯৬–২০০১ এবং ২০০৯–২০২৪ সময়কালে শেখ হাসিনার সরকারের গৃহীত উন্নয়নমূলক উদ্যোগ, অবকাঠামোগত প্রকল্প, প্রযুক্তিগত অগ্রগতি ও জনকল্যাণমূলক কর্মসূচির প্রামাণ্য সংকলন। মেয়াদের নামগুলো রাজনৈতিক সময়কাল বোঝায়; প্রতিটি মেয়াদের প্রকৃত শপথ ও হস্তান্তরের তারিখ সঙ্গে দেওয়া হলো। প্রকল্পের অবস্থা ২০২৪ সালের ৫ আগস্ট পর্যন্ত।",
              "A documented record of the development initiatives, infrastructure projects, technological progress and public-welfare programmes of Sheikh Hasina’s governments in 1996–2001 and 2009–2024. Term labels name political periods; each term’s actual oath and hand-over dates are given with it. Project status is as of 5 August 2024.",
            )}
          </p>
        </div>
      </section>
      <section className={`${s.feed} ${s.gut}`}>
        <nav className={s.filters} style={{ position: "static" }} aria-label={p("মেয়াদ", "Terms")}>
          <a href="/#dev" className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }}>{p("← মূল পাতার উন্নয়ন অধ্যায়", "← Development chapter on the home page")}</a>
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }}>{g.title.split(" — ")[0]}</a>
          ))}
        </nav>
        <DevTimeline groups={groups} pending={p("আলোকচিত্র সংগ্রহাধীন", "Photograph being sourced")} srcLabel={p("উৎস: ", "Source: ")} dateLabel={p("আলোকচিত্রের তারিখ", "Photo date")} />
      </section>
      <PhotoLightbox labels={{ close: p("বন্ধ করুন", "Close"), source: p("মূল উৎস", "Original source"), enlarge: p("বড় করে দেখুন", "Enlarge"), date: p("আলোকচিত্রের তারিখ", "Photo date"), license: p("লাইসেন্স", "Licence") }} />
    </div>
  );
}
