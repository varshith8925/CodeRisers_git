"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

function Icon({ name }: { name: "link" | "qr" | "chart" | "brand" | "copy" | "menu" | "close" }) {
  const paths = {
    link: <><path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15" /></>,
    qr: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zm4 4h3v3h-3zm-4 3h3m4-7v3" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m7 16 4-5 4 3 5-7" /></>,
    brand: <><path d="M4 20V8l8-4 8 4v12" /><path d="M8 20v-6h8v6M8 10h8" /></>,
    copy: <><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [shortLink, setShortLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function isValidUrl(value: string) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  function shortenUrl(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);

    if (!url.trim()) {
      setError("Enter a URL to shorten.");
      setShortLink("");
      return;
    }
    if (!isValidUrl(url.trim())) {
      setError("Enter a valid URL beginning with http:// or https://.");
      setShortLink("");
      return;
    }

    const slug = Math.random().toString(36).slice(2, 8);
    setShortLink(`https://snp.ly/${slug}`);
    setError("");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shortLink);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="sniply-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <Link className="logo" href="/" aria-label="Sniply home">
            <span className="logo-mark" aria-hidden="true"><span /></span>
            <span>Sniply</span>
          </Link>

          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
            <div className="mobile-nav-actions">
              <Link href="/login">Log in</Link>
              <Link className="button button-primary" href="/register">Get started</Link>
            </div>
          </nav>

          <div className="nav-actions">
            <Link className="login-link" href="/login">Log in</Link>
            <Link className="button button-primary button-small" href="/register">Get started</Link>
          </div>

          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span /> Link management made simple</div>
              <h1 id="hero-title">Short links.<br /><span>Serious results.</span></h1>
              <p>Shorten, brand, and track every link from one beautifully simple workspace.</p>

              <form className="shortener-form" onSubmit={shortenUrl} noValidate>
                <label htmlFor="url-input">Paste a long URL</label>
                <div className={`input-row ${error ? "input-error" : ""}`}>
                  <input
                    id="url-input"
                    type="url"
                    value={url}
                    onChange={(event) => {
                      setUrl(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="https://example.com/your-long-url"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "url-error" : "url-help"}
                  />
                  <button type="submit">Shorten URL <span aria-hidden="true">→</span></button>
                </div>
                {error ? (
                  <p className="form-message error-message" id="url-error" role="alert">{error}</p>
                ) : (
                  <p className="form-message" id="url-help">Try it free. No signup needed.</p>
                )}

                {shortLink && (
                  <div className="result-row" role="status">
                    <span className="result-label">Your short link</span>
                    <a href={shortLink} target="_blank" rel="noreferrer">{shortLink}</a>
                    <button type="button" onClick={copyLink} aria-label="Copy shortened URL">
                      <Icon name="copy" />
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                )}
              </form>

              <div className="hero-actions">
                <Link className="button button-primary" href="/register">Create free account</Link>
                <a className="text-link" href="#analytics">See how it works <span aria-hidden="true">↓</span></a>
              </div>
              <div className="trust-row">
                <span><b>✓</b> Free plan available</span>
                <span><b>✓</b> No credit card required</span>
              </div>
            </div>

            <div className="hero-preview" id="analytics" aria-label="Link analytics preview">
              <div className="preview-card">
                <div className="preview-header">
                  <div>
                    <span className="preview-kicker">Overview</span>
                    <strong>Last 30 days</strong>
                  </div>
                  <button type="button" aria-label="Preview options">•••</button>
                </div>
                <div className="metric-grid">
                  <div><span>Total clicks</span><strong>24,892</strong><small>↗ 18.4%</small></div>
                  <div><span>Unique visitors</span><strong>18,420</strong><small>↗ 12.8%</small></div>
                </div>
                <div className="chart-area">
                  <div className="chart-labels" aria-hidden="true">
                    <span>30k</span><span>20k</span><span>10k</span><span>0</span>
                  </div>
                  <div className="chart" aria-label="Clicks increased over the last month">
                    <svg viewBox="0 0 420 170" role="img" aria-label="Line chart showing increasing clicks">
                      <path className="chart-grid-line" d="M0 30H420M0 75H420M0 120H420" />
                      <path className="chart-fill" d="M0 145 C45 140,55 120,90 128 S145 94,180 104 S225 58,260 75 S320 42,350 48 S390 22,420 28 L420 170 L0 170 Z" />
                      <path className="chart-line" d="M0 145 C45 140,55 120,90 128 S145 94,180 104 S225 58,260 75 S320 42,350 48 S390 22,420 28" />
                      <circle cx="420" cy="28" r="5" />
                    </svg>
                  </div>
                </div>
                <div className="location-row">
                  <div><span className="location-dot" /><strong>United States</strong></div>
                  <span>42.8%</span>
                </div>
              </div>
              <div className="preview-badge"><span>+24%</span> engagement</div>
            </div>
          </div>
        </section>

        <section className="feature-section" id="features" aria-labelledby="features-title">
          <div className="section-heading">
            <p>Built for every link</p>
            <h2 id="features-title">Everything you need to grow</h2>
            <span>Create memorable links and turn every click into useful insight.</span>
          </div>
          <div className="feature-grid">
            <article>
              <div className="feature-icon"><Icon name="link" /></div>
              <h3>Custom short links</h3>
              <p>Choose a clear, memorable name for every campaign and audience.</p>
              <a href="#pricing">Learn more <span>→</span></a>
            </article>
            <article>
              <div className="feature-icon"><Icon name="qr" /></div>
              <h3>QR code generation</h3>
              <p>Turn any destination into a scannable code, ready to share anywhere.</p>
              <a href="#pricing">Learn more <span>→</span></a>
            </article>
            <article>
              <div className="feature-icon"><Icon name="chart" /></div>
              <h3>Link analytics</h3>
              <p>Understand clicks, locations, devices, and the channels that perform.</p>
              <a href="#analytics">Learn more <span>→</span></a>
            </article>
            <article>
              <div className="feature-icon"><Icon name="brand" /></div>
              <h3>Branded links</h3>
              <p>Build trust with a domain that carries your brand on every link.</p>
              <a href="#pricing">Learn more <span>→</span></a>
            </article>
          </div>
        </section>

        <section className="analytics-section" id="solutions" aria-labelledby="analytics-title">
          <div className="analytics-copy">
            <p className="section-kicker">Actionable insights</p>
            <h2 id="analytics-title">Know what resonates.</h2>
            <p>Follow link performance in real time and discover exactly which campaigns, channels, and locations drive engagement.</p>
            <ul>
              <li><span>✓</span> Real-time click tracking</li>
              <li><span>✓</span> Device and location data</li>
              <li><span>✓</span> Campaign-level reporting</li>
            </ul>
            <Link className="text-link" href="/register">Explore analytics <span>→</span></Link>
          </div>
          <div className="analytics-panel">
            <div className="analytics-panel-header">
              <div><span>Campaign overview</span><strong>Spring launch</strong></div>
              <button type="button">Last 30 days⌄</button>
            </div>
            <div className="analytics-stats">
              <div><span>Total clicks</span><strong>24,892</strong><small>+18.4%</small></div>
              <div><span>Unique visitors</span><strong>18,420</strong><small>+12.8%</small></div>
              <div><span>Top location</span><strong>United States</strong><small>42.8%</small></div>
            </div>
            <div className="bar-chart" aria-label="Weekly click bar chart">
              {[38, 52, 46, 72, 64, 88, 76, 96, 82, 108, 94, 118].map((height, index) => (
                <span key={index} style={{ height: `${height}px` }} />
              ))}
            </div>
          </div>
        </section>

        <section className="proof-section" aria-labelledby="proof-title">
          <div className="proof-heading">
            <p className="section-kicker">Trusted worldwide</p>
            <h2 id="proof-title">Links that move businesses forward</h2>
          </div>
          <div className="proof-grid">
            <article className="metric-card">
              <strong>50M+</strong><span>links shortened</span>
            </article>
            <article className="metric-card">
              <strong>120K</strong><span>active teams</span>
            </article>
            <article className="metric-card">
              <strong>190</strong><span>countries reached</span>
            </article>
            <article className="testimonial-card">
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“Sniply made our campaign links easier to share and gave our team analytics we could actually use.”</blockquote>
              <div className="person">
                <span className="person-avatar">ML</span>
                <div><strong>Maya Lin</strong><small>Growth Lead, Northstar</small></div>
              </div>
            </article>
          </div>
        </section>

        <section className="cta-section" id="pricing">
          <div>
            <p>Start sharing smarter</p>
            <h2>Make every link count.</h2>
          </div>
          <div className="cta-actions">
            <Link className="button cta-light" href="/register">Create free account</Link>
            <Link className="cta-outline" href="#pricing">View pricing</Link>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="resources">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="logo" href="/" aria-label="Sniply home">
              <span className="logo-mark" aria-hidden="true"><span /></span>
              <span>Sniply</span>
            </Link>
            <p>Short links for<br />brands that mean business.</p>
            <div className="social-links" aria-label="Social links">
              <a href="#" aria-label="X">X</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram">◎</a>
            </div>
          </div>
          <div><h3>Product</h3><a href="#features">Link shortening</a><a href="#analytics">Analytics</a><a href="#features">QR codes</a><a href="#pricing">Pricing</a></div>
          <div><h3>Company</h3><a href="#about">About</a><a href="#resources">Careers</a><a href="#resources">Contact</a><a href="#resources">Partners</a></div>
          <div><h3>Resources</h3><a href="#resources">Help center</a><a href="#resources">API docs</a><a href="#resources">Blog</a><a href="#resources">Community</a></div>
          <div><h3>Legal</h3><a href="#resources">Privacy</a><a href="#resources">Terms</a><a href="#resources">Cookies</a><a href="#resources">Security</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Sniply, Inc.</span><span>Built for better links.</span></div>
      </footer>
    </div>
  );
}
