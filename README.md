# QuickLink

A [Spicetify](https://spicetify.app/) extension that adds a button to the Spotify playback bar to copy the link to the currently playing track or podcast episode.

![QuickLink Preview](preview.png)

Clicking the link icon on the right side of the playback bar copies the `open.spotify.com` URL to your clipboard, shows a notification, and briefly swaps the icon to a checkmark.

## Installation

### Spicetify Marketplace

1. Open **Marketplace** in Spotify.
2. Search for **QuickLink** in the **Extensions** tab.
3. Click **Install** and reload Spotify.

### Manual

1. Download [`quicklink.js`](quicklink.js) into your Spicetify `Extensions` folder:
   - Windows: `%APPDATA%\spicetify\Extensions\`
   - macOS / Linux: `~/.config/spicetify/Extensions/`
2. Enable and apply it:
   ```bash
   spicetify config extensions quicklink.js
   spicetify apply
   ```

## License

[MIT](LICENSE)
