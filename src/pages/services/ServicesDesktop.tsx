import { FULL_SCREEN_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { PageSection } from '../../components/PageSection/PageSection';
import { OtherServiceCard } from './OtherServiceCard';
import styles from './ServicesDesktop.module.css'                   
import { Link } from 'react-router-dom'
import type { Service} from '../../lib/services';
import type { Site } from '../../lib/site';
import { Image } from '../../components/Image/Image'
import { Icon } from '../../components/Icon/Icon'


type Props = {
  content: Service[];
  site: Site;
}

export function ServicesDesktop({content, site} : Props) {
  const isWide = useMediaQuery(FULL_SCREEN_QUERY);
  

  const otherServices = content.filter((service) => service.category === 'minor');

  return (
    <main className={styles['services-page']}>
      
      {/* SERVICE INTRO ======================================================================================================================= */}
      {(site.servicesHeadline?.trim() || site.servicesIntroduction?.trim()) && (
        <header className={`page-container ${styles['services-intro']}`}>
          {site.servicesHeadline?.trim() && <h1>{site.servicesHeadline}</h1>}
          {site.servicesIntroduction?.trim() && <p>{site.servicesIntroduction}</p>}
        </header>
      )}

      {/* SERVICES GRID ======================================================================================================================= */}
      {/* Major Services ---------------------------------------------------------------------------------------*/} 
      <section className={`page-container ${styles['major-services-grid']}`}>
        {content
          .filter((service) => service.category === 'major')                // Filter out minor services
          .map((service, index) => {
              const tone = index % 3;
              const cardContent = <>
                <span 
                  className={`
                    ${styles['major-service-number']} 
                    ${styles[`major-service-number-${tone}`]}
                  `}
                >{String(index + 1).padStart(2, '0')}
                </span>

                <Image
                  className={`
                    ${styles['major-service-image']} 
                    ${styles[`major-service-image-${tone}`]}
                  `}
                  src={service.imageUrl}
                  alt={service.name}
                />   

                <div className={styles['major-service-information']}>
                  <h2 className={styles['service-title']}>{service.name}</h2>
                  <p className={styles['service-description']}>{service.description}</p>
                  {service.slug && <span className={styles['major-learn-link']}>
                    Learn More
                    <Icon name="info" size="sm" />
                  </span>}
                </div>
              </>;
              const className = styles['major-service-card'];
              return service.slug ? (
                <Link key={service._id} className={className} to={`/services/${service.slug}`}>{cardContent}</Link>
              ) : (
                <article key={service._id} className={className}>{cardContent}</article>
              );
          })}
      </section>


      {otherServices.length > 0 && (
        <div className={`page-container ${styles["other-services"]}`}>
          <PageSection title="Other Services" isDesktop={true}>
            <div className={styles['minor-services-grid']} data-wide={isWide}>
              {otherServices.map((service) => (
                <OtherServiceCard key={service._id} service={service} isDesktop={true} />
              ))}
            </div>
          </PageSection>
        </div>
      )}
    </main>
    )
  }
