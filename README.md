# Web Metronome

A simple client-side static metronome web app with playlist fully customizable.

## Rationale

Metronome apps are overcomplicated and do not allow for long setlists.
Some are even bound to monthly subscriptions. As a drummer, I wanted a simple and reliable solution without depending on bloated and paid products.
By leveraging web technologies and modern browser's capabilities we can have a fully customizable metronome with great performance.

## Features

- 🌐 100% client side, works also offline
- 📱 can be installed as Progressive Web App ("add to home screen")
- ⏲ performance as close to real time as possible with the [AudioContext](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext) API
- 📃 songs setlist configurable via JSON file or at runtime via UI and persisted in local storage
- self-hostable for free on any CDN ( I use Netlify )
- 🎵 woodblock sound crafted with JS APIs

## See it action

The setlist of my band is published here:
https://freezer-metronome.netlify.app

You can self-host your version for free on any CDN of your choice.

## Testimonials
Battle-tested on real music stages as a drummer for more than 1 year, on a smartphone. Never missed a bit.

## Known limitations
The JS Audio APIs might be impacted by device performance (CPU, power savings, browser version etc).
If you experience issues feel free to reach out.

## Development

This project was build with [Svelte](https://svelte.dev/) to reduce the run-time dependencies and JS parsing to a minimum.
The code is minimalistic on purpose and this it just a first version that can benefit from some revision.

## Roadmap

See [./TODO.md](./TODO.md)

## License

This project is licensed under the GNU Affero General Public License v3.0.
See [COPYING](./COPYING) for the full license text.
