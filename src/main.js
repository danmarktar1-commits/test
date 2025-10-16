import { Navigation } from './components/navigation.js';
import { HeroSection } from './components/heroSection.js';
import { FeatureGrid } from './components/featureGrid.js';
import { TransformationCarousel } from './components/transformationCarousel.js';
import { PricingSection } from './components/pricingSection.js';
import { TestimonialSection } from './components/testimonialSection.js';
import { CallToActionSection } from './components/callToActionSection.js';
import { Footer } from './components/footer.js';
import {
  heroContent,
  featureHighlights,
  transformationStories,
  testimonials,
  callToAction
} from './config/marketingContent.js';
import { pricingTiers, defaultCurrency } from './config/pricingTiers.js';
import { formatCurrency } from './utils/currency.js';

function renderApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${Navigation()}
    <main class="relative flex flex-col gap-0">
      ${HeroSection(heroContent)}
      ${FeatureGrid(featureHighlights)}
      ${TransformationCarousel(transformationStories)}
      ${PricingSection(pricingTiers, defaultCurrency)}
      ${TestimonialSection(testimonials)}
      ${CallToActionSection(callToAction)}
    </main>
    ${Footer()}
  `;
}

function setupPricingToggle() {
  const toggles = Array.from(document.querySelectorAll('.pricing-toggle'));
  const tierCards = Array.from(document.querySelectorAll('[data-tier]'));

  if (!toggles.length || !tierCards.length) return;

  const ACTIVE_CLASSES = [
    'border-primary-500/60',
    'bg-primary-500',
    'text-white',
    'shadow-md',
    'shadow-primary-500/30'
  ];
  const INACTIVE_CLASSES = ['border-white/20', 'bg-white/5', 'text-white/70'];

  function updateToggleStyles(button, isActive) {
    if (isActive) {
      button.classList.remove(...INACTIVE_CLASSES);
      button.classList.add(...ACTIVE_CLASSES);
    } else {
      button.classList.remove(...ACTIVE_CLASSES);
      button.classList.add(...INACTIVE_CLASSES);
    }

    button.setAttribute('aria-pressed', String(isActive));
  }

  function updatePricing(mode) {
    toggles.forEach((toggle) => updateToggleStyles(toggle, toggle.dataset.mode === mode));

    tierCards.forEach((card) => {
      const priceEl = card.querySelector('[data-price]');
      const billingEl = card.querySelector('[data-billing]');

      if (!priceEl || !billingEl) return;

      if (mode === 'yearly') {
        const yearlyPrice = Number(card.dataset.yearly || 0);
        const yearlyLabel = card.dataset.billingYearly;
        priceEl.textContent = formatCurrency(yearlyPrice, defaultCurrency);
        billingEl.textContent = yearlyLabel || 'Billed annually';
      } else {
        const monthlyPrice = Number(card.dataset.monthly || 0);
        const monthlyLabel = card.dataset.billingMonthly;
        priceEl.textContent = formatCurrency(monthlyPrice, defaultCurrency);
        billingEl.textContent = monthlyLabel || 'Billed monthly';
      }
    });
  }

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const { mode } = toggle.dataset;
      if (!mode) return;
      updatePricing(mode);
    });
  });

  updatePricing('monthly');
}

function setupTransformationCarousel() {
  const slides = Array.from(document.querySelectorAll('.transformation-slide'));
  const controls = Array.from(document.querySelectorAll('.carousel-control'));
  const indicators = Array.from(document.querySelectorAll('.carousel-indicator'));

  if (!slides.length) return;

  let currentIndex = 0;
  const AUTOPLAY_DELAY = 8000;
  let autoplayId = null;

  function setActiveSlide(index) {
    const boundedIndex = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      if (slideIndex === boundedIndex) {
        slide.classList.remove('hidden');
        slide.classList.add('is-active');
      } else {
        slide.classList.add('hidden');
        slide.classList.remove('is-active');
      }
    });

    indicators.forEach((indicator, indicatorIndex) => {
      if (indicatorIndex === boundedIndex) {
        indicator.classList.add('bg-white/60');
        indicator.setAttribute('aria-current', 'true');
      } else {
        indicator.classList.remove('bg-white/60');
        indicator.setAttribute('aria-current', 'false');
      }
    });

    currentIndex = boundedIndex;
  }

  function restartAutoplay() {
    if (autoplayId) {
      clearInterval(autoplayId);
    }

    if (slides.length < 2) {
      return;
    }

    autoplayId = setInterval(() => {
      setActiveSlide(currentIndex + 1);
    }, AUTOPLAY_DELAY);
  }

  controls.forEach((control) => {
    control.addEventListener('click', () => {
      const direction = control.dataset.direction;
      if (direction === 'next') {
        setActiveSlide(currentIndex + 1);
      } else if (direction === 'prev') {
        setActiveSlide(currentIndex - 1);
      }
      restartAutoplay();
    });
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      setActiveSlide(index);
      restartAutoplay();
    });
  });

  setActiveSlide(0);
  restartAutoplay();
}

renderApp();
setupPricingToggle();
setupTransformationCarousel();
