import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Loader2,
  LogOut,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useFirebase } from '../contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  STUDIO_CONTACT,
  type EnquiryRecord,
  type EnquiryStatus,
  type PortfolioProjectRecord,
  type ProjectTheme,
  type StudioProfileRecord,
  type TestimonialRecord,
} from '../lib/types';
import {
  BLUEPRINT_LIMITS,
  isValidOptionalHttpsUrl,
  isValidRequiredHttpsUrl,
} from '../lib/validation';

type DrawerTab = 'enquiries' | 'projects' | 'testimonials' | 'profile';

interface StudioDrawerProps {
  open: boolean;
  initialTab?: DrawerTab;
  onClose: () => void;
  projects: PortfolioProjectRecord[];
  testimonials: TestimonialRecord[];
  studioProfile: StudioProfileRecord;
  onDataChanged: () => Promise<void>;
}

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'contacted', 'quoted', 'closed'];
const THEME_OPTIONS: ProjectTheme[] = ['rose', 'amber', 'emerald', 'slate'];

export function StudioDrawer({
  open,
  initialTab = 'enquiries',
  onClose,
  projects,
  testimonials,
  studioProfile,
  onDataChanged,
}: StudioDrawerProps) {
  const { user, isAdmin, signOutUser } = useFirebase();
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Project form state
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projUrl, setProjUrl] = useState('https://');
  const [projImage, setProjImage] = useState('');
  const [projTheme, setProjTheme] = useState<ProjectTheme>('emerald');

  // Testimonial form state
  const [testQuote, setTestQuote] = useState('');
  const [testName, setTestName] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testIsSample, setTestIsSample] = useState(false);

  // Studio profile state
  const [portraitUrl, setPortraitUrl] = useState(studioProfile.portraitUrl);
  const [facebookUrl, setFacebookUrl] = useState(studioProfile.facebookUrl);
  const [instagramUrl, setInstagramUrl] = useState(studioProfile.instagramUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(studioProfile.linkedinUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(studioProfile.youtubeUrl);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    setPortraitUrl(studioProfile.portraitUrl);
    setFacebookUrl(studioProfile.facebookUrl);
    setInstagramUrl(studioProfile.instagramUrl);
    setLinkedinUrl(studioProfile.linkedinUrl);
    setYoutubeUrl(studioProfile.youtubeUrl);
  }, [studioProfile]);

  const loadEnquiries = useCallback(async () => {
    if (!user || !user.emailVerified) return;
    setLoadingEnquiries(true);
    setErrorMsg(null);
    try {
      const q = isAdmin
        ? query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(50))
        : query(
            collection(db, 'enquiries'),
            where('ownerId', '==', user.uid),
            limit(50),
          );
      const snap = await getDocs(q);
      const rows: EnquiryRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EnquiryRecord, 'id'>),
      }));
      setEnquiries(rows);
    } catch (error) {
      setErrorMsg('Unable to load enquiries from Firestore.');
      handleFirestoreError(error, OperationType.LIST, 'enquiries');
    } finally {
      setLoadingEnquiries(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (open && tab === 'enquiries' && user) {
      void loadEnquiries();
    }
  }, [open, tab, user, loadEnquiries]);

  if (!open || !user) return null;

  const flash = (msg: string) => {
    setFeedback(msg);
    setErrorMsg(null);
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const handleEnquiryStatusChange = async (enq: EnquiryRecord, nextStatus: EnquiryStatus) => {
    if (!isAdmin) return;
    setBusyId(enq.id);
    try {
      await updateDoc(doc(db, 'enquiries', enq.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) => prev.map((r) => (r.id === enq.id ? { ...r, status: nextStatus } : r)));
      flash('Enquiry status updated.');
    } catch (error) {
      setErrorMsg('Could not update enquiry status.');
      handleFirestoreError(error, OperationType.UPDATE, `enquiries/${enq.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleEnquiryNoteSave = async (enq: EnquiryRecord, nextNote: string) => {
    if (!isAdmin) return;
    const trimmed = nextNote.trim().slice(0, BLUEPRINT_LIMITS.adminNote.max);
    if (trimmed === enq.adminNote) return;
    setBusyId(enq.id);
    try {
      await updateDoc(doc(db, 'enquiries', enq.id), {
        adminNote: trimmed,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) => prev.map((r) => (r.id === enq.id ? { ...r, adminNote: trimmed } : r)));
      flash('Follow-up note saved.');
    } catch (error) {
      setErrorMsg('Could not save note.');
      handleFirestoreError(error, OperationType.UPDATE, `enquiries/${enq.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteEnquiry = async (enqId: string) => {
    setBusyId(enqId);
    try {
      await deleteDoc(doc(db, 'enquiries', enqId));
      setEnquiries((prev) => prev.filter((r) => r.id !== enqId));
      flash('Enquiry deleted.');
    } catch (error) {
      setErrorMsg('Could not delete enquiry.');
      handleFirestoreError(error, OperationType.DELETE, `enquiries/${enqId}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isAdmin) return;
    if (projTitle.trim().length < 2 || projCategory.trim().length < 2 || projDesc.trim().length < 10) {
      setErrorMsg('Please fill project title, category, and a 10+ character description.');
      return;
    }
    if (!isValidRequiredHttpsUrl(projUrl)) {
      setErrorMsg('Live URL must start with https://');
      return;
    }
    if (!isValidOptionalHttpsUrl(projImage)) {
      setErrorMsg('Optional preview image URL must start with https://');
      return;
    }
    setBusyId('add-project');
    try {
      const ref = doc(collection(db, 'projects'));
      await setDoc(ref, {
        title: projTitle.trim().slice(0, BLUEPRINT_LIMITS.projectTitle.max),
        category: projCategory.trim().slice(0, BLUEPRINT_LIMITS.projectCategory.max),
        description: projDesc.trim().slice(0, BLUEPRINT_LIMITS.projectDescription.max),
        liveUrl: projUrl.trim().slice(0, BLUEPRINT_LIMITS.httpsUrl.max),
        previewImageUrl: projImage.trim().slice(0, BLUEPRINT_LIMITS.optionalHttpsUrl.max),
        theme: projTheme,
        sortOrder: Math.min(999, projects.length + 1),
        isPublished: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setProjTitle('');
      setProjCategory('');
      setProjDesc('');
      setProjUrl('https://');
      setProjImage('');
      await onDataChanged();
      flash('Portfolio project added.');
    } catch (error) {
      setErrorMsg('Could not add project.');
      handleFirestoreError(error, OperationType.CREATE, 'projects');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!isAdmin || id.startsWith('default-')) return;
    setBusyId(id);
    try {
      await deleteDoc(doc(db, 'projects', id));
      await onDataChanged();
      flash('Project removed.');
    } catch (error) {
      setErrorMsg('Could not remove project.');
      handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isAdmin) return;
    if (testQuote.trim().length < 10 || testName.trim().length < 2 || testRole.trim().length < 2) {
      setErrorMsg('Provide a 10+ character quote, client name, and role/city.');
      return;
    }
    setBusyId('add-testimonial');
    try {
      const ref = doc(collection(db, 'testimonials'));
      await setDoc(ref, {
        quote: testQuote.trim().slice(0, BLUEPRINT_LIMITS.testimonialQuote.max),
        clientName: testName.trim().slice(0, BLUEPRINT_LIMITS.clientName.max),
        clientRole: testRole.trim().slice(0, BLUEPRINT_LIMITS.clientRole.max),
        isSample: testIsSample,
        isPublished: true,
        sortOrder: Math.min(999, testimonials.length + 1),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTestQuote('');
      setTestName('');
      setTestRole('');
      setTestIsSample(false);
      await onDataChanged();
      flash('Testimonial saved.');
    } catch (error) {
      setErrorMsg('Could not save testimonial.');
      handleFirestoreError(error, OperationType.CREATE, 'testimonials');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!isAdmin || id.startsWith('sample-')) return;
    setBusyId(id);
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      await onDataChanged();
      flash('Testimonial deleted.');
    } catch (error) {
      setErrorMsg('Could not delete testimonial.');
      handleFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isAdmin) return;
    const urls = [portraitUrl, facebookUrl, instagramUrl, linkedinUrl, youtubeUrl];
    if (urls.some((u) => !isValidOptionalHttpsUrl(u, 400))) {
      setErrorMsg('All URLs must either be empty or start with https://');
      return;
    }
    setBusyId('save-profile');
    try {
      await setDoc(doc(db, 'studio_settings', 'profile'), {
        portraitUrl: portraitUrl.trim().slice(0, 400),
        facebookUrl: facebookUrl.trim().slice(0, 300),
        instagramUrl: instagramUrl.trim().slice(0, 300),
        linkedinUrl: linkedinUrl.trim().slice(0, 300),
        youtubeUrl: youtubeUrl.trim().slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      await onDataChanged();
      flash('Studio profile updated.');
    } catch (error) {
      setErrorMsg('Could not save studio settings.');
      handleFirestoreError(error, OperationType.WRITE, 'studio_settings/profile');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Studio Account Drawer"
      onClick={onClose}
    >
      <div
        className="bg-[#001B15] text-white w-full max-w-2xl h-full border-l border-white/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-lg text-white truncate">
              {isAdmin ? `${STUDIO_CONTACT.brandName} Dashboard` : 'My Enquiries'}
            </h2>
            <p className="text-xs text-white/65 truncate">{user.email}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                void signOutUser();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white px-3 py-2 rounded-full border border-white/15 hover:border-white/35 transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Admin Tabs */}
        {isAdmin && (
          <div className="px-6 pt-3 pb-2 border-b border-white/10 flex items-center gap-2 overflow-x-auto">
            {([
              ['enquiries', 'Enquiries'],
              ['projects', 'Projects'],
              ['testimonials', 'Testimonials'],
              ['profile', 'Portrait & Links'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-display font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  tab === key
                    ? 'bg-[#A8F000] text-[#001B15]'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Alerts */}
        {(feedback || errorMsg) && (
          <div className="px-6 pt-3">
            {feedback && (
              <div className="rounded-xl bg-[#A8F000]/15 border border-[#A8F000]/40 text-[#A8F000] text-xs font-medium px-3.5 py-2.5 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                {feedback}
              </div>
            )}
            {errorMsg && (
              <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs px-3.5 py-2.5">
                {errorMsg}
              </div>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'enquiries' && (
            <>
              {loadingEnquiries ? (
                <div className="flex items-center justify-center py-12 text-white/60 text-sm gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#A8F000]" />
                  Loading enquiries...
                </div>
              ) : enquiries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/20 p-8 text-center text-sm text-white/65">
                  No enquiries saved yet. Submitted project requests will appear here.
                </div>
              ) : (
                enquiries.map((enq) => (
                  <article key={enq.id} className="bg-[#002D22] border border-white/12 rounded-2xl p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display font-bold text-white text-base">
                          {enq.fullName}
                          {enq.businessName ? ` · ${enq.businessName}` : ''}
                        </h3>
                        <p className="text-xs text-white/65 mt-0.5 tabular-nums">
                          {enq.email} · {enq.whatsappNumber}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busyId === enq.id}
                        onClick={() => void handleDeleteEnquiry(enq.id)}
                        aria-label="Delete enquiry"
                        className="p-2 rounded-lg text-white/50 hover:text-amber-300 hover:bg-white/5 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#A8F000] font-medium">
                      {enq.requestedService} · {enq.budget}
                    </p>
                    <p className="text-sm text-white/85 leading-relaxed whitespace-pre-wrap">
                      {enq.details}
                    </p>

                    <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-white/60">Status:</span>
                        {isAdmin ? (
                          <select
                            value={enq.status}
                            disabled={busyId === enq.id}
                            onChange={(e) =>
                              void handleEnquiryStatusChange(enq, e.target.value as EnquiryStatus)
                            }
                            className="bg-[#001B15] border border-white/20 rounded-lg px-2.5 py-1 text-xs text-white capitalize"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="capitalize font-semibold text-[#A8F000]">{enq.status}</span>
                        )}
                      </div>
                    </div>

                    {isAdmin ? (
                      <div>
                        <label className="block text-[11px] text-white/55 mb-1">
                          Follow-up note (visible to client)
                        </label>
                        <input
                          type="text"
                          defaultValue={enq.adminNote}
                          maxLength={BLUEPRINT_LIMITS.adminNote.max}
                          onBlur={(e) => void handleEnquiryNoteSave(enq, e.target.value)}
                          placeholder="Add a status note or quote update..."
                          className="w-full rounded-lg bg-[#001B15] border border-white/15 focus:border-[#A8F000] focus:outline-none px-3 py-2 text-xs text-white"
                        />
                      </div>
                    ) : enq.adminNote ? (
                      <p className="text-xs text-white/80 bg-[#001B15] rounded-lg px-3 py-2">
                        Studio note: {enq.adminNote}
                      </p>
                    ) : null}
                  </article>
                ))
              )}
            </>
          )}

          {isAdmin && tab === 'projects' && (
            <>
              <form onSubmit={(e) => void handleAddProject(e)} className="bg-[#002D22] border border-white/12 rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-bold text-white text-sm">Add Portfolio Project</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="Project title"
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                  <input
                    required
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    placeholder="Category (e.g., Restaurant Website)"
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                  <input
                    required
                    value={projUrl}
                    onChange={(e) => setProjUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                  <select
                    value={projTheme}
                    onChange={(e) => setProjTheme(e.target.value as ProjectTheme)}
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white capitalize"
                  >
                    {THEME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        Mockup theme: {t}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  value={projImage}
                  onChange={(e) => setProjImage(e.target.value)}
                  placeholder="Optional screenshot URL (https://...)"
                  className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                />
                <textarea
                  required
                  rows={2}
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Brief summary (min 10 characters)"
                  className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  disabled={busyId === 'add-project'}
                  className="inline-flex items-center gap-1.5 bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-xs px-4 py-2 rounded-full"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Save Project
                </button>
              </form>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="bg-[#002D22] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-white text-sm truncate">{p.title}</p>
                      <p className="text-xs text-white/60 truncate">{p.category} · {p.liveUrl}</p>
                    </div>
                    {!p.id.startsWith('default-') && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteProject(p.id)}
                        aria-label={`Remove ${p.title}`}
                        className="p-2 text-white/55 hover:text-amber-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {isAdmin && tab === 'testimonials' && (
            <>
              <form onSubmit={(e) => void handleAddTestimonial(e)} className="bg-[#002D22] border border-white/12 rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-bold text-white text-sm">Add Client Testimonial</h3>
                <textarea
                  required
                  rows={3}
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  placeholder="Genuine client feedback quote (10–400 chars)"
                  className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={testName}
                    onChange={(e) => setTestName(e.target.value)}
                    placeholder="Client name"
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                  <input
                    required
                    value={testRole}
                    onChange={(e) => setTestRole(e.target.value)}
                    placeholder="Business & city"
                    className="rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-white/80">
                  <input
                    type="checkbox"
                    checked={testIsSample}
                    onChange={(e) => setTestIsSample(e.target.checked)}
                    className="accent-[#A8F000]"
                  />
                  Mark as editable placeholder
                </label>
                <button
                  type="submit"
                  disabled={busyId === 'add-testimonial'}
                  className="inline-flex items-center gap-1.5 bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-xs px-4 py-2 rounded-full"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Save Testimonial
                </button>
              </form>

              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div key={t.id} className="bg-[#002D22] border border-white/10 rounded-xl p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-white text-sm">
                        {t.clientName} {t.isSample ? '· Placeholder' : ''}
                      </p>
                      <p className="text-xs text-white/70 mt-1">&ldquo;{t.quote}&rdquo;</p>
                    </div>
                    {!t.id.startsWith('sample-') && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteTestimonial(t.id)}
                        aria-label="Delete testimonial"
                        className="p-2 text-white/55 hover:text-amber-300 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {isAdmin && tab === 'profile' && (
            <form onSubmit={(e) => void handleSaveProfile(e)} className="bg-[#002D22] border border-white/12 rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="font-display font-bold text-white text-sm">Studio Portrait &amp; Social Links</h3>
                <p className="text-xs text-white/65 mt-1">
                  Paste an HTTPS image URL for Muhammad Azhar Ali&apos;s photograph to replace the default Hero &amp; About portrait frame.
                </p>
              </div>
              <div>
                <label className="block text-xs text-white/80 mb-1">Portrait Photograph URL (HTTPS)</label>
                <input
                  value={portraitUrl}
                  onChange={(e) => setPortraitUrl(e.target.value)}
                  placeholder="https://www.azherali.com/images/azhar-portrait.jpg"
                  className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/80 mb-1">Facebook URL</label>
                  <input
                    value={facebookUrl}
                    onChange={(e) => setFacebookUrl(e.target.value)}
                    placeholder="https://facebook.com/..."
                    className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/80 mb-1">Instagram URL</label>
                  <input
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    placeholder="https://instagram.com/..."
                    className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/80 mb-1">LinkedIn URL</label>
                  <input
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/80 mb-1">YouTube URL</label>
                  <input
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    placeholder="https://youtube.com/@..."
                    className="w-full rounded-lg bg-[#001B15] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busyId === 'save-profile'}
                className="inline-flex items-center gap-2 bg-[#A8F000] hover:bg-[#96d800] text-[#001B15] font-display font-bold text-xs px-5 py-2.5 rounded-full"
              >
                {busyId === 'save-profile' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Save Studio Settings
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
