import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Journal" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <article className="sec" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div className="post">
          <nav className="crumbs b-sm" aria-label="Breadcrumb">
            <Link href="/">Home</Link>/<Link href="/blog">Journal</Link>/<span>{post.category}</span>
          </nav>
          <p className="cap mut" style={{ marginTop: 24 }}>
            By {post.author} · {post.category} · {post.date} · {post.readTime}
          </p>
          <h1 className="d-md" style={{ marginTop: 14 }}>
            {post.title}
          </h1>
        </div>

        <div
          className="post__img"
          style={{ maxWidth: 1100, marginLeft: "auto", marginRight: "auto" }}
        >
          <img src={post.image} alt={post.title} loading="lazy" />
        </div>

        <div className="post">
          <div className="post__body">
            {post.paragraphs.map((text, i) => (
              <p key={i} className={i === 0 ? "b-lg" : "b-lg mut"}>
                {text}
              </p>
            ))}
            <div className="tags">
              {post.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <p className="h-sm" style={{ marginBottom: 8 }}>
              More from the journal
            </p>
            <div className="jr__list">
              {others.map((o) => (
                <Link key={o.slug} className="ji" href={`/blog/${o.slug}`}>
                  <div>
                    <p className="cap mut">
                      {o.category} · {o.date}
                    </p>
                    <h3 className="ji__t">{o.title}</h3>
                    <span className="more">
                      Read more <Icon name="arrow-right" size={16} />
                    </span>
                  </div>
                  <div className="ji__img">
                    <img src={o.image} alt={o.title} loading="lazy" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
