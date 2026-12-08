ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS used_product_ids uuid[] NOT NULL DEFAULT '{}'::uuid[];

UPDATE public.projects
SET used_product_ids = ARRAY[
  'c43cc24f-59da-4c75-b562-750a73d690e2'::uuid,
  'e5079730-613e-4405-ac0f-3e8a73f2e2ca'::uuid,
  '1c55ef2b-42bf-458d-836e-e2f2b4cc2dda'::uuid
]
WHERE id = '28abd42c-5661-4cf4-bc93-5f7faa0feb4a';

UPDATE public.projects
SET used_product_ids = ARRAY[
  'a7a25104-cdbc-44ba-a7de-b2961773c352'::uuid,
  'ca9048e3-58b3-489b-be51-6b28da386956'::uuid
]
WHERE id = 'f40688ac-c899-4d60-95f0-093691615f5b';

UPDATE public.projects
SET used_product_ids = ARRAY[
  '313804a5-8e98-4652-a664-def96d488045'::uuid,
  '96c6b517-24db-4185-99b7-7b7ec9c348d0'::uuid
]
WHERE title_en = 'Quba Villas Materials Showcase';

UPDATE public.projects
SET used_product_ids = ARRAY[
  'e95e7e46-de5e-4992-9b75-41354075686c'::uuid,
  'b010ead3-2f14-44aa-a429-495ea2346796'::uuid
]
WHERE title_en = 'Yanbu Industrial Facilities Showcase';

DROP TABLE public.project_products;