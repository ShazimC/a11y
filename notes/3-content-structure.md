# Content structure

Structuring your HTML content by itself serves immensely to making it more digitally accessible. Specifically, using semantic HTML as intended will give critical context to people using AT to understand and navigate it with ease.

## Landmarks

These are semantic HTML elements that organize structural context into your page.

HTML landmark elements:

- header
- aside
- footer
- nav
- main
- form
- section

Each of these also have their counterpart ARIA landmark roles that can be used instead when needed. Though again, it's always recommended to default to the landmark elements themselves.

ARIA landmark roles:

- header -> banner
- aside -> complimentary
- footer -> contentinfo
- nav -> navigation
- main -> main
- form -> form
- section -> region

Don't:

```html
<div>
  <div>...</div>
</div>

<div>
  <p>
    Stamp collecting, also known as philately, is the study of postage stamps, stamped envelopes,
    postmarks, postcards, and other materials relating to postal delivery.
  </p>
</div>

<div>
  <p>© 2022 - Stamps R Awesome</p>
</div>
```

Why? - No semantic HTML usage and no ARIA landmark role usage to identify structure and purpose of each piece of the content.

Do:

```html
<header>
  <nav>...</nav>
</header>
<main>
  <section aria-label="Introduction to stamp collecting">
    <p>
      Stamp collecting, also known as philately, is the study of postage stamps, stamped envelopes,
      postmarks, postcards, and other materials relating to postal delivery.
    </p>
  </section>
</main>
<footer>
  <p>© 2022 - Stamps R Awesome</p>
</footer>
```

Why? - Semantic landmark HTML elements and ARIA are used where appropriate to identify the purpose of the element as well as the structure of the content that the user can follow more easily.

## Headings

- When implemented correctly, HTML heading levels form a succinct outline of the overall page content.
- There are 6 heading levels. Each should be used in order for the page's highest and most important information down to its lowest and least important/micro-level information.
- Order of usage is important! Don't use h1 outside and then randomly skip h2 and use h3 inside, this is a common and bad practice.
- Heading level order is especially important to AT users as this is one of their primary ways to navigate through content.

Tip - Decoupling CSS styles from headings is helpful. It allows flexibility in adhering to their ordered semantic usage everywhere possible while not compromising on their needed contextual design.

```html
<header class="center">
  <h1 class="serif lead size-xl">Stamp collecting</h1>
</header>

<main>
  <section aria-label="Introduction to stamp collecting">
    <h2 class="size-l serif">What is stamp collecting?</h2>
    <p>
      Stamp collecting, also known as philately, is the study of postage stamps, stamped envelopes,
      postmarks, postcards, and other materials relating to postal delivery.
    </p>
  </section>

  <section aria-label="Start a stamp collection">
    <h2 class="sansserif radial size-l">How do I start a stamp collection?</h2>
    <h3 class="serif size-m">Required equiment</h3>
    <p>...</p>

    <h3 class="serif size-m">How to acquire stamps</h3>
    <p>...</p>

    <h3 class="serif radial size-s">Organizations you can join</h3>
    <p>...</p>
  </section>
</main>
```

For example, in a landing page, h1s may need to get styled uniquely (Cursive, extremely large, animated maybe) to adhere to a more marketable design. Whereas in an app dashboard, you'll need the h1s to be styled in a more generic/less attention grabby way (Sans font, smaller size, not animated).

Don't:

```html
<div>
  <h3>Stamps</h3>
  <p>
    Stamp collecting, also known as philately, is the study of postage stamps, stamped envelopes,
    postmarks, postcards, and other materials relating to postal delivery.
  </p>
</div>

<div>
  <h3>How do I start a stamp collection?</h3>
  <h2>Equipment you will need</h2>
  <h4>...</h4>
  <h2>How to acquire stamps</h2>
  <h4>...</h4>
  <h2>Organizations you can join</h2>
  <h4>...</h4>
</div>
```

Why? - Using headings randomly, out of order.

Do:

```html
<header>
  <h1>Stamp collecting</h1>
</header>
<main>
  <section aria-label="Introduction to stamp collecting">
    <h2>What is stamp collecting?</h2>
    <p>
      Stamp collecting, also known as philately, is the study of postage stamps, stamped envelopes,
      postmarks, postcards, and other materials relating to postal delivery.
    </p>
  </section>

  <section aria-label="Start a stamp collection">
    <h2>How do I start a stamp collection?</h2>
    <h3>Required equiment</h3>
    <p>...</p>

    <h3>How to acquire stamps</h3>
    <p>...</p>

    <h3>Organizations you can join</h3>
    <p>...</p>
  </section>
</main>
```

