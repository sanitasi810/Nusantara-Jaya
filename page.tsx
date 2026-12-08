import Link from "next/link";

const rooms = [
  {
    name: "Standard Room",
    price: "Rp 450.000",
    desc: "Kamar nyaman dengan taman wayang dan pemandangan kolam.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    features: ["WiFi Gratis", "TV Kabel", "AC", "Kamar Mandi Dalam"],
  },
  {
    name: "Deluxe Room",
    price: "Rp 650.000",
    desc: "Kamar elegan dengan hiasan wayang dan pesona hotel bintang.",
    image: "https://images.unsplash.com/photo-1618773924116-f29d9253569c?w=800&q=80",
    features: ["WiFi Gratis", "TV Kabel", "AC", "Minibar", "Pemandangan Kota"],
  },
  {
    name: "Suite Room",
    price: "Rp 1.200.000",
    desc: "Suite mewah dengan ruang tamu pribadi dan layanan VIP.",
    image: "https://images.unsplash.com/photo-1590487487571-813e6d043288?w=800&q=80",
    features: ["WiFi Gratis", "TV Kabel", "AC", "Minibar", "Ruang Tamu", "Layanan VIP"],
  },
];

const facilities = [
  { name: "Restoran Nusantara", icon: "🍽️" },
  { name: "Kolam Renang", icon: "🏊" },
  { name: "Spa & Wellness", icon: "💆" },
  { name: "Meeting Room", icon: "🏢" },
  { name: "Parkir Gratis", icon: "🅿️" },
  { name: "WiFi Gratis", icon: "📶" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=90"
            alt="Lobby Hotel Nusantara Jaya"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-transparent dark:from-navy-900 dark:via-navy-900/80 dark:to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 text-balance leading-tight">
            Kenyamanan Mewah dengan <br className="hidden md:block" />Nuansa Wayang Nusantara
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Hotel Nusantara Jaya hadirkan pengalaman menginap yang elegan, nyaman, dan dipenuhi kekayaan budaya Indonesia. Nikmati pelayanan prima dengan sentuhan wayang klasik.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="px-8 py-4 bg-gold-500 text-navy-900 font-bold rounded-xl text-lg hover:bg-gold-400 transition-colors dark:text-navy-900"
            >
              Pesan Sekarang
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl text-lg hover:bg-white/10 transition-colors dark:text-navy-900 dark:hover:bg-white"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Tentang Singkat */}
      <section className="py-20 bg-white dark:bg-navy-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy-900 dark:text-white mb-6">Tentang Hotel Nusantara Jaya</h2>
              <p className="text-muted-foreground/90 leading-relaxed mb-6">
                Hotel Nusantara Jaya merupakan salah satu hotel mewah di pusat kota dengan konsep unik yang mengangkat elemen wayang Nusantara sebagai identitas visualnya. Setiap sudut kamar dan area umum dihiasi dengan motif wayang yang elegan, menciptakan suasana yang hangat dan 예술is.
              </p>
              <p className="text-muted-foreground/90 leading-relaxed">
                Kami berkomitmen memberikan pelayanan prima, kamar yang nyaman, dan fasilitas modern untuk tamu dari seluruh dunia.
              </p>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-border/30">
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&q=80"
                alt="Kamar Hotel Nusantara Jaya"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-navy-700/90 backdrop-blur px-6 py-4 rounded-lg shadow-lg">
                <h3 className="font-bold text-navy-900 dark:text-white">Lokasi Strategis</h3>
                <p className="text-sm text-muted-foreground/90 dark:text-white/80">Jl. Nusantara Raya No. 88, Jakarta Pusat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kamar Unggulan */}
      <section className="py-20 bg-cream-50 dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold text-navy-900 dark:text-white mb-4">Kamar Unggulan</h2>
            <p className="text-muted-foreground/90">Pilih kamar yang sesuai dengan kebutuhan Anda</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div key={room.name} className="bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-lg border border-border/30 hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-navy-900 dark:text-white mb-2">{room.name}</h3>
                  <p className="text-sm text-muted-foreground/90 mb-4">{room.desc}</p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-2xl font-bold text-gold-500 dark:text-gold-400">{room.price}</span>
                    <span className="text-sm text-muted-foreground/70">/malam</span>
                  </div>
                  <ul className="space-y-2 mb-6 text-sm text-muted-foreground/80">
                    {room.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/booking?room=${encodeURIComponent(room.name)}`} className="w-full py-3 bg-navy-900 text-white text-center font-medium rounded-xl hover:bg-navy-800 transition-colors dark:hover:bg-gold-400 dark:text-navy-900">
                    Pesan Kamar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Booking Langsung */}
      <section className="py-24 bg-white dark:bg-navy-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-10 md:p-16 shadow-2xl border border-gold-500/30">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">Siap Menginap dengan Mewah?</h2>
            <p className="text-white/90 text-lg mb-10 leading-relaxed">
              Hotel Nusantara Jaya menunggu kedatangan Anda. Nikmati kamar nyaman, fasilitas lengkap, dan pelayanan prima dengan nuansa wayang Nusantara.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/booking"
                className="px-10 py-5 bg-gold-500 text-navy-900 font-bold rounded-2xl text-xl hover:bg-gold-400 transition-colors dark:text-navy-900"
              >
                Pesan Sekarang
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border-2 border-white text-white font-bold rounded-2xl text-xl hover:bg-white/10 transition-colors dark:text-navy-900 dark:hover:bg-white"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Cepat */}
      <section className="py-20 bg-white dark:bg-navy-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-navy-900 dark:text-white mb-4">Fasilitas Hotel</h2>
          </div>
          <div className="grid md:grid-cols-6 gap-4">
            {facilities.map((f) => (
              <div key={f.name} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-secondary/50 dark:bg-navy-700/50 hover:bg-gold-100 dark:hover:bg-gold-500/20 transition-colors">
                <span className="text-2xl">{f.icon}</span>
                <span className="text-sm font-medium text-navy-900 dark:text-white">{f.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
