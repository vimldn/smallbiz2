import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts, blogCategories, getBlogPostsByCategory } from '@/data/blog';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return blogCategories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = blogCategories.find(c => c.slug === category);
  
  if (!cat) {
    return { title: 'Category Not Found' };
  }

  return {
    title: `${cat.name} Guides | SmallBiz Accountants`,
    description: `${cat.description}. Expert advice for UK small businesses.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = blogCategories.find(c => c.slug === category);

  if (!cat) {
    notFound();
  }

  const posts = getBlogPostsByCategory(category);

  return (
    <>
      <Header />
      
      <main>
        {/* Hero */}
        <section className="gradient-bg pattern-bg relative">
          <div className="absolute inset-0 bg-navy-900/90" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <nav className="flex items-center space-x-2 text-sm text-navy-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-gold-400">{cat.name}</span>
            </nav>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                {cat.name}
              </h1>
              <p className="text-xl text-navy-200 max-w-2xl mx-auto">
                {cat.description}
              </p>
            </div>
          </div>
        </section>

        {/* Categories Nav */}
        <section className="bg-white border-b border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/blog"
                className="px-4 py-2 rounded-full bg-navy-100 text-navy-700 font-medium text-sm hover:bg-navy-200 transition-colors"
              >
                All Guides
              </Link>
              {blogCategories.map(c => (
                <Link
                  key={c.slug}
                  href={`/blog/category/${c.slug}`}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                    c.slug === category
                      ? 'bg-gold-400 text-navy-900'
                      : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                  }`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-16 bg-navy-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {posts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map(post => (
                  <article key={post.id} className="card group hover:shadow-xl transition-shadow">
                    <Link href={`/blog/${post.slug}`}>
                      <div className="p-6">
                        <h2 className="text-xl font-serif font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-navy-600 text-sm line-clamp-3 mb-4">
                          {post.excerpt}
                        </p>
                        <span className="inline-flex items-center text-gold-600 font-medium text-sm group-hover:text-gold-700">
                          Read more
                          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-navy-600">No posts found in this category.</p>
                <Link href="/blog" className="btn-primary mt-4 inline-block">
                  View All Guides
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 gradient-bg relative">
          <div className="absolute inset-0 bg-navy-900/90" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              Need Help With {cat.name}?
            </h2>
            <p className="text-xl text-navy-200 mb-8">
              Get free quotes from qualified accountants who can help.
            </p>
            <Link href="/#quote-form" className="btn-primary text-lg px-10 py-4">
              Get Free Quotes
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
