# Keyboard focus
People with and without disabilities may choose to navigate a digital product using only the keyboard. Some people like low-vision or blind users may use magnification or a screen reader software combined with the keyboard to navigate and interact.

Keyboard support for as many disabilities and difficult circumstances is critical. A large part of keyboard accessibility is centered around focus - the element on the screen actively receiving input from the keyboard.

## Focus order
The elements that a keyboard user can navigate to are called focusable elements. 

- **Focus order**, also called tab or navigation order, is the order in which elements receive focus. The default focus must be logical, intuitive, and match the visual and expected order of the page.

- Focus order generally starts at the top of the page, traveling from left to right and down the page. But there are also languages that are read right to left, so the primary language specified on the page may warrant a right to left order.

- A lot of HTML elements are naturally focusable such as links, checkboxes, and text inputs. These also include built-in tab order support and basic keyboard event handling.

## Tab index
The focus order begins with elements that have a positive tabindex attribute (if there are any) and moves from the smallest positive number to the largest (1,2,3).

- After reaching the largest positive tabindex, the focus order then switches to elements with a tabindex of 0 and goes through them according to their sequential order in the DOM.

- Any elements with a negative tabindex are removed from the natural focus order.