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

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!booking) {
    return <p>Booking content not found.</p>;
  }

  return isDesktop ? (
    <BookingDesktop content={booking} close={close} />
  ) : (
    <BookingMobile content={booking} close={close} />
  );
}
