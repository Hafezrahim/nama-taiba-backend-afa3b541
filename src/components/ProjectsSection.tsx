
import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getProjects, Project } from '@/backend/projects';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { Badge } from './ui/badge';
import { useIsMobile } from '@/hooks/use-mobile';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import ProjectMaterialsStrip from './ProjectMaterialsStrip';

const ProjectsSection = () => {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const data = await getProjects();
        setProjects(data.slice(0, 3));
        setLoading(false);
      } catch (err) {
        setError(t('Error loading projects', 'خطأ في تحميل المشاريع'));
        setLoading(false);
      }
    };
    loadProjects();
  }, [t]);

  const extractYear = (dateStr: string): string => {
    if (!dateStr || dateStr === "") return "";
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return "";
      return date.getFullYear().toString();
    } catch (e) {
      console.error("Date parsing error:", e);
      return "";
    }
  };

  const projectSlug = (project: Project) => {
    const title = language === 'en' ? project.titleEn : project.titleAr;
    return title.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h2 className="section-title">{t('Our Projects', 'مشاريعنا')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="section-title">{t('Our Projects', 'مشاريعنا')}</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return null;
  }

  const ProjectCard = ({ project }: { project: Project }) => (
    <Link to={`/projects/${projectSlug(project)}`} className="block h-full">
      <Card className="overflow-hidden card-hover h-full">
        <div className="relative h-64 overflow-hidden">
          <img
            src={project.image || '/project-showcases/madinah-residential.jpg'}
            alt={language === 'en' ? project.titleEn : project.titleAr}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {project.isShowcase && (
            <div className={`absolute top-2 ${language === 'ar' ? 'right-2' : 'left-2'}`}>
              <Badge variant="secondary">{t('Illustrative example', 'نموذج توضيحي')}</Badge>
            </div>
          )}
          {project.usedProducts.length > 0 && (
            <ProjectMaterialsStrip materials={project.usedProducts} compact />
          )}
        </div>
        <CardContent className="p-5">
          <h3 className="mb-2 text-xl font-bold">
            {language === 'en' ? project.titleEn : project.titleAr}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground md:text-base md:leading-[1.8]">
            {language === 'en' ? project.descriptionEn : project.descriptionAr}
          </p>
          <div className="text-sm text-muted-foreground">{project.location}</div>
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="section-title">{t('Featured Projects', 'مشاريع مميزة')}</h2>
      
      {isMobile ? (
        <Carousel opts={{ align: "start", direction: language === 'ar' ? 'rtl' : 'ltr' }} className="w-full">
          <CarouselContent>
            {projects.map((project) => (
              <CarouselItem key={project.id} className="basis-[85%]">
                <ProjectCard project={project} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
      
      <div className="text-center mt-10">
        <Link to="/projects">
          <Button size="lg" variant="outline" className="border-2 border-nama-purple text-nama-purple hover:bg-nama-purple hover:text-white">
            {t('View All Projects', 'عرض جميع المشاريع')}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ProjectsSection;
