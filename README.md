# Home Assistant Minifigure Progress Bar

A custom Lovelace card for Home Assistant that displays a progress bar (e.g. a countdown to Christmas) with an animated toy minifigure walking across the screen. The minifigure changes outfit based on the current season!

## Features

- **Animated Minifigure**: A small minifigure walks along the progress bar.
- **Seasonal Outfits**: The minifigure automatically changes its appearance depending on the current season (Spring, Summer, Autumn, Winter) or the specific progress percentage.
- **Countdown & Percentage**: Easily display the remaining days and the completion percentage.
- **Fully Customizable**: Configure start and end dates, toggle text visibility, and easily drop it into your Lovelace dashboard.

## Installation

### Manual Installation
1. Download the `ha-minifigure-progress-bar.js` file from this repository.
2. Copy the file into your Home Assistant's `www` folder (usually located at `/config/www/`).
3. Copy the `assets` folder into the `www` folder as well, so that the images are accessible at `/local/assets/`.
4. In Home Assistant, go to **Settings** > **Dashboards** > **Resources**.
5. Add a new resource:
   - **URL**: `/local/ha-minifigure-progress-bar.js?v=1`
   - **Resource Type**: JavaScript Module
6. Refresh your browser or clear the cache to ensure the new card is loaded.

## Configuration

You can add this card to your dashboard using the visual editor or by adding the following YAML to your Lovelace configuration:

```yaml
type: custom:ha-minifigure-progress-bar
title: "Zeit bis Weihnachten"
start_date: "12-25"
end_date: "12-24"
show_dates: true
show_percentage: true
show_countdown: true
```

### Options

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `type` | string | **Required** | Must be `custom:ha-minifigure-progress-bar`. |
| `title` | string | `""` | The title to display above the progress bar. |
| `start_date` | string | `"12-25"` | The start date of the progress period (Format: MM-DD). |
| `end_date` | string | `"12-24"` | The end date of the progress period (Format: MM-DD). |
| `show_dates` | boolean | `true` | Show the start and end dates below the progress bar. |
| `show_percentage` | boolean | `true` | Show the current progress as a percentage. |
| `show_countdown` | boolean | `false` | Show the remaining days instead of percentage (or alongside it). |

## License

This project is not affiliated with, authorized, or endorsed by The LEGO Group. All copyrights and trademarks belong to their respective owners.
