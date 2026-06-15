class HaMinifigureProgressBar extends HTMLElement {
  static getConfigElement() {
    return document.createElement("ha-minifigure-progress-bar-editor");
  }

  static getStubConfig() {
    return {
      title: "",
      start_date: "12-25",
      end_date: "12-24",
      show_dates: true,
      show_percentage: true,
      show_countdown: false
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  setConfig(config) {
    this.config = {
      title: '',
      start_date: '12-25',
      end_date: '12-24',
      show_dates: true,
      show_percentage: true,
      show_countdown: false,
      assets: [
        { id: 'winter1', url: './assets/winter.png', start: '01-01' },
        { id: 'spring', url: './assets/spring.png', start: '03-20' },
        { id: 'summer', url: './assets/summer.png', start: '06-21' },
        { id: 'autumn', url: './assets/autumn.png', start: '09-22' },
        { id: 'winter2', url: './assets/winter.png', start: '11-01' },
        { id: 'santa', url: './assets/santa.png', start: '12-01' },
      ],
      ...config
    };
    
    // Validate config slightly
    if (!this.config.assets || !Array.isArray(this.config.assets)) {
      throw new Error('Invalid configuration: "assets" must be an array.');
    }

    this.render();
  }

  // Set up the innerHTML once, and update it.
  render() {
    const now = new Date();
    
    const parseMMDD = (mmdd, year) => {
      const [m, d] = mmdd.split('-').map(Number);
      return new Date(year, m - 1, d);
    };

    let startThisYear = parseMMDD(this.config.start_date, now.getFullYear());
    let startDate, endDate;

    if (now < startThisYear) {
      startDate = parseMMDD(this.config.start_date, now.getFullYear() - 1);
    } else {
      startDate = parseMMDD(this.config.start_date, now.getFullYear());
    }

    let tempEndDate = parseMMDD(this.config.end_date, startDate.getFullYear());
    if (tempEndDate <= startDate) {
      endDate = parseMMDD(this.config.end_date, startDate.getFullYear() + 1);
    } else {
      endDate = tempEndDate;
    }

    const totalDuration = endDate - startDate;
    let elapsed = now - startDate;
    if (elapsed < 0) elapsed = 0;
    if (elapsed > totalDuration) elapsed = totalDuration;

    const percentage = Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));

    // Calculate absolute countdown in days
    const daysLeft = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));
    const countdownText = daysLeft > 0 ? `${daysLeft} Tage verbleibend` : '0 Tage verbleibend';

    // Sort assets by MM-DD
    const sortedAssets = [...this.config.assets].sort((a, b) => a.start.localeCompare(b.start));
    
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayMMDD = `${mm}-${dd}`;

    let foundAsset = sortedAssets[sortedAssets.length - 1]; // Default to the last one
    for (let i = sortedAssets.length - 1; i >= 0; i--) {
      if (todayMMDD >= sortedAssets[i].start) {
        foundAsset = sortedAssets[i];
        break;
      }
    }

    const currentAssetUrl = foundAsset.url;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --progress-color: #fdd835; /* Minifigure Yellow */
          --bg-color: #bdbdbd; /* Minifigure Grey */
          --card-padding: 16px;
        }
        ha-card {
          display: block;
          padding: var(--card-padding);
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          background: var(--card-background-color, #fff);
          font-family: var(--primary-font-family, sans-serif);
        }
        .header {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 24px;
          text-align: center;
          color: var(--primary-text-color, #333);
        }
        .progress-wrapper {
          position: relative;
          height: 8px; /* Thicker bar like in toy manuals */
          margin-top: 80px; /* Space for the minifigure */
          margin-bottom: 20px;
        }
        .progress-bar-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-color);
          border-radius: 4px;
        }
        .progress-bar-fill {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: ${percentage}%;
          background: var(--progress-color);
          border-radius: 4px;
          transition: width 0.5s ease-in-out;
        }
        .minifigure-container {
          position: absolute;
          top: 50%;
          left: ${percentage}%;
          /* Translate X by -50% to center horizontally on the current progress */
          /* Translate Y by -85% so the figure is almost entirely above the bar, and the bar passes behind their feet */
          transform: translate(-50%, -85%);
          width: 80px; /* Slightly larger figure */
          height: 80px;
          transition: left 0.5s ease-in-out;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          filter: drop-shadow(1px 2px 2px rgba(0,0,0,0.15));
        }
        .minifigure {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .progress-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--secondary-text-color, #666);
        }
        .center-label {
          flex: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .side-label {
          width: 100px;
        }
        .right-align {
          text-align: right;
        }
      </style>
      <ha-card>
        ${this.config.title ? `<div class="header">${this.config.title}</div>` : ''}
        <div class="progress-wrapper">
          <div class="progress-bar-bg"></div>
          <div class="progress-bar-fill"></div>
          <div class="minifigure-container">
            <img class="minifigure" src="${currentAssetUrl}" alt="Minifigure">
          </div>
        </div>
        <div class="progress-labels">
          <div class="side-label">
            ${this.config.show_dates ? `<span class="start-date">${startDate.toLocaleDateString()}</span>` : ''}
          </div>
          <div class="center-label">
            ${this.config.show_percentage ? `<span class="percentage">${Math.round(percentage)}%</span>` : ''}
            ${this.config.show_countdown ? `<span class="countdown">${countdownText}</span>` : ''}
          </div>
          <div class="side-label right-align">
            ${this.config.show_dates ? `<span class="end-date">${endDate.toLocaleDateString()}</span>` : ''}
          </div>
        </div>
      </ha-card>
    `;
  }

  set hass(hass) {
    this._hass = hass;
    // For a simple progress bar based on dates, we only render once per init.
    // If it needs to update daily while open, a timer would be better, but typically
    // HA dashboards are refreshed often enough or we can add a simple interval.
    if (!this._interval) {
      this._interval = setInterval(() => this.render(), 60 * 60 * 1000); // refresh every hour
    }
  }

  disconnectedCallback() {
    if (this._interval) {
      clearInterval(this._interval);
    }
  }
}

customElements.define('ha-minifigure-progress-bar', HaMinifigureProgressBar);

// Make it available in the HA card picker (for UI configuration)
window.customCards = window.customCards || [];
window.customCards.push({
  type: "ha-minifigure-progress-bar",
  name: "Minifigure Progress Bar",
  description: "A progress bar with a Lego minifigure that changes seasons."
});

class HaMinifigureProgressBarEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.render();
  }

  set hass(hass) {
    this._hass = hass;
  }

  render() {
    if (!this._config) return;
    
    this.innerHTML = `
      <style>
        .config-row { margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; }
        .config-row label { font-family: sans-serif; font-size: 14px; }
        .config-row input[type="text"] { width: 60%; padding: 4px; }
      </style>
      <div class="card-config">
        <div class="config-row">
          <label>Titel:</label>
          <input type="text" id="title" value="${this._config.title !== undefined ? this._config.title : ''}">
        </div>
        <div class="config-row">
          <label>Startdatum (MM-DD):</label>
          <input type="text" id="start_date" value="${this._config.start_date || '12-25'}">
        </div>
        <div class="config-row">
          <label>Enddatum (MM-DD):</label>
          <input type="text" id="end_date" value="${this._config.end_date || '12-24'}">
        </div>
        <div class="config-row">
          <label>Datum anzeigen:</label>
          <input type="checkbox" id="show_dates" ${this._config.show_dates !== false ? 'checked' : ''}>
        </div>
        <div class="config-row">
          <label>Prozentzahl anzeigen:</label>
          <input type="checkbox" id="show_percentage" ${this._config.show_percentage !== false ? 'checked' : ''}>
        </div>
        <div class="config-row">
          <label>Countdown anzeigen:</label>
          <input type="checkbox" id="show_countdown" ${this._config.show_countdown === true ? 'checked' : ''}>
        </div>
      </div>
    `;

    this.querySelectorAll('input').forEach(input => {
      input.addEventListener('change', (e) => this.valueChanged(e));
      if(input.type === "text") {
         input.addEventListener('keyup', (e) => this.valueChanged(e));
      }
    });
  }

  valueChanged(ev) {
    if (!this._config) return;
    const target = ev.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const newConfig = { ...this._config, [target.id]: value };
    
    const event = new CustomEvent('config-changed', {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }
}
customElements.define('ha-minifigure-progress-bar-editor', HaMinifigureProgressBarEditor);
