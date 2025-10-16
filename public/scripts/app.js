import {
  fetchSummary,
  fetchActivity,
  fetchImages,
  fetchImageHistory,
  downloadImage,
} from './api.js';
import {
  createSummaryCard,
  createProgressCard,
  renderCardSkeletons,
  renderActivitySkeleton,
  renderActivityTable,
  createGallerySkeletons,
  createGalleryCard,
  renderHistoryEntries,
  createEmptyState,
} from './components.js';
import { formatRelativeTime, formatCredits, wait } from './utils.js';

const summaryGrid = document.getElementById('summary-grid');
const activityContainer = document.getElementById('activity-table');
const galleryGrid = document.getElementById('gallery-grid');
const galleryFooter = document.getElementById('gallery-footer');
const galleryLoadMoreBtn = document.getElementById('gallery-load-more');
const galleryPageSizeSelect = document.getElementById('gallery-page-size');
const refreshDashboardBtn = document.getElementById('refresh-dashboard');
const activityPrevBtn = document.getElementById('activity-prev');
const activityNextBtn = document.getElementById('activity-next');
const historyModal = document.getElementById('history-modal');
const historyModalContent = document.getElementById('history-modal-content');
const historyModalCloseBtn = document.getElementById('history-modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');

const notifications = createNotificationStack();

const dashboardState = {
  activity: {
    page: 1,
    pageSize: 6,
    totalPages: 1,
  },
  gallery: {
    page: 1,
    pageSize: Number(galleryPageSizeSelect.value) || 9,
    totalPages: 1,
    loading: false,
  },
  observers: {
    gallery: null,
  },
  lastFocusedElement: null,
};

async function loadSummary() {
  renderCardSkeletons(summaryGrid, 3);
  try {
    const data = await fetchSummary();
    renderSummary(data);
  } catch (error) {
    summaryGrid.innerHTML = '';
    summaryGrid.appendChild(
      createEmptyState({
        title: 'Unable to load summary',
        message: error.message || 'Please try refreshing the dashboard.',
      })
    );
    notify(error.message || 'Unable to load plan summary', 'error');
  }
}

function renderSummary(data) {
  summaryGrid.innerHTML = '';
  const renewalRelative = data.plan.renewal ? formatRelativeTime(data.plan.renewal) : null;

  const planCard = createSummaryCard({
    title: 'Current plan',
    value: data.plan.name,
    tone: 'accent',
    description: `Managed by ${data.user.name}`,
    footer: renewalRelative ? `Renews ${renewalRelative}` : 'Renewal date pending',
  });

  const creditCard = createProgressCard({
    title: 'Credit usage',
    used: data.credits.used,
    total: data.credits.total,
    percentage: data.credits.usagePercentage,
    renewal: data.plan.renewal,
  });

  const balanceCard = createSummaryCard({
    title: 'Credits remaining',
    tone: 'balance',
    value: `${formatCredits(data.credits.remaining)} credits`,
    description: 'Available for new jobs',
    footer: `${data.credits.usagePercentage}% of plan used`,
  });

  summaryGrid.append(planCard, creditCard, balanceCard);
}

async function loadActivity(page = dashboardState.activity.page) {
  dashboardState.activity.page = page;
  activityPrevBtn.disabled = true;
  activityNextBtn.disabled = true;
  renderActivitySkeleton(activityContainer);

  try {
    const { data, pagination } = await fetchActivity({
      page: dashboardState.activity.page,
      pageSize: dashboardState.activity.pageSize,
    });
    dashboardState.activity.totalPages = pagination.totalPages;
    renderActivityTable(activityContainer, data);

    activityPrevBtn.disabled = pagination.page <= 1;
    activityNextBtn.disabled = !pagination.hasNextPage;
  } catch (error) {
    activityContainer.innerHTML = '';
    activityContainer.appendChild(
      createEmptyState({
        title: 'Unable to load activity',
        message: error.message || 'Try reloading the activity feed shortly.',
      })
    );
    notify(error.message || 'Unable to load activity feed', 'error');
  }
}

async function loadGallery({ reset = false } = {}) {
  if (dashboardState.gallery.loading) return;
  dashboardState.gallery.loading = true;
  galleryLoadMoreBtn.disabled = true;

  if (reset) {
    dashboardState.gallery.page = 1;
    galleryGrid.innerHTML = '';
    createGallerySkeletons(galleryGrid, dashboardState.gallery.pageSize);
  }

  try {
    const { data, pagination } = await fetchImages({
      page: dashboardState.gallery.page,
      pageSize: dashboardState.gallery.pageSize,
    });

    if (reset) {
      galleryGrid.innerHTML = '';
    }

    if (!data.length && dashboardState.gallery.page === 1) {
      galleryGrid.appendChild(
        createEmptyState({
          title: 'No assets yet',
          message: 'Generate or upload media to populate this gallery.',
        })
      );
    } else {
      data.forEach((image) => {
        const card = createGalleryCard(image, {
          onDownload: handleDownload,
          onHistory: handleHistory,
        });
        galleryGrid.appendChild(card);
      });
    }

    dashboardState.gallery.totalPages = pagination.totalPages;
    galleryLoadMoreBtn.disabled = !pagination.hasNextPage;
    galleryFooter.hidden = !pagination.hasNextPage && dashboardState.gallery.page === pagination.totalPages;

    if (pagination.hasNextPage) {
      ensureGalleryObserver();
    } else {
      teardownGalleryObserver();
    }
  } catch (error) {
    if (!reset) {
      dashboardState.gallery.page = Math.max(1, dashboardState.gallery.page - 1);
    }
    galleryLoadMoreBtn.disabled = false;
    if (!galleryGrid.children.length) {
      galleryGrid.appendChild(
        createEmptyState({
          title: 'Unable to load gallery',
          message: error.message || 'Please retry in a moment.',
        })
      );
    }
    notify(error.message || 'Unable to load gallery assets', 'error');
  } finally {
    dashboardState.gallery.loading = false;
  }
}

