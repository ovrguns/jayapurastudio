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
 *   img       : URL gambar (boleh dari Unsplash, atau upload sendiri)
 *               → Untuk upload sendiri: taruh file di folder
 *                  /app/frontend/public/portfolio/  lalu pakai path
 *                  "/portfolio/nama-file.jpg"
 *   url       : link website klien anda yang asli, mis.
 *               "https://showroom-papua.com"
 *               (kalau dikosongkan / null, tombol arrow tidak muncul)
 *   ratio     : aspek rasio gambar (Tailwind class)
 *               opsi: "aspect-[4/5]"  "aspect-[3/4]"  "aspect-[16/10]"
 *
 * Contoh proyek baru:
 *   {
 *     idx: "05",
 *     category: "Fashion · Toko Online",
 *     title: "Noken Boutique",
 *     desc: "Toko online tas etnik dengan checkout via WhatsApp.",
 *     img: "/portfolio/noken.jpg",
 *     url: "https://nokenboutique.com",
 *     ratio: "aspect-[4/5]",
 *   },
 *
 * Setelah anda edit, simpan file ini — website akan otomatis
 * merefresh tampilannya.
 * --------------------------------------------------------------
 */
const projects = [
    {
        idx: "01",
        category: "Otomotif · Admin Panel",
        title: "Showroom Mobil Bekas Papua",
        desc: "Katalog mobil dengan filter cerdas, halaman detail kendaraan, dan panel admin agar tim bisa update stok dalam hitungan detik tanpa perlu developer.",
        img: "https://images.unsplash.com/photo-1736426341937-656fc3363b8f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzaG93cm9vbSUyMGludGVyaW9yfGVufDB8fHx8MTc3ODI5NjI2OHww&ixlib=rb-4.1.0&q=85",
        url: "", // ← isi link website klien anda di sini
        ratio: "aspect-[4/5]",
    },
    {
        idx: "02",
        category: "Tour & Travel · Haji Umroh",
        title: "Mitra Travel — Paket Umroh",
        desc: "Halaman paket dengan tanggal keberangkatan, fasilitas, formulir pendaftaran jamaah, lengkap dengan WA otomatis ke admin.",
        img: "https://images.unsplash.com/photo-1770786106021-52580470e31e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxtZWNjYSUyMGthYWJhJTIwdHJhdmVsfGVufDB8fHx8MTc3ODI5NjI2MXww&ixlib=rb-4.1.0&q=85",
        url: "",
        ratio: "aspect-[3/4]",
    },
    {
        idx: "03",
        category: "F&B · Cafe & Resto",
        title: "Brewhouse Abepura",
        desc: "Menu digital dengan foto produk yang menggugah, jam buka, peta lokasi, dan integrasi reservasi via WhatsApp.",
        img: "https://images.unsplash.com/photo-1703418075559-d97c3f74f923?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWElMjBjYWZlJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzc4Mjk2MjYxfDA&ixlib=rb-4.1.0&q=85",
        url: "",
        ratio: "aspect-[16/10]",
    },
    {
        idx: "04",
        category: "Personal Branding",
        title: "Profil Profesional",
        desc: "Halaman bio elegan untuk dosen, konsultan, dan praktisi — fokus ke kredibilitas, portofolio, dan kontak langsung.",
        img: "https://images.unsplash.com/photo-1762522922011-117e732c6842?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwwfHx8fDE3NzgyOTYyNjF8MA&ixlib=rb-4.1.0&q=85",
        url: "",
        ratio: "aspect-[3/4]",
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
                        Empat sektor yang sering dikerjakan — dari otomotif,
                        travel religi, F&B, sampai personal branding. Klik kartu
                        untuk melihat website-nya.
                    </p>
                </div>

                {/* Editorial magazine spread */}
                <div className="grid grid-cols-12 gap-6 md:gap-10">
                    <div className="col-span-12 md:col-span-5">
                        <ProjectCard p={projects[0]} />
                    </div>
                    <div className="col-span-12 md:col-span-5 md:col-start-8 md:mt-24">
                        <ProjectCard p={projects[1]} />
                    </div>
                    <div className="col-span-12 md:col-span-9 md:col-start-2 mt-6">
                        <ProjectCard p={projects[2]} />
                    </div>
                    <div className="col-span-12 md:col-span-4 md:col-start-3 mt-6">
                        <ProjectCard p={projects[3]} />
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
