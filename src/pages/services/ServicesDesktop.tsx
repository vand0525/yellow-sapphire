import { FULL_SCREEN_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { PageSection } from '../../components/PageSection/PageSection';
import { OtherServiceCard } from './OtherServiceCard';
import styles from './ServicesDesktop.module.css'                   
import { Link } from 'react-router-dom'
import type { Service} from '../../lib/services';
import { Image } from '../../components/Image/Image'
import { Icon } from '../../components/Icon/Icon'


type Props = {
  content: Service[];
}

export function ServicesDesktop({content} : Props) {
  const isWide = useMediaQuery(FULL_SCREEN_QUERY);
  

  const otherServices = content.filter((service) => service.category === 'minor');

  return (
    <main className={styles['services-page']}>
      
      {/* SERVICE INTRO ======================================================================================================================= */}
      <section className={`page-container ${styles['services-intro']}`}>
        <h1>Our Services</h1>
        <p>Our core services focus on helping organizations embrace new opportunities, overcome challenges, and achieve meaningful results.</p>
      </section>

      {/* SERVICES GRID ======================================================================================================================= */}
      {/* Major Services ---------------------------------------------------------------------------------------*/} 
      <section className={`page-container ${styles['major-services-grid']}`}>
        {content
          .filter((service) => service.category === 'major')                // Filter out minor services
          .map((service, index) => {
              const cardContent = <>
                <span 
                  className={`
                    ${styles['major-service-number']} 
                    ${styles[`major-service-number-${index}`]}
                  `}
                >0{index+1}
                </span>

                <Image
                  className={`
                    ${styles['major-service-image']} 
                    ${styles[`major-service-image-${index}`]}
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
