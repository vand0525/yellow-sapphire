import styles from './ServicesMobile.module.css'
import { Link } from 'react-router-dom'
import type { Service} from '../../lib/services';
import { Carousel } from '../../components/Carousel/Carousel'
import { Image } from '../../components/Image/Image'
import { Icon } from '../../components/Icon/Icon'


type Props = {
  content: Service[];
}

export function ServicesMobile({content} : Props) {
  return (
    <main className={styles['services-page']}>
      
      {/* SERVICE INTRO ======================================================================================================================= */}
      <section className={styles['services-intro']}>
        <h1>Our Services.</h1>
        <p>Our core services focus on helping organizations embrace new opportunities, overcome challenges, and achieve meaningful results.</p>
      </section>

      {/* SERVICES GRID ======================================================================================================================= */}
      {/* Major Services ---------------------------------------------------------------------------------------*/} 
      <section className={styles['major-services-grid']}>
        {content
          .filter((service) => service.category === 'major')                // Filter out minor services
          .map((service, index) =>                                          // map major services then render
            <Link
              to={`/services/${service.slug}`}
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
                  <span className={styles['major-learn-link']}>
                    Learn More
                    <Icon name="info"></Icon>
                  </span>
                </div>



            </Link>                                                                                 
          )}
      </section>


      {/* Minor Services -----------------------------------------------------------------------------------------*/} 
      <div className={styles['minor-service-header']}>
          <h1>Other Services</h1>
          <span></span>
      </div>

      <Carousel className={styles['minor-services-grid']}>
        {content
          .filter((service) => service.category === 'minor')
          .map((service) =>
            <Link
            to={`/services/${service.slug}`}
            className={styles['minor-service-card']}
            key={service._id}>
                <div className={styles['minor-service-accent']} aria-hidden="true"></div>
                <div className={styles['minor-service-information']}>

                  <h2 className={styles['service-title']}>{service.name}</h2>
                  <p className={styles['service-description']}>{service.description}</p>
                  <span className={styles['minor-learn-link']}>
                    Learn More
                    <Icon name="info"></Icon>
                  </span>

                </div>
            </Link>
          )}
      </Carousel>
    </main>
    )
  }