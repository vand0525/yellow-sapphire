import { useId, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { Button } from '../../components/Button/Button';
import { Carousel } from '../../components/Carousel/Carousel';
import { IconButton } from '../../components/IconButton/IconButton';
import { PageLoader } from '../../components/PageLoader/PageLoader';
import { FULL_SCREEN_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { TestimonialCard } from '../../components/TestimonialCard/TestimonialCard';
import type { Site } from '../../lib/site';
import { testimonialServiceLabels, type Testimonial } from '../../lib/testimonials';
import { useContent } from '../../providers/ContentProvider';
import styles from './TestimonialsPage.module.css';

const filters = [['All', 'All'], ...testimonialServiceLabels, ['Other', 'Other']];
const cardsPerSlide = 2;

function TestimonialsResults({ content, site, isDesktop }: {
  content: Testimonial[];
  site: Site;
  isDesktop: boolean;
}) {
  const isWide = useMediaQuery(FULL_SCREEN_QUERY);
  const [selectedService, setSelectedService] = useState('All');
  const [page, setPage] = useState(1);
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [filterPanelSpace, setFilterPanelSpace] = useState({ above: false, height: 0 });
  const filterId = useId();
  const filterTrigger = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLElement>(null);
  const mobileFiltersOpen = !isDesktop && filtersExpanded;

  const filtered = content.filter(({ serviceType }) => {
    if (selectedService === 'All') return true;
    if (selectedService === 'Other') return !testimonialServiceLabels.has(serviceType);
    return serviceType === selectedService;
  });

  const desktopColumns = isWide ? 3 : 2;
  const pageSize = desktopColumns * 2;
  const pageCount = Math.ceil(filtered.length / pageSize);
  const currentPage = Math.min(page, Math.max(1, pageCount));
  const pageStart = (currentPage - 1) * pageSize;
  const desktopPage = filtered.slice(pageStart, pageStart + pageSize);
  const desktopSlots = new Map(desktopPage.map((item, index) => [item._id, index]));
  const emptyMessage = <p className={styles.empty}>No testimonials found for this category.</p>;

  function closeFilters() {
    setFiltersExpanded(false);
    filterTrigger.current?.querySelector('button')?.focus({ preventScroll: true });
  }

  function toggleFilters() {
    if (filtersExpanded) {
      closeFilters();
      return;
    }

    const trigger = filterTrigger.current?.querySelector('button');
    if (!trigger) return;

    const bounds = trigger.getBoundingClientRect();
    const below = window.innerHeight - bounds.bottom;
    const above = below < Math.min(234, window.innerHeight / 2) && bounds.top > below;
    setFilterPanelSpace({ above, height: Math.max(0, (above ? bounds.top : below) - 16) });
    setFiltersExpanded(true);
    trigger.focus({ preventScroll: true });
  }

  function selectService(service: string) {
    setSelectedService(service);
    setPage(1);
    if (!isDesktop) closeFilters();
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    results.current?.focus({ preventScroll: true });
  }

  const filterButtons = filters.map(([value, label]) => (
    <Button
      key={value}
      variant={selectedService === value ? 'secondary' : 'outline'}
      size="md"
      className={styles['category-button']}
      label={label}
      pressed={selectedService === value}
      action={() => selectService(value)}
    />
  ));

  function renderCard(item: Testimonial) {
    return (
      <TestimonialCard key={item._id} item={item} />
    );
  }

  function renderSlots(cards: Testimonial[], slotCount: number) {
    return Array.from({ length: slotCount }, (_, index) => {
      const item = cards[index];
      return item ? renderCard(item) : (
        <div key={`empty-slot:${index}`} className={styles['empty-slot']} aria-hidden="true" />
      );
    });
  }

  return (
    <main className={styles.page}>
      {(site.testimonialsHeadline?.trim() || site.testimonialsIntroduction?.trim()) && (
        <header className={`page-container ${styles.intro}`}>
          {site.testimonialsHeadline?.trim() && <h1>{site.testimonialsHeadline}</h1>}
          {site.testimonialsIntroduction?.trim() && <p>{site.testimonialsIntroduction}</p>}
        </header>
      )}

      <div
        className={`page-container ${styles.filters}`}
        data-filters-open={mobileFiltersOpen}
        onKeyDown={(event) => {
          if (!mobileFiltersOpen) return;

          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeFilters();
          }

          if (event.key === 'Tab') {
            const buttons = event.currentTarget.querySelectorAll('button');
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            const from = event.shiftKey ? first : last;
            const to = event.shiftKey ? last : first;

            if (document.activeElement === from) {
              event.preventDefault();
              to.focus({ preventScroll: true });
            }
          }
        }}
      >
        {isDesktop ? (
          <div className={styles.categories} role="group" aria-label="Filter testimonials">
            {filterButtons}
          </div>
        ) : (
          <>
            {mobileFiltersOpen && (
              <div
                className={styles['filter-backdrop']}
                onClick={closeFilters}
                aria-hidden="true"
              />
            )}
            <div className={styles['filter-bar']}>
              <span className={styles['current-category']}>
                {testimonialServiceLabels.get(selectedService) ?? selectedService}
              </span>
              <div className={styles['filter-trigger-wrap']} ref={filterTrigger}>
                <IconButton
                  variant="outline"
                  icon="listSortDescending"
                  expandedIcon="close"
                  label={filtersExpanded ? 'Close testimonial filters' : 'Filter testimonials'}
                  expanded={filtersExpanded}
                  controls={filterId}
                  action={toggleFilters}
                  className={styles['filter-trigger']}
                />
              </div>
            </div>
            <div
              id={filterId}
              className={styles['filter-options']}
              data-expanded={filtersExpanded}
              data-above={filterPanelSpace.above}
              inert={!filtersExpanded}
              style={{ maxBlockSize: `min(50dvh, ${filterPanelSpace.height}px)` }}
            >
              <div className={styles.categories} role="group" aria-label="Testimonial categories">
                {filterButtons}
              </div>
            </div>
          </>
        )}
      </div>

      <section
        className={styles.results}
        aria-label="Testimonial results"
        tabIndex={isDesktop ? -1 : undefined}
        ref={results}
      >
        <p role="status" className={styles.status}>
          {filtered.length} {filtered.length === 1 ? 'testimonial' : 'testimonials'}
          {isDesktop && pageCount > 1 && `, page ${currentPage} of ${pageCount}`}
        </p>
        {isDesktop ? (
          <div className="page-container">
            <div className={styles.grid} data-wide={isWide}>
              {filtered.length === 0 && emptyMessage}
              {content.map((item) => {
                const slot = desktopSlots.get(item._id);
                const position = slot ?? 0;

                // Keep off-page cards in an invisible cell so every page reserves the same height.
                return (
                  <div
                    key={item._id}
                    className={styles['desktop-card']}
                    data-visible={slot !== undefined}
                    aria-hidden={slot === undefined}
                    style={{
                      gridColumn: position % desktopColumns + 1,
                      gridRow: Math.floor(position / desktopColumns) + 1,
                    }}
                  >
                    {renderCard(item)}
                  </div>
                );
              })}
              {Array.from({ length: pageSize - desktopPage.length }, (_, index) => {
                const position = desktopPage.length + index;
                return (
                  <div
                    key={`empty-slot:${position}`}
                    className={styles['empty-slot']}
                    aria-hidden="true"
                    style={{
                      gridColumn: position % desktopColumns + 1,
                      gridRow: Math.floor(position / desktopColumns) + 1,
                    }}
                  />
                );
              })}
            </div>
            <nav className={styles.pagination} aria-label="Testimonial pages">
              <Button
                variant="outline"
                size="md"
                className={styles['page-button']}
                label="Prev"
                action={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
              />
              <Button
                variant="outline"
                size="md"
                className={styles['page-button']}
                label="Next"
                action={() => changePage(currentPage + 1)}
                disabled={currentPage >= pageCount}
              />
            </nav>
          </div>
        ) : (
          <div className={styles['mobile-layout']}>
            {/* Size both rows from the full testimonial set, including cards filtered out of view. */}
            <div className={styles['mobile-sizing']} aria-hidden="true">
              {content.map(renderCard)}
            </div>
            {filtered.length <= 1 ? (
              <div className={styles['static-cards']}>
                {filtered.length === 0 && emptyMessage}
                {renderSlots(filtered, cardsPerSlide)}
              </div>
            ) : (
              <Carousel
                className={styles.carousel}
                label="Testimonials carousel"
                resetKey={selectedService}
              >
                {Array.from({ length: Math.ceil(filtered.length / cardsPerSlide) }, (_, index) => {
                  const start = index * cardsPerSlide;
                  const cards = filtered.slice(start, start + cardsPerSlide);
                  return <div key={cards[0]._id} className={styles.slide}>{renderSlots(cards, cardsPerSlide)}</div>;
                })}
              </Carousel>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export function TestimonialsPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { testimonials, site, loading, error } = useContent();

  if (loading) return <PageLoader />;
  if (error) return <p role="alert">{error}</p>;

  return <TestimonialsResults content={testimonials} site={site} isDesktop={isDesktop} />;
}
