export default function App() {
  // --- Basic state ---
  const services = [
    { id: "winterize", name: "Outboard Winterization (per engine)", price: 299 },
    { id: "diagnostic", name: "Diagnostic + Inspection (mobile)", price: 149 },
    { id: "audio-consult", name: "Marine Audio Consult (in‑person)", price: 99 },
    { id: "audio-build", name: "Pro Audio System Build — Quote Appt", price: 0 },
    { id: "oil-change", name: "Outboard Oil & Filter Service", price: 189 },
  ];

  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [date, setDate] = React.useState<string>("");
  const [time, setTime] = React.useState<string>("");
  const [name, setName] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [phone, setPhone] = React.useState<string>("");
  const [boat, setBoat] = React.useState<string>("");
  const [notes, setNotes] = React.useState<string>("");
  const [submitted, setSubmitted] = React.useState(false);

  const total = selectedServices.reduce((sum, id) => {
    const svc = services.find(s => s.id === id);
    return sum + (svc ? svc.price : 0);
  }, 0);

  function toggleService(id: string) {
    setSelectedServices(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function asVCard() {
    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Full Send Mobile Marine",
      "TEL;TYPE=CELL:9782832240",
      "TEL;TYPE=CELL:9783876447",
      "EMAIL:fullsendmobilemarine@gmail.com",
      "END:VCARD"
    ].join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Minimal validation
    if (!name || !phone || !date || !time || selectedServices.length === 0) {
      alert("Please select at least one service and fill in name, phone, date, and time.");
      return;
    }

    // Compose email via mailto (no backend needed for MVP). You can swap this for EmailJS / server later.
    const svcLines = selectedServices.map(id => {
      const s = services.find(x => x.id === id)!;
      const price = s.price > 0 ? `$${s.price}` : "Quote";
      return `• ${s.name} — ${price}`;
    }).join("%0D%0A");

    const subject = encodeURIComponent("New Booking Request — Full Send Mobile Marine");
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "(not provided)"}\nBoat: ${boat || "(not provided)"}\nDate: ${date}\nTime: ${time}\n\nServices:\n${svcLines}\n\nNotes:\n${notes || "(none)"}\n\nTotal (est.): $${total}`
    );

    window.location.href = `mailto:fullsendmobilemarine@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen w-full bg-slate-900 text-slate-100 relative">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1504595403659-9088ce801e29?q=80&w=2000&auto=format&fit=crop" alt="Offshore performance boat" className="h-[42vh] w-full object-cover opacity-70"/>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/50 to-slate-900"></div>
        <div className="absolute inset-x-0 bottom-6 flex flex-col items-center px-4">
          <h1 className="text-3xl md:text-4xl font-extrabold italic tracking-wide text-amber-300 drop-shadow">Full Send Mobile Marine</h1>
          <p className="mt-2 text-center text-sm md:text-base text-white/90 max-w-3xl">“You work hard for your boat — we’ll work hard to protect it.”<br/>“Every job filmed. Every detail done right.”</p>
          <div className="mt-3 text-xs text-white/80">Connor: <a href="tel:+19782832240" className="underline">978‑283‑2240</a> · James: <a href="tel:+19783876447" className="underline">978‑387‑6447</a></div>
        </div>
      </div>

      {/* Booking Card */}
      <div className="mx-auto max-w-5xl p-4 md:p-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Services */}
          <div className="md:col-span-2 bg-amber-300 text-slate-900 rounded-2xl shadow-xl p-5">
            <h2 className="text-xl font-extrabold tracking-wide">Select Services</h2>
            <p className="text-sm text-slate-800/80 mb-3">Outboard only · Mobile to Gloucester, MA and surrounding</p>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s.id} className="flex items-center justify-between bg-white/70 hover:bg-white rounded-xl px-3 py-2 transition">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="scale-110" checked={selectedServices.includes(s.id)} onChange={() => toggleService(s.id)} />
                    <span className="font-semibold">{s.name}</span>
                  </label>
                  <span className="text-sm font-bold">{s.price > 0 ? `$${s.price}` : "Quote"}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between mt-4">
              <span className="text-slate-800 font-semibold">Estimated Total</span>
              <span className="text-xl font-extrabold">${total}</span>
            </div>
          </div>

          {/* Details */}
          <form onSubmit={handleSubmit} className="bg-white/10 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-lg font-bold">Your Details</h3>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" className="w-full rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email (optional)" className="w-full rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
            <input value={boat} onChange={e=>setBoat(e.target.value)} placeholder="Boat make/model (optional)" className="w-full rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
              <input type="time" value={time} onChange={e=>setTime(e.target.value)} className="rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none" />
            </div>
            <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (dock access, marina, special requests)" rows={4} className="w-full rounded-xl bg-white/90 text-slate-900 px-3 py-2 outline-none"></textarea>
            <button type="submit" className="w-full bg-amber-300 text-slate-900 font-extrabold rounded-xl py-3 shadow hover:brightness-95 transition">Request Booking</button>
            {submitted && (
              <p className="text-xs text-emerald-300">Thanks! Your email app should have opened with all your booking details. We’ll confirm ASAP.</p>
            )}
          </form>
        </div>

        {/* Badges / QR */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <div className="bg-white/5 rounded-2xl p-4">
            <div className="text-sm font-semibold text-white/90">Save our contact (vCard)</div>
            <pre className="text-xs whitespace-pre-wrap mt-2 p-3 rounded-xl bg-black/40">{asVCard()}</pre>
            <p className="text-xs text-white/70 mt-2">We can turn this into a downloadable .vcf, or a QR that auto-saves to phones.</p>
          </div>
          <div className="bg-white/5 rounded-2xl p-4">
            <div className="text-sm font-semibold text-white/90">Online payments & calendar</div>
            <ul className="text-xs text-white/80 list-disc ml-4 mt-2 space-y-1">
              <li>Optional: Connect Stripe for deposits or prepaid services.</li>
              <li>Optional: Sync to Google Calendar (auto-add confirmed bookings).</li>
              <li>Optional: Replace mailto with EmailJS or a serverless function.</li>
            </ul>
          </div>
        </div>

        <footer className="text-center text-white/60 text-xs mt-10 pb-6">© {new Date().getFullYear()} Full Send Mobile Marine — Gloucester, MA</footer>
      </div>
    </div>
  );
}
