<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public informational pages use distinct TanStack routes and the shared SiteHeader/SiteFooter so brand and contact details remain consistent.
- Homepage content order is About, Spaces, then Workshops so the page follows the shared navigation sequence.
- The Spaces section keeps one persistent 360° viewer inside a sticky scroll track; dynamically imported GSAP/ScrollTrigger rotates its camera through a full turn, with descriptions selected by circular distance to approved door coordinates. Exploration requires explicit entry; reduced-motion users see entry immediately. Exit returns to the page, and wheel zoom remains disabled. Viewer and animation libraries load in useEffect to keep SSR browser-safe.
- Tour navigation uses the existing uploaded panoramas, with glass door markers and information panels; missing panoramas remain information-only rather than routing to incorrect images.
- Tour marker positions are measured as normalized full-photo coordinates in a browser-safe module, then converted to spherical positions so labels remain anchored to visible features at any viewport size.
