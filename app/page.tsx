import Image from "next/image";

const shops = [
  { name: "Marina Supermarket", info: "Groceries, dairy, cleaning, snacks", dist: "0.3 km", open: true, icon: "🏪" },
  { name: "Clean Wash Laundry", info: "Wash, iron, dry clean", dist: "0.6 km", open: true, icon: "🧺" },
  { name: "Anbu Tiffin Cart", info: "Tiffin, snacks, tea", dist: "0.4 km", open: true, icon: "🍢" },
  { name: "Lakshmi Bags & Fancy", info: "Bags, accessories, gifts", dist: "0.9 km", open: false, icon: "👜" },
];

const categories = [
  { label: "Grocery", icon: "🛒" },
  { label: "Milk & dairy", icon: "🥛" },
  { label: "Laundry", icon: "🧺" },
  { label: "Snacks", icon: "🍪" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <header className="bg-red-700 px-4 py-3 text-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Image
            src="/logo.jpeg"
            alt="DHMS logo"
            width={48}
            height={48}
            className="rounded-xl bg-white"
          />
          <div>
            <p className="text-lg font-bold">DHMS</p>
            <p className="text-xs opacity-90">Digital Hub for Merchants and Services</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16">
        <section className="-mx-4 rounded-b-3xl bg-red-800 px-4 pb-6 pt-5 text-white">
          <h1 className="max-w-xs text-3xl font-extrabold leading-tight">
            Everything you need, from shops next door
          </h1>
          <p className="mt-2 opacity-90">Order daily essentials from nearby shops.</p>
          <input
            placeholder="Search shops or items"
            className="mt-4 w-full rounded-xl bg-white px-4 py-3 text-stone-900"
          />
        </section>

        <h2 className="mb-3 mt-6 text-xl font-bold">Browse by need</h2>
        <div className="grid grid-cols-4 gap-3">
          {categories.map((c) => (
            <div key={c.label} className="rounded-2xl border border-amber-200 bg-white p-3 text-center text-sm font-medium">
              <div className="text-3xl">{c.icon}</div>
              {c.label}
            </div>
          ))}
        </div>

        <h2 className="mb-3 mt-6 text-xl font-bold">Shops near you</h2>
        <div className="space-y-3">
          {shops.map((s) => (
            <div key={s.name} className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-white p-3">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-amber-100 text-3xl">{s.icon}</div>
              <div className="flex-1">
                <p className="font-bold">{s.name}</p>
                <p className="text-sm text-stone-500">{s.info}</p>
                <p className="text-sm">
                  <span className={s.open ? "font-bold text-green-700" : "font-bold text-red-700"}>
                    {s.open ? "Open" : "Closed"}
                  </span>{" "}
                  · {s.dist}
                </p>
              </div>
              <button
                disabled={!s.open}
                className="rounded-xl bg-red-700 px-4 py-2 font-bold text-white disabled:opacity-40"
              >
                Order
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}