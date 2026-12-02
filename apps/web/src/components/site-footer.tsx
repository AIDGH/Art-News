import Link from "next/link";
import { FooterSocials } from "@/components/footer-socials";
import { categories } from "@/lib/news";
import { ERasanehTrustSeal } from "@/components/e-rasaneh-trust-seal";

export function SiteFooter({ description }: { description: string }) {
  return (
    <footer className="site-footer !pt-8 md:!pt-12">
      <div className="container footer-grid">
        <div className="footer-intro">
          <strong className="footer-brand text-2xl md:text-3xl font-bold">سینما نمایش</strong>
          <p>{description}</p>
          <div className="footer-note">
            <a
              href="https://e-rasaneh.ir/Certificate/101661"
              target="_blank"
              rel="noreferrer"
            >
              مجوز پایگاه خبری
            </a>
            <ERasanehTrustSeal />
          </div>
          <FooterSocials />
        </div>
        <nav aria-label="دسته‌بندی‌های فوتر">
          {categories
            .filter(
              (category) =>
                !["news", "reviews-notes", "interviews", "report"].includes(
                  category.slug,
                ),
            )
            .map((category) => (
              <Link href={`/category/${category.slug}`} key={category.slug}>
                {category.title}
              </Link>
            ))}
          <Link
            href="/about"
            className="text-orange-500 hover:text-orange-400 transition-colors font-bold"
          >
            درباره ما
          </Link>
        </nav>
      </div>
      <div className="container footer-bottom !flex !flex-row !flex-wrap !items-center !justify-between !gap-x-4 !gap-y-1">
        <span>© ۱۴۰۵ سینما نمایش</span>
        <span dir="ltr">Built by A4 &amp; AID</span>
      </div>
    </footer>
  );
}
