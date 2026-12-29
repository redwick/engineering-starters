# Local video review

Use Node 22 and npm. Run `npm ci`, then `npm start` and open http://127.0.0.1:4200/. Select a local MP4 or WebM file supported by the browser. The player uses object URLs and never uploads the file. Try play, pause, seek and mute, then pick another file to verify that the playback state resets.

`npm run build` compiles the Angular templates and creates static files in `dist/player/browser`.
