import { useLanguage } from '@/contexts/LanguageContext';

export interface ProjectMaterial {
  id: string;
  nameEn: string;
  nameAr: string;
  image: string;
  size: string;
  slug: string;
}

interface ProjectMaterialsStripProps {
  materials: ProjectMaterial[];
  compact?: boolean;
}

const ProjectMaterialsStrip = ({ materials, compact = false }: ProjectMaterialsStripProps) => {
  const { t, language } = useLanguage();
  if (materials.length === 0) return null;

  return (
    <div
      aria-label={t('Materials shown in this project', 'المواد الظاهرة في هذا المشروع')}
      className={compact
        ? 'absolute inset-x-0 bottom-0 z-10 bg-background/95 px-2 py-2 text-foreground backdrop-blur-sm'
        : 'space-y-3'}
    >
      <p className={compact ? 'mb-2 text-xs font-semibold' : 'text-sm font-semibold text-muted-foreground'}>
        {t('Materials used', 'المواد المستخدمة')}
      </p>
      <div className={compact ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3'}>
        {materials.slice(0, 3).map((material) => {
          const name = language === 'en' ? material.nameEn : material.nameAr;
          return (
            <div key={material.id} className="flex min-w-0 items-center gap-2">
              <img
                src={material.image}
                alt={name}
                loading="lazy"
                className={compact
                  ? 'h-9 w-9 shrink-0 rounded-sm border border-border object-cover'
                  : 'h-14 w-14 shrink-0 rounded-sm border border-border object-cover'}
              />
              <div className="min-w-0">
                <p className={compact ? 'truncate text-[11px] font-medium' : 'line-clamp-2 text-sm font-medium'}>
                  {name}
                </p>
                <p className="truncate text-xs text-muted-foreground">{material.size}</p>
              </div>
            </div>
          );
        })}
        {materials.length > 3 && (
          <span className="self-center text-xs text-muted-foreground">
            +{materials.length - 3} {t('more', 'المزيد')}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProjectMaterialsStrip;