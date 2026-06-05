-- 1. INSERT AUTHORS
-- Menambahkan dua penulis dengan warna avatar (emerald & amber) yang sesuai dengan desain Anda
INSERT INTO authors (id, full_name, email, bio, avatar_color, website_url) VALUES
('11111111-1111-1111-1111-111111111111', 'Elena Rostova', 'elena@example.com', 'Senior Tech Writer & Developer. Fokus pada performa web modern.', '#10B981', 'https://elenarostova.dev'),
('22222222-2222-2222-2222-222222222222', 'Julian Barnes', 'julian@example.com', 'UX/UI Designer dengan passion di bidang tipografi yang bersih.', '#F59E0B', 'https://julianbarnes.design');

-- 2. INSERT CATEGORIES
-- Membuat kategori utama untuk platform publikasi
INSERT INTO categories (id, name, slug, description, color) VALUES
('33333333-3333-3333-3333-333333333333', 'Engineering', 'engineering', 'Pembahasan mendalam seputar arsitektur dan pengembangan perangkat lunak.', '#3B82F6'),
('44444444-4444-4444-4444-444444444444', 'Design', 'design', 'Esai tentang UI/UX, tipografi, dan komunikasi visual.', '#EC4899');

-- 3. INSERT TAGS
INSERT INTO tags (id, name, color) VALUES
('55555555-5555-5555-5555-555555555555', 'Next.js', '#000000'),
('66666666-6666-6666-6666-666666666666', 'Typography', '#4B5563'),
('77777777-7777-7777-7777-777777777777', 'Web Performance', '#10B981');

-- 4. INSERT ARTICLES
-- Menambahkan 2 artikel 'published' dan 1 artikel 'draft'
INSERT INTO articles (id, title, slug, excerpt, content, cover_image_url, author_id, category_id, status, published_at, read_time) VALUES
('88888888-8888-8888-8888-888888888888', 'Membangun Web Modern dengan Next.js App Router', 'membangun-web-modern-nextjs', 'Eksplorasi mendalam tentang cara Next.js mengubah paradigma pengembangan web menjadi lebih cepat dan efisien.', 'Konten artikel panjang akan dirender di sini. Pendekatan editorial berfokus pada keterbacaan tinggi...', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'published', NOW(), 5),

('99999999-9999-9999-9999-999999999999', 'Seni Tipografi dalam Desain Editorial', 'seni-tipografi-desain-editorial', 'Mengapa pemilihan font sangat krusial untuk retensi pembaca di platform penerbitan digital masa kini.', 'Desain editorial membutuhkan hierarki visual yang jelas. Menggunakan font serif untuk heading memberikan kesan klasik dan terpercaya...', 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2', '22222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'published', NOW(), 4),

('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Draft: Panduan Supabase RLS', 'draft-panduan-supabase-rls', 'Catatan sementara mengenai Row Level Security di PostgreSQL.', 'Draft konten...', NULL, '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'draft', NULL, 2);

-- 5. INSERT ARTICLE TAGS (Junction Table)
-- Menghubungkan artikel dengan tag spesifik
INSERT INTO article_tags (article_id, tag_id) VALUES
('88888888-8888-8888-8888-888888888888', '55555555-5555-5555-5555-555555555555'), -- Artikel Next.js -> Tag: Next.js
('88888888-8888-8888-8888-888888888888', '77777777-7777-7777-7777-777777777777'), -- Artikel Next.js -> Tag: Web Performance
('99999999-9999-9999-9999-999999999999', '66666666-6666-6666-6666-666666666666'); -- Artikel Tipografi -> Tag: Typography