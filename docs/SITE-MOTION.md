# Shared website motion

`SiteMotion` in the shared app shell progressively enhances public pages. It returns no markup and never hides content in the server-rendered page. Studio and admin routes are excluded.

- Headings and established content-card classes reveal once as they enter view: 14px upward movement over 560ms, with at most 135ms of stagger for neighbouring cards.
- Linked cards lift by 3px; recognised action buttons lift by 2px on mouse hover. The CSS `translate` property preserves existing component transforms.
- Navigation panels open with a 180ms fade and 5px movement.
- Existing horizontal rails, showcases and marquees keep their own motion. Forms, live announcements, hidden panels and dialogs do not receive reveal animations. Keyboard focus or pointer interaction immediately cancels an active reveal on the relevant element.
- Reduced-motion users receive no new reveal animation. Changing the preference cancels active reveals. Shared CSS disables smooth scrolling and shortens existing transitions and animations.
- New cards added by resource filters or Load More are picked up by a child-list observer; scrolling and pointer movement do not rescan the page. Animation observers and event listeners are cleaned up on route changes.

The controller recognises local CSS-module card/action names used by the shared templates. For a new component, `data-motion="card"` or `data-motion="reveal"` provides an explicit opt-in, and `data-motion="none"` excludes a subtree. Keep reveal targets away from sticky sidebars and large long-form containers. No animation dependency is required.
