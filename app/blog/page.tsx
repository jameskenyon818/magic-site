import PhotoHero from '@/app/components/PhotoHero';
import PerformanceVideo from '@/app/components/PerformanceVideo';
import Link from "next/link";
import { Metadata } from "next";
import CityFooter from "../components/CityFooter";
import { blogPosts } from "./_manifest";

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.jameskenyonmagic.com/blog' },
  title: "Blog | James Kenyon Magic",
  description: "Insights on trade shows, corporate events, and using magic to create engagement.",
  openGraph: {
    title: "Blog | James Kenyon Magic",
    description: "Insights on trade shows, corporate events, and using magic to create engagement.",
    type: "website",
  },
};

export default function BlogIndex() {
  const posts = blogPosts;

  return (
    <main className="min-h-screen bg-black pt-16 text-white">
      <PhotoHero
        src="/images/jameskenyon-magic-0092.webp"
        alt="James Kenyon performing close-up magic for two guests"
        labelledBy="blog-title"
      >
        <h1 id="blog-title" className="text-2xl font-bold leading-tight [-webkit-text-stroke:3px_#101010] sm:text-4xl lg:text-5xl">Blog</h1>
        <p className="mx-auto max-w-3xl text-sm text-white [-webkit-text-stroke:2px_#101010] sm:text-lg">
          Insights on trade shows, corporate events, and using magic to create engagement.
        </p>
      </PhotoHero>

      <div className="mx-auto max-w-4xl p-6">
        <div className="mb-8">
          <Link href="/" className="text-[#b0c4de] hover:text-white transition-colors">
            ← Back to Home
          </Link>
        </div>
        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="bg-black/20 border border-zinc-700 rounded-xl p-6 hover:border-zinc-600 hover:bg-black/30 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-3">
                <Link 
                  href={`/blog/${post.slug}`}
                  className="text-white hover:text-[#b0c4de] transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              {post.description && (
                <p className="text-gray-300 mb-4">{post.description}</p>
              )}
              <div className="flex items-center text-sm text-gray-400">
                <Link 
                  href={`/blog/${post.slug}`}
                  className="text-[#b0c4de] hover:text-white transition-colors font-medium"
                >
                  Read more →
                </Link>
                {post.date && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No blog posts found.</p>
          </div>
        )}
      </div>

      <PerformanceVideo />
      <CityFooter city="blog" />
    </main>
  );
}
