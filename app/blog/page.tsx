import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts, blogCategories } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Small Business Accounting Guides & Tax Tips | SmallBiz Accountants',
  description: 'Expert guides on VAT, Self Assessment, Corporation Tax, payroll, and more. Free resources to help UK small businesses manage their finances.',
};

export default function BlogPage() {
  return (
    <>
      <Header />
      
      <main>
        {/* Hero */}
        <section className="gradient-bg pattern-bg relative">
          <div className="absolute inset-0 bg-navy-900/90" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                Small Business <span className="text-gold-400">Accounting Guides</span>
              </h1>
              <p className="text-xl text-navy-200 max-w-2xl mx-auto">
                Expert advice on VAT, tax returns, payroll, and everything you need to keep your business finances in order.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-white border-b border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/blog"
                className="px-4 py-2 rounded-full bg-gold-400 text-navy-900 font-medium text-sm"
              >
                All Guides
              </Link>
              {blogCategories.map(cat => (
                <Link
                  key={cat.slug}
                  href={`/blog/category/${cat.slug}`}
                  className="px-4 py-2 rounded-full bg-navy-100 text-navy-700 font-medium text-sm hover:bg-navy-200 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 bg-navy-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map(post => (
                <article key={post.id} className="card group hover:shadow-xl transition-shadow">
                  <Link href={`/blog/${post.slug}`}>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-medium capitalize">
                          {post.category.replace('-', ' ')}
                        </span>
                      </div>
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
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 gradient-bg relative">
          <div className="absolute inset-0 bg-navy-900/90" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              Need Professional Help With Your Accounts?
            </h2>
            <p className="text-xl text-navy-200 mb-8">
              Get free quotes from qualified accountants in your area.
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
