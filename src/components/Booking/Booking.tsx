import { useContent } from '../../providers/ContentProvider';
import { BookingDesktop } from './BookingDesktop';
import { BookingMobile } from './BookingMobile';
import './Booking.module.css';

type BookingProps = {
  isDesktop: boolean;
  close: () => void;
};

export function Booking({ isDesktop, close }: BookingProps) {
  const { booking, loading, error } = useContent();

  const Layout = isDesktop ? BookingDesktop : BookingMobile;

  return (
    <Layout
      content={loading || error ? null : booking}
      status={loading ? 'Loading booking…' : error || 'Booking content not found.'}
      close={close}
    />
  );
}
