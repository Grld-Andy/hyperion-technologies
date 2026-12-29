import { WhatsAppAction } from '../components/ui/Action';
import { PageBanner } from '../components/ui/PageBanner';
import { videos } from '../constants/videos';

export function VideosScreen() {
  return (
    <>
      <PageBanner
        title="Training video library"
        description="Twelve short lessons on networking, Cisco, and CompTIA topics. They aren't online yet; this is what's coming."
        shapes={[
          ['trace', 'blue'],
          ['quarter', 'gold'],
          ['hex', 'pale'],
          ['half', 'pale'],
          ['arch', 'blue'],
          ['quarter', 'blue'],
        ]}
      />
      <section className="section">
        <div className="wrap">
          <ol className="lessons">
            {videos.map((video) => (
              <li key={video.title}>
                <h2 className="h4">{video.title}</h2>
                <p>{video.description}</p>
                <span>{video.duration}</span>
              </li>
            ))}
          </ol>
          <div className="after">
            <WhatsAppAction tone="blue" message="Hello Hyperion, please tell me when the training videos are online.">
              Tell me when they're online
            </WhatsAppAction>
          </div>
        </div>
      </section>
    </>
  );
}
