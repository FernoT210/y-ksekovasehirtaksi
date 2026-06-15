'use client'

export default function YuksekovaSehirTaksi() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-transparent to-black" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-2 rounded-full text-sm mb-6">
              7/24 Güvenli ve Hızlı Ulaşım
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Yüksekova
              <span className="block text-yellow-400">Şehir Taksi</span>
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-3xl bg-yellow-400 text-black flex items-center justify-center text-3xl font-black shadow-2xl">
                YŞ
              </div>

              <div>
                <p className="text-yellow-400 font-semibold uppercase tracking-[4px] text-sm">
                  Premium Taksi Hizmeti
                </p>
                <h2 className="text-2xl font-bold">
                  Yüksekova Şehir Taksi
                </h2>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Hotel Oslo LC Waikiki önü Şehir Taksi Durağı&apos;ndan 7/24 güvenilir taksi hizmeti. Deneyimli şoförlerimiz ve konforlu aracımız ile günün her saati hizmetinizdeyiz.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="tel:+905323184073"
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-2xl"
              >
                📞 Hemen Ara
              </a>

              <a
                href="https://wa.me/905323184073"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:border-yellow-400 hover:text-yellow-400 px-8 py-4 rounded-2xl transition-all duration-300"
              >
                WhatsApp İletişim
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-20 rounded-full" />

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl">
              <img
                src="/mnt/data/WhatsApp Image 2026-05-14 at 15.36.29(2).jpeg"
                alt="Taksi"
                className="rounded-3xl w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <p className="text-gray-400 text-lg">
            Konforlu, güvenli ve hızlı ulaşım deneyimi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-400/40 transition-all duration-300">
            <div className="text-5xl mb-5">🚖</div>
            <h3 className="text-2xl font-bold mb-3">7/24 Hizmet</h3>
            <p className="text-gray-400 leading-relaxed">
              Günün her saati hızlı ulaşım desteği sağlıyoruz.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-400/40 transition-all duration-300">
            <div className="text-5xl mb-5">🛡️</div>
            <h3 className="text-2xl font-bold mb-3">Güvenli Yolculuk</h3>
            <p className="text-gray-400 leading-relaxed">
              Deneyimli şoför kadrosu ve düzenli bakımlı araçlar.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-400/40 transition-all duration-300">
            <div className="text-5xl mb-5">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Hızlı Ulaşım</h3>
            <p className="text-gray-400 leading-relaxed">
              Yüksekova&apos;nın her noktasına kısa sürede ulaşım.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white/5 border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/mnt/data/WhatsApp Image 2026-05-14 at 15.36.10(1).jpeg"
                alt="Araç"
                className="rounded-3xl shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Hizmetlerimiz
              </h2>

              <div className="mb-8 bg-yellow-400/10 border border-yellow-400/30 rounded-3xl p-6">
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">Durak Adresimiz</h3>
                <p className="text-gray-300 text-lg">Hotel Oslo LC Waikiki önü Şehir Taksi Durağı</p>
                <p className="text-gray-300 text-lg mt-2">Telefon / WhatsApp: 0532 318 40 73</p>
              </div>

              <div className="space-y-5 text-lg text-gray-300">
                <div className="flex items-center gap-4 bg-black/20 rounded-2xl p-5 border border-white/10">
                  <span className="text-yellow-400 text-3xl">✔</span>
                  Şehir içi ulaşım hizmeti
                </div>

                <div className="flex items-center gap-4 bg-black/20 rounded-2xl p-5 border border-white/10">
                  <span className="text-yellow-400 text-3xl">✔</span>
                  Havalimanı transfer hizmeti
                </div>

                <div className="flex items-center gap-4 bg-black/20 rounded-2xl p-5 border border-white/10">
                  <span className="text-yellow-400 text-3xl">✔</span>
                  Şehirler arası özel yolculuk
                </div>

                <div className="flex items-center gap-4 bg-black/20 rounded-2xl p-5 border border-white/10">
                  <span className="text-yellow-400 text-3xl">✔</span>
                  Güvenli gece ulaşımı
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-300 text-black rounded-[40px] p-12 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Taksi Çağırmak Çok Kolay
          </h2>

          <p className="text-xl mb-10 opacity-80">
            Hemen bizi arayın, bulunduğunuz noktaya en yakın aracımızı yönlendirelim.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="tel:+905323184073"
              className="bg-black text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300"
            >
              📞 0532 318 40 73
            </a>

            <a
              href="https://wa.me/905323184073"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300"
            >
              WhatsApp&apos;tan Yaz
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        <p>
          © 2026 Yüksekova Şehir Taksi — Tüm Hakları Saklıdır.
        </p>
      </footer>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Müşteri Yorumları
          </h2>
          <p className="text-gray-400 text-lg">
            Yolcularımızın memnuniyeti bizim için önceliktir.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
            <p className="text-gray-300 leading-relaxed mb-5">
              Çok hızlı geldiler ve araç oldukça temizdi. Kesinlikle tavsiye ederim.
            </p>
            <h4 className="font-bold">Mehmet K.</h4>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
            <p className="text-gray-300 leading-relaxed mb-5">
              Gece geç saatte güvenli şekilde eve ulaştım. Çok memnun kaldım.
            </p>
            <h4 className="font-bold">Zeynep A.</h4>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
            <p className="text-gray-300 leading-relaxed mb-5">
              Şoför çok ilgiliydi ve fiyat konusunda yardımcı oldular.
            </p>
            <h4 className="font-bold">Ahmet T.</h4>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white/5 border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Araç Galerimiz
            </h2>
            <p className="text-gray-400 text-lg">
              Konforlu ve bakımlı araçlarımız ile hizmetinizdeyiz.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <img
              src="/mnt/data/WhatsApp Image 2026-05-14 at 15.36.10(1).jpeg"
              className="rounded-3xl h-72 w-full object-cover"
              alt="Taksi"
            />

            <img
              src="/mnt/data/WhatsApp Image 2026-05-14 at 15.36.29(2).jpeg"
              className="rounded-3xl h-72 w-full object-cover"
              alt="Araç"
            />

            <img
              src="/mnt/data/WhatsApp Image 2026-05-14 at 15.36.10(1).jpeg"
              className="rounded-3xl h-72 w-full object-cover"
              alt="Şehir Taksi"
            />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Bize Ulaşın
          </h2>
          <p className="text-gray-400 text-lg">
            Hotel Oslo LC Waikiki önü Şehir Taksi Durağı&apos;nda hizmet vermekteyiz.
          </p>
        </div>

        <div className="rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
          <iframe
            title="Harita"
            src="https://www.google.com/maps?q=Hotel%20Oslo%20LC%20Waikiki%20Y%C3%BCksekova&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
          />
        </div>
      </section>

      {/* Taxi Call System */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Online Taksi Çağır
            </h2>
            <p className="text-gray-400 text-lg">
              Formu doldurun, size en yakın taksiyi yönlendirelim.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl shadow-2xl">
              <div className="space-y-5">
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="Telefon Numaranız"
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <input
                  type="text"
                  placeholder="Bulunduğunuz Konum"
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <textarea
                  placeholder="Ek Not"
                  rows={4}
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
                />

                <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black py-4 rounded-2xl transition-all duration-300 text-lg shadow-2xl">
                  🚕 Taksi Çağır
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-yellow-400">
                  Ortalama Varış Süresi
                </h3>
                <p className="text-5xl font-black">3-5 DK</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-yellow-400">
                  Aktif Araç Sayısı
                </h3>
                <p className="text-5xl font-black">24+</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-yellow-400">
                  7/24 Destek
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Günün her saati kesintisiz ulaşım desteği.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Preview */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              Mobil Uyumlu
              <span className="block text-yellow-400">Akıllı Sistem</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              iPhone ve Android cihazlarda kusursuz çalışan modern tasarım sayesinde müşterileriniz kolayca taksi çağırabilir.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-lg">
                <span className="text-yellow-400 text-2xl">✔</span>
                Tek tıkla arama sistemi
              </div>

              <div className="flex items-center gap-4 text-lg">
                <span className="text-yellow-400 text-2xl">✔</span>
                WhatsApp hızlı iletişim
              </div>

              <div className="flex items-center gap-4 text-lg">
                <span className="text-yellow-400 text-2xl">✔</span>
                Konum destekli çağrı sistemi
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-[320px] h-[650px] rounded-[50px] border-[10px] border-gray-800 bg-black shadow-[0_0_80px_rgba(250,204,21,0.25)] overflow-hidden relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-800 rounded-b-3xl z-20" />

              <div className="h-full bg-gradient-to-b from-yellow-400 to-yellow-600 p-6 flex flex-col justify-between text-black">
                <div>
                  <h3 className="text-3xl font-black mt-10 mb-2">
                    Yüksekova
                  </h3>
                  <p className="font-semibold text-lg">
                    Şehir Taksi
                  </p>
                </div>

                <div className="bg-black text-white rounded-3xl p-6 shadow-2xl">
                  <p className="text-lg mb-3 opacity-70">En Yakın Taksi</p>
                  <h4 className="text-4xl font-black mb-2">2 DK</h4>
                  <p className="opacity-70">Bulunduğunuz konuma geliyor</p>
                </div>

                <button className="bg-black text-white py-5 rounded-3xl text-xl font-black shadow-2xl">
                  🚕 Taksi Çağır
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        <p>
          © 2026 Yüksekova Şehir Taksi — Tüm Hakları Saklıdır.
        </p>
      </footer>
    </div>
  )
}
