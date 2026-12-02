import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, Check, CheckCircle2, AlertCircle } from 'lucide-react';
import { CONSENT_PATH, CONSENT_VERSION, personalDataConsent } from '../data/personalDataConsent';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      appearance: 'always' | 'execute' | 'interaction-only';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const ContactForm: React.FC = () => {
  const { t, lang } = useLanguage();
  const turnstileSiteKey = import.meta.env.TURNSTILE_SITE_KEY;
  const consentText = personalDataConsent[lang];
  const [consentGiven, setConsentGiven] = useState(false);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [siteType, setSiteType] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState(false);
  const [turnstileContainer, setTurnstileContainer] = useState<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileContainer) return;

    let disposed = false;
    const renderWidget = () => {
      if (disposed || !window.turnstile || turnstileWidgetId.current) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileContainer, {
        sitekey: turnstileSiteKey,
        appearance: 'interaction-only',
        callback: (token) => {
          setTurnstileToken(token);
          setTurnstileError(false);
        },
        'expired-callback': () => setTurnstileToken(null),
        'error-callback': () => {
          setTurnstileToken(null);
          setTurnstileError(true);
        },
      });
    };
    const handleLoadError = () => setTurnstileError(true);
    const scriptSelector = 'script[src^="https://challenges.cloudflare.com/turnstile/"]';
    let script = document.querySelector<HTMLScriptElement>(scriptSelector);
    let appendScript = false;

    if (window.turnstile) {
      renderWidget();
    } else {
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        appendScript = true;
      }
      script.addEventListener('load', renderWidget);
      script.addEventListener('error', handleLoadError);
      if (appendScript) document.head.appendChild(script);
    }

    return () => {
      disposed = true;
      script?.removeEventListener('load', renderWidget);
      script?.removeEventListener('error', handleLoadError);
      if (turnstileWidgetId.current) {
        window.turnstile?.remove(turnstileWidgetId.current);
        turnstileWidgetId.current = null;
      }
    };
  }, [turnstileContainer, turnstileSiteKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationAttempted(true);
    if (!name.trim() || !contact.trim() || !siteType) {
      setError(t.contact.form.validationError);
      const firstInvalidId = !name.trim()
        ? 'contact-name'
        : !contact.trim()
          ? 'contact-target'
          : 'site-type';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }
    if (!consentGiven) {
      setError(consentText.required);
      document.getElementById('contact-consent')?.focus();
      return;
    }
    if (!turnstileSiteKey || !turnstileToken) {
      setError(
        lang === 'ru'
          ? 'Подтвердите, что вы не робот, чтобы отправить заявку.'
          : 'Complete the verification before submitting the form.',
      );
      return;
    }

    setLoading(true);
    setError(null);

    const siteTypeLabel =
      t.contact.form.siteTypes.find((type) => type.id === siteType)?.label ?? siteType;
    const normalizedUrl = projectUrl.trim();

    const controller = new AbortController();
    const requestTimeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          siteType: siteTypeLabel,
          projectUrl: normalizedUrl,
          message: message.trim(),
          lang,
          turnstileToken,
          consent: true,
          consentVersion: CONSENT_VERSION,
        }),
      });

      if (!response.ok) {
        throw new Error('Lead request failed');
      }

      setSubmitted(true);
      setValidationAttempted(false);
      setName('');
      setContact('');
      setProjectUrl('');
      setMessage('');
      setSiteType('');
      setTurnstileToken(null);
      setConsentGiven(false);
      if (turnstileWidgetId.current) {
        window.turnstile?.reset(turnstileWidgetId.current);
      }
    } catch {
      setError(t.contact.form.errorMessage);
    } finally {
      window.clearTimeout(requestTimeout);
      setLoading(false);
    }
  };

  const renderContactTitle = (title: string) => {
    if (title.includes('вам нужен')) {
      const parts = title.split('вам нужен');
      return (
        <span className="block lg:whitespace-nowrap">
          {parts[0]}
          <span className="whitespace-nowrap">вам нужен</span>
          {parts[1]}
        </span>
      );
    }
    if (title.includes('you need')) {
      const parts = title.split('you need');
      return (
        <span className="block lg:whitespace-nowrap">
          {parts[0]}
          <span className="whitespace-nowrap">you need</span>
          {parts[1]}
        </span>
      );
    }
    return title;
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative bg-site z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight leading-tight mb-4">
            {renderContactTitle(t.contact.title)}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto [text-wrap:balance]">
            {t.contact.description1}
          </p>
        </div>

        <div className="rounded-2xl p-6 sm:p-8 border border-white/10 bg-white/5 max-w-3xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>{t.contact.form.siteTypeLabel || 'Submit project'}</span>
          </div>

          {submitted ? (
            <div
              className="py-12 text-center"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">
                {t.contact.form.successTitle}
              </h3>
              <p className="text-slate-300 text-base max-w-md mx-auto mb-6">
                {t.contact.form.successMessage}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full text-sm font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
              >
                {t.contact.form.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  id="contact-form-error"
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-2">
                    {t.contact.form.nameLabel} <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={120}
                    aria-invalid={validationAttempted && !name.trim()}
                    aria-describedby={error ? 'contact-form-error' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError(null);
                      setValidationAttempted(false);
                    }}
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-base sm:text-sm placeholder:text-slate-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-target" className="block text-xs font-medium text-slate-300 mb-2">
                    {t.contact.form.contactLabel} <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-target"
                    type="text"
                    required
                    maxLength={254}
                    aria-invalid={validationAttempted && !contact.trim()}
                    aria-describedby={error ? 'contact-form-error' : undefined}
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      setError(null);
                      setValidationAttempted(false);
                    }}
                    placeholder={t.contact.form.contactPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-base sm:text-sm placeholder:text-slate-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="site-type" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.form.siteTypeLabel} <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="site-type"
                  required
                  value={siteType}
                  onChange={(e) => setSiteType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-base sm:text-sm transition-colors cursor-pointer"
                >
                  <option value="">{t.contact.form.siteTypePlaceholder}</option>
                  {t.contact.form.siteTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="project-url" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.form.projectUrlLabel}
                </label>
                <input
                  id="project-url"
                  type="text"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={2048}
                  value={projectUrl}
                  onChange={(e) => {
                    setProjectUrl(e.target.value);
                    setError(null);
                  }}
                  placeholder={t.contact.form.projectUrlPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-base sm:text-sm placeholder:text-slate-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-2">
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={5000}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError(null);
                  }}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-base sm:text-sm placeholder:text-slate-500 transition-colors resize-y"
                />
              </div>

              <div ref={setTurnstileContainer} id="turnstile-container" className="w-full" />

              <div className="text-xs leading-5 text-white/60">
                <label htmlFor="contact-consent" className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
                  <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      required
                      aria-invalid={!consentGiven && validationAttempted}
                      className="peer h-5 w-5 appearance-none rounded border border-slate-400 bg-white/[0.04] checked:border-cyan-300 checked:bg-cyan-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 disabled:cursor-wait"
                      name="consent"
                      checked={consentGiven}
                      onChange={() => setConsentGiven((prev) => !prev)}
                    />
                    <Check className="lucide lucide-check pointer-events-none absolute h-3.5 w-3.5 text-cyan-300 opacity-0 peer-checked:opacity-100" aria-hidden="true" />
                  </span>
                  <span>Я даю <a href="/consent" target="_blank" rel="noopener noreferrer" aria-label="согласие на обработку персональных данных (откроется в новой вкладке)" className="underline decoration-white/25 underline-offset-2 hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">согласие на обработку персональных данных</a> и принимаю <a href="/policy" target="_blank" rel="noopener noreferrer" aria-label="политику конфиденциальности (откроется в новой вкладке)" className="underline decoration-white/25 underline-offset-2 hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">политику конфиденциальности</a></span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="w-full min-h-11 py-4 px-6 rounded-full font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm sm:text-base"
              >
                {loading ? (
                  <span>{t.contact.form.submittingBtn}</span>
                ) : (
                  <>
                    <span>{t.contact.form.submitBtn}</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-white/5 text-center text-xs text-slate-400">
            {t.contact.disclaimer}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;