import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { api } from "../lib/api";

interface WorkWithMePageProps {
  initialTab?: "careers" | "sponsor";
}

const ROLES = [
  "Video Editor",
  "Researcher / Writer",
  "Motion Designer / Animator",
  "Thumbnail Designer",
  "Social Media Manager",
  "Other",
];

const BUDGETS = [
  "Under $10,000",
  "$10,000 to $25,000",
  "$25,000 to $50,000",
  "Above $50,000",
  "Prefer to discuss",
];

export function WorkWithMePage({ initialTab = "careers" }: WorkWithMePageProps) {
  const [tab, setTab] = useState<"careers" | "sponsor">(initialTab);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<{ id: string; message: string } | null>(null);

  // Careers fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(ROLES[0]);
  const [portfolio, setPortfolio] = useState("");
  const [pitch, setPitch] = useState("");

  // Sponsor fields
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [product, setProduct] = useState("");
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [campaign, setCampaign] = useState("");

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    setReceipt(null);

    try {
      const payload: Record<string, string> =
        tab === "careers"
          ? { type: "careers", name, email, role, portfolio, pitch }
          : { type: "sponsor", company, contact, email: workEmail, product, budget, campaign };

      const res = await api.submitForm(payload);
      setReceipt({ id: res.id, message: res.message });
      if (tab === "careers") {
        setName("");
        setEmail("");
        setPortfolio("");
        setPitch("");
      } else {
        setCompany("");
        setContact("");
        setWorkEmail("");
        setProduct("");
        setCampaign("");
      }
    } catch (err) {
      const eObj = err as Error & { fields?: Record<string, string> };
      setError(eObj.message || "Could not submit form.");
      if (eObj.fields) setFieldErrors(eObj.fields);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="broadsheet-rule mb-6" />
      <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
        Careers &amp; Brand Partnerships
      </p>
      <h1 className="mt-1 font-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
        Work with the team
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[#52504B]">
        Join the editors, researchers, animators, and writers behind the explainers — or bring a
        brand whose product creates genuine value for viewers.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Column */}
        <div className="lg:col-span-8">
          <div className="inline-flex rounded border border-[#121316]/20 bg-white p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setTab("careers");
                setError(null);
                setFieldErrors({});
                setReceipt(null);
              }}
              className={`rounded-xs px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === "careers" ? "bg-[#121316] text-white" : "text-[#52504B]"
              }`}
            >
              Join the Team
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("sponsor");
                setError(null);
                setFieldErrors({});
                setReceipt(null);
              }}
              className={`rounded-xs px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === "sponsor" ? "bg-[#C8281E] text-white" : "text-[#52504B]"
              }`}
            >
              Sponsor a Video
            </button>
          </div>

          {receipt && (
            <div className="mb-6 rounded border border-[#156A43] bg-[#156A43]/10 p-5 text-sm text-[#121316]">
              <div className="flex items-center gap-2 font-semibold text-[#156A43]">
                <CheckCircle2 className="size-4" /> Submitted cleanly
              </div>
              <p className="mt-1 text-[#52504B]">{receipt.message}</p>
              <p className="mt-2 font-mono-num text-[11px] text-[#52504B]">Reference ID: {receipt.id}</p>
            </div>
          )}

          {error && (
            <div className="mb-6 rounded border border-[#C8281E] bg-[#C8281E]/10 p-4 text-sm text-[#C8281E] font-medium">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="rounded border border-[#DDD8CE] bg-white p-6 sm:p-8 flex flex-col gap-5"
          >
            {tab === "careers" ? (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.name && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.email && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-role" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Role Applying For
                    </label>
                    <select
                      id="c-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-portfolio" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Portfolio / Strongest Work Link
                    </label>
                    <input
                      id="c-portfolio"
                      type="text"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="Link to reel, articles, or samples"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.portfolio && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.portfolio}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-pitch" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                    Why You, in a Few Lines
                  </label>
                  <textarea
                    id="c-pitch"
                    rows={4}
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="Tell us what you do best and the strongest piece you've shipped."
                    className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                  />
                  {fieldErrors.pitch && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.pitch}</p>}
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="s-company" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Company or Brand
                    </label>
                    <input
                      id="s-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Learning"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.company && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.company}</p>}
                  </div>
                  <div>
                    <label htmlFor="s-contact" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Contact Person
                    </label>
                    <input
                      id="s-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.contact && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.contact}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="s-email" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Work Email
                    </label>
                    <input
                      id="s-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="partnerships@company.com"
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.email && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="s-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                      Budget Range
                    </label>
                    <select
                      id="s-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                    >
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="s-product" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                    Product or Service to Promote
                  </label>
                  <input
                    id="s-product"
                    type="text"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    placeholder="What are you pitching?"
                    className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                  />
                  {fieldErrors.product && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.product}</p>}
                </div>

                <div>
                  <label htmlFor="s-campaign" className="block text-xs font-semibold uppercase tracking-wider text-[#52504B]">
                    Campaign Overview
                  </label>
                  <textarea
                    id="s-campaign"
                    rows={4}
                    value={campaign}
                    onChange={(e) => setCampaign(e.target.value)}
                    placeholder="Timeline, deliverables, and why it fits our audience."
                    className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm focus:border-[#121316] focus:bg-white focus:outline-none"
                  />
                  {fieldErrors.campaign && <p className="mt-1 text-xs text-[#C8281E]">{fieldErrors.campaign}</p>}
                </div>
              </>
            )}

            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-[#52504B]">Saved privately for team review.</p>
              <button
                type="submit"
                disabled={submitting}
                className="rounded bg-[#C8281E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#A61E16] disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? "Submitting..."
                  : tab === "careers"
                  ? "Submit Application →"
                  : "Send Enquiry →"}
              </button>
            </div>
          </form>
        </div>

        {/* Ethical Standards Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded border border-[#121316]/15 bg-[#EFECE4]/70 p-6">
            <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-widest text-[#156A43]">
              <ShieldCheck className="size-4" /> Promotion Criteria
            </div>
            <h2 className="mt-2 font-editorial text-2xl font-semibold">Strict editorial standards</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-[#52504B]">
              <li>
                <strong className="text-[#121316]">Family-safe content:</strong> Zero abusive
                language, adult jokes, or extreme violence.
              </li>
              <li>
                <strong className="text-[#121316]">Zero harmful categories:</strong> No alcohol,
                tobacco, fantasy gambling, or deceptive financial schemes.
              </li>
              <li>
                <strong className="text-[#121316]">Political independence:</strong> No paid
                promotions for political parties, ever.
              </li>
              <li>
                <strong className="text-[#121316]">Direct email:</strong> For press or anything
                else, write concisely to{" "}
                <a href="mailto:contact@dhruvrathee.com" className="underline text-[#121316]">
                  contact@dhruvrathee.com
                </a>
                .
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
