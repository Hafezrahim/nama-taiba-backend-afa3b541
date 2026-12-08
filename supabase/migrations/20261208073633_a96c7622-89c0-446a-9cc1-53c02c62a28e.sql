ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS is_showcase boolean NOT NULL DEFAULT false;

CREATE TABLE public.project_products (
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (project_id, product_id)
);
GRANT SELECT ON public.project_products TO anon;
GRANT SELECT, INSERT, DELETE ON public.project_products TO authenticated;
GRANT ALL ON public.project_products TO service_role;
ALTER TABLE public.project_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view materials for active projects and products"
  ON public.project_products FOR SELECT TO anon, authenticated
  USING (
    EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_id AND p.is_active IS TRUE)
    AND EXISTS (SELECT 1 FROM public.products pr WHERE pr.id = product_id AND pr.is_active IS TRUE)
  );
CREATE POLICY "Admins can manage project materials"
  ON public.project_products FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

UPDATE public.projects SET
  title_en = 'Madinah Residential Thermal-Insulation Showcase',
  title_ar = 'نموذج توضيحي للعزل الحراري السكني في المدينة',
  description_en = 'Illustrative scenario: insulating volcanic blocks for exterior walls, hollow blocks for internal partitions, and channel blocks around service runs. This is a product-use example, not a verified client project.',
  description_ar = 'نموذج توضيحي لاستخدام البلك البركاني العازل للجدران الخارجية، والبلك المفرغ للقواطع الداخلية، وبلك التمديدات لمسارات الخدمات. هذا مثال لاستخدام المنتجات وليس مشروعاً موثقاً لعميل.',
  image = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
  date = NULL,
  location = 'Madinah, Saudi Arabia',
  is_featured = true,
  is_active = true,
  is_showcase = true,
  keywords = 'residential, thermal insulation, volcanic block, سكني, عزل حراري, بلك بركاني'
WHERE id = '28abd42c-5661-4cf4-bc93-5f7faa0feb4a';

UPDATE public.projects SET
  title_en = 'Al Noor Commercial Logistics Showcase',
  title_ar = 'نموذج توضيحي للمجمع التجاري واللوجستي النور',
  description_en = 'Illustrative scenario: solid cement blocks for robust boundary walls and hollow cement blocks for internal commercial divisions. This is a product-use example, not a verified client project.',
  description_ar = 'نموذج توضيحي لاستخدام البلك الإسمنتي المصمت للجدران المحيطة، والبلك الإسمنتي المفرغ للقواطع التجارية الداخلية. هذا مثال لاستخدام المنتجات وليس مشروعاً موثقاً لعميل.',
  image = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85',
  date = NULL,
  location = 'Madinah, Saudi Arabia',
  is_featured = true,
  is_active = true,
  is_showcase = true,
  keywords = 'commercial, logistics, cement block, تجاري, لوجستي, بلك إسمنتي'
WHERE id = 'f40688ac-c899-4d60-95f0-093691615f5b';

INSERT INTO public.projects (title_en, title_ar, description_en, description_ar, image, date, location, is_featured, is_active, is_showcase, keywords)
VALUES
  ('Quba Villas Materials Showcase', 'نموذج توضيحي لمواد فلل قباء', 'Illustrative scenario: ribbed insulated volcanic blocks for exterior walls and multi-cavity volcanic blocks for interior partitions. This is a product-use example, not a verified client project.', 'نموذج توضيحي لاستخدام البلك البركاني العازل المشرشر للجدران الخارجية، والبلك البركاني متعدد الفتحات للقواطع الداخلية. هذا مثال لاستخدام المنتجات وليس مشروعاً موثقاً لعميل.', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85', NULL, 'Madinah, Saudi Arabia', true, true, true, 'villas, volcanic block, insulation, فلل, بلك بركاني, عزل'),
  ('Yanbu Industrial Facilities Showcase', 'نموذج توضيحي لمرافق ينبع الصناعية', 'Illustrative scenario: cement blocks in solid and insulated formats for warehouse and industrial facility wall systems. This is a product-use example, not a verified client project.', 'نموذج توضيحي لاستخدام البلك الإسمنتي المصمت والمعزول في أنظمة جدران المستودعات والمرافق الصناعية. هذا مثال لاستخدام المنتجات وليس مشروعاً موثقاً لعميل.', 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1400&q=85', NULL, 'Yanbu, Saudi Arabia', true, true, true, 'industrial, warehouse, cement block, صناعي, مستودع, بلك إسمنتي');

INSERT INTO public.project_products (project_id, product_id)
VALUES
  ('28abd42c-5661-4cf4-bc93-5f7faa0feb4a', 'c43cc24f-59da-4c75-b562-750a73d690e2'),
  ('28abd42c-5661-4cf4-bc93-5f7faa0feb4a', 'e5079730-613e-4405-ac0f-3e8a73f2e2ca'),
  ('28abd42c-5661-4cf4-bc93-5f7faa0feb4a', '1c55ef2b-42bf-458d-836e-e2f2b4cc2dda'),
  ('f40688ac-c899-4d60-95f0-093691615f5b', 'a7a25104-cdbc-44ba-a7de-b2961773c352'),
  ('f40688ac-c899-4d60-95f0-093691615f5b', 'ca9048e3-58b3-489b-be51-6b28da386956'),
  ((SELECT id FROM public.projects WHERE title_en = 'Quba Villas Materials Showcase' LIMIT 1), '313804a5-8e98-4652-a664-def96d488045'),
  ((SELECT id FROM public.projects WHERE title_en = 'Quba Villas Materials Showcase' LIMIT 1), '96c6b517-24db-4185-99b7-7b7ec9c348d0'),
  ((SELECT id FROM public.projects WHERE title_en = 'Yanbu Industrial Facilities Showcase' LIMIT 1), 'e95e7e46-de5e-4992-9b75-41354075686c'),
  ((SELECT id FROM public.projects WHERE title_en = 'Yanbu Industrial Facilities Showcase' LIMIT 1), 'b010ead3-2f14-44aa-a429-495ea2346796');