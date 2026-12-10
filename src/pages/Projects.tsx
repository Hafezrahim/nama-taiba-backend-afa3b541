import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getProjects, Project } from '@/backend/projects';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '@/components/SEO';
import ProjectMaterialsStrip from '@/components/ProjectMaterialsStrip';

const Projects = () => {
  const { t, language, isRTL } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const data = await getProjects();
        setProjects(data);
        setLoading(false);
      } catch (err) {
        setError(t('Error loading projects', 'خطأ في تحميل المشاريع'));
        setLoading(false);
      }
    };

    loadProjects();
  }, [t]);

  // Generate slug from either language so detail links remain stable when language changes.
  const generateSlug = (project: Project): string => {
    const title = language === 'en' ? project.titleEn : project.titleAr;
    return title.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '');
  };

  return (
    <div className={isRTL ? 'rtl' : 'ltr'}>
      <SEO 
        url="/projects"
        titleEn="Our Projects - Nama Taiba Factory"
        titleAr="مشاريعنا - مصنع نما طيبة"
        descriptionEn="Explore illustrative Saudi construction showcases and the Nama Taiba block products selected for each example."
        descriptionAr="استكشف نماذج توضيحية لمشاريع البناء في السعودية ومنتجات البلك المختارة لكل نموذج."
        keywords="projects, portfolio, construction, buildings, مشاريع, محفظة, بناء, مباني"
      />
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-center mb-12">
            {t('Our Projects', 'مشاريعنا')}
          </h1>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center text-red-500">{error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${generateSlug(project)}`}
                  className="block"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.image || '/project-showcases/madinah-residential.jpg'}
                        alt={language === 'en' ? project.titleEn : project.titleAr}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                      {project.isShowcase && (
                        <div className={`absolute top-2 ${language === 'ar' ? 'right-2' : 'left-2'}`}>
                          <Badge variant="secondary">{t('Illustrative example', 'نموذج توضيحي')}</Badge>
                        </div>
                      )}
                      {project.date && !project.isShowcase && (
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary">{new Date(project.date).getFullYear()}</Badge>
                        </div>
                      )}
                      {project.usedProducts.length > 0 && (
                        <ProjectMaterialsStrip materials={project.usedProducts} compact />
                      )}
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2">
                        {language === 'en' ? project.titleEn : project.titleAr}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {language === 'en' ? project.descriptionEn : project.descriptionAr}
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{project.location}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
