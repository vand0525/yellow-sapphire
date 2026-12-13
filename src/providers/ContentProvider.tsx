import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { About } from '../lib/about';
import type { Booking } from '../lib/booking';
import { getContent } from '../lib/content';
import type { Home } from '../lib/home';
import type { Service } from '../lib/services';
import { defaultSite, type Site } from '../lib/site';
import type { Testimonial } from '../lib/testimonials';

type ContentContextValue = {
  home: Home | null;
  about: About | null;
  booking: Booking | null;
  site: Site;
  services: Service[];
  testimonials: Testimonial[];
  loading: boolean;
  error: string | null;
};

const ContentContext = createContext<ContentContextValue | null>(null);

type ContentProviderProps = {
  children: ReactNode;
};

export function ContentProvider({ children }: ContentProviderProps) {
  const [home, setHome] = useState<Home | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [site, setSite] = useState<Site>(defaultSite);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadContent() {
      try {
        const content = await getContent();

        setHome(content.home);
        setAbout(content.about);
        setBooking(content.booking);
        setSite(content.site ?? defaultSite);
        setServices(content.services ?? []);
        setTestimonials(content.testimonials ?? []);
      } catch (loadError) {
        console.error('Failed to load content', loadError);
        setError('Unable to load content. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    loadContent();
  }, []);

  const value = {
    home,
    about,
    booking,
    site,
    services,
    testimonials,
    loading,
    error,
  };

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);

  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }

  return context;
}
