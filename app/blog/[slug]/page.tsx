import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { blogPosts, getBlogPostBySlug, getRelatedPosts, blogCategories } from '@/data/blog';
import { cities } from '@/data/cities';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
    },
  };
}

function addInternalLinks(content: string): string {
  // Add internal links to city pages
  const cityLinks: Record<string, string> = {};
  cities.slice(0, 50).forEach(city => {
    cityLinks[city.name] = `/${city.slug}`;
  });
  
  let processedContent = content;
  
  // Add links to UK/HMRC where appropriate
  processedContent = processedContent.replace(
    /\bHMRC\b(?![^<]*>)/g,
    '<a href="https://www.gov.uk/government/organisations/hm-revenue-customs" target="_blank" rel="noopener noreferrer" class="text-gold-600 hover:text-gold-700 underline">HMRC</a>'
  );
  
  processedContent = processedContent.replace(
    /\bCompanies House\b(?![^<]*>)/g,
    '<a href="https://www.gov.uk/government/organisations/companies-house" target="_blank" rel="noopener noreferrer" class="text-gold-600 hover:text-gold-700 underline">Companies House</a>'
  );
  
  processedContent = processedContent.replace(
    /\bGov\.uk\b(?![^<]*>)/gi,
    '<a href="https://www.gov.uk" target="_blank" rel="noopener noreferrer" class="text-gold-600 hover:text-gold-700 underline">Gov.uk</a>'
  );
  
  return processedContent;
}

function getCategoryName(slug: string): string {
  const cat = blogCategories.find(c => c.slug === slug);
  return cat ? cat.name : slug.replace('-', ' ');
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 3);
  const processedContent = addInternalLinks(post.content);

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="gradient-bg pattern-bg relative">
          <div className="absolute inset-0 bg-navy-900/90" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <nav className="flex items-center space-x-2 text-sm text-navy-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <Link href={`/blog/category/${post.category}`} className="hover:text-white transition-colors capitalize">
                {getCategoryName(post.category)}
              </Link>
            </nav>
            
            <span className="inline-block px-3 py-1 rounded-full bg-gold-400/20 text-gold-400 text-sm font-medium mb-4 capitalize">
              {getCategoryName(post.category)}
            </span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <article 
              className="prose prose-lg prose-navy max-w-none
                prose-headings:font-serif prose-headings:text-navy-900
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-navy-700 prose-p:leading-relaxed prose-p:mb-4
                prose-a:text-gold-600 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-navy-900
                prose-ul:my-4 prose-li:text-navy-700
                prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8
                prose-table:border-collapse prose-table:w-full prose-table:my-8
                prose-th:bg-navy-100 prose-th:text-navy-900 prose-th:font-semibold prose-th:p-3 prose-th:text-left prose-th:border prose-th:border-navy-200
                prose-td:p-3 prose-td:border prose-td:border-navy-200 prose-td:text-navy-700
                [&_table]:rounded-lg [&_table]:overflow-hidden [&_table]:shadow-md
                [&_tr:nth-child(even)]:bg-navy-50
                [&_img]:mx-auto"
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          </div>
        </section>

        {/* Internal Links Section */}
        <section className="py-12 bg-navy-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card p-8">
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-4">
                Find a Local Accountant
              </h3>
              <p className="text-navy-600 mb-6">
                Need help with {getCategoryName(post.category).toLowerCase()}? Connect with qualified accountants near you:
              </p>
              <div className="flex flex-wrap gap-2">
                {cities.slice(0, 12).map(city => (
                  <Link
                    key={city.slug}
                    href={`/${city.slug}`}
                    className="px-3 py-1 rounded-full bg-white border border-navy-200 text-navy-600 text-sm hover:border-gold-400 hover:text-gold-600 transition-colors"
                  >
                    {city.name}
                  </Link>
                ))}
                <Link
                  href="/#locations"
                  className="px-3 py-1 rounded-full bg-gold-400 text-navy-900 text-sm font-medium hover:bg-gold-500 transition-colors"
                >
                  View All Locations →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Form */}
        <section className="py-16 gradient-bg pattern-bg relative">
          <div className="absolute inset-0 bg-navy-900/95" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <LeadForm variant="full" />
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-serif font-bold text-navy-900 mb-8">
                Related Guides
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map(relatedPost => (
                  <article key={relatedPost.id} className="card group hover:shadow-xl transition-shadow">
                    <Link href={`/blog/${relatedPost.slug}`}>
                      <div className="p-6">
                        <span className="px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-medium capitalize">
                          {relatedPost.category.replace('-', ' ')}
                        </span>
                        <h3 className="text-lg font-serif font-bold text-navy-900 mt-3 mb-2 group-hover:text-gold-600 transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-navy-600 text-sm line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
