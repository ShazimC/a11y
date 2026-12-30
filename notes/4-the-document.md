# The Document
The HTML document, its specific elements that don't quite fit anywhere else.

## Page title
`<title>` defines the content of the page or screen user is about to experience. It gets placed in the `<head>` of the HTML document and shows up on the tab/window of the browser itself.

Recommended guidelines:
- Uniquely descriptive
- Accurate and specific to page content
- Concise

Bad:
```html
<title>The Food Channel | Outrageous Pumpkins | Season 3 </title>
```

Good:
```html
<title>Season 3 | Outrageous Pumpkins | The Food Channel</title>
```

Why? - keywords that are specific to the page's content are identified first to the user.

## Language
page language attribute `<html lang="en">..</html>` sets the default language for the entire page. When missing, AT will default to user's programmed language.

Note: It's recommended to use two-character ISO language codes for greater AT coverage, as many of them don't suport extended language codes.

Setting the lang attribute is important because if an AT is set to Spanish for example, and a user is visiting an english website without lang="en" set, AT would try to read the English text with Spanish accents and cadence. This would be frustrating.

Bad:
```html
<html>...</html>
```

Good:
```html
<html lang="en">...</html>
```

Bad:
```html
<html lang="en,ar,fr,pt">...</html>
```

Good:
<html lang="ar">...</html>

Why? - lang attribute supports setting only one primary language.

### Section language
You can specify the lang attribute for html elements as well. This is useful for langauge switched content.

Bad:
```html
<html lang="en">
  <body>...
    <div>
      <p>While traveling in Estonia this summer, I often asked,
        "Kas sa räägid inglise keelt?" when I met someone new.</p>
    </div>
  </body>
</html>
```

```html
<html lang="en">
  <body>...
    <div>
      <p>While traveling in Estonia this summer, I often asked,
        <span lang="et">"Kas sa räägid inglise keelt?"</span>
        when I met someone new.</p>
    </div>
  </body>
</html>
```

Why? - Let's AT adapt about a language switch in between content. 

Adaptation depends on the specific type of AT the user is using but for screen readers for example, the switch from English to Estonian for the span will change pronounciation of its content to be in Estonian.

## iFrames
`<iframe>` is used to host another HTML page or third party's content within the page.

Commonly used for:
- Advertisements
- Embedded videos
- Web analytics
- 3rd party interactives like maps, payments etc.

### Making iFrames accessible
There are a couple different aspects to consider:

1. Each iframe with distinct content should include a title attribute for the parent element.
   - This title supplies AT users with more information about the content.
2. It's good to set scrolling to "auto" or "yes" in the iframe settings.
   - This allows users with low vision to be able to scroll into content in the iframe that they may not have otherwise been able to detect.
3. Ideally, the iframe container would also be flexible in its height and width.

Bad:
```html
<iframe src="https://www.youtube.com/embed/3obixhGZ5ds"></iframe>
```

Good:
```html
<iframe title="Google Pixel - Lizzo in Real Tone"
  src="https://www.youtube.com/embed/3obixhGZ5ds"
  scrolling="auto">
</iframe>
```