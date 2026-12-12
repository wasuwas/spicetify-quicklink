# QuickLink

A lightweight [Spicetify](https://spicetify.app/) extension that adds a one-click link button to Spotify's playback bar to copy the currently playing track or episode URL.

再生バーにボタンを1つ追加し、再生中の曲やポッドキャストの共有リンクをワンクリックでコピーできるSpicetify拡張機能です。

![QuickLink Preview](preview.png)

## Features

- **One-click copy** — Places a link icon on the left edge of the right-side playback bar controls.
- **Tracks & podcasts** — Copies clean `https://open.spotify.com/track/...` and `https://open.spotify.com/episode/...` URLs.
- **Instant feedback** — Shows a Spotify notification and briefly switches the icon to a checkmark when copied.
- **Resilient mounting** — Automatically re-attaches if Spotify rebuilds the playback bar.
- **English & Japanese** — Automatically matches your Spotify language setting.

## Installation

### Via Spicetify Marketplace (Recommended)

1. Open **Marketplace** in Spotify.
2. Search for **QuickLink** under the **Extensions** tab.
3. Click **Install** and reload Spotify.

### Manual Installation

1. Download [`quicklink.js`](quicklink.js) into your Spicetify `Extensions` folder:
   - **Windows**: `%APPDATA%\spicetify\Extensions\`
   - **macOS / Linux**: `~/.config/spicetify/Extensions/`
2. Enable and apply the extension:
   ```bash
   spicetify config extensions quicklink.js
   spicetify apply
   ```

## License

[MIT](LICENSE)
