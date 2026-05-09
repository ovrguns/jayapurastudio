import { Compass, Languages, Handshake, Zap } from "lucide-react";

const reasons = [
    {
        icon: Compass,
        title: "Tahu konteks Papua",
        desc: "Kami berbasis di Abepura. Paham kebiasaan pelanggan lokal, koneksi internet, hingga preferensi visual.",
    },
    {
        icon: Languages,
        title: "Komunikasi tanpa jargon",
        desc: "Semua dijelaskan dalam Bahasa Indonesia yang lugas. Tidak ada istilah teknis yang membingungkan.",
    },
    {
        icon: Handshake,
        title: "Harga ramah UMKM",
        desc: "Skema yang menyesuaikan skala usaha — dari yang baru mulai sampai yang ingin scale up.",
    },
    {
        icon: Zap,
        title: "Cepat dan tetap rapi",
        desc: "Rata-rata website siap rilis dalam 4–10 hari kerja, tanpa mengorbankan kualitas.",
    },
];

export const WhyUs = () => {
    return (
        <section
            data-testid="why-us-section"
            className="py-24 md:py-32 relative"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-12 gap-10">
                    {/* Visual block */}
                    <div className="col-span-12 lg:col-span-5">
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1700144068858-17d24f5c2abf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwyfHxwYXB1YSUyMGxhbmRzY2FwZSUyMG5hdHVyZXxlbnwwfHx8fDE3NzgyOTYyNjF8MA&ixlib=rb-4.1.0&q=85"
                                alt="Pemandangan alam Papua"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-jws-secondary/70 via-jws-secondary/10 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6 text-jws-bg">
                                <div className="text-xs uppercase tracking-[0.3em] opacity-80">
                                    Dari Abepura
                                </div>
                                <div className="mt-2 font-display text-3xl tracking-tight">
                                    Untuk pelaku usaha
                                    <br />
                                    di seluruh Indonesia.
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Reasons */}
                    <div className="col-span-12 lg:col-span-7 lg:pl-6">
                        <div className="text-xs uppercase tracking-[0.3em] text-jws-muted mb-4">
                            (04) Mengapa kami
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1] mb-12">
                            Dikerjakan
                            <br />
                            <span className="italic text-jws-primary">
                                satu tangan
                            </span>
                            , dengan rasa peduli.
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
                            {reasons.map((r) => {
                                const Icon = r.icon;
                                return (
                                    <div
                                        key={r.title}
                                        data-testid={`why-${r.title.split(" ")[0].toLowerCase()}`}
                                    >
                                        <div className="h-10 w-10 grid place-items-center rounded-xl bg-jws-ochre/20 text-jws-primary">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="mt-5 font-display text-xl tracking-tight">
                                            {r.title}
                                        </h3>
                                        <p className="mt-2 text-jws-muted leading-relaxed">
                                            {r.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