function ensureGalleryObserver() {
  if (dashboardState.observers.gallery) return;
  if (!('IntersectionObserver' in window)) return;

  dashboardState.observers.gallery = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !dashboardState.gallery.loading && dashboardState.gallery.page < dashboardState.gallery.totalPages) {
        dashboardState.gallery.page += 1;
        loadGallery();
      }
    });
  }, { threshold: 0.2 });

  dashboardState.observers.gallery.observe(galleryLoadMoreBtn);
}

function teardownGalleryObserver() {
  if (dashboardState.observers.gallery) {
    dashboardState.observers.gallery.disconnect();
    dashboardState.observers.gallery = null;
  }
}

async function handleDownload(image) {
  try {
    notify(`Preparing download for ${image.title}…`, 'info');
    const { blob, filename } = await downloadImage(image.id);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    notify(`Downloaded ${image.title}`, 'success');
  } catch (error) {
    notify(error.message || 'Download failed', 'error');
  }
}

async function handleHistory(image) {
  dashboardState.lastFocusedElement = document.activeElement;
  historyModalContent.innerHTML = '';
  historyModal.setAttribute('data-loading', 'true');
  openModal();

  try {
    const { history } = await fetchImageHistory(image.id);
    if (!history.length) {
      historyModalContent.appendChild(
        createEmptyState({
          title: 'No history yet',
          message: 'This asset has not started processing yet.',
        })
      );
    } else {
      renderHistoryEntries(historyModalContent, history);
    }
  } catch (error) {
    historyModalContent.appendChild(
      createEmptyState({
        title: 'Unable to load history',
        message: error.message || 'Something went wrong while loading.',
      })
    );
    notify(error.message || 'Unable to load history', 'error');
  } finally {
    historyModal.removeAttribute('data-loading');
  }
}

function openModal() {
  historyModal.hidden = false;
  historyModal.setAttribute('open', '');
  historyModalCloseBtn.focus();
  document.body.classList.add('modal-open');
}

function closeModal() {
  historyModal.hidden = true;
  historyModal.removeAttribute('open');
  document.body.classList.remove('modal-open');
  historyModalContent.innerHTML = '';
  if (dashboardState.lastFocusedElement && typeof dashboardState.lastFocusedElement.focus === 'function') {
    dashboardState.lastFocusedElement.focus();
  }
  dashboardState.lastFocusedElement = null;
}

function createNotificationStack() {
  const stack = document.createElement('div');
  stack.className = 'notification-stack';
  document.body.appendChild(stack);
  return stack;
}

function notify(message, type = 'info', timeout = 4200) {
  const item = document.createElement('div');
  item.className = `notification notification-${type}`;
  item.textContent = message;
  notifications.appendChild(item);

  requestAnimationFrame(() => {
    item.classList.add('visible');
  });

  setTimeout(() => {
    item.classList.remove('visible');
    setTimeout(() => item.remove(), 250);
  }, timeout);
}

async function refreshDashboard() {
  notify('Refreshing dashboard…', 'info', 2500);
  await Promise.all([loadSummary(), loadActivity(1), refreshGallery()]);
}

async function refreshGallery() {
  while (dashboardState.gallery.loading) {
    await wait(150);
  }
  dashboardState.gallery.page = 1;
  return loadGallery({ reset: true });
}

function setupEventListeners() {
  refreshDashboardBtn.addEventListener('click', () => {
    refreshDashboard();
  });

  activityPrevBtn.addEventListener('click', () => {
    if (dashboardState.activity.page > 1) {
      dashboardState.activity.page -= 1;
      loadActivity(dashboardState.activity.page);
    }
  });

  activityNextBtn.addEventListener('click', () => {
    if (dashboardState.activity.page < dashboardState.activity.totalPages) {
      dashboardState.activity.page += 1;
      loadActivity(dashboardState.activity.page);
    }
  });

  galleryLoadMoreBtn.addEventListener('click', () => {
    if (dashboardState.gallery.page < dashboardState.gallery.totalPages) {
      dashboardState.gallery.page += 1;
      loadGallery();
    }
  });

  galleryPageSizeSelect.addEventListener('change', (event) => {
    dashboardState.gallery.pageSize = Number(event.target.value) || 9;
    refreshGallery();
  });

  historyModalCloseBtn.addEventListener('click', () => closeModal());
  modalBackdrop.addEventListener('click', () => closeModal());

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !historyModal.hidden) {
      closeModal();
    }
  });
}

async function bootstrap() {
  renderCardSkeletons(summaryGrid, 3);
  renderActivitySkeleton(activityContainer);
  createGallerySkeletons(galleryGrid, dashboardState.gallery.pageSize);

  setupEventListeners();
  await wait(200);
  await Promise.all([loadSummary(), loadActivity(1), loadGallery({ reset: true })]);
}

bootstrap();
