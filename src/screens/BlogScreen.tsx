import { WhatsAppAction } from '../components/ui/Action';
import { PageBanner } from '../components/ui/PageBanner';
import { blogPosts } from '../constants/blogPosts';

export function BlogScreen() {
  return (
    <>
      <PageBanner
        title="Insights & updates"
        description="Posts are coming soon. We're writing up networking guides, certification tips, and stories from the classroom."
        shapes={[
          ['half', 'gold'],
          ['arch', 'blue'],
          ['quarter', 'pale'],
          ['trace', 'blue'],
          ['hex', 'pale'],
          ['half', 'blue'],
        ]}
      />
      <section className="section">
        <div className="wrap">
          <h2 className="h2">What we're writing</h2>
          <ul className="posts">
            {blogPosts.map((post) => (
              <li key={post.title}>
                <span>{post.category}</span>
                <h3 className="h3">{post.title}</h3>
                <p>{post.excerpt}</p>
              </li>
            ))}
          </ul>
          <p className="ask-now">Have a question now? You don't need to wait for a post.</p>
          <WhatsAppAction tone="blue">Ask us on WhatsApp</WhatsAppAction>
        </div>
      </section>
    </>
  );
}
