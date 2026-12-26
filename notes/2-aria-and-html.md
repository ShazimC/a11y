# ARIA and HTML

## What is ARIA?

- Stands for Accessible Rich Internet Applications (ARIA).
- It's a set of attributes you can add to HTML elements to increase their accessibility.
- These attributes allow users more access through AT (Assistive Technology) like screen readers.
- These attributes are used to augment parts of the accessibility tree.

### 3 main features of ARIA

- **Roles** - what an element's role is or what it does on the page/app.

```html
<div role="button">Self-destruct</div>
```

- **Properties** - express characteristics or relationships.

```html
<div role="button" aria-describedby="more-info">Self-destruct</div>

<div id="more-info">This page will self destruct in 10 seconds.</div>
```

Div message with the id more-info describes the purpose/role/ensuing action of the self-destruct button. So the aria-describedby property expresses this relationship as "This button is described by the element with the id of "more-info".

- **States/Values** - define the current conditions or data values associated with the element.

```html
<div role="button" aria-describedby="more-info" aria-pressed="false">Self-destruct</div>

<div id="more-info">This page will self-destruct in 10 seconds.</div>
```

## What is the Accessibility Tree?

It's a tree created by the browser and based on the standard Document Object Model (DOM) tree. Like the DOM tree, the accessibility tree contains objects representing all the markup elements, attributes, and text nodes. It gets consumed by AT to convert useful information to the AT user.

## When should you use ARIA?

Wherever we don't need to use ARIA, we shouldn't use it. For example when there's a semantic HTML element available that conveys the needed information by default.

### Rule #1 - Don't use ARIA.

```html
<a role="button">Submit</a>
<!-- Don't -->
<button>Submit</button>
<!-- Do. Semantic HTML is always better, wherever possible. -->
```

WebAIM found that pages with ARIA present averaged 70% more detected errors than those without, primarily due to improper implementation.

### Rule #2 - Don't add unnecessary ARIA to HTML

Simply adding ARIA attributes to HTML is not always sufficient, in many cases you have to add additional code to make the interactive elements functional according to those ARIA descriptors.

```html
<h2 role="tab">Heading tab</h2>
<!-- Don't -->

<div role="tab">
  <h2>Heading tab</h2>
</div>
```

Do less work and have better performing code when you use HTML elements as intended. Each element was created for a purpose. When it's used for that purpose, most of the time that leads to more accessibility with less work.

### Rule #3 - Always support keyboard navigation.

- All active interactive ARIA controls must be keyboard accessible. You can add tabindex="0" to any element that needs a focus that doesn't normally recieve keyboard focus.
- Avoid using tab indexes with positive integers whenever possible to prevent potential keyboard focus order issues.

**What is tabindex?**

- An HTML attribute that may be used to modify whether an element can recieve keyboard focus via the TAB key or not. It's a TAB INDEX, i.e the index that identifies the order/sequence of the HTML element in the user's tabbing journey.
- Adding a tabindex=0 to an element that is not focusable by default just adds it to the tab sequence where it appropriately belongs.
- Increasing the tabindex beyond 0 will decrease its order in the tab sequence. I.e user will tab into it earlier.
- tabindex=-1 removes it from the sequence if it was in there.

```html
<span role="button" tabindex="1">Submit</span>
<!-- Don't add a positive int tabindex -->
<span role="button" tanindex="0">Submit</span>
<!-- Set the tabindex to 0 and also in this case using a real button element is better than assigning a role. -->
```

### Rule #4 - Don't hide focusable elements

Adding `role="presentation"` or `aria-hidden="true"` to elements that need to have focus will send a message to AT that these elements are hidden or for presentation only. AT will then skip these elements, leading to confusion or disruption for users attempting to interact with them.

```html
<div aria-hidden="true">
  <button>Submit</button>
</div>
<!-- This looks like an important submission button, so the aria-hidden is likely misapplied.-->
```

### Rule #5 - Use accessible names for interactive elements

The purpose of an interactive element needs to be conveyed to a user before they can understand how best to interact with it.

Accessible names can be based on the content of, or surrounded by, an element and expressed in forms such as:

- alternate text
- form field labels

In the following, the accessible name is "Red leather boots"

```html
<a href="shoes.html">Red leather boots</a>

<a href="shoes.html">
  <img src="shoes.png" alt="Red leather boots" />
</a>

<label for="shoes">Red leather boots</label>
<input type="checkbox" id="shoes" />
```

## ARIA in HTML

Using semantic HTML on its own is a best practice. However, in certain situations, ARIA is needed in addition. But with some rules:

- Don't override default HTML roles.
- Reduce redundancy
- Be aware of unintended side effects

```html
<a role="heading">Read more</a>
<!-- This role doesn't make sense here. It's not a heading. -->
<a aria-label="Read more about some awesome article title">Read more</a>
<!-- Better -->

<details>
  <summary role="button">more information</summary>
</details>
<!-- 
 Side effect of this is that role="button" overrides the summary element's built-in semantics. 

 By default, a summary element's announced as a "button, expanded/collapsed". The role would override
 that to just be a plain button which would not be the correct message. This would prevent screen
 readers from knowing that the summary can be opened and closed upon interaction.
-->

<details>
  <summary>more information</summary>
</details>
<!-- Leave as is. -->
```

## Concluding thoughts

ARIA is complex and should be used with caution and knowledge. A little bit of knowledge can be detrimental if used incorrectly. Given that, digital accessibility is not an all-or-nothing situation, it's a spectrum that allows for some gray areas like this. What's most important is that we learn, stay up to date, and implement the certain knowledge we do posess in the way that it's intended to produce beneficial results for all types of folks on the internet.
