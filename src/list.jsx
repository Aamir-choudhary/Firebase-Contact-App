import React, { useMemo, useState } from "react";
import { ChevronRight, Check, MapPin, Upload, X } from "lucide-react";

/**
 * SpaceOn — Modern Listing Flow (refined)
 * - New **StepperRail** (clean number circles + subtle rail)
 * - Replaced old chips with **Segmented** (single select) and **CheckTile/OptionTile** (card tiles)
 * - Tighter, calmer visuals matching a modern marketplace
 */

export default function ListingFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    area: "",
    title: "",
    vertical: "",
    category: "",
    subcategory: "",
    role: "",
    accessType: [],
    unitType: "Indoor",
    size: "",
    features: [],
    duration: "",
    photos: [],
    description: "",
    city: "",
    areaLocality: "",
    mapLink: "",
    price: "",
    priceUnit: "month",
    paymentMethod: [],
    rules: "",
    hostName: "",
    hostEmail: "",
    hostPhone: "",
    idType: "",
    idNumber: "",
    agreeRights: false,
    packageId: "",
  });

  const steps = [
    {
      key: "area",
      short: "Area",
      title: "Pick an area",
      desc: "Tell us what you want to list.",
    },
    {
      key: "title",
      short: "Title",
      title: "Name your listing",
      desc: "Keep it crisp and descriptive.",
    },
    {
      key: "taxonomy",
      short: "Category",
      title: "Choose a category",
      desc: "We’ll route your ad to the right place.",
    },
    {
      key: "role",
      short: "Role",
      title: "Who are you?",
      desc: "Landlord or Agent.",
    },
    {
      key: "details",
      short: "Details",
      title: "Space details",
      desc: "Size, access and features.",
    },
    {
      key: "location",
      short: "Location",
      title: "Where is it?",
      desc: "Add city and area; preview on map.",
    },
    {
      key: "pricing",
      short: "Pricing",
      title: "Set pricing & terms",
      desc: "Price, unit and rules.",
    },
    {
      key: "host",
      short: "Host",
      title: "Host verification",
      desc: "Basic identity for trust & safety.",
    },
    {
      key: "packages",
      short: "Package",
      title: "Select a package",
      desc: "Boost visibility with Pro/Elite.",
    },
    {
      key: "review",
      short: "Review",
      title: "Review & publish",
      desc: "Double‑check before posting.",
    },
  ];

  const goNext = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));
  const setPatch = (patch) => setForm((f) => ({ ...f, ...patch }));
  const toggleInArray = (key, value) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value)
        ? f[key].filter((x) => x !== value)
        : [...f[key], value],
    }));

  const removePhoto = (idx) =>
    setForm((f) => ({ ...f, photos: f.photos.filter((_, i) => i !== idx) }));
  const handleFiles = (files) => {
    const list = Array.from(files).slice(0, 12);
    const previews = list.map((file) => ({ name: file.name, size: file.size }));
    setForm((f) => ({ ...f, photos: [...f.photos, ...previews] }));
  };

  const canContinue = useMemo(() => {
    switch (step) {
      case 0:
        return !!form.area;
      case 1:
        return form.title.trim().length >= 8;
      case 2:
        return !!form.vertical && !!form.category && !!form.subcategory;
      case 3:
        return !!form.role;
      case 4:
        return !!form.unitType && !!form.size;
      case 5:
        return !!form.city && !!form.areaLocality;
      case 6:
        return !!form.price && !!form.priceUnit;
      case 7:
        return !!form.hostName && !!form.hostPhone && form.agreeRights;
      case 8:
        return !!form.packageId;
      default:
        return true;
    }
  }, [step, form]);

  const onSubmit = (e) => {
    e.preventDefault();
    alert("Submitted! See console payload.");
    console.log("Listing payload", form);
  };

  const progress = (step / (steps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-[#020A64]" />
            <span className="font-semibold">SpaceOn</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="hidden sm:block">Help</span>
            <span className="hidden sm:block">Autosave on</span>
          </div>
        </div>
      </header>

      {/* Stepper under navbar */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <StepperRail steps={steps} step={step} />
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-[#020A64] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <SectionHeader
          index={step + 1}
          total={steps.length}
          title={steps[step].title}
          desc={steps[step].desc}
        />

        <form onSubmit={onSubmit} className="space-y-6">
          {step === 0 && (
            <Card>
              <StepArea
                value={form.area}
                onChange={(area) => setPatch({ area })}
              />
            </Card>
          )}

          {step === 1 && (
            <Card>
              <StepTitle
                value={form.title}
                onChange={(title) => setPatch({ title })}
              />
            </Card>
          )}

          {step === 2 && (
            <Card>
              <StepTaxonomy
                vertical={form.vertical}
                category={form.category}
                subcategory={form.subcategory}
                onChange={setPatch}
              />
            </Card>
          )}

          {step === 3 && (
            <Card>
              <StepRole
                value={form.role}
                onChange={(role) => setPatch({ role })}
              />
            </Card>
          )}

          {step === 4 && (
            <Card>
              <StepDetails
                form={form}
                setUnit={(unitType) => setPatch({ unitType })}
                setSize={(size) => setPatch({ size })}
                toggleAccess={(v) => toggleInArray("accessType", v)}
                toggleFeature={(v) => toggleInArray("features", v)}
                setDescription={(description) => setPatch({ description })}
                handleFiles={handleFiles}
                removePhoto={removePhoto}
                setDuration={(duration) => setPatch({ duration })}
              />
            </Card>
          )}

          {step === 5 && (
            <Card>
              <StepLocation
                city={form.city}
                areaLocality={form.areaLocality}
                mapLink={form.mapLink}
                onChange={setPatch}
              />
            </Card>
          )}

          {step === 6 && (
            <Card>
              <StepPricing
                price={form.price}
                priceUnit={form.priceUnit}
                paymentMethod={form.paymentMethod}
                rules={form.rules}
                onChange={setPatch}
                togglePay={(v) => toggleInArray("paymentMethod", v)}
              />
            </Card>
          )}

          {step === 7 && (
            <Card>
              <StepHost
                hostName={form.hostName}
                hostEmail={form.hostEmail}
                hostPhone={form.hostPhone}
                idType={form.idType}
                idNumber={form.idNumber}
                agreeRights={form.agreeRights}
                onChange={setPatch}
              />
            </Card>
          )}

          {step === 8 && (
            <Card>
              <StepPackages
                selected={form.packageId}
                onSelect={(packageId) => setPatch({ packageId })}
              />
            </Card>
          )}

          {step === 9 && (
            <Card>
              <StepReview form={form} />
            </Card>
          )}

          {/* Sticky footer actions */}
          <div className="sticky bottom-4 z-30">
            <div className="flex items-center justify-between rounded-xl border bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
              <button
                type="button"
                onClick={goPrev}
                className="rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100 disabled:opacity-40"
                disabled={step === 0}
              >
                Back
              </button>
              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canContinue}
                  className="flex items-center gap-2 rounded-xl bg-[#020A64] px-5 py-2 text-white shadow-md disabled:opacity-40"
                >
                  Continue <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-white shadow-md"
                >
                  Publish Listing
                </button>
              )}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

/* ---------- Stepper (rail style) ---------- */
function StepperRail({ steps, step }) {
  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-max items-center gap-4">
        {steps.map((s, i) => {
          const active = i === step;
          const done = i < step;
          return (
            <div key={s.key} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold transition ${active ? "border-[#020A64] bg-[#020A64] text-white" : done ? "border-[#020A64] bg-white text-[#020A64]" : "border-gray-300 bg-white text-gray-600"}`}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <div
                  className={`mt-1 text-[11px] ${active ? "text-[#020A64]" : "text-gray-500"}`}
                >
                  {s.short}
                </div>
              </div>
              {i !== steps.length - 1 && (
                <div
                  className={`h-[2px] w-10 rounded-full sm:w-16 ${i < step ? "bg-[#020A64]" : "bg-gray-200"}`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Section + Shell ---------- */
function SectionHeader({ index, total, title, desc }) {
  return (
    <div className="mb-4 rounded-2xl border bg-white/70 p-4 backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-wide text-[#020A64] uppercase">
            Step {index}/{total}
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-gray-600">{desc}</p>
        </div>
        <div className="hidden text-xs text-gray-500 sm:block">Modern UI</div>
      </div>
    </div>
  );
}

function Card({ children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-sm">
      {children}
    </section>
  );
}

/* ---------- Steps ---------- */
function StepArea({ value, onChange }) {
  const AREAS = [
    { id: "motors", label: "Motors", icon: "🚗" },
    { id: "jobs", label: "Jobs", icon: "👔" },
    { id: "pfs", label: "Property for Sale", icon: "🏠" },
    { id: "pfr", label: "Property for Rent", icon: "🏢" },
    { id: "community", label: "Community", icon: "🧑‍🤝‍🧑" },
    { id: "classifieds", label: "Classifieds", icon: "📦" },
  ];
  return (
    <section>
      <h2 className="mb-2 text-2xl font-bold">What are you listing today?</h2>
      <p className="mb-6 text-gray-600">
        Select the area that best suits your ad.
      </p>
      <TileGrid cols={3}>
        {AREAS.map((a) => (
          <OptionTile
            key={a.id}
            active={value === a.id}
            onClick={() => onChange(a.id)}
            title={a.label}
            subtitle=""
            icon={a.icon}
          />
        ))}
      </TileGrid>
    </section>
  );
}

function StepTitle({ value, onChange }) {
  return (
    <section className="max-w-2xl">
      <h2 className="mb-2 text-2xl font-bold">
        Enter a short title to describe your listing
      </h2>
      <p className="mb-6 text-gray-600">
        Make your title informative and attractive.
      </p>
      <div className="relative">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
          placeholder="e.g. 49,464 sq ft Warehouse with 150 kW power"
        />
        <span className="absolute top-3 right-3 text-xs text-gray-400">
          8+ chars
        </span>
      </div>
    </section>
  );
}

function StepTaxonomy({ vertical, category, subcategory, onChange }) {
  const VERTICALS = [
    { id: "commercial", label: "Commercial" },
    { id: "residential", label: "Residential" },
  ];
  const CATEGORIES = {
    commercial: [
      "Office",
      "Retail",
      "Industrial",
      "Staff Accommodation",
      "Shop",
      "Warehouse",
      "Commercial Floor",
      "Commercial Building",
      "Commercial Villa",
    ],
    residential: ["Apartment", "Villa", "Townhouse", "Room"],
  };
  const SUBS = {
    Warehouse: ["Cold Storage", "Dry Storage", "Racking", "Outdoor Yard"],
    Office: ["Co-working", "Private Office"],
    Retail: ["Showroom", "Kiosk"],
    Apartment: ["Studio", "1 BHK", "2 BHK"],
  };

  return (
    <section className="space-y-6">
      <Field label="Choose vertical">
        <Segmented
          options={VERTICALS}
          value={vertical}
          onChange={(id) =>
            onChange({ vertical: id, category: "", subcategory: "" })
          }
        />
      </Field>

      {!!vertical && (
        <Field label="Choose category">
          <TileGrid>
            {CATEGORIES[vertical].map((c) => (
              <OptionTile
                key={c}
                title={c}
                active={category === c}
                onClick={() => onChange({ category: c, subcategory: "" })}
              />
            ))}
          </TileGrid>
        </Field>
      )}

      {!!category && (
        <Field label="Choose subcategory">
          <TileGrid>
            {(SUBS[category] || ["General"]).map((sc) => (
              <OptionTile
                key={sc}
                title={sc}
                active={subcategory === sc}
                onClick={() => onChange({ subcategory: sc })}
              />
            ))}
          </TileGrid>
        </Field>
      )}
    </section>
  );
}

function StepRole({ value, onChange }) {
  const roles = [
    { id: "landlord", label: "Landlord", icon: "🧑‍🌾" },
    { id: "agent", label: "Agent", icon: "🧑‍💼" },
  ];
  return (
    <section>
      <h3 className="mb-4 text-lg font-semibold">
        Are you a landlord or an agent?
      </h3>
      <TileGrid cols={2}>
        {roles.map((r) => (
          <OptionTile
            key={r.id}
            active={value === r.id}
            onClick={() => onChange(r.id)}
            title={r.label}
            icon={r.icon}
          />
        ))}
      </TileGrid>
    </section>
  );
}

function StepDetails({
  form,
  setUnit,
  setSize,
  setDuration,
  toggleAccess,
  toggleFeature,
  setDescription,
  handleFiles,
  removePhoto,
}) {
  const ACCESS = ["Drive-up", "Elevator", "24×7", "Assisted Pickup/Delivery"];
  const UNITS = [
    "Indoor",
    "Outdoor",
    "Refrigerated",
    "Frozen",
    "Climate Control",
  ];
  const FEATURES = [
    "Racking Storage",
    "CCTV",
    "Fire Safety",
    "Power 150 kW",
    "Tyre Storage",
    "Barcode Tracking",
  ];

  return (
    <section className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Access type">
          <TileGrid>
            {ACCESS.map((a) => (
              <CheckTile
                key={a}
                checked={form.accessType.includes(a)}
                onClick={() => toggleAccess(a)}
                title={a}
              />
            ))}
          </TileGrid>
        </Field>
        <Field label="Unit type">
          <Segmented
            options={UNITS.map((u) => ({ id: u, label: u }))}
            value={form.unitType}
            onChange={setUnit}
          />
        </Field>
        <Field label="Size">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            placeholder="e.g. 49,464 sq ft"
            value={form.size}
            onChange={(e) => setSize(e.target.value)}
          />
        </Field>
        <Field label="Duration">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            placeholder="Monthly / Yearly / 6 months"
            value={form.duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Features">
        <TileGrid>
          {FEATURES.map((f) => (
            <CheckTile
              key={f}
              checked={form.features.includes(f)}
              onClick={() => toggleFeature(f)}
              title={f}
            />
          ))}
        </TileGrid>
      </Field>

      <Field label="Description">
        <textarea
          className="min-h-[120px] w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
          placeholder="Describe the space, power, access, policies…"
          value={form.description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Field>

      <Field label="Photos (up to 12)">
        <div className="rounded-xl border bg-gray-50 p-4">
          <label className="flex w-full cursor-pointer items-center gap-3">
            <div className="rounded-lg border bg-white p-2">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <div className="font-medium">Click to upload</div>
              <div className="text-xs text-gray-500">JPG/PNG, max 12 files</div>
            </div>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>
          {!!form.photos.length && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {form.photos.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-lg border bg-white px-3 py-2 text-sm"
                >
                  <span className="truncate">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    className="rounded p-1 hover:bg-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Field>
    </section>
  );
}

function StepLocation({ city, areaLocality, mapLink, onChange }) {
  return (
    <section className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="City">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={city}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="e.g. Dubai"
          />
        </Field>
        <Field label="Area / Locality">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={areaLocality}
            onChange={(e) => onChange({ areaLocality: e.target.value })}
            placeholder="e.g. Jebel Ali"
          />
        </Field>
      </div>
      <Field label="Search on map">
        <div className="relative">
          <MapPin className="absolute top-3 left-3 h-5 w-5 text-gray-400" />
          <input
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-3 pl-10 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={mapLink}
            onChange={(e) => onChange({ mapLink: e.target.value })}
            placeholder="Paste or type a location"
          />
        </div>
      </Field>
      <div className="overflow-hidden rounded-xl border bg-gray-50">
        <div className="aspect-video w-full bg-[url('https://maps.gstatic.com/tactile/basepage/pegman_sherlock.png')] bg-cover bg-center opacity-10" />
        <div className="px-4 py-3 text-xs text-gray-600">
          Map preview (connect Google Maps Embed / Places Autocomplete)
        </div>
      </div>
    </section>
  );
}

function StepPricing({
  price,
  priceUnit,
  paymentMethod,
  rules,
  onChange,
  togglePay,
}) {
  const UNITS = ["day", "week", "month", "year"];
  const METHODS = ["Online", "Cash", "Bank Transfer"];
  return (
    <section className="space-y-6">
      <div className="grid max-w-xl items-end gap-4 sm:grid-cols-[1fr_auto]">
        <Field label="Price">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={price}
            onChange={(e) => onChange({ price: e.target.value })}
            placeholder="e.g. 2500000"
          />
        </Field>
        <div>
          <label className="mb-2 block text-sm font-medium">Per</label>
          <select
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={priceUnit}
            onChange={(e) => onChange({ priceUnit: e.target.value })}
          >
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Field label="Preferred payment methods">
        <TileGrid>
          {METHODS.map((m) => (
            <CheckTile
              key={m}
              checked={paymentMethod.includes(m)}
              onClick={() => togglePay(m)}
              title={m}
            />
          ))}
        </TileGrid>
      </Field>

      <Field label="Host rules & policies">
        <textarea
          className="min-h-[120px] w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
          value={rules}
          onChange={(e) => onChange({ rules: e.target.value })}
          placeholder="Add rules, access hours, insurance requirements…"
        />
      </Field>
    </section>
  );
}

function StepHost({
  hostName,
  hostEmail,
  hostPhone,
  idType,
  idNumber,
  agreeRights,
  onChange,
}) {
  return (
    <section className="max-w-3xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={hostName}
            onChange={(e) => onChange({ hostName: e.target.value })}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            type="email"
            value={hostEmail}
            onChange={(e) => onChange({ hostEmail: e.target.value })}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone number">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={hostPhone}
            onChange={(e) => onChange({ hostPhone: e.target.value })}
            placeholder="+971…"
          />
        </Field>
        <Field label="ID type">
          <select
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={idType}
            onChange={(e) => onChange({ idType: e.target.value })}
          >
            <option value="">Select</option>
            <option>Emirates ID</option>
            <option>Passport</option>
            <option>Trade License</option>
          </select>
        </Field>
        <Field label="ID number">
          <input
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 outline-none focus:border-transparent focus:ring-2 focus:ring-[#020A64]"
            value={idNumber}
            onChange={(e) => onChange({ idNumber: e.target.value })}
            placeholder="ID number"
          />
        </Field>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={agreeRights}
          onChange={(e) => onChange({ agreeRights: e.target.checked })}
        />
        <span>
          I agree to consumer rights, storage protection plans, and platform
          terms.
        </span>
      </label>
    </section>
  );
}

function StepPackages({ selected, onSelect }) {
  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: 0,
      unit: "AED",
      period: "free",
      features: ["Standard listing", "7-day visibility", "Up to 5 photos"],
      cta: "Choose Basic",
    },
    {
      id: "pro",
      name: "Pro",
      price: 99,
      unit: "AED",
      period: "month",
      popular: true,
      features: [
        "Priority in search",
        "30-day boost",
        "Up to 15 photos",
        "Highlight badge",
      ],
      cta: "Choose Pro",
    },
    {
      id: "elite",
      name: "Elite",
      price: 249,
      unit: "AED",
      period: "month",
      features: [
        "Top of category",
        "Auto re-bump",
        "Featured placement",
        "Dedicated support",
      ],
      cta: "Choose Elite",
    },
  ];

  return (
    <section>
      <h3 className="mb-1 text-xl font-semibold">
        Select a package that works for you
      </h3>
      <p className="mb-6 text-gray-600">
        Upgrade to boost visibility and increase bookings.
      </p>
      <TileGrid cols={3}>
        {plans.map((p) => (
          <OptionTile
            key={p.id}
            active={selected === p.id}
            onClick={() => onSelect(p.id)}
            title={p.name}
            subtitle={`${p.unit} ${p.price} ${p.period}`}
            badge={p.popular ? "Most Popular" : undefined}
            footer={
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-[#020A64]" /> {f}
                  </li>
                ))}
              </ul>
            }
          />
        ))}
      </TileGrid>
    </section>
  );
}

function StepReview({ form }) {
  const keyBadges = [
    form.unitType || null,
    form.size || null,
    form.accessType?.[0] || null,
    form.city || null,
    form.areaLocality || null,
  ].filter(Boolean);
  const rows = [
    ["Category", `${form.vertical} / ${form.category} / ${form.subcategory}`],
    ["Role", form.role],
    ["Duration", form.duration],
    ["Features", form.features.join(", ")],
    ["Payment", form.paymentMethod.join(", ")],
    ["Rules", form.rules],
    ["Host", `${form.hostName} · ${form.hostPhone}`],
    ["Package", form.packageId || "—"],
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            {form.title || "Untitled listing"}
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {keyBadges.map((b, i) => (
              <span
                key={i}
                className="rounded-full border bg-gray-100 px-2.5 py-1 text-xs text-gray-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#020A64]">
            {form.price ? `AED ${form.price}` : "AED —"}
          </div>
          <div className="text-xs text-gray-500">per {form.priceUnit}</div>
        </div>
      </div>

      {!!form.photos.length && (
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {form.photos.slice(0, 5).map((_, i) => (
            <div
              key={i}
              className="flex h-20 w-28 items-center justify-center rounded-lg border bg-gray-100 text-xs text-gray-400"
            >
              Photo {i + 1}
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h4 className="mb-3 font-semibold">Location</h4>
          <p className="text-sm text-gray-700">
            {[form.city, form.areaLocality].filter(Boolean).join(" · ") || "—"}
          </p>
          <div className="mt-3 h-36 rounded-xl border bg-gray-50" />
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h4 className="mb-3 font-semibold">Details</h4>
          <table className="w-full text-sm">
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k} className="border-b last:border-b-0">
                  <td className="w-32 py-2 pr-3 text-gray-500">{k}</td>
                  <td className="py-2">{String(v || "—")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reusables ---------- */
function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </span>
      <div className="relative">{children}</div>
    </label>
  );
}

function TileGrid({ children, cols = 3 }) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${cols} gap-3`}
    >
      {children}
    </div>
  );
}

function OptionTile({ title, subtitle, icon, active, onClick, badge, footer }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:shadow-md ${active ? "border-[#020A64] ring-2 ring-[#020A64]/20" : "border-gray-200"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {icon && <span className="text-2xl leading-none">{icon}</span>}
            <h4 className="truncate font-semibold">{title}</h4>
          </div>
          {subtitle && (
            <div className="mt-1 truncate text-sm text-gray-600">
              {subtitle}
            </div>
          )}
        </div>
        {badge && (
          <span className="shrink-0 rounded-full bg-[#020A64] px-2 py-1 text-[11px] text-white">
            {badge}
          </span>
        )}
      </div>
      {footer}
    </button>
  );
}

function CheckTile({ title, checked, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border bg-white px-4 py-3 text-left transition hover:shadow-sm ${checked ? "border-[#020A64] ring-2 ring-[#020A64]/20" : "border-gray-200"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm">{title}</span>
        <span
          className={`grid h-5 w-5 place-items-center rounded-md border text-[10px] ${checked ? "border-[#020A64] bg-[#020A64] text-white" : "border-gray-300 bg-white text-gray-500"}`}
        >
          {checked ? "✓" : ""}
        </span>
      </div>
    </button>
  );
}

function Segmented({ options, value, onChange }) {
  // options can be array of strings or {id,label}
  const opts = options.map((o) =>
    typeof o === "string" ? { id: o, label: o } : o,
  );
  return (
    <div className="inline-flex rounded-xl border bg-gray-100 p-1">
      {opts.map((o) => {
        const active = value === o.id;
        return (
          <button
            type="button"
            key={o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-lg px-3.5 py-2 text-sm transition ${active ? "border border-gray-200 bg-white shadow-sm" : "text-gray-700"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
