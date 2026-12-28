'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { business } from '../../lib/business';
import { get, type Settings } from '../../lib/olympia-cms';

export function useCms<T>(load: (signal: AbortSignal) => Promise<T>, key: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{ key: string; data?: T; error?: Error }>({ key });
  useEffect(() => {
    const controller = new AbortController();
    setState({ key });
    load(controller.signal).then(data => {
      if (!controller.signal.aborted) setState({ key, data });
    }).catch(error => {
      if (!controller.signal.aborted) setState({ key, error });
    });
    return () => controller.abort();
    // The key identifies the endpoint and every parameter captured by load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);
  const current = state.key === key ? state : { key };
  return { ...current, loading: current.data === undefined && !current.error, retry: () => setAttempt(value => value + 1) };
}

const ContactContext = createContext<Settings | null>(null);

export function OlympiaSettings({ children }: { children: ReactNode }) {
  const { data } = useCms(signal => get<Settings | null>('site-settings', signal), 'site-settings');
  return <ContactContext.Provider value={data ?? null}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const settings = useContext(ContactContext);
  return {
    phone: settings?.phone ?? business.phone,
    call: settings ? 'tel:' + settings.phone : business.call,
    whatsapp: settings ? 'https://wa.me/' + settings.whatsapp : business.whatsapp,
    maps: settings?.mapUrl ?? business.maps,
    email: settings?.email,
    address: settings?.address,
  };
}

export function LoadState({ loading, error, retry }: { loading: boolean; error?: Error; retry: () => void }) {
  if (loading) return <p role="status">Loading…</p>;
  if (!error) return null;
  return <div className="oc-notice"><p role="alert">{error.message}</p><button className="button outline" onClick={retry}>Try again</button></div>;
}
