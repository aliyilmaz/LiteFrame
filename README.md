# LiteFrame

A mini framework that supports file-based interface development and doesn't require Node.js.

## Features

- HTML interface files (components folder)
- Reactive state
- IndexedDB storage
- Template loading via Fetch

## Usage

⚠️ Due to browser security, a simple local server may be required for fetch in some browsers.

Recommendation:

If you have Python:

python -m http.server

Then:

http://localhost:8000

open the address.

## Structure

/components
counter.html

liteframe.js
app.js
index.html