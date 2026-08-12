import { useLanguage } from '../context/LanguageContext';

export default function ComoFunciona() {
  const { t } = useLanguage();
  const { como } = t;

  return (
    <section className="como" id="como-funciona">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{como.eyebrow}</span>
          <h2>{como.title}</h2>
        </div>

        <div className="como-list">
          {como.steps.map((step, i) => (
            <div className="como-item reveal" key={step.title}>
              <div className="como-num">{String(i + 1).padStart(2, '0')}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
