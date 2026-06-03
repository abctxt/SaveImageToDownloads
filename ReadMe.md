# Save Image to Downloads

A lightweight Chrome extension that adds a context menu option to quickly save images directly to your Downloads folder.

## Features

- **One-click image saving**: Right-click on any image and select "Save Image to Downloads"
- **No dialogs**: Images are saved automatically without prompting for a location
- **Lightweight**: Minimal resource usage with a simple, efficient implementation
- **Seamless integration**: Works natively with Chrome's context menu

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the `save-image-extension` folder
5. The extension is now installed and ready to use!

## Usage

1. Right-click on any image on a webpage
2. Select **"Save Image to Downloads"** from the context menu
3. The image will be automatically downloaded to your Downloads folder

## Screenshot

<img src="screen.png" alt="Screenshot showing the context menu with Save Image to Downloads option" width="400">

## Permissions

This extension requires the following permissions:

- **downloads**: To download images to your Downloads folder
- **contextMenus**: To add the context menu option

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Language**: JavaScript
- **Architecture**: Service Worker-based background script

## License

This project is licensed under the MIT License - see the [License.md](License.md) file for details.

## Contributing

Feel free to fork this project, make improvements, and submit pull requests!

---

**Note**: This extension only works with Chromium-based browsers (Chrome, Edge, Brave, etc.) that support Manifest V3.
