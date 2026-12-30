# Quiz: The Document

Answer from memory, writing under each **Answer**. Questions build from recall to applied judgement.

## 1. Page titles

A user has these three tabs open on a store's site:

```html
<title>Fern & Field | Online Store | Shopping Cart</title>
<title>Fern & Field | Online Store | Checkout</title>
<title>Fern & Field | Online Store | Order History</title>
```

Rewrite the titles, then explain who benefits and how.

**Answer:**
```html
<title>Shopping Cart | Online Store | Fern & Field</title>
<title>Checkout | Online Store | Fern & Field</title>
<title>Order History | Online Store | Fern & Field</title>
```

Keywords that are more specific to the specific content of the page are first in order. Screen readers will hear the unique part first and people with many tabs or cognitive disabilities will be able to tell the tabs apart more quickly.

## 2. Wrong language

A French article is published with `<html lang="en">`. A screen reader user whose default language is French opens it.

a. What are they likely to hear?
b. Would removing `lang` entirely improve things for this user? Is that an acceptable fix? Why?

**Answer:**

a. If the article element container itself is not specified to be fr, the lang="en" on the html tag will take priority and the article will be read in english pronounciation.

b. No because we don't know if the content of the website outside the article is in french and there may be content of different langauges across it that may need their own specification. It wouldn't be accessible for all potential users coming to the site. The acceptable fix is to specify the article container to be lang="fr".


## 3. Language switches

Add `lang` where it is needed, and only where it is needed. Justify anything you leave unmarked.

```html
<html>
  <body>
    <p>We met at a café in Berlin, where the waiter said,
      "Schön, dass Sie da sind!" and handed us a menu.</p>
    <a href="/es/">Español</a>
  </body>
</html>
```

**Answer:**


```html
<html lang="en">
  <body>
    <p>We met at a café in Berlin, where the waiter said,
      <span lang="de">"Schön, dass Sie da sind!"</span> and handed us a menu.</p>
    <a href="/es/" lang="es">Español</a>
  </body>
</html>
```

## 4. Fix the iframe

Find every accessibility problem, then write a corrected version (include any CSS you need).

```html
<iframe src="https://maps.example.com/embed?store=12"
  width="900" height="200" scrolling="no">
  <title>Map</title>
</iframe>
```

**Answer:**
- Constrained dimensions on an iframe container may dismorph content expected to be displayed.
- scrolling set to no instead of yes or auto is not good for visually impaired users as it will prevent them from scrolling the map.
- title element is supposed to be an attribute on the iframe element not a child element.

Corrected version:
```html
<iframe src="https://maps.example.com/embed?store=12"
  title="Store Map" class="map">
</iframe>
```

```css
.map { width: 100%; height: 60vh; min-height: 20rem; }
```

## 5. True or false?

Correct each false statement.

a. `lang="es"` on a paragraph makes a screen reader translate it into Spanish.
b. `<html lang="en,fr">` is the right way to mark up a bilingual page.
c. If a page has two iframes, a video and a payment form, giving both `title="Embedded content"` is sufficient.

**Answer:**

a. Incorrect, it simply lets AT know that this paragraph is written in the spanish language.

b. Incorrect, lang on html element sets the primary/default language of the document. For multilingual specification, set the primary single language here and use the specific language ISO code on the container or whereever we're using the specific language.

c. Incorrect, both titles need to be specific to the content their iframe is displaying. For example the video's title attribute should ideally be the title of the video and the payment form's title should be something like "Stripe Checkout - Pro Plan".