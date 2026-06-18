import { Link } from 'react-router-dom';
import { blog } from '../../data/content';

export function BlogSection() {
  return (
    <section className="section-full section-padded">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-text-primary leading-[0.95] mb-10">
          {blog.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blog.posts.map((post, i) => (
            <Link
              key={i}
              to={`/blog/${post.slug}`}
              className="group block"
            >
              {/* Image placeholder */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-bg-light mb-4">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-sm text-text-muted-light">
                    [Imagen: {post.title}]
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-text-primary group-hover:opacity-70 transition-opacity mb-2">
                {post.title}
              </h3>
              <time className="text-sm text-text-muted-light">
                {new Date(post.date).toLocaleDateString('es-NI', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
