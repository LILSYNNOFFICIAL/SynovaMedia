import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Command, Copy, Menu, X } from "lucide-react";
import { prompts } from "./data/prompts.js";

function BrandMark() {
  return (
    <a className="brand-lockup" href="/" aria-label="SynovaMedia home">
      <span className="brand-symbol" aria-hidden="true"><span /><span /><span /></span>
      <span className="brand-name">SYNOVA<span>MEDIA</span></span>
    </a>
  );
}

function PromptCard({ prompt, index }) {
  const [copied, setCopied] = useState(false);
  const copyPrompt = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt.content);
      } else {
        const field = document.createElement("textarea");
        field.value = prompt.content;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const successful = document.execCommand("copy");
        field.remove();
        if (!successful) throw new Error("Clipboard copy was not available.");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="prompt-card" id={prompt.id}>
      <div className="prompt-card-heading">
        <div className="prompt-card-meta">
          <span className="prompt-index">0{index + 1}</span>
          <span className="prompt-eyebrow">{prompt.eyebrow}</span>
        </div>
        <button className={copied ? "prompt-copy copied" : "prompt-copy"} type="button" onClick={copyPrompt} aria-label={copied ? `Copied ${prompt.title}` : `Copy ${prompt.title}`}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          <span>{copied ? "COPIED" : "COPY PROMPT"}</span>
        </button>
      </div>
      <h2>{prompt.title}</h2>
      <p className="prompt-description">{prompt.description}</p>
      <div className="prompt-code-shell">
        <div className="prompt-code-topline"><span><i /> FULL PROMPT / PLAIN TEXT</span><span>READY TO COPY</span></div>
        <pre><code>{prompt.content}</code></pre>
      </div>
    </article>
  );
}

export default function Prompts() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app-shell prompts-page">
      <header className="site-header">
        <div className="nav-shell">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-link" href="/">Home</a>
            <a className="nav-link" href="/#ventures">Ventures</a>
            <div className="nav-item">
              <button className="nav-link nav-trigger active" type="button" aria-expanded="true">
                AI <ChevronDown size={13} />
              </button>
              <div className="mega-menu">
                <a href="/prompts.html" aria-current="page">
                  <span className="mega-number">01</span>
                  <span><strong>Prompts</strong><small>Prompt library and reusable AI workflows</small></span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <a className="nav-link" href="/#services">Services</a>
            <a className="nav-link" href="/#about">About</a>
          </nav>
          <a className="header-contact" href="/#contact">Let's talk <ArrowUpRight size={14} /></a>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="/">Home <ArrowUpRight size={15} /></a>
            <a href="/#ventures">Ventures <ArrowUpRight size={15} /></a>
            <div className="mobile-nav-group">
              <a href="/prompts.html" aria-current="page">AI / Prompts <ArrowUpRight size={15} /></a>
            </div>
            <a href="/#services">Services <ArrowUpRight size={15} /></a>
            <a href="/#about">About <ArrowUpRight size={15} /></a>
            <a className="mobile-nav-cta" href="/#contact">Start a conversation <ArrowUpRight size={15} /></a>
          </nav>
        )}
      </header>

      <main>
        <section className="prompts-hero">
          <div className="prompts-hero-grid" aria-hidden="true" />
          <div className="page-container prompts-hero-inner">
            <div className="section-kicker"><span>AI / 001</span><i /> THE SYNOVAMEDIA PROMPT LIBRARY</div>
            <p className="prompts-overline"><Command size={13} /> THINK CLEARER. BUILD BETTER.</p>
            <h1>Prompts built<br /><span>to go further.</span></h1>
            <p className="prompts-lede">A growing collection of detailed, reusable instructions for getting more deliberate, capable results from AI.</p>
            <div className="prompts-hero-foot"><span>02 PROMPTS AVAILABLE</span><span>SELECT · COPY · CREATE</span></div>
          </div>
        </section>

        <section className="prompts-library section-space">
          <div className="page-container">
            <div className="section-intro">
              <div className="section-kicker"><span>01</span><i /> PROMPT COLLECTION</div>
              <div className="section-intro-row">
                <h2>Built for the<br /><span>work behind the answer.</span></h2>
                <p>Choose a prompt and copy the complete text. Each one is presented in a clean, plain-text block so it can be pasted directly into your preferred AI tool.</p>
              </div>
            </div>
            <div className="prompt-list">
              {prompts.map((prompt, index) => <PromptCard key={prompt.id} prompt={prompt} index={index} />)}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div><BrandMark /><p>Technology. Intelligence.<br />Creative expression.</p></div>
          <div className="footer-links">
            <div><span>EXPLORE</span><a href="/">Home</a><a href="/#technology">Technology</a><a href="/prompts.html">AI / Prompts</a></div>
            <div><span>CONNECT</span><a href="https://x.com/SynovaMedia" target="_blank" rel="noreferrer">X / Twitter <ArrowUpRight size={12} /></a><a href="https://discord.gg/yJrKFqbJ" target="_blank" rel="noreferrer">Discord <ArrowUpRight size={12} /></a></div>
          </div>
        </div>
        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} SYNOVAMEDIA. ALL RIGHTS RESERVED.</span>
          <span>INDEPENDENT BY DESIGN <i /> BUILT TO EVOLVE</span>
          <a href="#top">BACK TO TOP <ArrowUpRight size={12} /></a>
        </div>
      </footer>
    </div>
  );
}