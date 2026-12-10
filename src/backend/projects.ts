import { supabase, handleError } from './config';

const makeProductSlug = (name: string): string => name
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-')
  .trim();

export interface ProjectMaterial {
  id: string;
  nameEn: string;
  nameAr: string;
  image: string;
  size: string;
  slug: string;
}

export interface Project {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  date: string;
  location: string;
  keywords?: string;
  isShowcase: boolean;
  usedProducts: ProjectMaterial[];
}

export const getProjects = async (): Promise<Project[]> => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .order('date', { ascending: false });

    if (error) throw error;

    const rows = data || [];
    const productIds = Array.from(new Set(rows.flatMap((row) => row.used_product_ids || [])));
    const productsById = new Map<string, ProjectMaterial>();

    if (productIds.length > 0) {
      const { data: productRows, error: productError } = await supabase
        .from('products')
        .select('id, name_en, name_ar, image, size')
        .in('id', productIds)
        .eq('is_active', true)
        .eq('in_stock', true);

      if (productError) throw productError;

      (productRows || []).forEach((product) => {
        productsById.set(product.id, {
          id: product.id,
          nameEn: product.name_en,
          nameAr: product.name_ar,
          image: product.image || '',
          size: product.size || '',
          slug: makeProductSlug(`${product.name_en} ${product.size || ''}`),
        });
      });
    }

    return rows.map((row) => ({
      id: row.id,
      titleEn: row.title_en,
      titleAr: row.title_ar,
      descriptionEn: row.description_en || '',
      descriptionAr: row.description_ar || '',
      image: row.image || '',
      date: row.date || '',
      location: row.location || '',
      keywords: row.keywords || '',
      isShowcase: row.is_showcase || false,
      usedProducts: (row.used_product_ids || []).flatMap((productId) => {
        const product = productsById.get(productId);
        return product ? [product] : [];
      }),
    }));
  } catch (error) {
    handleError(error, 'fetch projects');
    return [];
  }
};

export const getProjectById = async (id: string): Promise<Project | null> => {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) || null;
};
