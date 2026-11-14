# Contact QR codes

Drop the supplied QR images here, then point `CHANNELS` in
`src/app/qr/qr-content.tsx` at them (`image: "/images/qr/<file>"`).
While `image` is `null` the page renders an obvious "QR code pending" tile.

Expected files:

| Channel      | Suggested filename |
|--------------|--------------------|
| WeChat       | `wechat.png`       |
| WhatsApp     | `whatsapp.png`     |
| Xiaohongshu  | `xiaohongshu.png`  |

Guidance for the source images:

- **Square**, ideally 800–1200px. They are displayed at roughly 290px, so
  anything smaller than ~600px will look soft.
- **Dark code on a white background.** Do not supply an inverted (light-on-dark)
  code — many scanners, WeChat's included, will not read it. The tile is white
  in dark mode for the same reason.
- PNG beats JPEG here: JPEG artefacts around the module edges cost scans.
- Crop tight but leave the code's own quiet zone intact if the export has one;
  the tile adds its own padding either way.
