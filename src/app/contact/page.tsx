import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Me',
  description: 'Send me a message.',
};

export default function ContactPage() {
  return (
    <>
      <div className="headline">
        <h2>Contact Me</h2>
      </div>
      <ContactForm />
      <p>
        <span className="social-link">
          <a href="https://github.com/dkmullen" target="_blank" rel="noopener noreferrer">
            Github
          </a>
        </span>
        <span className="social-link">
          <a href="https://www.linkedin.com/in/dkmullen/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </span>
        <span className="social-link">
          <a rel="me noopener noreferrer" href="https://mastodon.social/@dkmullen" target="_blank">
            Mastodon
          </a>
        </span>
      </p>
    </>
  );
}
