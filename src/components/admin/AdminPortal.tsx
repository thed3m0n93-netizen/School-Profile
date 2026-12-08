import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  Building2,
  ExternalLink,
  Film,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  Newspaper,
  Palette,
  RefreshCw,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { LAYOUT_STYLES, THEME_CONCEPTS } from '../../config/themes';
import { DEFAULT_SCHOOL_DATA } from '../../data/seedData';
import {
  auth,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../../lib/firebase';
import {
  clearLocalPreviewData,
  deleteActivityFromFirestore,
  deleteMajorFromFirestore,
  deleteNewsFromFirestore,
  deleteVideoFromFirestore,
  loadInquiriesFromFirestore,
  saveLocalPreviewData,
  saveSectionsToFirestore,
  saveSiteConfigToFirestore,
  seedAllToFirestore,
  updateInquiryStatusInFirestore,
  upsertActivityToFirestore,
  upsertMajorToFirestore,
  upsertNewsToFirestore,
  upsertVideoToFirestore,
} from '../../lib/schoolService';
import {
  ActivityItem,
  HomeSection,
  LayoutStyle,
  Major,
  NewsArticle,
  PpdbInquiry,
  SchoolDataState,
  SiteConfig,
  ThemeConcept,
  VideoItem,
} from '../../types/school';
import { AdminAppearanceTab } from './AdminAppearanceTab';
import {
  ActivitiesManagerTab,
  MajorsManagerTab,
  NewsManagerTab,
  SectionsManagerTab,
  VideosManagerTab,
} from './AdminContentTabs';
import { RichTextEditor } from './RichTextEditor';

type AdminTab =
  | 'overview'
  | 'info'
  | 'sections'
  | 'majors'
  | 'news'
  | 'videos'
  | 'activities'
  | 'appearance'
  | 'inquiries';

interface AdminPortalProps {
  data: SchoolDataState;
  dataSource: 'firestore' | 'seed' | 'local-preview';
  onUpdateData: (next: SchoolDataState, source: 'firestore' | 'local-preview' | 'seed') => void;
  onNavigatePublic: () => void;
}

export function AdminPortal({
  data,
  dataSource,
  onUpdateData,
  onNavigatePublic,
}: AdminPortalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [localPreviewActive, setLocalPreviewActive] = useState(
    dataSource === 'local-preview'
  );
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Draft state for Basic School Info form
  const [infoDraft, setInfoDraft] = useState<SiteConfig>(data.config);
  const [inquiries, setInquiries] = useState<PpdbInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  useEffect(() => {
    setInfoDraft(data.config);
  }, [data.config]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isCloudAuthenticated = Boolean(user && user.emailVerified);
  const isUnlocked = isCloudAuthenticated || localPreviewActive;

  useEffect(() => {
    if (activeTab === 'inquiries' && isCloudAuthenticated) {
      setLoadingInquiries(true);
      loadInquiriesFromFirestore()
        .then(setInquiries)
        .catch(() => setInquiries([]))
        .finally(() => setLoadingInquiries(false));
    }
  }, [activeTab, isCloudAuthenticated]);

  const showStatus = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3500);
  };

  const commitState = async (
    nextData: SchoolDataState,
    cloudTask?: () => Promise<void>,
    successText = 'Perubahan berhasil disimpan.'
  ) => {
    setSaving(true);
    try {
      if (isCloudAuthenticated && cloudTask) {
        await cloudTask();
        clearLocalPreviewData();
        onUpdateData(nextData, 'firestore');
        showStatus(`${successText} (Tersimpan ke Cloud Firestore)`);
      } else {
        saveLocalPreviewData(nextData);
        onUpdateData(nextData, 'local-preview');
        showStatus(`${successText} (Mode Pratinjau Lokal)`);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan ke database. Pastikan akun Anda terdaftar sebagai admin.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await signInAdminWithGoogle();
      setLocalPreviewActive(false);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Gagal masuk dengan Google.'
      );
    }
  };

  const handleLogout = async () => {
    if (user) {
      await signOutAdmin();
    }
    setLocalPreviewActive(false);
  };

  const handleSaveSchoolInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextData: SchoolDataState = {
      ...data,
      config: infoDraft,
    };
    await commitState(
      nextData,
      () => saveSiteConfigToFirestore(infoDraft),
      'Informasi dasar sekolah disimpan'
    );
  };

  const handleUpdateAppearance = async (
    themeConcept: ThemeConcept,
    layoutStyle: LayoutStyle
  ) => {
    const nextConfig: SiteConfig = {
      ...data.config,
      themeConcept,
      layoutStyle,
    };
    const nextData: SchoolDataState = {
      ...data,
      config: nextConfig,
    };
    await commitState(
      nextData,
      () => saveSiteConfigToFirestore(nextConfig),
      'Tampilan & tata letak situs diperbarui'
    );
  };

  const handleSaveSections = async (nextSections: HomeSection[]) => {
    const nextData: SchoolDataState = { ...data, sections: nextSections };
    await commitState(
      nextData,
      () => saveSectionsToFirestore(nextSections),
      'Urutan seksi halaman depan diperbarui'
    );
  };

  const handleSaveMajor = async (item: Major) => {
    const exists = data.majors.some((m) => m.id === item.id);
    const nextMajors = exists
      ? data.majors.map((m) => (m.id === item.id ? item : m))
      : [...data.majors, item];
    await commitState(
      { ...data, majors: nextMajors },
      () => upsertMajorToFirestore(item),
      'Program kejuruan disimpan'
    );
  };

  const handleDeleteMajor = async (id: string) => {
    const nextMajors = data.majors
      .filter((m) => m.id !== id)
      .map((m, i) => ({ ...m, order: i }));
    await commitState(
      { ...data, majors: nextMajors },
      () => deleteMajorFromFirestore(id),
      'Program kejuruan dihapus'
    );
  };

  const handleReorderMajors = async (nextMajors: Major[]) => {
    await commitState(
      { ...data, majors: nextMajors },
      async () => {
        for (const m of nextMajors) {
          await upsertMajorToFirestore(m);
        }
      },
      'Urutan kejuruan diperbarui'
    );
  };

  const handleSaveNews = async (item: NewsArticle) => {
    const exists = data.news.some((n) => n.id === item.id);
    const nextNews = exists
      ? data.news.map((n) => (n.id === item.id ? item : n))
      : [item, ...data.news].map((n, idx) => ({ ...n, order: idx }));
    await commitState(
      { ...data, news: nextNews },
      () => upsertNewsToFirestore(item),
      'Artikel berita disimpan'
    );
  };

  const handleDeleteNews = async (id: string) => {
    const nextNews = data.news
      .filter((n) => n.id !== id)
      .map((n, i) => ({ ...n, order: i }));
    await commitState(
      { ...data, news: nextNews },
      () => deleteNewsFromFirestore(id),
      'Artikel berita dihapus'
    );
  };

  const handleReorderNews = async (nextNews: NewsArticle[]) => {
    await commitState(
      { ...data, news: nextNews },
      async () => {
        for (const n of nextNews) {
          await upsertNewsToFirestore(n);
        }
      },
      'Urutan berita diperbarui'
    );
  };

  const handleSaveVideo = async (item: VideoItem) => {
    const exists = data.videos.some((v) => v.id === item.id);
    const nextVideos = exists
      ? data.videos.map((v) => (v.id === item.id ? item : v))
      : [...data.videos, item];
    await commitState(
      { ...data, videos: nextVideos },
      () => upsertVideoToFirestore(item),
      'Entri video disimpan'
    );
  };

  const handleDeleteVideo = async (id: string) => {
    const nextVideos = data.videos
      .filter((v) => v.id !== id)
      .map((v, i) => ({ ...v, order: i }));
    await commitState(
      { ...data, videos: nextVideos },
      () => deleteVideoFromFirestore(id),
      'Video dihapus'
    );
  };

  const handleReorderVideos = async (nextVideos: VideoItem[]) => {
    await commitState(
      { ...data, videos: nextVideos },
      async () => {
        for (const v of nextVideos) {
          await upsertVideoToFirestore(v);
        }
      },
      'Urutan galeri video diperbarui'
    );
  };

  const handleSaveActivity = async (item: ActivityItem) => {
    const exists = data.activities.some((a) => a.id === item.id);
    const nextActivities = exists
      ? data.activities.map((a) => (a.id === item.id ? item : a))
      : [...data.activities, item];
    await commitState(
      { ...data, activities: nextActivities },
      () => upsertActivityToFirestore(item),
      'Kegiatan sekolah disimpan'
    );
  };

  const handleDeleteActivity = async (id: string) => {
    const nextActivities = data.activities
      .filter((a) => a.id !== id)
      .map((a, i) => ({ ...a, order: i }));
    await commitState(
      { ...data, activities: nextActivities },
      () => deleteActivityFromFirestore(id),
      'Kegiatan sekolah dihapus'
    );
  };

  const handleReorderActivities = async (nextActivities: ActivityItem[]) => {
    await commitState(
      { ...data, activities: nextActivities },
      async () => {
        for (const a of nextActivities) {
          await upsertActivityToFirestore(a);
        }
      },
      'Urutan kegiatan diperbarui'
    );
  };

  const handleSyncSeedToCloud = async () => {
    if (!isCloudAuthenticated) return;
    setSaving(true);
    try {
      await seedAllToFirestore(data);
      clearLocalPreviewData();
      onUpdateData(data, 'firestore');
      showStatus('Seluruh konten berhasil disinkronkan ke Cloud Firestore.');
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Gagal menyinkronkan ke Firestore.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = () => {
    clearLocalPreviewData();
    onUpdateData(DEFAULT_SCHOOL_DATA, 'seed');
    showStatus('Konten lokal dikembalikan ke data bawaan.');
  };

  // Auth Gate Screen at /su
  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-900">
        <p className="text-sm font-medium">Memeriksa sesi pengelola...</p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-900 p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Panel Pengelola Konten (/su)
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Masuk menggunakan akun Google administrator resmi sekolah untuk
              mengelola profil, kejuruan, berita, video, serta tema tampilan situs.
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 break-words">
              {authError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 px-4 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Masuk dengan Akun Google Admin
            </button>

            <button
              type="button"
              onClick={() => setLocalPreviewActive(true)}
              className="w-full py-2.5 px-4 bg-slate-100 text-slate-800 border border-slate-300 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Buka Mode Pratinjau Editor Lokal
            </button>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Mode Pratinjau Editor Lokal menyimpan perubahan di peramban ini saja
            untuk keperluan uji coba tata letak dan penyuntingan tanpa mengubah data
            cloud produksi.
          </p>

          <div className="pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onNavigatePublic}
              className="text-xs font-semibold text-slate-700 hover:underline cursor-pointer"
            >
              ← Kembali ke Halaman Publik Sekolah
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'overview',
      label: 'Ringkasan',
      icon: <LayoutDashboard className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'info',
      label: 'Info Dasar Sekolah',
      icon: <Building2 className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'sections',
      label: 'Susun Seksi (Drag & Drop)',
      icon: <Layers className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'majors',
      label: 'Program Kejuruan',
      icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'news',
      label: 'Berita & Headline',
      icon: <Newspaper className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'videos',
      label: 'Galeri Video',
      icon: <Film className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'activities',
      label: 'Kegiatan Sekolah',
      icon: <Trophy className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'appearance',
      label: 'Tampilan & Tata Letak',
      icon: <Palette className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'inquiries',
      label: 'Kotak Masuk PPDB',
      icon: <Inbox className="w-4 h-4" aria-hidden="true" />,
    },
  ];

  const activeLabel = navItems.find((n) => n.id === activeTab)?.label || 'Ringkasan';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-slate-200 shrink-0">
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
          <span className="font-bold text-sm text-slate-900 truncate">
            CMS {data.config.schoolName}
          </span>
        </div>

        <nav aria-label="Menu Admin" className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer text-left ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2 text-xs">
          <p className="text-slate-500 truncate">
            {isCloudAuthenticated ? user?.email : 'Mode Pratinjau Lokal'}
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2 px-3 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Keluar Panel</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Menu navigasi admin"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <p className="text-xs sm:text-sm text-slate-500 truncate">
              Panel /su <span className="mx-1">/</span>{' '}
              <strong className="text-slate-900">{activeLabel}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline-block text-xs text-slate-600">
              {isCloudAuthenticated ? 'Cloud Firestore' : 'Pratinjau Lokal'}
            </span>
            <button
              type="button"
              onClick={onNavigatePublic}
              className="px-3.5 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span>Lihat Situs Publik</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 p-3 grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-left ${
                  activeTab === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-700'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8 max-w-5xl w-full mx-auto space-y-6">
          {feedback && (
            <div
              role="status"
              className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium rounded-xl"
            >
              {feedback}
            </div>
          )}

          {authError && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl break-words">
              {authError}
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Ringkasan Konten Sekolah
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Kelola seluruh informasi {data.config.schoolName} dari satu tempat.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-white border border-slate-200 rounded-xl">
                  <p className="text-xs text-slate-500">Program Kejuruan</p>
                  <p className="text-2xl font-bold tabular-nums mt-1">
                    {data.majors.length}
                  </p>
                </div>
                <div className="p-5 bg-white border border-slate-200 rounded-xl">
                  <p className="text-xs text-slate-500">Artikel Berita</p>
                  <p className="text-2xl font-bold tabular-nums mt-1">
                    {data.news.length}
                  </p>
                </div>
                <div className="p-5 bg-white border border-slate-200 rounded-xl">
                  <p className="text-xs text-slate-500">Galeri Video</p>
                  <p className="text-2xl font-bold tabular-nums mt-1">
                    {data.videos.length}
                  </p>
                </div>
                <div className="p-5 bg-white border border-slate-200 rounded-xl">
                  <p className="text-xs text-slate-500">Kegiatan Siswa</p>
                  <p className="text-2xl font-bold tabular-nums mt-1">
                    {data.activities.length}
                  </p>
                </div>
              </div>

              <div className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">Konfigurasi Tampilan Aktif</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5">
                    {THEME_CONCEPTS[data.config.themeConcept]?.name} ·{' '}
                    {LAYOUT_STYLES[data.config.layoutStyle]?.name}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('appearance')}
                    className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
                  >
                    Ubah Konsep Tampilan
                  </button>
                  {isCloudAuthenticated ? (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={handleSyncSeedToCloud}
                      className="px-4 py-2 text-xs font-semibold border border-slate-300 bg-white text-slate-800 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sinkronkan Semua ke Cloud</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResetToDefault}
                      className="px-4 py-2 text-xs font-medium border border-slate-300 bg-white text-slate-700 rounded-lg cursor-pointer"
                    >
                      Reset Data Lokal
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'info' && (
            <form onSubmit={handleSaveSchoolInfo} className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Informasi Dasar & Profil Sekolah
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Perbarui identitas sekolah, tajuk utama, sambutan kepala sekolah,
                    visi, misi, serta statistik.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Profil'}
                </button>
              </div>

              <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Sekolah
                    </label>
                    <input
                      type="text"
                      value={infoDraft.schoolName}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, schoolName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tagline Singkat
                    </label>
                    <input
                      type="text"
                      value={infoDraft.tagline}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, tagline: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Judul Utama Beranda (Hero)
                  </label>
                  <input
                    type="text"
                    value={infoDraft.heroTitle}
                    onChange={(e) =>
                      setInfoDraft({ ...infoDraft, heroTitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subjudul Beranda
                  </label>
                  <textarea
                    rows={2}
                    value={infoDraft.heroSubtitle}
                    onChange={(e) =>
                      setInfoDraft({ ...infoDraft, heroSubtitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      NPSN
                    </label>
                    <input
                      type="text"
                      value={infoDraft.npsn}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, npsn: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Akreditasi
                    </label>
                    <input
                      type="text"
                      value={infoDraft.accreditation}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, accreditation: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tahun Berdiri
                    </label>
                    <input
                      type="text"
                      value={infoDraft.foundedYear}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, foundedYear: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Kepala Sekolah
                    </label>
                    <input
                      type="text"
                      value={infoDraft.principalName}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, principalName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Statistik Siswa
                    </label>
                    <input
                      type="text"
                      value={infoDraft.statStudents}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, statStudents: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Serapan Industri
                    </label>
                    <input
                      type="text"
                      value={infoDraft.statEmployment}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, statEmployment: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mitra Industri
                    </label>
                    <input
                      type="text"
                      value={infoDraft.statPartners}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, statPartners: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Jumlah Program
                    </label>
                    <input
                      type="text"
                      value={infoDraft.statMajorsCount}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, statMajorsCount: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                    />
                  </div>
                </div>

                <RichTextEditor
                  label="Sambutan Kepala Sekolah"
                  value={infoDraft.principalMessageHtml}
                  onChange={(html) =>
                    setInfoDraft({ ...infoDraft, principalMessageHtml: html })
                  }
                />

                <RichTextEditor
                  label="Visi Sekolah"
                  value={infoDraft.visionHtml}
                  onChange={(html) =>
                    setInfoDraft({ ...infoDraft, visionHtml: html })
                  }
                  minHeightClass="min-h-[140px]"
                />

                <RichTextEditor
                  label="Misi Sekolah"
                  value={infoDraft.missionHtml}
                  onChange={(html) =>
                    setInfoDraft({ ...infoDraft, missionHtml: html })
                  }
                  minHeightClass="min-h-[160px]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alamat Lengkap
                    </label>
                    <input
                      type="text"
                      value={infoDraft.address}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, address: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Status PPDB
                    </label>
                    <input
                      type="text"
                      value={infoDraft.ppdbStatus}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, ppdbStatus: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Telepon
                    </label>
                    <input
                      type="text"
                      value={infoDraft.phone}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Resmi
                    </label>
                    <input
                      type="email"
                      value={infoDraft.email}
                      onChange={(e) =>
                        setInfoDraft({ ...infoDraft, email: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'sections' && (
            <SectionsManagerTab
              sections={data.sections}
              onSaveSections={handleSaveSections}
            />
          )}

          {activeTab === 'majors' && (
            <MajorsManagerTab
              majors={data.majors}
              onSaveMajor={handleSaveMajor}
              onDeleteMajor={handleDeleteMajor}
              onReorderMajors={handleReorderMajors}
            />
          )}

          {activeTab === 'news' && (
            <NewsManagerTab
              news={data.news}
              onSaveNews={handleSaveNews}
              onDeleteNews={handleDeleteNews}
              onReorderNews={handleReorderNews}
            />
          )}

          {activeTab === 'videos' && (
            <VideosManagerTab
              videos={data.videos}
              onSaveVideo={handleSaveVideo}
              onDeleteVideo={handleDeleteVideo}
              onReorderVideos={handleReorderVideos}
            />
          )}

          {activeTab === 'activities' && (
            <ActivitiesManagerTab
              activities={data.activities}
              onSaveActivity={handleSaveActivity}
              onDeleteActivity={handleDeleteActivity}
              onReorderActivities={handleReorderActivities}
            />
          )}

          {activeTab === 'appearance' && (
            <AdminAppearanceTab
              config={data.config}
              saving={saving}
              onUpdateAppearance={handleUpdateAppearance}
              onPreviewSite={onNavigatePublic}
            />
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Kotak Masuk Konsultasi PPDB
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Daftar pertanyaan pendaftaran yang dikirim oleh calon siswa atau orang tua.
                </p>
              </div>

              {!isCloudAuthenticated ? (
                <div className="p-6 bg-white border border-slate-200 rounded-xl text-sm text-slate-600">
                  Masuk dengan akun Google Admin untuk membaca dan memperbarui data
                  pertanyaan PPDB yang tersimpan secara aman di Firestore.
                </div>
              ) : loadingInquiries ? (
                <div className="p-6 bg-white border border-slate-200 rounded-xl text-sm text-slate-600">
                  Memuat daftar pesan masuk...
                </div>
              ) : inquiries.length === 0 ? (
                <div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-sm text-slate-500">
                  Belum ada pertanyaan PPDB yang masuk.
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500">
                          {inq.targetMajor} · {inq.createdAt}
                        </p>
                        <p className="text-sm font-bold text-slate-900">
                          {inq.studentName} ({inq.phone} · {inq.email})
                        </p>
                        <p className="text-sm text-slate-700">{inq.message}</p>
                      </div>
                      <select
                        aria-label={`Status pesan dari ${inq.studentName}`}
                        value={inq.status}
                        onChange={async (e) => {
                          const nextStatus = e.target.value as PpdbInquiry['status'];
                          await updateInquiryStatusInFirestore(inq.id, nextStatus);
                          setInquiries((prev) =>
                            prev.map((item) =>
                              item.id === inq.id ? { ...item, status: nextStatus } : item
                            )
                          );
                        }}
                        className="px-3 py-2 text-xs font-semibold border border-slate-300 rounded-lg bg-slate-50 shrink-0"
                      >
                        <option value="baru">Baru</option>
                        <option value="diproses">Diproses</option>
                        <option value="selesai">Selesai</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
