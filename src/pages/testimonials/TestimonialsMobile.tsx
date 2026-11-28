import styles from './TestimonialsMobile.module.css';
import carouselStyles  from '../../styles/Carousel.module.css';
import { useState } from 'react';
import type { Testimonial} from '../../lib/testimonials';
import { Icon } from '../../components/Icon/Icon'
import { useCarousel } from '../../hooks/useCarousel';

type Props = {
  testimonials: Testimonial[]
}

export function TestimonialsMobile({testimonials} : Props){

  const [selectedService, setSelectedService] = useState<string>('All');

  const {
      activeIndex,
      carouselRef,
      goToSlide,
      handleScroll,
      resetCarousel
  } = useCarousel<HTMLDivElement>();


  // FILTER TESTIMONIALS =======================================================
  const filteredTestimonials =
    selectedService === 'All' 
      ? testimonials
      : selectedService === 'Other'
        ? testimonials.filter((item)=> 
          ![
            'Responsible AI Adoption',
            'AI Consulting',
            'Grant Writing'
          ].includes(item.serviceType)
        )
      : testimonials.filter(
          (item) => item.serviceType === selectedService
        );

  
  function handleFilter(service: string) {           
    setSelectedService(service);
    resetCarousel();
  }

  return (
    <main className={styles.root}>

      <div className={styles.testimonialHeader}>
          <h1 className={styles.TestimonialHeaderTitle}>
            What Our Clients Say
          </h1>
          <p className={styles.TestimonialHeaderDescription}>
            Discover how we’ve helped businesses navigate challenges, explore new
            opportunities, and achieve their goals through practical guidance and
            collaboration.
          </p>
      </div>

      <div className={styles.testimonialNavBar}> 
        <button 
          onClick={() => handleFilter('All')}
          className={`${styles.filterButton} ${
            selectedService === 'All' ? styles.active : ''
          }`}
          >
          All
        </button>

        <button 
          onClick={() => handleFilter('Responsible AI Adoption')}
          className={`${styles.filterButton} ${
            selectedService === 'Responsible AI Adoption' ? styles.active : ''
          }`}
          >
          Responsible AI
        </button>

        <button 
          onClick={() => handleFilter('AI Consulting')}
          className={`${styles.filterButton} ${
            selectedService === 'AI Consulting' ? styles.active : ''
          }`}
          >
          AI Consulting
        </button>
        

        <button 
          onClick={() => handleFilter('Grant Writing')}
          className={`${styles.filterButton} ${
            selectedService === 'Grant Writing' ? styles.active : ''
          }`}
          >
          Grant Writing
        </button>

        <button 
          onClick={() => handleFilter('Other')}
          className={`${styles.filterButton} ${
            selectedService === 'Other' ? styles.active : ''
          }`}
          >
          Other
        </button>
      </div>

      <div 
        className={`${styles.testimonialsContainer} ${carouselStyles.carouselContent}`}
        ref={carouselRef}
        onScroll={handleScroll}
      >
        {filteredTestimonials.map((item)=>(
          <div 
              className={`${styles.testimonialCard} ${carouselStyles.carouselCard}`}
              key={item._id}
            >  
            <div className={styles.testimonialServiceType}>
              <Icon name='shieldCheck' size='sm'></Icon>
              <p>{item.serviceType}</p>
            </div>

            <div className={styles.testimonialContent}>
              <h3 className={styles.testimonialtitle}>
                {item.name}
              </h3>
              <div className={styles.testimonialDescription}>
                <Icon 
                  className={styles.testimonialIcon} 
                  name='quote' 
                  size='md'
                > 
                </Icon>
                <p>
                  {item.description}
                </p>
              </div>

              <div className={styles.testimonialPersonDetails}>
                <p className={styles.testimonialPersonNameJob}>
                  {item.clientName}
                </p>
                <div className={styles.testimonialCompanyDetails}>
                  <p className={styles.testimonialCompany}>
                    {item.companyName}
                  </p>
                  <p className={styles.testimonialCompanyLocation}>
                    {item.companyLocation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel sections ---------------------------------------------------------------------- */}
      <div className={carouselStyles['carousel-section']}>
          {filteredTestimonials.map((item, index) => (
              <button
                  key={item._id}
                  className={
                      activeIndex === index
                          ? carouselStyles.activeDot
                          : carouselStyles.dot
                  }
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeIndex === index}
              />
          ))}
      </div>
      
    </main>
  )
}