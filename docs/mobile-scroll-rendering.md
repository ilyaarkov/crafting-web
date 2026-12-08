# Mobile homepage rendering

## Diagnosis

On iPhone, fast scrolling could leave black regions for several seconds while
the header remained visible. The issue could reappear after returning from the
article. Real-device inspection found that the missing text and cards remained
in the DOM, had visible computed styles, and were returned by hit testing. An
inspector snapshot could show content missing from the phone's display.

The failure depended on the homepage CSS: it reproduced with JavaScript
disabled, disappeared with author styles disabled, and did not return with
the simplified mobile CSS and JavaScript (including the galaxy) enabled.
That identifies the failed stage as WebKit painting or compositing, not data
loading or routing. It does not identify one offending CSS declaration or
prove GPU memory exhaustion. The original mix of section-level transforms and
persistent compositing hints, wide filtered surfaces, and viewport-dependent
layout made the page a poor fit for mobile. Treat each as a suspect, not as
an individually confirmed cause.

## Implementation

- `src/styles/HomeMobile.css` defines the mobile paint budget for the homepage.
  Content is visible without reveal state. Do not promote whole sections
  with `will-change`, reintroduce broad filters or restore root clipping on
  this route without a device check. The first screen uses `svh` so Safari's
  address bar does not resize the layout during scrolling.
- Decorative motion is an explicit exception, limited in area or tied to a
  gesture. The ticker and portrait animate only in view, state highlights
  transition on small elements, reviews use native horizontal scroll snap,
  and process progress updates a small SVG directly rather than re-rendering
  React on every scroll frame. Reduced-motion preferences are respected for
  these effects.
- The original live glass and the back-to-top control fit within that simpler
  page. Keep live backdrop sampling scoped to the header. The menu is an
  overlay with background scroll lock, so opening it does not shift content.
- The article route and its link are unchanged. A successful first tap was
  confirmed on the fixed build. This does not prove the old tap symptom had
  the same cause as the blank regions.

## Release and regression checks

Use the production build on a physical iPhone, not just a narrow Chromium
viewport. Check rapid scrolling down and up, the address bar expanding and
collapsing, the article opening on one tap, and scrolling again immediately
after browser Back. Confirm that the header tracks scroll direction, the menu
does not move the page, and its background will not scroll while open.
Chromium checks cover layout and navigation but cannot clear an iOS painting
regression. A headless WebGL trace can help find cost, but it cannot establish
the cause of black regions on an iPhone.
