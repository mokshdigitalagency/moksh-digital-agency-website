# Website images

Each `.svg` file here wraps one original WebP/JPEG image (base64 inside an SVG `<image>` element). This keeps images as separate cacheable, lazy-loadable files while remaining plain-text files that can be pushed through the GitHub connector (which cannot push binary files). Do not inline these back into HTML pages — that made the homepage 2.3 MB. To add an image, wrap it the same way and reference `/assets/img/<name>.svg`.
