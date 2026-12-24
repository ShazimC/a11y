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

## Part 2: Rebuild the sowing guide

The sowing guide is a grid of `div`s. Rebuild it so that someone who lands on "4 cm" can find out that it is the **indoor** **depth** for a **climbing bean**.

- Use no ARIA.
- Keep both header rows.
- Style it however you like. The `data-table` class is there to reuse.

## Part 3: Questions

Answer in your own words under each one. Some of these test claims in your notes that need correcting, so check the sources and update your notes where they're wrong.

1. Which POUR principle does each report in Part 1 mainly fall under? Pick any three and explain why.

   > 

2. Your notes say a layout table can be hidden with `role="presentation"` **or** `aria-hidden="true"`. What would a screen reader user get from the featured seeds table in each case?

   > 

3. Your notes say a `<summary>` isn't interactive. Try one using only the keyboard. What is it, and what is lost when you add `role="button"`?

   > 

4. Three elements have `tabindex="1"`, `tabindex="5"` and `tabindex="0"`. What order does Tab reach them in, and why is that a problem on a real page?

   > 

5. When does a `<section>` become a landmark? Should every block on this page be one?

   > 

6. The leaf in the header has `alt=""`, and the featured seed images have no `alt` at all. Why aren't these the same?

   > 

## Check your work

- Unplug your mouse and reserve a sunflower, then undo it.
- Inspect the accessibility tree in your browser's dev tools. Check the name, role and state of each control.
- Turn on VoiceOver with Cmd+F5, open the rotor with Ctrl+Option+U, and browse by headings, landmarks and links.

When you're done, ask Copilot to review your changes and answers.
