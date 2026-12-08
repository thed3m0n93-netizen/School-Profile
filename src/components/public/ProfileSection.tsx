import { ThemeConceptMeta } from '../../config/themes';
import { HomeSection, LayoutStyle, SiteConfig } from '../../types/school';
import { SafeHtml } from '../common/SafeHtml';

interface ProfileSectionProps {
  section: HomeSection;
  config: SiteConfig;
  theme: ThemeConceptMeta;
  layoutStyle: LayoutStyle;
}

export function ProfileSection({
  section,
  config,
  theme,
  layoutStyle,
}: ProfileSectionProps) {
  const isAsymmetric = layoutStyle === 'asymmetrical';

  return (
    <section
      id="sec-profile"
      className={`py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t ${theme.dividerClass}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${theme.textMuted}`}>
            Identitas Institusi · NPSN {config.npsn}
          </p>
          <h2 className={`text-2xl sm:text-4xl font-bold text-balance ${theme.headingFontClass}`}>
            {section.title}
          </h2>
          {section.subtitle && (
            <p className={`mt-3 text-base leading-relaxed ${theme.textMuted}`}>
              {section.subtitle}
            </p>
          )}
        </div>

        <div
          className={`grid grid-cols-1 ${
            isAsymmetric ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
          } gap-6 items-start`}
        >
          <div className={`${isAsymmetric ? 'lg:col-span-7' : 'lg:col-span-7'} p-6 sm:p-8 ${theme.cardClass}`}>
            <p className={`text-xs font-semibold mb-2 ${theme.textMuted}`}>
              Sambutan Kepala Sekolah · {config.principalName}
            </p>
            <h3 className={`text-xl font-bold mb-4 ${theme.headingFontClass}`}>
              Komitmen Pendidikan Vokasi Berkualitas
            </h3>
            <SafeHtml html={config.principalMessageHtml} />
          </div>

          <div className={`${isAsymmetric ? 'lg:col-span-5' : 'lg:col-span-5'} space-y-6`}>
            <div className={`p-6 sm:p-7 ${theme.cardAltClass}`}>
              <h3 className={`text-lg font-bold mb-3 ${theme.headingFontClass}`}>
                Visi Sekolah
              </h3>
              <SafeHtml html={config.visionHtml} />
            </div>

            <div className={`p-6 sm:p-7 ${theme.cardClass}`}>
              <h3 className={`text-lg font-bold mb-3 ${theme.headingFontClass}`}>
                Misi Strategis
              </h3>
              <SafeHtml html={config.missionHtml} />
            </div>

            <dl className={`p-6 grid grid-cols-2 gap-4 text-sm ${theme.cardClass}`}>
              <div>
                <dt className={`text-xs ${theme.textMuted}`}>Akreditasi</dt>
                <dd className="font-semibold mt-0.5">{config.accreditation}</dd>
              </div>
              <div>
                <dt className={`text-xs ${theme.textMuted}`}>Tahun Berdiri</dt>
                <dd className="font-semibold tabular-nums mt-0.5">{config.foundedYear}</dd>
              </div>
              <div className="col-span-2">
                <dt className={`text-xs ${theme.textMuted}`}>Jam Layanan Kampus</dt>
                <dd className="font-semibold mt-0.5">{config.operatingHours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
