# Project conventions

- Keep intelligence illustration URLs and accessible descriptions in the shared content module, keyed by intelligence number, so cards retain stable subject-to-image associations.
- Keep website showcase metadata and ceremony media in the shared content module; render them in focused site components so the home page retains a consistent content source.
- Use locally uploaded website screenshots rather than live iframes; previews must stay reliable and visiting a child's website must be an explicit external-link action.
- Convert uploaded HDR videos to H.264/AAC SDR MP4 with fast-start metadata before serving; this keeps playback and colors consistent across browsers.
- Use one page-root IntersectionObserver for entrance reveals; show content without JavaScript and bypass motion for reduced-motion users to preserve access and performance.
- Keep silent ceremony previews separate from explicitly opened, sound-enabled video playback; pause offscreen/background previews and avoid autoplay when reduced motion or data saving is enabled.
- Submit programme registration requests through a public, validated edge function to a service-only table; guardian contact stays private and registration does not require an account or grant application privileges.
- Keep the registration validation schema in the function's directory and reuse it in the form and tests so both runtimes enforce the same input rules.
- Enforce contact-number validation on inserts and contact-field updates with a database trigger; this preserves legacy submissions during unrelated follow-up updates.