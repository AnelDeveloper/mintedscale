# Share cards

`card.html` is the source of `public/og-bs.jpg` and `public/og-en.jpg`, the image chat
apps and social networks show when the link is pasted. Open it with `#bs` or `#en`.
`screen-teaser.jpg` and `screen-app.jpg` are stills from the two videos in `public/demo/`.

If the hero headline changes, change it here too: a JPEG cannot import a dictionary.

To regenerate, screenshot both at 1200x630 (online, so the font loads) and save as JPEG,
quality about 86. With Chrome on a Mac:

```sh
for l in bs en; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
    --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --virtual-time-budget=12000 \
    --screenshot="og-$l.png" "file://$PWD/card.html#$l"
  sips -s format jpeg -s formatOptions 86 "og-$l.png" --out "../../public/og-$l.jpg"
done
```

Then raise `seo.ogVersion` in `src/lib/config.ts`, or apps keep showing the old card.
