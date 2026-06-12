# ImageKit Uppy Backend Upload

A demo showing how to integrate [Uppy](https://uppy.io/) with [ImageKit](https://imagekit.io/) for secure server-side file uploads. Uppy handles the frontend UI while the Node.js server receives the file, sets the upload folder, and forwards to the ImageKit Upload API. The browser never communicates with ImageKit directly.

## How it works

1. Browser loads the Uppy Dashboard UI
2. User selects a file — Uppy posts it to `POST /upload` on the Node.js server
3. Server receives the file via multer, calls the ImageKit Upload API with the folder hardcoded server-side
4. Server returns the ImageKit response (file URL) back to Uppy
5. ImageKit credentials and upload folder are never exposed to the browser

## Features

- Drag and drop or browse files from device
- Webcam capture
- File name and tags configurable per file at upload time
- Upload folder fully server-side — not visible in the browser at all
- No auth token management on the client

## When to use this

Best suited for scenarios where **upload destination must be fully controlled server-side** — untrusted vendors, external contributors, or any case where client-side exposure of the folder path is not acceptable. For simpler trusted-user setups, see the [client-side upload version](https://github.com/Kashish-dev-101/imagekit-uppy-client-upload).

## Getting Started

### Prerequisites

- Node.js v18+
- An ImageKit account — [Sign up free](https://imagekit.io/registration)

### Setup

```bash
git clone https://github.com/Kashish-dev-101/imagekit-uppy-backend-upload.git
cd imagekit-uppy-backend-upload
npm install
cp .env.example .env
```

Edit `.env` and add your ImageKit credentials:

```env
IMAGEKIT_PUBLIC_KEY=your_public_key_here
IMAGEKIT_PRIVATE_KEY=your_private_key_here
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
SERVER_PORT=3021
```

### Configure the upload folder

Open `server.js` and set the destination folder:

```js
const UPLOAD_FOLDER = '/your-intake-folder';
```

### Run

```bash
npm start
```

Open [http://localhost:3021](http://localhost:3021) in your browser.

## Security Note

Unlike the client-side version, the upload folder is set entirely in `server.js` and is never sent to the browser. Files pass through your server before reaching ImageKit, giving you full control over the upload process.
