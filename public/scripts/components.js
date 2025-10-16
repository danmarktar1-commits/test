import { formatCredits, formatDateTime } from './utils.js';

export function createSummaryCard({ title, value, tone = '', description, footer }) {
  const card = document.createElement('article');
  card.className = 'card summary-card';
  if (tone) {
    card.classList.add(`tone-${tone}`);
  }

  const heading = document.createElement('h3');
  heading.textContent = title;
  card.appendChild(heading);

  const valueElement = document.createElement('p');
  valueElement.className = 'card-value';
  valueElement.textContent = value;
  card.appendChild(valueElement);

  if (description) {
    const descriptionElement = document.createElement('p');
    descriptionElement.textContent = description;
    card.appendChild(descriptionElement);
  }

  if (footer) {
    const footerElement = document.createElement('p');
    footerElement.className = 'muted';
    footerElement.textContent = footer;
    card.appendChild(footerElement);
  }

  return card;
}

export function createProgressCard({ title, used, total, percentage, renewal }) {
  const card = document.createElement('article');
  card.className = 'card';

  const heading = document.createElement('h3');
  heading.textContent = title;
  card.appendChild(heading);

  const amount = document.createElement('p');
  amount.className = 'card-value';
  amount.innerHTML = `${formatCredits(used)} <span class="muted">/ ${formatCredits(total)}</span>`;
  card.appendChild(amount);

  const progressWrapper = document.createElement('div');
  progressWrapper.className = 'credits-progress';
  const progressTrack = document.createElement('div');
  progressTrack.className = 'progress-track';
  const progressValue = document.createElement('div');
  progressValue.className = 'progress-value';
  progressValue.style.width = `${Math.min(100, Math.max(percentage, 0))}%`;
  progressTrack.appendChild(progressValue);
  progressWrapper.appendChild(progressTrack);
  card.appendChild(progressWrapper);

  const status = document.createElement('p');
  status.className = 'muted';
  const remaining = Math.max(0, total - used);
  const renewalDate = renewal ? `· Renews ${formatDateTime(renewal)}` : '';
  status.textContent = `${formatCredits(remaining)} credits remaining ${renewalDate}`.trim();
  card.appendChild(status);

  return card;
}

export function renderCardSkeletons(container, count = 3) {
  container.innerHTML = '';
  for (let i = 0; i < count; i += 1) {
    const skeleton = document.createElement('div');
    skeleton.className = 'card skeleton';
    for (const width of ['w-50', 'w-70', 'w-30']) {
      const line = document.createElement('div');
      line.className = `skeleton-line ${width}`;
      skeleton.appendChild(line);
    }
    container.appendChild(skeleton);
  }
}

export function renderActivitySkeleton(container, rows = 5) {
  container.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'card skeleton';
  for (let i = 0; i < rows; i += 1) {
    const line = document.createElement('div');
    line.className = `skeleton-line ${i % 2 === 0 ? 'w-70' : 'w-40'}`;
    wrapper.appendChild(line);
  }
  container.appendChild(wrapper);
}

