# Checks by hand

For big changes, and before the first publish. The tests cover what a program can see. This list is
what a person has to see.

Go through it on each of: `/`, `/en/`, `/aporrito/`, `/en/privacy/`, a wrong address, `/campaign-checks/`.

1. **Keyboard only.** Tab from the top. The first stop is "skip to content", and it works. Every link
   and button can be reached, in the order the eye reads them. The focus ring is always visible.
   Nothing traps the focus.
2. **Change of page.** After a link, the tab title names the new page. With a screen reader on, the
   heading of the new page is read.
3. **VoiceOver** (Cmd+F5), in Safari. Greek pages are read with a Greek voice, English pages with an
   English one, and English words inside Greek text in English. The example table is read with its
   column names. TRUE and FALSE are read as words.
4. **Phone width, 360px.** No sideways scroll, except inside the example table. The language pills and
   the button are easy to hit.
5. **Zoom at 200% and 400%.** Everything is still readable and nothing is cut. At 400% there is no
   sideways scroll, except inside the table.
6. **Motion off** (System Settings, Accessibility, Display, Reduce motion). The example table appears
   without moving.
7. **The tool.** Load the made-up report, type a number, download the Excel, refresh: the work is still
   there. "Ξεκίνα από την αρχή" clears it.
8. **A page left open over a publish.** Click a link on it: the site loads afresh and lands on the page
   asked for.

Seen so far, in Chrome only, by a script rather than a person: the tab titles, the focus after a change
of page, the skip link, the security policy with no violation, the Excel download, the keyboard order of
the landing, and point 8 with an imitated publish. Never seen: VoiceOver, Safari, Firefox, a phone's width, zoom.
