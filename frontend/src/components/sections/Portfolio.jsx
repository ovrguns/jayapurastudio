import { ArrowUpRight } from "lucide-react";

/**
 * 📌 CARA MENAMBAHKAN / MENGEDIT PROYEK ANDA
 * --------------------------------------------------------------
 * Setiap proyek memiliki field berikut:
 *
 *   idx       : nomor urut (string), mis. "01", "02"
 *   category  : label kategori kecil di atas (mis. "F&B · Cafe")
 *   title     : judul proyek yang ditampilkan
 *   desc      : deskripsi singkat 1–2 kalimat
 *   img       : URL gambar.
 *               Tip cepat: pakai layanan screenshot otomatis WordPress
 *                 https://s.wordpress.com/mshots/v1/<URL_TER-ENCODE>?w=1200
 *               Atau upload file ke /app/frontend/public/portfolio/
 *               lalu pakai path "/portfolio/nama-file.jpg"
 *   url       : link website klien anda yang asli (mis.
 *               "https://showroomjayapura.netlify.app")
 *   ratio     : aspek rasio gambar (Tailwind class)
 *               opsi: "aspect-[4/5]"  "aspect-[3/4]"  "aspect-[16/10]"
 *
 * Setelah anda edit, simpan file ini — website akan auto-refresh.
 * --------------------------------------------------------------
 */

const screenshot = (url) =>
    `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1400&h=1000`;

const projects = [
    {
        idx: "01",
        category: "Otomotif · Showroom",
        title: "Showroom Jayapura",
        desc: "Katalog mobil bekas dengan halaman detail kendaraan, foto galeri, dan informasi kontak penjual yang langsung terhubung ke calon pembeli.",
        img: `https://s.wordpress.com/mshots/v1/${encodeURIComponent("https://showroomjayapura.netlify.app")}?w=1600&h=1100`,
        url: "https://showroomjayapura.netlify.app",
        ratio: "aspect-[16/11]",
    },
    {
        idx: "02",
        category: "Tour & Travel · Haji Umroh",
        title: "Tour dan Travel",
        desc: "Halaman paket perjalanan lengkap dengan jadwal keberangkatan, fasilitas, dan formulir pendaftaran yang mengarah langsung ke admin.",
        img: screenshot("https://tourdantravel.netlify.app"),
        url: "https://tourdantravel.netlify.app",
        ratio: "aspect-[16/10]",
    },
    {
        idx: "03",
        category: "F&B · Cafe & Resto",
        title: "Cafe Kamu",
        desc: "Menu digital dengan visual menggugah, jam operasional, lokasi, dan integrasi reservasi via WhatsApp untuk pelanggan setia.",
        img: screenshot("https://cafekamu.netlify.app"),
        url: "https://cafekamu.netlify.app",
        ratio: "aspect-[16/10]",
    },
];

export const Portfolio = () => {
    return (
        <section
            id="portofolio"
            data-testid="portfolio-section"
            className="py-24 md:py-32 bg-jws-surface2"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-20">
                    <div>
                        <div className="text-xs uppercase tracking-[0.3em] text-jws-muted mb-4">
                            (02) Portofolio
                        </div>
                        <h2 className="font-display text-4xl md:text-6xl tracking-tight leading-[1] max-w-3xl">
                            Karya yang sudah
                            <br />
                            <span className="italic text-jws-primary">
                                membantu
                            </span>{" "}
                            pelaku usaha.
                        </h2>
                    </div>
                    <p className="text-jws-muted max-w-sm">
                        Tiga proyek dari sektor berbeda — klik kartu untuk
                        membuka website-nya di tab baru.
                    </p>
                </div>

                {/* Editorial spread — semua landscape penuh */}
                <div className="grid grid-cols-12 gap-10 md:gap-14">
                    <div className="col-span-12 md:col-span-10">
                        <ProjectCard p={projects[0]} />
                    </div>
                    <div className="col-span-12 md:col-span-10 md:col-start-3">
                        <ProjectCard p={projects[1]} />
                    </div>
                    <div className="col-span-12 md:col-span-10">
                        <ProjectCard p={projects[2]} />
                    </div>
                </div>
            </div>
        </section>
    );
};

const ProjectCard = ({ p }) => {
    const hasUrl = Boolean(p.url && p.url.trim());
    const Wrapper = hasUrl ? "a" : "div";
    const wrapperProps = hasUrl
        ? {
              href: p.url,
              target: "_blank",
              rel: "noreferrer",
              "data-testid": `portfolio-${p.idx}`,
              className: "group block cursor-pointer",
          }
        : {
              "data-testid": `portfolio-${p.idx}`,
              className: "group block",
          };

    return (
        <Wrapper {...wrapperProps}>
            <div
                className={`relative w-full ${p.ratio} overflow-hidden rounded-2xl bg-jws-bg`}
            >
                <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jws-text/40 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-jws-bg/90 backdrop-blur px-3 py-1 rounded-full text-xs">
                    <span className="text-jws-primary font-medium">
                        {p.idx}
                    </span>
                    <span className="h-3 w-px bg-jws-border" />
                    <span>{p.category}</span>
                </div>
                {hasUrl && (
                    <div className="absolute bottom-4 right-4 h-12 w-12 grid place-items-center rounded-full bg-jws-bg text-jws-text translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        <ArrowUpRight className="h-5 w-5" />
                    </div>
                )}
            </div>
            <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                    <h3 className="font-display text-2xl md:text-3xl tracking-tight">
                        {p.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base text-jws-muted leading-relaxed max-w-md">
                        {p.desc}
                    </p>
                    {hasUrl && (
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-jws-primary font-medium">
                            Kunjungi website
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    )}
                </div>
            </div>
        </Wrapper>
    );
};