export function renderActivityTable(container, activities = []) {
  container.innerHTML = '';
  if (!activities.length) {
    container.appendChild(createEmptyState({
      title: 'No activity yet',
      message: 'Start a new job or upload files to see them appear here.',
    }));
    return;
  }

  const table = document.createElement('table');
  table.className = 'table';
  table.innerHTML = `
    <thead>
      <tr>
        <th scope="col">Description</th>
        <th scope="col">Credits</th>
        <th scope="col">Timestamp</th>
      </tr>
    </thead>
  `;
  const tbody = document.createElement('tbody');

  activities.forEach((activity) => {
    const tr = document.createElement('tr');
    const descriptionTd = document.createElement('td');
    descriptionTd.textContent = activity.description;

    const creditsTd = document.createElement('td');
    creditsTd.className = 'activity-credits';
    creditsTd.classList.add(activity.creditsChange >= 0 ? 'positive' : 'negative');
    const prefix = activity.creditsChange >= 0 ? '+' : '';
    creditsTd.textContent = `${prefix}${formatCredits(activity.creditsChange)}`;

    const timestampTd = document.createElement('td');
    timestampTd.innerHTML = `
      <div>${formatDateTime(activity.createdAt)}</div>
      <div class="muted">${new Date(activity.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
    `;

    tr.append(descriptionTd, creditsTd, timestampTd);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  container.appendChild(table);
}

export function createEmptyState({ title, message, action }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'empty-state';

  const heading = document.createElement('h3');
  heading.textContent = title;
  wrapper.appendChild(heading);

  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  wrapper.appendChild(paragraph);

  if (action) {
    wrapper.appendChild(action);
  }

  return wrapper;
}

export function createGallerySkeletons(container, count = 6) {
  container.innerHTML = '';
  for (let i = 0; i < count; i += 1) {
    const card = document.createElement('div');
    card.className = 'card skeleton gallery-card';
    const media = document.createElement('div');
    media.className = 'gallery-thumb';
    media.style.height = '100%';
    card.appendChild(media);
    const content = document.createElement('div');
    content.className = 'gallery-info';
    for (const width of ['w-70', 'w-50', 'w-30']) {
      const line = document.createElement('div');
      line.className = `skeleton-line ${width}`;
      content.appendChild(line);
    }
    card.appendChild(content);
    container.appendChild(card);
  }
}

export function createGalleryCard(image, { onDownload, onHistory }) {
  const card = document.createElement('article');
  card.className = 'card gallery-card';
  card.setAttribute('data-image-id', image.id);

  const thumb = document.createElement('figure');
  thumb.className = 'gallery-thumb';
  const img = document.createElement('img');
  img.src = image.previewUrl;
  img.alt = `${image.title} preview`;
  thumb.appendChild(img);

  const statusTag = document.createElement('span');
  statusTag.className = `tag status-${image.status.toLowerCase()}`;
  statusTag.textContent = image.status;
  thumb.appendChild(statusTag);

  card.appendChild(thumb);

  const info = document.createElement('div');
  info.className = 'gallery-info';

  const title = document.createElement('h3');
  title.textContent = image.title;
  info.appendChild(title);

  const meta = document.createElement('div');
  meta.className = 'gallery-meta';
  const leftMeta = document.createElement('span');
  leftMeta.textContent = image.width && image.height ? `${image.width}×${image.height}` : 'Custom size';
  const rightMeta = document.createElement('span');
  rightMeta.textContent = formatDateTime(image.createdAt);
  meta.append(leftMeta, rightMeta);
  info.appendChild(meta);

  const actions = document.createElement('div');
  actions.className = 'gallery-actions';

  const downloadButton = document.createElement('button');
  downloadButton.className = 'btn btn-secondary';
  downloadButton.type = 'button';
  downloadButton.textContent = 'Download';
  downloadButton.disabled = !image.canDownload;
  downloadButton.addEventListener('click', () => onDownload(image));

  const historyButton = document.createElement('button');
  historyButton.className = 'btn btn-text';
  historyButton.type = 'button';
  historyButton.textContent = 'View history';
  historyButton.addEventListener('click', () => onHistory(image));

  actions.append(downloadButton, historyButton);
  info.appendChild(actions);

  card.appendChild(info);
  return card;
}

export function renderHistoryEntries(container, entries = []) {
  container.innerHTML = '';
  if (!entries.length) {
    container.appendChild(
      createEmptyState({
        title: 'No job history',
        message: 'When this asset is processed, its history will appear here.',
      })
    );
    return;
  }

  for (const entry of entries) {
    const wrapper = document.createElement('article');
    wrapper.className = 'modal-entry';

    const status = document.createElement('h4');
    status.textContent = entry.status;
    wrapper.appendChild(status);

    const message = document.createElement('p');
    message.textContent = entry.message;
    wrapper.appendChild(message);

    const time = document.createElement('time');
    time.dateTime = entry.createdAt;
    time.textContent = formatDateTime(entry.createdAt);
    wrapper.appendChild(time);

    container.appendChild(wrapper);
  }
}
