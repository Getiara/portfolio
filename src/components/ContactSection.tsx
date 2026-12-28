import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Globe,
  Handshake,
  LayoutDashboard,
  Loader2,
  LogIn,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useFirebase } from '../contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  BUDGET_OPTIONS,
  buildWhatsAppUrl,
  SERVICE_OPTIONS,
  STUDIO_CONTACT,
  type BudgetOption,
  type ServiceOption,
} from '../lib/types';
import { BLUEPRINT_LIMITS, validateEnquiryForm } from '../lib/validation';
import { KarachiSkylineLineArt } from './KarachiVisuals';

interface ContactSectionProps {
  selectedBudget: BudgetOption;
  onOpenStudioDrawer: () => void;
}

export function ContactSection({
  selectedBudget,
  onOpenStudioDrawer,
}: ContactSectionProps) {
  const { user, isAdmin, signInWithGoogle, authError, clearAuthError } = useFirebase();

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [requestedService, setRequestedService] = useState<ServiceOption>(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState<BudgetOption>(selectedBudget);
  const [details, setDetails] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedEnquiryId, setSavedEnquiryId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setBudget(selectedBudget);
  }, [selectedBudget]);

  useEffect(() => {
    if (user) {
      if (!fullName && user.displayName) setFullName(user.displayName);
      if (!email && user.email) setEmail(user.email);
    }
  }, [user, fullName, email]);

  const composeWhatsAppMessage = () => {
    const lines = [
      `Hello ${STUDIO_CONTACT.brandName}!`,
      `Name: ${fullName.trim() || '(Not provided)'}`,
      businessName.trim() ? `Business: ${businessName.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      whatsappNumber.trim() ? `WhatsApp: ${whatsappNumber.trim()}` : null,
      `Service: ${requestedService}`,
      `Budget: ${budget}`,
      details.trim() ? `Details: ${details.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    setSavedEnquiryId(null);
    clearAuthError();

    const validation = validateEnquiryForm({
      fullName,
      businessName,
      email,
      whatsappNumber,
      requestedService,
      budget,
      details,
    });
    setFieldErrors(validation.errors);
    if (!validation.valid) return;

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signInWithGoogle();
      if (!activeUser) {
        setSubmitError(
          'Sign in with Google to save your enquiry to our studio tracker, or click "Send via WhatsApp" below to message directly.',
        );
        return;
      }
    }

    if (!activeUser.emailVerified) {
      setSubmitError('Please use a verified Google account or send your enquiry via WhatsApp.');
      return;
    }

    setSubmitting(true);
    try {
      const enquiryRef = doc(collection(db, 'enquiries'));
      await setDoc(enquiryRef, {
        ownerId: activeUser.uid,
        fullName: fullName.trim().slice(0, BLUEPRINT_LIMITS.fullName.max),
        businessName: businessName.trim().slice(0, BLUEPRINT_LIMITS.businessName.max),
        email: email.trim().slice(0, BLUEPRINT_LIMITS.email.max),
        whatsappNumber: whatsappNumber.trim().slice(0, BLUEPRINT_LIMITS.whatsappNumber.max),
        requestedService,
        budget,
        details: details.trim().slice(0, BLUEPRINT_LIMITS.details.max),
        status: 'new',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSavedEnquiryId(enquiryRef.id);
      setBusinessName('');
      setDetails('');
      setFieldErrors({});
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.toLowerCase().includes('quota')) {
        setSubmitError('Database daily limit reached. Please send your enquiry via WhatsApp instead.');
      } else {
        setSubmitError('Could not save your enquiry right now. Please try WhatsApp below.');
        handleFirestoreError(error, OperationType.CREATE, 'enquiries');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(composeWhatsAppMessage());

  return (
    <section id="contact" className="relative bg-[#002D22] text-white overflow-hidden">
      {/* Curved top transition matching reference banner */}
      <div className="relative w-full overflow-hidden leading-none -my-px bg-white pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block w-full h-9 sm:h-12 md:h-16">
          <path d="M0 58C360 -10 1080 -10 1440 58V70H0V58Z" fill="#002D22" />
        </svg>
      </div>

      {/* Subtle neon-lime Karachi skyline art */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 right-4 w-[380px] opacity-85 pointer-events-none"
      >
        <KarachiSkylineLineArt className="w-full h-auto" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
        {/* High-impact banner row echoing reference */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-white/15">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#A8F000]/15 text-[#A8F000] flex items-center justify-center shrink-0">
              <Handshake className="w-8 h-8" strokeWidth={1.7} />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-[clamp(1.65rem,3vw,2.35rem)] tracking-tight leading-tight headline-balance">
                Let&apos;s Build Your Dream Website Today!
              </h2>
              <p className="text-white/75 text-sm sm:text-base mt-1">
                Have a business idea? Let&apos;s turn it into a professional online presence.
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(`Hello ${STUDIO_CONTACT.brandName}! I would like a free consultation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3.5 bg-[#001B15]/80 hover:bg-[#001B15] border border-[#A8F000]/45 hover:border-[#A8F000] rounded-2xl px-5 py-3.5 transition-colors self-start lg:self-auto shrink-0"
          >
            <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 fill-white/15" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#A8F000]">WhatsApp Now</p>
              <p className="font-display font-extrabold text-xl tracking-tight tabular-nums text-white leading-tight">
                {STUDIO_CONTACT.whatsappDisplay}
              </p>
            </div>
          </a>
        </div>

        {/* Form + Info Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact details & Account tracker card */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-3">
                Direct Contact Details
              </h3>
              <ul className="space-y-3.5 text-sm text-white/85">
                <li className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#A8F000] shrink-0" />
                  <a
                    href={STUDIO_CONTACT.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A8F000] transition-colors"
                  >
                    {STUDIO_CONTACT.websiteDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#A8F000] shrink-0" />
                  <span>{STUDIO_CONTACT.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#A8F000] shrink-0" />
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A8F000] transition-colors tabular-nums"
                  >
                    {STUDIO_CONTACT.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/15">
              <h3 className="font-display font-bold text-white text-base mb-1.5">
                {user ? (isAdmin ? 'Studio Dashboard' : 'Track Your Enquiries') : 'Client & Studio Sign-In'}
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                {user
                  ? isAdmin
                    ? `Signed in as ${user.email}. Manage client enquiries, portfolio projects, testimonials, and portrait settings.`
                    : `Signed in as ${user.email}. View saved enquiries and status updates from Azher Ali Studio.`
                  : 'Sign in with Google to save enquiries directly to your account tracker, or message instantly on WhatsApp.'}
              </p>

              {user ? (
                <button
                  type="button"
                  onClick={onOpenStudioDrawer}
                  className="inline-flex items-center gap-2 bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {isAdmin ? 'Open Studio Dashboard' : 'View My Enquiries'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 text-white border border-white/25 font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4 text-[#A8F000]" />
                  Sign in with Google
                </button>
              )}

              {authError && (
                <p className="mt-3 text-xs text-amber-200">{authError}</p>
              )}
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="bg-[#001B15] border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-white/85 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.fullName.max}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white placeholder:text-white/40"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-amber-300">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-xs font-semibold text-white/85 mb-1.5">
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.businessName.max}
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Company or brand name"
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white placeholder:text-white/40"
                  />
                  {fieldErrors.businessName && (
                    <p className="mt-1 text-xs text-amber-300">{fieldErrors.businessName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-white/85 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={BLUEPRINT_LIMITS.email.max}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.com"
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white placeholder:text-white/40"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-amber-300">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="whatsappNumber" className="block text-xs font-semibold text-white/85 mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    required
                    maxLength={BLUEPRINT_LIMITS.whatsappNumber.max}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white placeholder:text-white/40 tabular-nums"
                  />
                  {fieldErrors.whatsappNumber && (
                    <p className="mt-1 text-xs text-amber-300">{fieldErrors.whatsappNumber}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="requestedService" className="block text-xs font-semibold text-white/85 mb-1.5">
                    Required Service *
                  </label>
                  <select
                    id="requestedService"
                    value={requestedService}
                    onChange={(e) => setRequestedService(e.target.value as ServiceOption)}
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#001B15]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold text-white/85 mb-1.5">
                    Project Budget *
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value as BudgetOption)}
                    className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#001B15]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="details" className="block text-xs font-semibold text-white/85 mb-1.5">
                  Project Details *
                </label>
                <textarea
                  id="details"
                  rows={4}
                  required
                  maxLength={BLUEPRINT_LIMITS.details.max}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your business, pages needed, and preferred launch timeline..."
                  className="w-full rounded-xl bg-[#002D22] border border-white/15 focus:border-[#A8F000] focus:outline-none focus:ring-2 focus:ring-[#A8F000]/25 px-4 py-2.5 text-sm text-white placeholder:text-white/40 resize-y"
                />
                <div className="flex items-center justify-between mt-1">
                  {fieldErrors.details ? (
                    <p className="text-xs text-amber-300">{fieldErrors.details}</p>
                  ) : (
                    <span className="text-[11px] text-white/45">Minimum 10 characters</span>
                  )}
                  <span className="text-[11px] text-white/45 tabular-nums">
                    {details.length}/{BLUEPRINT_LIMITS.details.max}
                  </span>
                </div>
              </div>

              {savedEnquiryId && (
                <div className="mt-5 rounded-xl bg-[#A8F000]/12 border border-[#A8F000]/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#A8F000] shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-white">Enquiry saved to studio database</p>
                      <p className="text-xs text-white/75 mt-0.5">
                        Reference: <span className="tabular-nums">{savedEnquiryId.slice(0, 8)}</span>. Track updates anytime in My Enquiries.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenStudioDrawer}
                    className="text-xs font-bold text-[#A8F000] hover:underline whitespace-nowrap shrink-0"
                  >
                    View My Enquiries
                  </button>
                </div>
              )}

              {submitError && (
                <div className="mt-5 rounded-xl bg-amber-500/12 border border-amber-400/40 p-3.5 text-xs text-amber-200 leading-relaxed">
                  {submitError}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#A8F000] hover:bg-[#96d800] disabled:opacity-60 text-[#001B15] font-display font-bold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Send My Enquiry
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-[#25D366] font-display font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Send via WhatsApp
                </a>
              </div>
              {!user && (
                <p className="mt-3 text-[11px] text-white/55">
                  Clicking &ldquo;Send My Enquiry&rdquo; prompts Google Sign-In so your enquiry is saved securely. Prefer no sign-in? Use &ldquo;Send via WhatsApp&rdquo;.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
