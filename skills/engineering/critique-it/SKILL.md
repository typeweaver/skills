---
name: critique-it
description: Judge a user interface from the screen.
  Use before showing the user a new or reworked page or prototype, and when asked what is wrong with one.
---

# Critique It

Find what the user would object to before they see it.
The critic reports and changes nothing; the builder acts on the report.

If you built it or had it built, hand the critique to a fresh agent.
Tell it where the interface is, who uses it and what for, and where the project keeps its interface rules
and the user's earlier feedback, but not why you built it this way.
If another agent started you as the critic, judge the interface yourself and start no critic of your own.

## Look

- Read the earlier feedback first, praise as well as criticism; it outweighs any rule here.
  Anything the user already raised that shows up again must be fixed.
- Do the main job in the running interface from start to finish.
  Look at screenshots of every state: first visit, empty, typical, very full, every dialog and side panel,
  and what follows each action.
  Watch transitions in a recording or a quick series of frames; a single screenshot does not show them.
  List what you did not see.
- For a small change to an existing page, look only at the change and the states it touches.

## The whole before the parts

Looking only at the first screenshot of each page, write down what the page is for, what a person would do first,
and what they would remember tomorrow.

Then try to do that first thing.
A page can look impressive at first glance and still leave people lost once they try to use it; using it is the test.

The verdict is a new direction when a page has no clear focus, when everything on it is equally loud,
when it reads like a report, when its layout is copied from the pages beside it instead of fitting its own job,
or when it could belong to any product.
Say what a different approach has to achieve and leave out the small findings: fixes do not rescue a weak page.

## What to look for

- **One page, one focus.** The page does one thing really well, and people see at once what it tells them
  and what to do here.
  Name that one thing, then go through everything else on the page:
  whatever does not serve it distracts from it and belongs on another page, one level deeper, or nowhere.
  Only a page made for exploring may show a lot at once, and even there one entry point stands out.
- **The path is the user's.** Walk through the app the way someone with a job to do would.
  Each page leads to the next step they would want, and they always know where they are and how to get back.
- **One thing leads.** Read the main button's label without the text around it:
  would someone new to the page press it first and know what will happen?
  A strong color alone is not enough.
- **Show, don't tell.** More than two sentences before a person can act is a finding, however well written.
  Say which picture, comparison, or sequence would replace them.
- **It explains itself.** Say what each label, icon, color, and number means and what a click will do.
  Where you have to guess, so will they.
- **Questions are answered in place.** What a person needs for this page's one job is visible where they decide.
  Everything beyond that is clutter, however useful it is elsewhere.
- **States look different.** Done, current, planned, and uncertain can be told apart, and what needs action stands out.
  Nothing claims what the system cannot know.
- **Actions stay put.** Work through several items in a row: the button for the next item is where the last one was.
- **The same thing looks the same.** One task has one place, one name, and one look across all pages.
- **Only as striking as the job needs.** Where people work, browse, or fill something in, the page is calm:
  background images, gradients, and decorative frames are a finding there, however well made.
  Where a page shows a journey or a result, one strong picture may carry it.
  Color guides the eye on every page: a page with none is as much a finding as one full of it.
- **Motion is smooth.** Whatever opens, changes, or moves does so in a soft transition that shows where it came from
  and makes the page a little playful.
  A hard jump is a finding, and so is motion that makes a person wait or pulls the eye away from the focus.
- **Nothing is an afterthought.** Dialogs, side panels, and empty and full states get the same care as the main page.
  What looks clickable is, and what a person would want to look into can be opened.
- **The layout holds.** Empty space is welcome and never a reason to add something,
  but a gap beside a crowded area is a finding.
  Nothing is cut off, overlapping, or misaligned, and a page that continues below the fold shows it.

## Report

Give each page one verdict: **Show it**, **Fix first**, or **New direction**.
List the findings, most serious first, and for each:
where it is, what the person experiences, and what would be better.
Prefer removing something to adding something.
Then name what works and must survive the rework.

After the fixes, have a fresh critic look once more, and only once.
If the page is still not ready, stop fixing it: show the user what is there with your honest verdict,
or offer other directions with the `prototype-it` skill.
