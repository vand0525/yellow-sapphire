import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { Icon } from '../../components/Icon/Icon';
import type { Service } from '../../lib/services';
import styles from './OtherServiceCard.module.css';

type OtherServiceCardProps = {
  service: Service;
  isDesktop: boolean;
  className?: string;
};

export function OtherServiceCard({ service, isDesktop, className }: OtherServiceCardProps) {
  const navigate = useNavigate();
  const destination = service.slug ? `/services/${service.slug}` : null;
  const cardClassName = [styles.card, className].filter(Boolean).join(' ');
  const content = (
    <div className={styles.content}>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      {destination && (
        isDesktop ? (
          <span className={styles['learn-more']} aria-hidden="true">
            Learn More <Icon name="info" size="sm" />
          </span>
        ) : (
          <Button variant="outline" size="sm" label="Learn More" icon="info"
            action={() => navigate(destination)} />
        )
      )}
    </div>
  );

  return isDesktop && destination ? (
    <Link to={destination} className={cardClassName}>{content}</Link>
  ) : (
    <article className={cardClassName}>{content}</article>
  );
}
