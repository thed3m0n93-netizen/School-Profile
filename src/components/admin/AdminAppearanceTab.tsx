import { Check, Eye } from 'lucide-react';
import {
  LAYOUT_STYLE_LIST,
  THEME_CONCEPT_LIST,
} from '../../config/themes';
import { LayoutStyle, SiteConfig, ThemeConcept } from '../../types/school';

interface AdminAppearanceTabProps {
  config: SiteConfig;
  saving: boolean;
  onUpdateAppearance: (
    themeConcept: ThemeConcept,
    layoutStyle: LayoutStyle
  ) => Promise<void>;
  onPreviewSite: () => void;
}

export function AdminAppearanceTab({
  config,
  saving,
  onUpdateAppearance,
  onPreviewSite,
}: AdminAppearanceTabProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Konsep Tampilan & Gaya Layout Frontend
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Pilih kombinasi konsep visual dan tata letak halaman publik. Perubahan
            langsung diterapkan ke tampilan situs sekolah.
          </p>
        </div>
        <button
          type="button"
          onClick={onPreviewSite}
          className="px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>Lihat Hasil di Situs Publik</span>
        </button>
      </div>

      {/* 8 Konsep Tampilan */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">
          1. Konsep Tampilan Visual (8 Pilihan)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {THEME_CONCEPT_LIST.map((themeMeta) => {
            const active = config.themeConcept === themeMeta.id;
            return (
              <button
                key={themeMeta.id}
                type="button"
                disabled={saving}
                aria-pressed={active}
                onClick={() =>
                  onUpdateAppearance(themeMeta.id, config.layoutStyle)
                }
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'border-blue-700 bg-blue-50/50 ring-2 ring-blue-700/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-5 h-5 rounded border border-black/15"
                        style={{ backgroundColor: themeMeta.swatchBg }}
                        aria-hidden="true"
                      />
                      <span
                        className="w-5 h-5 rounded border border-black/15"
                        style={{ backgroundColor: themeMeta.swatchSurface }}
                        aria-hidden="true"
                      />
                      <span
                        className="w-5 h-5 rounded border border-black/15"
                        style={{ backgroundColor: themeMeta.swatchAccent }}
                        aria-hidden="true"
                      />
                    </div>
                    {active && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Aktif
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm text-slate-900">
                    {themeMeta.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {themeMeta.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 Gaya Layout */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">
          2. Gaya Tata Letak / Layout (5 Pilihan)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LAYOUT_STYLE_LIST.map((layoutMeta) => {
            const active = config.layoutStyle === layoutMeta.id;
            return (
              <button
                key={layoutMeta.id}
                type="button"
                disabled={saving}
                aria-pressed={active}
                onClick={() =>
                  onUpdateAppearance(config.themeConcept, layoutMeta.id)
                }
                className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'border-blue-700 bg-blue-50/50 ring-2 ring-blue-700/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="font-semibold text-sm text-slate-900">
                    {layoutMeta.name}
                  </p>
                  {active && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Aktif
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {layoutMeta.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
