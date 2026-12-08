import React, { useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  ActivityItem,
  HomeSection,
  Major,
  NewsArticle,
  VideoItem,
} from '../../types/school';
import { parseVideoEmbedUrl } from '../../utils/contentHelpers';
import { RichTextEditor } from './RichTextEditor';
import { SortableList } from './SortableList';

const PRESET_IMAGES = [
  {
    label: 'Gedung Kampus Utama',
    url: '/src/assets/images/hero_campus_architecture_1796741907123.jpg',
  },
  {
    label: 'Lab Perangkat Lunak & Jaringan',
    url: '/src/assets/images/major_software_lab_1796741909052.jpg',
  },
  {
    label: 'Bengkel Robotika & Elektronika',
    url: '/src/assets/images/major_robotics_engineering_1796741907176.jpg',
  },
  {
    label: 'Studio Desain Komunikasi Visual',
    url: '/src/assets/images/major_visual_design_1796741908333.jpg',
  },
  {
    label: 'Pameran Inovasi Vokasi',
    url: '/src/assets/images/news_innovation_expo_1796741910769.jpg',
  },
  {
    label: 'Lapangan & Taman Kampus',
    url: '/src/assets/images/activity_campus_courtyard_1796741909641.jpg',
  },
];

function ImageUrlField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/src/assets/images/... atau URL gambar"
          className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
        />
        <select
          aria-label={`Pilih gambar bawaan untuk ${label}`}
          value={PRESET_IMAGES.some((p) => p.url === value) ? value : ''}
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-slate-50"
        >
          <option value="">Pilih Aset Kampus...</option>
          {PRESET_IMAGES.map((p) => (
            <option key={p.url} value={p.url}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. SECTIONS DRAG & DROP TAB                                                */
/* -------------------------------------------------------------------------- */

export function SectionsManagerTab({
  sections,
  onSaveSections,
}: {
  sections: HomeSection[];
  onSaveSections: (next: HomeSection[]) => Promise<void>;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSubtitle, setDraftSubtitle] = useState('');

  const sorted = [...sections].sort((a, b) => a.order - b.order);

  const toggleVisibility = async (sec: HomeSection) => {
    const next = sorted.map((s) =>
      s.id === sec.id ? { ...s, visible: !s.visible } : s
    );
    await onSaveSections(next);
  };

  const startEdit = (sec: HomeSection) => {
    setEditingId(sec.id);
    setDraftTitle(sec.title);
    setDraftSubtitle(sec.subtitle);
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId || !draftTitle.trim()) return;
    const next = sorted.map((s) =>
      s.id === editingId
        ? { ...s, title: draftTitle.trim(), subtitle: draftSubtitle.trim() }
        : s
    );
    await onSaveSections(next);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Susun Urutan Seksi Halaman Depan (Drag & Drop)
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Seret blok seksi atau gunakan tombol panah untuk mengatur urutan tampilan di
          halaman utama publik. Anda juga dapat menyembunyikan seksi atau mengubah judulnya.
        </p>
      </div>

      <SortableList
        items={sorted}
        getItemLabel={(s) => s.title}
        onReorder={onSaveSections}
        renderItem={(sec, index) => (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-mono-tabular text-slate-500">
                Posisi {index + 1} · Tipe: {sec.kind}
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate">
                {sec.title}
              </p>
              {sec.subtitle && (
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {sec.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`${sec.visible ? 'Sembunyikan' : 'Tampilkan'} seksi ${sec.title}`}
                onClick={() => toggleVisibility(sec)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border inline-flex items-center gap-1.5 cursor-pointer ${
                  sec.visible
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                {sec.visible ? (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tampil</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tersembunyi</span>
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label={`Ubah judul seksi ${sec.title}`}
                onClick={() => startEdit(sec)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
            </div>
          </div>
        )}
      />

      {editingId && (
        <form
          onSubmit={saveEdit}
          className="p-5 bg-white border border-slate-300 rounded-xl space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900">Ubah Judul Seksi</h3>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Judul Seksi
            </label>
            <input
              type="text"
              required
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Subjudul / Keterangan
            </label>
            <input
              type="text"
              value={draftSubtitle}
              onChange={(e) => setDraftSubtitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
            >
              Simpan Perubahan Seksi
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. MAJORS (KEJURUAN) MANAGER TAB                                           */
/* -------------------------------------------------------------------------- */

export function MajorsManagerTab({
  majors,
  onSaveMajor,
  onDeleteMajor,
  onReorderMajors,
}: {
  majors: Major[];
  onSaveMajor: (item: Major) => Promise<void>;
  onDeleteMajor: (id: string) => Promise<void>;
  onReorderMajors: (next: Major[]) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Major | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const startNew = () => {
    setErrorMsg('');
    setEditing({
      id: `major_${Date.now().toString(36)}`,
      code: '',
      name: '',
      shortSummary: '',
      descriptionHtml: '<p>Jelaskan kompetensi keahlian dan fasilitas praktik di sini.</p>',
      imageUrl: PRESET_IMAGES[1].url,
      headOfProgram: '',
      careerProspects: '',
      quota: 72,
      order: majors.length,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.code.trim() || !editing.name.trim() || !editing.shortSummary.trim()) {
      setErrorMsg('Kode jurusan, nama jurusan, dan ringkasan singkat wajib diisi.');
      return;
    }
    setErrorMsg('');
    await onSaveMajor(editing);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Kelola Program Kejuruan
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Tambah, ubah, atau seret untuk mengurutkan program keahlian sekolah.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="px-4 py-2 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Kejuruan</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-white border border-slate-300 rounded-xl space-y-4"
        >
          <h3 className="text-base font-bold text-slate-900">
            {majors.some((m) => m.id === editing.id)
              ? `Ubah Kejuruan: ${editing.name}`
              : 'Program Kejuruan Baru'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kode Jurusan
              </label>
              <input
                type="text"
                value={editing.code}
                onChange={(e) => setEditing({ ...editing, code: e.target.value })}
                placeholder="RPL / TKJ / DKV"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Program Keahlian
              </label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="Rekayasa Perangkat Lunak"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ketua Program
              </label>
              <input
                type="text"
                value={editing.headOfProgram}
                onChange={(e) =>
                  setEditing({ ...editing, headOfProgram: e.target.value })
                }
                placeholder="Nama Ketua Jurusan"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kuota Siswa
              </label>
              <input
                type="number"
                min={1}
                value={editing.quota}
                onChange={(e) =>
                  setEditing({ ...editing, quota: Number(e.target.value) || 36 })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prospek Karir
              </label>
              <input
                type="text"
                value={editing.careerProspects}
                onChange={(e) =>
                  setEditing({ ...editing, careerProspects: e.target.value })
                }
                placeholder="Software Developer, QA, dll"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Ringkasan Singkat
            </label>
            <textarea
              rows={2}
              value={editing.shortSummary}
              onChange={(e) =>
                setEditing({ ...editing, shortSummary: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <ImageUrlField
            label="Foto Laboratorium / Bengkel Kejuruan"
            value={editing.imageUrl}
            onChange={(url) => setEditing({ ...editing, imageUrl: url })}
          />

          <RichTextEditor
            label="Deskripsi Kurikulum Lengkap"
            value={editing.descriptionHtml}
            onChange={(html) => setEditing({ ...editing, descriptionHtml: html })}
          />

          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
            >
              Simpan Kejuruan
            </button>
          </div>
        </form>
      )}

      <SortableList
        items={majors}
        getItemLabel={(m) => m.name}
        onReorder={onReorderMajors}
        renderItem={(m) => (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {m.code} · Kuota <span className="tabular-nums">{m.quota}</span> ·{' '}
                {m.headOfProgram}
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate">{m.name}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Ubah kejuruan ${m.name}`}
                onClick={() => {
                  setErrorMsg('');
                  setEditing(m);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                aria-label={`Hapus kejuruan ${m.name}`}
                onClick={() => onDeleteMajor(m.id)}
                className="px-2.5 py-1.5 text-xs font-medium border border-red-200 text-red-700 rounded-lg hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. NEWS & HEADLINES MANAGER TAB                                            */
/* -------------------------------------------------------------------------- */

export function NewsManagerTab({
  news,
  onSaveNews,
  onDeleteNews,
  onReorderNews,
}: {
  news: NewsArticle[];
  onSaveNews: (item: NewsArticle) => Promise<void>;
  onDeleteNews: (id: string) => Promise<void>;
  onReorderNews: (next: NewsArticle[]) => Promise<void>;
}) {
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const startNew = () => {
    setErrorMsg('');
    setEditing({
      id: `news_${Date.now().toString(36)}`,
      title: '',
      summary: '',
      contentHtml: '<p>Tulis isi berita selengkapnya di sini...</p>',
      category: 'Prestasi',
      author: 'Tim Humas Sekolah',
      publishedDate: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      readTime: '3 menit baca',
      imageUrl: PRESET_IMAGES[4].url,
      isHeadline: false,
      order: 0,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.summary.trim()) {
      setErrorMsg('Judul berita dan ringkasan wajib diisi.');
      return;
    }
    setErrorMsg('');
    await onSaveNews(editing);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Berita & Headline Kampus
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Tulis berita dengan teks editor lengkap, tandai berita sebagai Headline Utama,
            dan seret untuk mengatur prioritas tampil.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="px-4 py-2 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tulis Berita Baru</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-white border border-slate-300 rounded-xl space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900">
              {news.some((n) => n.id === editing.id)
                ? 'Sunting Berita'
                : 'Berita Baru'}
            </h3>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isHeadline}
                onChange={(e) =>
                  setEditing({ ...editing, isHeadline: e.target.checked })
                }
                className="w-4 h-4 rounded"
              />
              <span>Jadikan Headline Utama</span>
            </label>
          </div>

          <div>
            <label
              htmlFor="news-title-input"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Judul Berita
            </label>
            <input
              id="news-title-input"
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Contoh: Siswa SMK Bakti Nusantara Juara Lomba..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Prestasi">Prestasi</option>
                <option value="Akademik">Akademik</option>
                <option value="Kemitraan">Kemitraan</option>
                <option value="Pengumuman">Pengumuman</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Penulis
              </label>
              <input
                type="text"
                value={editing.author}
                onChange={(e) =>
                  setEditing({ ...editing, author: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tanggal Terbit
              </label>
              <input
                type="text"
                value={editing.publishedDate}
                onChange={(e) =>
                  setEditing({ ...editing, publishedDate: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Estimasi Baca
              </label>
              <input
                type="text"
                value={editing.readTime}
                onChange={(e) =>
                  setEditing({ ...editing, readTime: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="news-summary-input"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Ringkasan Singkat (Tampil di Kartu Berita)
            </label>
            <textarea
              id="news-summary-input"
              rows={2}
              value={editing.summary}
              onChange={(e) =>
                setEditing({ ...editing, summary: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <ImageUrlField
            label="Foto Sampul Berita"
            value={editing.imageUrl}
            onChange={(url) => setEditing({ ...editing, imageUrl: url })}
          />

          <RichTextEditor
            label="Isi Artikel Berita"
            value={editing.contentHtml}
            onChange={(html) => setEditing({ ...editing, contentHtml: html })}
            minHeightClass="min-h-[260px]"
          />

          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
            >
              Terbitkan Berita
            </button>
          </div>
        </form>
      )}

      <SortableList
        items={news}
        getItemLabel={(n) => n.title}
        onReorder={onReorderNews}
        renderItem={(n) => (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {n.isHeadline ? 'Headline Utama · ' : ''}
                {n.category} · {n.publishedDate} · {n.author}
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate">{n.title}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Ubah berita ${n.title}`}
                onClick={() => {
                  setErrorMsg('');
                  setEditing(n);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                aria-label={`Hapus berita ${n.title}`}
                onClick={() => onDeleteNews(n.id)}
                className="px-2.5 py-1.5 text-xs font-medium border border-red-200 text-red-700 rounded-lg hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. VIDEOS MANAGER TAB                                                      */
/* -------------------------------------------------------------------------- */

export function VideosManagerTab({
  videos,
  onSaveVideo,
  onDeleteVideo,
  onReorderVideos,
}: {
  videos: VideoItem[];
  onSaveVideo: (item: VideoItem) => Promise<void>;
  onDeleteVideo: (id: string) => Promise<void>;
  onReorderVideos: (next: VideoItem[]) => Promise<void>;
}) {
  const [editing, setEditing] = useState<VideoItem | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const startNew = () => {
    setErrorMsg('');
    setEditing({
      id: `vid_${Date.now().toString(36)}`,
      title: '',
      description: '',
      videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      thumbnailUrl: PRESET_IMAGES[0].url,
      duration: '03:45',
      category: 'Dokumentasi',
      order: videos.length,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.videoUrl.trim()) {
      setErrorMsg('Judul dan tautan video wajib diisi.');
      return;
    }
    setErrorMsg('');
    await onSaveVideo(editing);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Galeri Video Sekolah
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Tambahkan tautan video YouTube, Vimeo, atau MP4 langsung beserta poster
            pratinjau.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="px-4 py-2 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Video</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-white border border-slate-300 rounded-xl space-y-4"
        >
          <h3 className="text-base font-bold text-slate-900">
            {videos.some((v) => v.id === editing.id)
              ? 'Ubah Entri Video'
              : 'Entri Video Baru'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Video
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Durasi
              </label>
              <input
                type="text"
                value={editing.duration}
                onChange={(e) =>
                  setEditing({ ...editing, duration: e.target.value })
                }
                placeholder="04:20"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tautan Video (YouTube / Vimeo / MP4)
              </label>
              <input
                type="url"
                value={editing.videoUrl}
                onChange={(e) =>
                  setEditing({ ...editing, videoUrl: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <p className="text-xs text-slate-500 mt-1">
                Format terdeteksi: {parseVideoEmbedUrl(editing.videoUrl).kind.toUpperCase()}
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori
              </label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi Video
            </label>
            <textarea
              rows={2}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <ImageUrlField
            label="Gambar Poster / Thumbnail Video"
            value={editing.thumbnailUrl}
            onChange={(url) => setEditing({ ...editing, thumbnailUrl: url })}
          />

          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
            >
              Simpan Video
            </button>
          </div>
        </form>
      )}

      <SortableList
        items={videos}
        getItemLabel={(v) => v.title}
        onReorder={onReorderVideos}
        renderItem={(v) => (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {v.category} · <span className="font-mono-tabular">{v.duration}</span>
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate">{v.title}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Ubah video ${v.title}`}
                onClick={() => {
                  setErrorMsg('');
                  setEditing(v);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                aria-label={`Hapus video ${v.title}`}
                onClick={() => onDeleteVideo(v.id)}
                className="px-2.5 py-1.5 text-xs font-medium border border-red-200 text-red-700 rounded-lg hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. ACTIVITIES MANAGER TAB                                                  */
/* -------------------------------------------------------------------------- */

export function ActivitiesManagerTab({
  activities,
  onSaveActivity,
  onDeleteActivity,
  onReorderActivities,
}: {
  activities: ActivityItem[];
  onSaveActivity: (item: ActivityItem) => Promise<void>;
  onDeleteActivity: (id: string) => Promise<void>;
  onReorderActivities: (next: ActivityItem[]) => Promise<void>;
}) {
  const [editing, setEditing] = useState<ActivityItem | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const startNew = () => {
    setErrorMsg('');
    setEditing({
      id: `act_${Date.now().toString(36)}`,
      name: '',
      category: 'Sains & Teknologi',
      schedule: 'Setiap Jumat · 15.30 – 17.00 WIB',
      advisor: '',
      descriptionHtml: '<p>Jelaskan program latihan dan aktivitas siswa.</p>',
      imageUrl: PRESET_IMAGES[5].url,
      achievement: '',
      order: activities.length,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim() || !editing.advisor.trim()) {
      setErrorMsg('Nama kegiatan dan nama pembina wajib diisi.');
      return;
    }
    setErrorMsg('');
    await onSaveActivity(editing);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Kegiatan & Ekstrakurikuler Sekolah
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Kelola daftar kegiatan kesiswaan, jadwal pembinaan, dan catatan prestasi.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="px-4 py-2 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Kegiatan</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-white border border-slate-300 rounded-xl space-y-4"
        >
          <h3 className="text-base font-bold text-slate-900">
            {activities.some((a) => a.id === editing.id)
              ? 'Ubah Kegiatan'
              : 'Kegiatan Baru'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Kegiatan / Ekstrakurikuler
              </label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori
              </label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jadwal
              </label>
              <input
                type="text"
                value={editing.schedule}
                onChange={(e) =>
                  setEditing({ ...editing, schedule: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Pembina
              </label>
              <input
                type="text"
                value={editing.advisor}
                onChange={(e) =>
                  setEditing({ ...editing, advisor: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prestasi Terbaru
              </label>
              <input
                type="text"
                value={editing.achievement}
                onChange={(e) =>
                  setEditing({ ...editing, achievement: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <ImageUrlField
            label="Foto Dokumentasi Kegiatan"
            value={editing.imageUrl}
            onChange={(url) => setEditing({ ...editing, imageUrl: url })}
          />

          <RichTextEditor
            label="Deskripsi Lengkap Kegiatan"
            value={editing.descriptionHtml}
            onChange={(html) => setEditing({ ...editing, descriptionHtml: html })}
          />

          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
            >
              Simpan Kegiatan
            </button>
          </div>
        </form>
      )}

      <SortableList
        items={activities}
        getItemLabel={(a) => a.name}
        onReorder={onReorderActivities}
        renderItem={(a) => (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {a.category} · {a.schedule}
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate">{a.name}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Ubah kegiatan ${a.name}`}
                onClick={() => {
                  setErrorMsg('');
                  setEditing(a);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                aria-label={`Hapus kegiatan ${a.name}`}
                onClick={() => onDeleteActivity(a.id)}
                className="px-2.5 py-1.5 text-xs font-medium border border-red-200 text-red-700 rounded-lg hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
