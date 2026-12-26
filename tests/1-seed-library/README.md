# Test 1: Fern Street Seed Library

Covers notes 1 to 3: POUR, ARIA and HTML, and content structure.

The page looks fine and works with a mouse. Your job is to make it work for everyone else.

Open `index.html` in a browser. Edit `index.html` and `script.js`. You shouldn't need to touch `styles.css` until Part 2, and the page should look roughly the same when you finish.

## Part 1: Fix the reports

These came from visitors. Each describes a symptom, and some have more than one cause. Not everything on the page is broken, so be ready to defend what you leave alone.

1. **Screen reader user:** "I can't jump to the main content or the menu, and the heading list makes no sense."
2. **Keyboard user:** "Tab lands on the Reserve buttons first, in a strange order. When I get to one, I can't press it."
3. **Screen reader user:** "I can't tell which seed each Reserve button is for, whether my reservation worked, or that there's a limit."
4. **Screen reader user:** "Tab took me to a link that my screen reader said nothing useful about. My friend says there's a notice there."
5. **Voice control user:** "I don't know what to call half the links and controls on this page."
6. **Screen reader user:** "The borrowing instructions read as one long run of paragraphs. One of the two questions below them doesn't sound like the other."
7. **Screen reader user:** "Featured seeds is announced as a table, but it isn't data. The catalogue is data, but I only hear loose values."

- [x] Let users jump to the main content.
- [x] Let users jump to the menu.
- [x] Fix the page's heading list.
- [x] Fix the Tab order of the Reserve buttons.
- [x] Make the Reserve buttons work with the keyboard.
- [x] Make each Reserve button say which seed it's for.
- [x] Announce whether a reservation worked.
- [x] Make the reservation limit known to screen reader users.
- [x] Give the unhelpful donate link a useful name.
- [x] Make the notice findable by screen reader users.
- [x] Give every link and control a name that voice users can see and say.
- [x] Structure the borrowing instructions so they aren't one run of paragraphs.
- [x] Make the two questions below the instructions announce the same way.
- [x] Stop the featured seeds being announced as a table.
- [x] Make the catalogue announce as a data table.

## Part 2: Rebuild the sowing guide

The sowing guide is a grid of `div`s.

- [x] Rebuild it in semantic HTML, without ARIA.
- [x] Keep both header rows.
- [x] Make sure someone who lands on "4 cm" can tell it's the **indoor** **depth** for a **climbing bean**.
- [x] Style it however you like. The `data-table` class is there to reuse.
- [x] Check the page still looks roughly the same.

## Part 3: Questions

Answer in your own words under each one.

- [x] Check the sources for the claims about your notes in questions 2 and 3.
- [x] Correct your notes where they're wrong.

1. Which POUR principle does each report in Part 1 mainly fall under? Pick any three and explain why.

   > 1 has two parts which fall under two different categories: Can't jump to the main content or menu falls under operability, the user isn't able to **do** what they need to do. Heading list not making sense falls under percievability, the headings were using divs which means they weren't even showing up to the user as headings. I.e they were not able to percieve the headings as headings.
   
   > 2 also falls under operability. Tab landing on reserve buttons is impeding their normally expected keyboard operability.

   > 3 falls under robustness. The reserved state of the button after pressing it never updates so the accessibilty tree isn't right in that case.

2. Your notes say a layout table can be hidden with `role="presentation"` **or** `aria-hidden="true"`. What would a screen reader user get from the featured seeds table in each case?

   > role presentation would tell a screen reader that this isn't a table and allow the reading of the table's content as if it wasn't inside a table. aria-hidden would tell the screen reader the whole container and everything in it is hidden.

3. Your notes say a `<summary>` isn't interactive. Try one using only the keyboard. What is it, and what is lost when you add `role="button"`?

   > Summary inside the accessibility tree gets announced as a collapse/expandable button. So when you assign a role of a button, it announces it as a plain button and the user no longer knows its collapse-able/expandable.

4. Three elements have `tabindex="1"`, `tabindex="5"` and `tabindex="0"`. What order does Tab reach them in, and why is that a problem on a real page?

   > 5 first, then 1 and then 0. In a real page, such indeces would end up having the user jump around unexpectedly to these indexed elements rather than proceed sequentially. ❌

   > 1, then 5, then 0. Positive values go first in ascending order, then all 0s in source order. (What about negative ones?). 

5. When does a `<section>` become a landmark? Should every block on this page be one?

   > A section element is only a landmark when it has an accessible name. A section without a name is just a generic container like a div. There are major areas to this page like how to borrow, catalogue, sowing guide. So making those sections section elements makes sense to me as long as they're tied to their respective headings. I've done so, let me know if I'm wrong.

6. The leaf in the header has `alt=""`, and the featured seed images have no `alt` at all. What does each of these do and are they the right usage for the cases?

   > alt="" specifies to the accessibility tree that this image is decorative and the user doesn't need to know about it, skip it. No alt at all means the author has not specified anything about this image, so accessibility picks the closest meaning, often by picking the file name (image.svg). In our cases, alt="" is specified on a logo image that already is next to a heading tieing to its meaning/reference and it can be skipped, therefore this is the right usage in this case. No alt attributes on the other images is a dealbreaker because the fallback to the src file names is insufficient in many cases, it's far superiror and WCAG compliant to always have an alt attribute in this case to ensure the meaning of the image is exposed to ATs as intended.

## Check your work

- [ ] Unplug your mouse and reserve a sunflower.
- [ ] Undo the reservation, still without the mouse.
- [ ] In your browser's dev tools, check the name, role and state of each control in the accessibility tree.
- [ ] Turn on a screen reader: VoiceOver with Cmd+F5 (Mac) or Narrator with Win+Ctrl+Enter (Windows).
- [ ] Browse by headings: VoiceOver rotor (Ctrl+Option+U) or Narrator+F6.
- [ ] Browse by landmarks: VoiceOver rotor or Narrator+F5.
- [ ] Browse by links: VoiceOver rotor or Narrator+F7.
- [ ] Ask Copilot to review your changes and answers.