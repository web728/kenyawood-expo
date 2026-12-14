'use client';

/**
 * Loads the reCAPTCHA v2 script once, in explicit-render mode. If google.com is
 * blocked on the visitor's network, falls back to Google's recaptcha.net mirror.
 */
export interface Grecaptcha {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
      theme?: 'light' | 'dark';
      size?: 'normal' | 'compact';
    },
  ) => number;
  reset: (id?: number) => void;
  getResponse: (id?: number) => string;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __kweRecaptchaOnLoad?: () => void;
  }
}

const SOURCES = ['https://www.google.com/recaptcha/api.js', 'https://www.recaptcha.net/recaptcha/api.js'];
let loading: Promise<Grecaptcha> | undefined;

function inject(src: string): Promise<Grecaptcha> {
  return new Promise((resolve, reject) => {
    window.__kweRecaptchaOnLoad = () => (window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error('grecaptcha missing')));
    const s = document.createElement('script');
    s.src = `${src}?onload=__kweRecaptchaOnLoad&render=explicit&hl=en`;
    s.async = true;
    s.defer = true;
    s.onerror = () => {
      s.remove();
      reject(new Error(`Failed to load ${src}`));
    };
    document.head.appendChild(s);
  });
}

export function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!loading) {
    loading = inject(SOURCES[0])
      .catch(() => inject(SOURCES[1]))
      .catch((err) => {
        loading = undefined;
        throw err;
      });
  }
  return loading;
}
