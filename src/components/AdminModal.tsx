import { useEffect, useState, type FormEvent } from 'react';
import { Lock, LogOut, Trash2, X } from 'lucide-react';
import type { EnquiryItem, SiteSettings, StudioContent } from '../types';
import { buildWhatsAppUrl } from '../utils/seo';
import AdminGalleryTab from './AdminGalleryTab';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  content: StudioContent;
  onContentChange: () => Promise<void>;
}

type AdminTab = 'enquiries' | 'gallery' | 'videos' | 'packages' | 'reviews' | 'faq' | 'settings';

export default function AdminModal({ open, onClose, content, onContentChange }: AdminModalProps) {
  // Token kept strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);
  const [configuredViaEnv, setConfiguredViaEnv] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);

  // Video form
  const [videoTitle, setVideoTitle] = useState('');
  const [videoYt, setVideoYt] = useState('');
  const [videoVenue, setVideoVenue] = useState('Gorakhpur, Uttar Pradesh');
  const [videoCat, setVideoCat] = useState('Wedding');

  // Package form
  const [pkgName, setPkgName] = useState('');
  const [pkgPrice, setPkgPrice] = useState('');
  const [pkgSubtitle, setPkgSubtitle] = useState('');
  const [pkgFeatures, setPkgFeatures] = useState('');
  const [pkgFeatured, setPkgFeatured] = useState(false);

  // Review form
  const [revName, setRevName] = useState('');
  const [revEvent, setRevEvent] = useState('');
  const [revQuote, setRevQuote] = useState('');
  const [revRating, setRevRating] = useState(5);

  // FAQ form
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');

  // Settings form
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(content.settings);
  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');

  useEffect(() => {
    setSettingsDraft(content.settings);
  }, [content.settings]);

  useEffect(() => {
    if (!open) return;
    setAuthError('');
    setStatusMsg('');
    setErrorMsg('');
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((data: { needsSetup: boolean; configuredViaEnv: boolean }) => {
        setNeedsSetup(data.needsSetup);
        setConfiguredViaEnv(data.configuredViaEnv);
      })
      .catch(() => setAuthError('Could not reach admin server.'));
  }, [open]);

  const loadEnquiries = async (activeToken: string) => {
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as { enquiries?: EnquiryItem[] };
      setEnquiries(data.enquiries || []);
    } catch {
      setErrorMsg('Failed to load enquiries.');
    }
  };

  useEffect(() => {
    if (open && token) {
      loadEnquiries(token);
    }
  }, [open, token]);

  if (!open) return null;

  const flash = (msg: string) => {
    setErrorMsg('');
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 3500);
  };

  const apiCall = async (url: string, options: RequestInit = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      setToken(null);
      throw new Error(data.error || 'Session expired. Please sign in again.');
    }
    if (!res.ok) {
      throw new Error(data.error || 'Request failed.');
    }
    return data;
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (needsSetup) {
      if (passwordInput.trim().length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      if (passwordInput !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }
    setAuthBusy(true);
    try {
      const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setNeedsSetup(false);
      setPasswordInput('');
      setConfirmPassword('');
    } catch {
      setAuthError('Network error. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleAddVideo = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/videos', {
        method: 'POST',
        body: JSON.stringify({ title: videoTitle, youtubeId: videoYt, venue: videoVenue, category: videoCat }),
      });
      setVideoTitle('');
      setVideoYt('');
      await onContentChange();
      flash('Video film added.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not add video.');
    }
  };

  const handleDeleteVideo = async (id: number) => {
    try {
      await apiCall(`/api/admin/videos/${id}`, { method: 'DELETE' });
      await onContentChange();
      flash('Video removed.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleAddPackage = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/packages', {
        method: 'POST',
        body: JSON.stringify({
          name: pkgName,
          price: pkgPrice,
          subtitle: pkgSubtitle,
          features: pkgFeatures,
          isFeatured: pkgFeatured,
        }),
      });
      setPkgName('');
      setPkgPrice('');
      setPkgSubtitle('');
      setPkgFeatures('');
      setPkgFeatured(false);
      await onContentChange();
      flash('Package added.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not add package.');
    }
  };

  const handleDeletePackage = async (id: number) => {
    try {
      await apiCall(`/api/admin/packages/${id}`, { method: 'DELETE' });
      await onContentChange();
      flash('Package deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleAddReview = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/reviews', {
        method: 'POST',
        body: JSON.stringify({
          clientName: revName,
          eventInfo: revEvent,
          quote: revQuote,
          rating: revRating,
        }),
      });
      setRevName('');
      setRevEvent('');
      setRevQuote('');
      await onContentChange();
      flash('Client review added.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not add review.');
    }
  };

  const handleDeleteReview = async (id: number) => {
    try {
      await apiCall(`/api/admin/reviews/${id}`, { method: 'DELETE' });
      await onContentChange();
      flash('Review deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleAddFaq = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/faqs', {
        method: 'POST',
        body: JSON.stringify({ question: faqQ, answer: faqA }),
      });
      setFaqQ('');
      setFaqA('');
      await onContentChange();
      flash('FAQ added (updates live SEO schema automatically).');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not add FAQ.');
    }
  };

  const handleDeleteFaq = async (id: number) => {
    try {
      await apiCall(`/api/admin/faqs/${id}`, { method: 'DELETE' });
      await onContentChange();
      flash('FAQ deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(settingsDraft),
      });
      await onContentChange();
      flash('Studio settings saved to database.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save settings.');
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword: curPass, newPassword: newPass }),
      });
      setCurPass('');
      setNewPass('');
      flash('Admin password updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update password.');
    }
  };

  const handleEnquiryStatus = async (id: number, status: EnquiryItem['status']) => {
    try {
      await apiCall(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      if (token) await loadEnquiries(token);
      flash('Enquiry status updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update enquiry.');
    }
  };

  const handleDeleteEnquiry = async (id: number) => {
    try {
      await apiCall(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
      if (token) await loadEnquiries(token);
      flash('Enquiry deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
    { id: 'gallery', label: `Albums & Photos (${content.totalPhotoCount})` },
    { id: 'videos', label: `Videos (${content.videos.length})` },
    { id: 'packages', label: `Packages (${content.packages.length})` },
    { id: 'reviews', label: `Reviews (${content.reviews.length})` },
    { id: 'faq', label: `SEO & FAQ (${content.faqs.length})` },
    { id: 'settings', label: 'Studio Info' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio Admin Panel"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white text-[#181515] rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-stone-200 bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#9E1B32]" />
            <h2 className="font-display text-xl font-semibold">Studio Admin Panel</h2>
          </div>
          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={() => {
                  setToken(null);
                  setPasswordInput('');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-[#9E1B32] border border-stone-300 rounded-md cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="p-2 rounded-md text-stone-600 hover:bg-stone-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate — Password Only (No Google Sign-In) */}
        {!token ? (
          <div className="p-6 sm:p-10 flex items-center justify-center">
            <form onSubmit={handleAuthSubmit} className="w-full max-w-sm space-y-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#181515]">
                  {needsSetup ? 'Set Admin Password' : 'Admin Sign In'}
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">
                  {needsSetup
                    ? 'First-time setup: choose your password (minimum 6 characters) to lock and unlock the studio admin panel.'
                    : 'Enter your admin password to manage gallery photos, videos, packages, enquiries, and SEO FAQs.'}
                </p>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-medium text-stone-700 mb-1.5">
                  Admin Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  placeholder={needsSetup ? 'Create admin password' : 'Enter password'}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                />
              </div>

              {needsSetup && (
                <div>
                  <label htmlFor="admin-password-confirm" className="block text-xs font-medium text-stone-700 mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  />
                </div>
              )}

              {authError && (
                <p role="alert" className="text-xs font-medium text-[#9E1B32] bg-red-50 border border-red-200 px-3 py-2 rounded-md">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authBusy || needsSetup === null}
                className="w-full py-2.5 bg-[#9E1B32] hover:bg-[#7A1426] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                {authBusy ? 'Verifying...' : needsSetup ? 'Save Password & Enter' : 'Unlock Admin Panel'}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="px-5 sm:px-6 pt-3 border-b border-stone-200 flex items-center gap-1 overflow-x-auto bg-white">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                    tab === t.id
                      ? 'border-[#9E1B32] text-[#9E1B32]'
                      : 'border-transparent text-stone-600 hover:text-[#181515]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Feedback Banner */}
            {(statusMsg || errorMsg) && (
              <div
                className={`px-6 py-2.5 text-xs font-medium border-b ${
                  errorMsg
                    ? 'bg-red-50 text-[#9E1B32] border-red-200'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                {errorMsg || statusMsg}
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {tab === 'enquiries' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-semibold">Booking Enquiries</h3>
                  {enquiries.length === 0 ? (
                    <p className="text-sm text-stone-500 py-8 text-center border border-dashed border-stone-300 rounded-lg">
                      No booking enquiries yet. Submissions from the contact form appear here immediately.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className="p-4 border border-stone-200 rounded-lg flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                          <div className="space-y-1 text-sm">
                            <p className="font-semibold text-[#181515]">
                              {enq.name} <span className="font-normal text-stone-500">· {enq.phone}</span>
                            </p>
                            <p className="text-xs text-stone-600">
                              {enq.eventType}
                              {enq.packageName ? ` · ${enq.packageName}` : ''}
                              {enq.eventDate ? ` · ${enq.eventDate}` : ''}
                              {enq.venue ? ` · ${enq.venue}` : ''}
                            </p>
                            {enq.message && <p className="text-xs text-stone-700 pt-1">{enq.message}</p>}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <select
                              aria-label={`Status for ${enq.name}`}
                              value={enq.status}
                              onChange={(e) =>
                                handleEnquiryStatus(enq.id, e.target.value as EnquiryItem['status'])
                              }
                              className="px-2.5 py-1.5 text-xs border border-stone-300 rounded-md"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="booked">Booked</option>
                              <option value="archived">Archived</option>
                            </select>
                            <a
                              href={buildWhatsAppUrl(
                                enq.phone,
                                `Namaste ${enq.name}, thank you for contacting R Sandeep Photography regarding ${enq.eventType}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800"
                            >
                              WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteEnquiry(enq.id)}
                              aria-label={`Delete enquiry from ${enq.name}`}
                              className="p-1.5 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'gallery' && token && (
                <AdminGalleryTab
                  token={token}
                  categories={content.categories || []}
                  onContentChange={onContentChange}
                  flash={flash}
                  setErrorMsg={setErrorMsg}
                  apiCall={apiCall}
                />
              )}

              {tab === 'videos' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddVideo} className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-3">
                    <h3 className="font-display text-lg font-semibold">Add YouTube Film</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Film title *"
                        value={videoTitle}
                        onChange={(e) => setVideoTitle(e.target.value)}
                        required
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="YouTube URL or 11-char video ID *"
                        value={videoYt}
                        onChange={(e) => setVideoYt(e.target.value)}
                        required
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="Venue / Location"
                        value={videoVenue}
                        onChange={(e) => setVideoVenue(e.target.value)}
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <select
                        value={videoCat}
                        onChange={(e) => setVideoCat(e.target.value)}
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      >
                        <option value="Wedding">Wedding</option>
                        <option value="Pre-Wedding">Pre-Wedding</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Anniversary">Anniversary</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                    >
                      Add Video
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {content.videos.map((v) => (
                      <div key={v.id} className="flex items-center justify-between gap-4 p-3 border border-stone-200 rounded-lg">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={v.thumbnailUrl} alt={v.title} className="w-20 h-12 object-cover rounded shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{v.title}</p>
                            <p className="text-xs text-stone-500 truncate">
                              {v.category} · {v.venue}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(v.id)}
                          aria-label={`Delete video ${v.title}`}
                          className="p-2 text-stone-500 hover:text-[#9E1B32] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'packages' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddPackage} className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-3">
                    <h3 className="font-display text-lg font-semibold">Add Package</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Package name *"
                        value={pkgName}
                        onChange={(e) => setPkgName(e.target.value)}
                        required
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="Price (e.g. ₹75,000) *"
                        value={pkgPrice}
                        onChange={(e) => setPkgPrice(e.target.value)}
                        required
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="Subtitle"
                        value={pkgSubtitle}
                        onChange={(e) => setPkgSubtitle(e.target.value)}
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Deliverables (one per line)"
                      value={pkgFeatures}
                      onChange={(e) => setPkgFeatures(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                    />
                    <div className="flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                        <input type="checkbox" checked={pkgFeatured} onChange={(e) => setPkgFeatured(e.target.checked)} />
                        Highlight as featured package
                      </label>
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                      >
                        Add Package
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2.5">
                    {content.packages.map((p) => (
                      <div key={p.id} className="flex items-start justify-between gap-4 p-3.5 border border-stone-200 rounded-lg">
                        <div>
                          <p className="text-sm font-semibold">
                            {p.name} — <span className="text-[#9E1B32] tabular-nums">{p.price}</span>
                          </p>
                          <p className="text-xs text-stone-500">{p.subtitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeletePackage(p.id)}
                          aria-label={`Delete package ${p.name}`}
                          className="p-1.5 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'reviews' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddReview} className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-3">
                    <h3 className="font-display text-lg font-semibold">Add Client Review</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Client name *"
                        value={revName}
                        onChange={(e) => setRevName(e.target.value)}
                        required
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="Event & City (e.g. Wedding · Gorakhpur)"
                        value={revEvent}
                        onChange={(e) => setRevEvent(e.target.value)}
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      />
                      <select
                        value={revRating}
                        onChange={(e) => setRevRating(Number(e.target.value))}
                        className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                      >
                        <option value={5}>5 Stars</option>
                        <option value={4}>4 Stars</option>
                        <option value={3}>3 Stars</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Client review text *"
                      value={revQuote}
                      onChange={(e) => setRevQuote(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                    >
                      Add Review
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {content.reviews.map((r) => (
                      <div key={r.id} className="flex items-start justify-between gap-4 p-3.5 border border-stone-200 rounded-lg">
                        <div>
                          <p className="text-sm font-semibold">
                            {r.clientName} <span className="font-normal text-stone-500">· {r.eventInfo}</span>
                          </p>
                          <p className="text-xs text-stone-600 mt-1">{r.quote}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(r.id)}
                          aria-label={`Delete review by ${r.clientName}`}
                          className="p-1.5 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'faq' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddFaq} className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-3">
                    <h3 className="font-display text-lg font-semibold">Add SEO / AEO FAQ</h3>
                    <p className="text-xs text-stone-600">
                      Every FAQ saved here automatically updates both the visible accordion and the live FAQPage JSON-LD
                      + /llms.txt index for Gorakhpur search rankings.
                    </p>
                    <input
                      type="text"
                      placeholder="Question (e.g. Best candid photographer in Gorakhpur?) *"
                      value={faqQ}
                      onChange={(e) => setFaqQ(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                    />
                    <textarea
                      rows={3}
                      placeholder="Direct answer *"
                      value={faqA}
                      onChange={(e) => setFaqA(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                    >
                      Save FAQ
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {content.faqs.map((f) => (
                      <div key={f.id} className="flex items-start justify-between gap-4 p-3.5 border border-stone-200 rounded-lg">
                        <div>
                          <p className="text-sm font-semibold">{f.question}</p>
                          <p className="text-xs text-stone-600 mt-1">{f.answer}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(f.id)}
                          aria-label={`Delete FAQ ${f.question}`}
                          className="p-1.5 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'settings' && (
                <div className="space-y-6">
                  <form onSubmit={handleSaveSettings} className="space-y-4">
                    <h3 className="font-display text-lg font-semibold">Studio Details &amp; Contact Links</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">Hero Heading</span>
                        <input
                          type="text"
                          value={settingsDraft.heroHeading}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, heroHeading: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">Primary Phone</span>
                        <input
                          type="text"
                          value={settingsDraft.primaryPhone}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, primaryPhone: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">WhatsApp Number (digits only)</span>
                        <input
                          type="text"
                          value={settingsDraft.whatsappNumber}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">Instagram URL</span>
                        <input
                          type="text"
                          value={settingsDraft.instagramUrl}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">YouTube URL</span>
                        <input
                          type="text"
                          value={settingsDraft.youtubeUrl}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, youtubeUrl: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-medium text-stone-600">Email</span>
                        <input
                          type="email"
                          value={settingsDraft.email}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1 sm:col-span-2">
                        <span className="text-xs font-medium text-stone-600">Gorakhpur Head Office Address</span>
                        <input
                          type="text"
                          value={settingsDraft.gorakhpurAddress}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, gorakhpurAddress: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1 sm:col-span-2">
                        <span className="text-xs font-medium text-stone-600">Maharajganj Branch Address</span>
                        <input
                          type="text"
                          value={settingsDraft.maharajganjAddress}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, maharajganjAddress: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1 sm:col-span-2">
                        <span className="text-xs font-medium text-stone-600">About Studio</span>
                        <textarea
                          rows={3}
                          value={settingsDraft.aboutBody}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, aboutBody: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                      <label className="space-y-1 sm:col-span-2">
                        <span className="text-xs font-medium text-stone-600">
                          Gorakhpur &amp; Purvanchal Service Areas (comma separated, used for Local SEO / GEO)
                        </span>
                        <textarea
                          rows={2}
                          value={settingsDraft.serviceAreas}
                          onChange={(e) => setSettingsDraft({ ...settingsDraft, serviceAreas: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-md"
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                    >
                      Save Studio Settings
                    </button>
                  </form>

                  {!configuredViaEnv && (
                    <form onSubmit={handleChangePassword} className="p-4 border border-stone-200 rounded-lg space-y-3">
                      <h4 className="font-display text-base font-semibold">Change Admin Password</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="password"
                          placeholder="Current password"
                          value={curPass}
                          onChange={(e) => setCurPass(e.target.value)}
                          required
                          className="px-3 py-2 text-sm border border-stone-300 rounded-md"
                        />
                        <input
                          type="password"
                          placeholder="New password (6+ chars)"
                          value={newPass}
                          onChange={(e) => setNewPass(e.target.value)}
                          required
                          className="px-3 py-2 text-sm border border-stone-300 rounded-md"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-semibold bg-[#181515] text-white rounded-md hover:bg-stone-800 cursor-pointer"
                      >
                        Update Password
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
