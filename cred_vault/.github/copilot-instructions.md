---
description: AI rules derived by SpecStory from the project AI interaction history
globs: *
---

## HEADERS

## PROJECT DESCRIPTION & GOALS

## TECH STACK
*   Live Server extension by Ritwick Dey (`ritwickdey.liveserver`)

## PROJECT DOCUMENTATION & CONTEXT SYSTEM

## CODING STANDARDS
*   Avoid inline styles in HTML. This is a best practice.

## WORKFLOW & RELEASE RULES
*   To preview HTML changes in the browser:
    1.  Save the HTML file (Ctrl+S).
    2.  Refresh the browser (F5 or Ctrl+R).
*   When using Edge: Save the file (Ctrl+S), switch to Edge, and refresh (F5 or Ctrl+R).
*   If Live Server is not cooperating, open the HTML file directly with Edge.

## DEBUGGING
*   If the Live Server extension is not working:
    1.  Try opening the Command Palette (Ctrl+Shift+P) and typing "Live Server: Open with Live Server".
    2.  Right-click on the HTML file in the Explorer panel and look for "Open with Live Server" in the context menu. If it's not there, try refreshing VS Code.
    3.  Check the bottom status bar of VS Code for a "Go Live" button.
    4.  Restart VS Code.
*   If changes are not showing in the browser, try a hard refresh:
    *   Windows: Ctrl+F5 or Ctrl+Shift+R
    *   Mac: Cmd+Shift+R
*   If Live Server is still not starting:
    1.  Right-click directly on the HTML file in the file explorer (left panel).
    2.  Look for "Open with Live Server" in the context menu.
    3.  If you don't see that option:
        *   Press Ctrl+Shift+P.
        *   Type "Live Server: Open".
        *   Select "Live Server: Open with Live Server".
    4.  Check the bottom status bar - look for a "Go Live" button at the bottom right.
*   If Live Server continues to fail, try opening the HTML file directly with Edge.
*   If facing CSS `backdrop-filter` property errors (not supported by Safari): These are CSS compatibility warnings, not Live Server blockers.
*   If seeing "CSS inline styles should not be used, move styles to an external stylesheet" warnings: This is a linting warning and won't prevent Live Server from working.
*   If Live Server reports "Port 5500 is already in use": Close other instances or change the port.
*   If Live Server reports "Cannot find file": Make sure you're right-clicking on the HTML file.
*   If changes to button displays are not showing, try these steps in order:
    1.  Hard Refresh (most common solution):
        *   Windows/Linux: Press `Ctrl + F5` or `Ctrl + Shift + R`
        *   Mac: Press `Cmd + Shift + R`

    2.  Clear Browser Cache:
        *   Press `F12` to open Developer Tools
        *   Right-click the refresh button and select "Empty Cache and Hard Reload"

    3.  Force Live Server to restart:
        *   In VS Code, stop Live Server (click "Port: 5500" in the status bar)
        *   Wait a few seconds
        *   Right-click on the HTML file and select "Open with Live Server" again

    4.  Open in a different browser:
        *   Try opening the file in Edge, Chrome, or Firefox to see if the changes appear

    5.  Check the file directly:
        *   Try opening the HTML file directly by double-clicking it in File Explorer (without Live Server)

## STYLE GUIDES
*   Avoid inline styles in HTML. This is a best practice.
*   The color palette should be consistently represented across all elements of the presentation. All blue text *must* match the blue that is the background from behind the app. All blue text *must* use the color `#64b5f6`.
*   Modal popups should have a modern, futuristic appearance. The modals should have a radial gradient backdrop with enhanced blur effect, an animated glowing green border that pulses subtly, smooth animations (sliding in from bottom to top), green color palette, enhanced typography (headers with gradient text and glowing underlines), a modern close button (circular design with hover effects and glow), sophisticated gradient backgrounds with subtle borders, and multiple layered shadows.
*   The hero title (CRED-VAULT) and tagline should use the Satoshi font in bold.
*   Slide titles (`<h2>` elements) should be justified to the center and given a blue glow.
*   Problem cards on slide 2 should have a red glow effect and no X emojis.
*   Slide 3 buttons should use single-size font, without the number and subtext style.
*   When space permits, spell out acronyms like "MRR" (Monthly Recurring Revenue) instead of abbreviating them.
*   The size of all the section headings must be a standard 2rem size. The section headings are:
    *   Platform Growth Signals (Slide 3)
    *   Revenue Projections (Slide 6)
    *   Year 1 Marketing Budget: $400K (Slide 7)
    *   Brand Positioning (Slide 8)
    *   Customer Acquisition (Slide 7)
    *   5-Year Financial Model (Slide 8)
    *   Development Timeline (Slide 9)
    *   Team Requirements (Slide 9)
    *   Projected ROI (Slide 10)
*   When any of the buttons get clicked, the button should raise and the shadow should brighten and the button should become more transparent.
*   Buttons should raise up, brighten the shadow, and become more transparent when clicked.
    *   Stat Cards & Market Visuals should `translateY(-5px)` - lift 5px higher and `scale(1.02)` - grow 2%
    *   Feature Items should `translateY(-3px)` - lift 3px higher and `scale(1.01)` - grow 1%
    *   Bright Inner Glow should be `0 0 25px rgba(100, 181, 246, 0.6)`
    *   Elevated Drop Shadow should be `0 10px 30px rgba(100, 181, 246, 0.3)`
    *   Opacity should be `0.7` (30% more transparent)
*   For text, use the blue color that is the background from behind the app. The correct blue color is #64b5f6.
*   The green color of the green phone card is the standard green.
*   Mobile First is Today's Standard should be the headline on the next page.
*   Ensure that the same level of Shadow Glow intensity is applied to all problem cards.
*   The red CLI screen card is exactly 442 pixels tall from the top edge of the black screen to the bottom edge of the black screen.

## SECURITY GUIDELINES

## GLOSSARY
*   When space permits, spell out acronyms like "MRR" (Monthly Recurring Revenue) instead of abbreviating them.