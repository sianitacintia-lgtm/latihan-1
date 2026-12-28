const stats = [
  { label: "Penjualan hari ini", value: "Rp2.450.000" },
  { label: "Pesanan", value: "38" },
  { label: "Stok menipis", value: "4 produk" },
];

const sales = [
  { day: "Sen", total: 45 },
  { day: "Sel", total: 62 },
  { day: "Rab", total: 50 },
  { day: "Kam", total: 78 },
  { day: "Jum", total: 70 },
  { day: "Sab", total: 96 },
  { day: "Min", total: 84 },
];

const features = [
  { title: "Catat penjualan", text: "Setiap transaksi tersimpan rapi dan mudah dicari." },
  { title: "Pantau stok", text: "Ketahui barang yang perlu dibeli sebelum habis." },
  { title: "Baca laporan", text: "Lihat hari paling ramai lewat grafik sederhana." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f6f4] text-[#14322b]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold">TokoPantau</span>
        <nav className="flex gap-6 text-sm">
          <a href="#dashboard" className="hover:underline">Dashboard</a>
          <a href="#fitur" className="hover:underline">Fitur</a>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        <section className="py-12">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Lihat kondisi tokomu dalam satu layar
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[#4b635c]">
            Penjualan, pesanan, dan stok terkumpul di satu dashboard.
          </p>
          <a
            href="#dashboard"
            className="mt-8 inline-block rounded-lg bg-[#0f6b53] px-6 py-3 font-semibold text-white hover:bg-[#0b5341]"
          >
            Lihat contoh dashboard
          </a>
        </section>

        <section id="dashboard" className="rounded-2xl border border-[#d5e0db] bg-white p-6">
          <dl className="grid gap-4 border-b border-[#d5e0db] pb-6 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-sm text-[#4b635c]">{s.label}</dt>
                <dd className="mt-1 text-2xl font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-6 font-semibold">Penjualan minggu ini</h2>
          <div className="mt-4 flex h-48 items-end gap-3">
            {sales.map((s) => (
              <div key={s.day} className="flex h-full flex-1 flex-col justify-end text-center">
                <div className="rounded-t bg-[#0f6b53]" style={{ height: `${s.total}%` }} />
                <span className="mt-2 text-xs text-[#4b635c]">{s.day}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#4b635c]">Angka di atas hanya data contoh.</p>
        </section>

        <section id="fitur" className="mt-16 grid gap-8 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="border-t-2 border-[#0f6b53] pt-4">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-[#4b635c]">{f.text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}