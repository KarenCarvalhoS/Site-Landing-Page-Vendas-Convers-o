/**
 * Renders a little "browser window" with a fake screen inside, styled after
 * one of the four template slides (loja/servico/evento/perfil).
 */
export default function MockBrowser({ slide, showUrlBar = true }) {
  return (
    <div className="browser" style={{ width: '100%' }}>
      {showUrlBar && (
        <div className="browser-bar">
          <span className="b" />
          <span className="b" />
          <span className="b" />
          <div className="browser-url">{slide.url}</div>
        </div>
      )}
      <div className="mock-screen">
        <MockScreen slide={slide} />
      </div>
    </div>
  );
}

function MockScreen({ slide }) {
  switch (slide.key) {
    case 'loja':
      return (
        <>
          <div className="mock-nav">
            <span className="logo">{slide.logo}</span>
            <div className="links"><span /><span /><span /></div>
          </div>
          <div className="mock-h">{slide.heading}</div>
          <div className="mock-sub">{slide.sub}</div>
          <div className="mock-grid">
            {[0, 1, 2].map((i) => (
              <div className="mock-card" key={i}>
                <div className="ph" style={{ background: slide.accent }} />
                <div className="pl" />
                <div className="pl" style={{ width: '40%' }} />
              </div>
            ))}
          </div>
          <div className="mock-btn" style={{ background: slide.accent }}>{slide.button}</div>
        </>
      );

    case 'servico':
      return (
        <>
          <div className="mock-nav">
            <span className="logo">{slide.logo}</span>
            <div className="links"><span /><span /><span /></div>
          </div>
          <div className="mock-h">{slide.heading}</div>
          <div className="mock-sub">{slide.sub}</div>
          <div className="mock-grid">
            {[0, 1].map((i) => (
              <div className="mock-card" key={i}>
                <div className="pl" style={{ width: '90%' }} />
                <div className="pl" style={{ width: '60%' }} />
              </div>
            ))}
          </div>
          <div className="mock-btn" style={{ background: slide.accent }}>{slide.button}</div>
        </>
      );

    case 'evento':
      return (
        <>
          <div className="mock-nav">
            <span className="logo">{slide.logo}</span>
            <div className="links"><span /><span /><span /></div>
          </div>
          <div className="mock-h">{slide.heading}</div>
          <div className="mock-sub">{slide.sub}</div>
          <div className="mock-clock">
            {['12', '04', '33', '10'].map((n, i) => <div key={i}>{n}</div>)}
          </div>
          <div className="mock-btn" style={{ background: slide.accent }}>{slide.button}</div>
        </>
      );

    case 'perfil':
    default:
      return (
        <>
          <div className="mock-nav" style={{ justifyContent: 'space-between' }}>
            <span className="logo">{slide.logo}</span>
            <div className="links"><span /><span /><span /></div>
          </div>
          <div className="mock-h">{slide.heading}</div>
          <div className="mock-sub">{slide.sub}</div>
          <div className="mock-grid">
            {[0, 1].map((i) => (
              <div className="mock-card" key={i}>
                <div className="ph" style={{ background: slide.accent }} />
                <div className="pl" />
              </div>
            ))}
          </div>
          <div className="mock-btn" style={{ background: slide.accent }}>{slide.button}</div>
        </>
      );
  }
}
