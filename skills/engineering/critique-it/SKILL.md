---
name: critique-it
description: Judge a user interface from the screen, the way the person using it meets it,
  before the user is asked to look at it.
  Use whenever a new or changed screen, page, or prototype is about to be shown or delivered,
  and when asked to critique an interface or say why it does not work.
  Not for reviewing code.
---

# Critique It

Find what the user would object to before they have to.
The critic reports and changes nothing; the builder acts on it.

If you built it, hand the critique to a fresh agent.
Tell it where the interface is, who uses it for what, and where the project keeps its interface rules
and the user's earlier feedback, but not why you built it this way.

## Look

- Read the earlier feedback first; it weighs more than any rule here, praise as much as criticism.
  A point the user raised before and that is there again always has to be fixed.
- Do the main job in the running interface from beginning to end.
  Look at screenshots of every state: first visit, empty, usual, very full, every dialog and side panel,
  and what follows each action.
  Watch transitions in a recording or a quick series of frames; a single screenshot does not show them.
  List what you did not see.

## The whole before the parts

From the first screenshot of each page alone, write down what it is for, what a person does first,
and what they would remember tomorrow.

Then try to do that first thing.
A page can look impressive at first glance and still leave a person lost once they want to use it; use decides.

When a page has no clear focus, when everything on it is equally loud, when it reads like a report
or follows the template of the pages beside it, or when any other product could ship it,
the verdict is a new direction.
Say what a different approach has to achieve, and leave the small findings out: corrections do not rescue a weak page.

## What to look for

- **One page, one focus.** The page does one thing really well, and a person sees at once what it tells them
  and what to do here.
  Name that one thing, then go through everything else on the page:
  what does not serve it distracts from it and belongs on another page, one level deeper, or nowhere.
  Only a page made for exploring may show much at once, and even there one way in stands out.
- **The path is the user's.** Walk through the app the way someone with a job to do would.
  Each page leads on to the next step they would want, and they always know where they are and how to get back.
- **One thing leads.** Read the main button's label without the text around it:
  would someone who does not know the page press it first and know what happens?
  A strong colour alone does not lead.
- **See instead of read.** More than two sentences before a person can act are a finding, however well written.
  Say which picture, comparison, or sequence would replace them.
- **It explains itself.** Say what each label, symbol, colour, and number means and what a click will do.
  Where you have to guess, so will they.
- **Questions are answered in place.** What a person needs for this page's one job is visible where they decide.
  Everything beyond that is clutter, however useful it is elsewhere.
- **States look different.** Done, current, planned, and uncertain can be told apart, and what needs action stands out.
  Nothing claims what the system cannot know.
- **Actions stay put.** Work through several items in a row: the next button is where the last one was.
- **The same thing looks the same.** One task has one place, one name, and one form across all pages.
- **As striking as its job.** Where people work, browse, or fill something in, the page is calm:
  scenery, gradients, and decorative frames are a finding there, however well made.
  Where a page shows a journey or a result, one strong picture may carry it.
  Colour guides everywhere: a page without any is as much a finding as one full of it.
- **Motion is smooth.** What opens, changes, or moves does so in a soft transition that shows where it came from
  and gives the page a little playfulness.
  A hard jump is a finding, and so is motion that makes a person wait or pulls the eye off the focus.
- **Nothing is an afterthought.** Dialogs, side panels, and empty and full states get the care of the main page.
  What looks clickable is, and what matters can be opened.
- **The layout holds.** Empty space is welcome and never a reason to add something,
  but a gap beside a crowded area is a finding.
  Nothing is cut off, overlapping, or misaligned, and a page that continues below the fold shows it.

## Report

Give each page one verdict: **Show it**, **Fix first**, or **New direction**.
List the findings heaviest first: where it is, what the person experiences, and what would be better.
Prefer taking something away to adding something.
Then name what works and has to survive the rework.

After the fixes, one more fresh critic looks once.
If the page is still not ready, stop correcting it and show the user what is there with your honest verdict,
or offer other directions with the `prototype-it` skill.
