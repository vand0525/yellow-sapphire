import { PageSection } from '../../components/PageSection/PageSection';
import { OtherServiceCard } from './OtherServiceCard';
import styles from './ServicesMobile.module.css'
import { useNavigate } from 'react-router-dom'
import type { Service} from '../../lib/services';
import { Carousel } from '../../components/Carousel/Carousel'
import { Image } from '../../components/Image/Image'
import { Button } from '../../components/Button/Button'


type Props = {
  content: Service[];
}

export function ServicesMobile({content} : Props) {
  const navigate = useNavigate();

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
      <section className={styles['major-services-grid']}>
        {content
          .filter((service) => service.category === 'major')                // Filter out minor services
          .map((service, index) =>                                          // map major services then render
            <article
              className={`
                ${styles['major-service-card']} 
                ${styles[`major-service-card-${index}`]}
              `}
              key={service._id}>

                <div 
                  className={`
                    ${styles['service-image-div']} 
                    ${styles[`service-image-div-${index}`]}
                  `}
                >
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
                </div>


                <div className={styles['major-service-information']}>
                  <h2 className={styles['service-title']}>{service.name}</h2>
                  <p className={styles['service-description']}>{service.description}</p>
                  {service.slug && <Button
                    variant="outline"
                    size="sm"
                    label="Learn More"
                    icon="info"
                    action={() => navigate(`/services/${service.slug}`)}
                  />}
                </div>



            </article>
          )}
      </section>


      {otherServices.length > 0 && (
        <div className={styles["other-services"]}>
          <PageSection title="Other Services" isDesktop={false} headingClassName="page-container">
            <Carousel className={styles['minor-services-grid']}>
              {otherServices.map((service) => (
                <OtherServiceCard key={service._id} service={service} isDesktop={false} />
              ))}
            </Carousel>
          </PageSection>
        </div>
      )}
    </main>
    )
  }
