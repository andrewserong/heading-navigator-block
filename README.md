# Heading Navigator Block

A simple WordPress block to generate a floating button UI on the site frontend that allows a user to navigate up and down a post via its headings.

![A screenshot of the block at the bottom of a post](screenshot-1.png)

## How to use it

At the moment, I haven't bundled any releases, so you'll need to build it yourself.

1. Check out the code
2. Run `npm install`
3. Run `npm run build`
4. Place the plugin (or symlink it) wherever you'd like to use it
5. Or, run `npm run plugin-zip` and upload the resulting zip to a site you'd like to use it on

Then, add the Heading Navigator Block at the bottom of a post (if you'd like it to show on only one post), or at the very top of a Footer template part, if you'd like it to show across an entire site. Save your template, then view the site frontend, and the block _should_ show whenever you scroll the page.

You can also style this block, either at the individual block level or within global styles of a block theme.

## Feedback, issues, etc

Feel free to log any issue you like here, but this is really intended as a little hobby plugin. If it takes your fancy, feel free to fork it, though!

## To-do

* [x] Try using the interactivity API for the logic
* [ ] Add justification controls so that it can be center, left, or right aligned
* [x] Double-check all the block supports are safely outputting their styles
* [x] Add some button-reset CSS and switch the icons to buttons
* [ ] Add settings to control how the floating UI is shown or hidden
