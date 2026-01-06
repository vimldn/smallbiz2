import Link from 'next/link';
import { cities } from '@/data/cities';
import { blogCategories } from '@/data/blog';

export default function Footer() {
  const englandCities = cities.filter(c => c.country === 'England').slice(0, 8);
  const scotlandCities = cities.filter(c => c.country === 'Scotland').slice(0, 4);
  const walesCities = cities.filter(c => c.country === 'Wales').slice(0, 4);
  const niCities = cities.filter(c => c.country === 'Northern Ireland').slice(0, 4);

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
                <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-serif font-bold">
                SmallBiz<span className="text-gold-400">Accountants</span>
              </span>
            </Link>
            <p className="text-navy-300 text-sm mb-6">
              Connecting small businesses with trusted local accountants across the UK since 2024.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-400 hover:text-navy-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-400 hover:text-navy-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-400 hover:text-navy-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.85.38-1.78.64-2.75.76 1-.6 1.76-1.55 2.12-2.68-.93.55-1.96.95-3.06 1.17-.88-.94-2.13-1.53-3.51-1.53-2.66 0-4.81 2.16-4.81 4.81 0 .38.04.75.13 1.1-4-.2-7.58-2.11-9.96-5.02-.42.72-.66 1.56-.66 2.46 0 1.68.85 3.16 2.14 4.02-.79-.02-1.53-.24-2.18-.6v.06c0 2.35 1.67 4.31 3.88 4.76-.4.1-.83.16-1.27.16-.31 0-.62-.03-.92-.08.63 1.96 2.45 3.39 4.61 3.43-1.69 1.32-3.83 2.1-6.15 2.1-.4 0-.8-.02-1.19-.07 2.19 1.4 4.78 2.22 7.57 2.22 9.07 0 14.02-7.52 14.02-14.02 0-.21 0-.43-.01-.64.96-.69 1.79-1.56 2.45-2.55z"/></svg>
              </a>
            </div>
          </div>

          {/* Guides */}
          <div>
            <h4 className="text-gold-400 font-semibold mb-4">Guides</h4>
            <ul className="space-y-2 text-sm">
              {blogCategories.map(cat => (
                <li key={cat.slug}>
                  <Link href={`/blog/category/${cat.slug}`} className="text-navy-300 hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-gold-400 hover:text-gold-300 transition-colors font-medium">
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* England */}
          <div>
            <h4 className="text-gold-400 font-semibold mb-4">England</h4>
            <ul className="space-y-2 text-sm">
              {englandCities.map(city => (
                <li key={city.slug}>
                  <Link href={`/${city.slug}`} className="text-navy-300 hover:text-white transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Scotland & Wales */}
          <div>
            <h4 className="text-gold-400 font-semibold mb-4">Scotland</h4>
            <ul className="space-y-2 text-sm mb-6">
              {scotlandCities.map(city => (
                <li key={city.slug}>
                  <Link href={`/${city.slug}`} className="text-navy-300 hover:text-white transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-gold-400 font-semibold mb-4">Wales</h4>
            <ul className="space-y-2 text-sm">
              {walesCities.map(city => (
                <li key={city.slug}>
                  <Link href={`/${city.slug}`} className="text-navy-300 hover:text-white transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Northern Ireland */}
          <div>
            <h4 className="text-gold-400 font-semibold mb-4">N. Ireland</h4>
            <ul className="space-y-2 text-sm">
              {niCities.map(city => (
                <li key={city.slug}>
                  <Link href={`/${city.slug}`} className="text-navy-300 hover:text-white transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-navy-400 text-sm">
            © {new Date().getFullYear()} SmallBizAccountants. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/blog" className="text-navy-400 hover:text-white text-sm transition-colors">
              Guides
            </Link>
            <Link href="/privacy" className="text-navy-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-navy-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