Why? - Uses headings in order, lowest number for highest priority/importance and higher number the deeper you go into the nested/detailed content.

## Lists

HTML lists are a way to semantically group items similar to one another to give the group a collective meaning to be conveyed to the user. E.g grocery list, to-do list, computer parts etc.

3 types of HTML lists:

- ordered list `<ol>`
- unordered list `<ul>`
- description list `<dl>`

List items:

- `<li>` - list item: used to represent an item in ol or ul.
- `<dt>` - description term: used to represent a term in dl.
- `<dd>` - description definition: used to represent a term's definition/meaning/purpose in dl.

Don't vs Do:

```html
<!-- Don't -->
<div>
  <p>How do I start a stamp collection?</p>
  <p>Equipment you will need</p>
  <div>
    <p>Small tongs with rounded tips</p>
    <p>Stamp hinges</p>
    <p>Stockbook or albumn</p>
    <p>Magnifying glass</p>
    <p>Stamps</p>
  </div>
</div>

<!-- DO -->
<div>
  <h1>How do I start a stamp collection?</h1>
  <h2>Equipment you will need</h2>
  <ol>
    <li>Small tongs with rounded tips</li>
    <li>Stamp hinges</li>
    <li>Stockbook or albumn</li>
    <li>Magnifying glass</li>
    <li>Stamps</li>
  </ol>
</div>
```

```html
<!-- ol/ul + li usage -->
<h3>Computer parts:</h3>
<ol>
  <li>motherboard</li>
  <li>RAM</li>
  <li>CPU</li>
</ol>

<!-- Description list usage -->
<dl>
  <dt>Hinge</dt>
  <dd>A small folded paper used to mount stamps.</dd>
  <dt>Mint</dt>
  <dd>A stamp in original, unused condition.</dd>
</dl>

<dl>
  <dt>Country</dt>
  <dd>United States</dd>
  <dt>Year</dt>
  <dd>1947</dd>
  <dt>Condition</dt>
  <dd>Fair</dd>
</dl>
```

## Tables

Generally used for organizing data or page layout in a tabular format. Tables have their own semantic html elements that should be used for creating tables or structuring info on a page in a tabular format.

### Layout

Layout tables are tables made with table semantic HTML `<table>`, `<caption>`, `<th>`, `<tr>` etc used primarily to organize the page content itself rather than present tabular data. Today, you'll find this less as we've moved towards using a mix of divs and landmarks for this use but in some cases like emails, newsletters, ads they still get used sometimes.

Layout tables are organizational only, so their table semantics should be hidden with `role=presentation`:
(Don't use aria-hidden, that would hide the content as well)

```html
<!-- Dont -->
<table>
  <caption>
    My stamp collection
  </caption>
  <tr>
    <th>[Stamp Image 1]</th>
    <th>[Stamp Image 2]</th>
    <th>[Stamp Image 3]</th>
  </tr>
</table>

<!-- Do -->
<table role="presentation">
  <tr>
    <td>[Stamp Image 1]</td>
    <td>[Stamp Image 2]</td>
    <td>[Stamp Image 3]</td>
  </tr>
</table>
```

Ideally, if the information doesn't need to get presented in a table format, we should use landmarks, semantic HTML, flexbox, or grid instead.

### Data

Data tables are tables made with table semantic HTML used primarily to present tabular data.

Unlike layout tables, these tables and their elements **must** be exposed to AT users.

Most tables can suffice with semantic th, tr, and td element usage but more complex ones may require rowgroup, colgroup, caption, and scope to convey meaning and relationships.

```html
<!-- Don't -->
<table>
  <tr>
    <td>Animal</td>
    <td>Year</td>
    <td>Condition</td>
  </tr>
  <tr>
    <td>Bird</td>
    <td>1947</td>
    <td>Fair</td>
  </tr>
  <tr>
    <td>Lion</td>
    <td>1982</td>
    <td>Good</td>
  </tr>
  <tr>
    <td>Horse</td>
    <td>1978</td>
    <td>Mint</td>
  </tr>
</table>

<!-- Do -->
<table>
  <caption>
    My stamp collection
  </caption>
  <tr>
    <th>Animal</th>
    <th>Year</th>
    <th>Condition</th>
  </tr>
  <tr>
    <td>Bird</td>
    <td>1947</td>
    <td>Fair</td>
  </tr>
  <tr>
    <td>Lion</td>
    <td>1982</td>
    <td>Good</td>
  </tr>
  <tr>
    <td>Horse</td>
    <td>1978</td>
    <td>Mint</td>
  </tr>
</table>
Why? - Uses caption to describe the overall table and Th for column headings to describe each
column.
```
