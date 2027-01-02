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
- Do the main job in the running interface from start to finish, then once more with the keyboard alone.
  Look at screenshots of every state: first visit, empty, typical, very full, loading, an error,
  every dialog and side panel, and what follows each action.
  Look at each page at phone width too.
  Watch transitions in a recording or a quick series of frames; a single screenshot does not show them.
  List what you did not see.
- For a small change to an existing page, look only at the change and the states it touches.
- For a throwaway prototype, judge the idea, the main job, and the states it was built to show;
  leave out the keyboard and the accessibility check.
- Asked for a complete audit, also go through [the full rule set](references/principles.md) rule by rule.

## The whole before the parts

Looking only at the first screenshot of each page, write down what the page is for, what a person would do first,
and what they would remember tomorrow.
Then blur the screenshot: what still stands out should be what the page is about or what to do first.

Then try to do that first thing.
A page can look impressive at first glance and still leave people lost once they try to use it; using it is the test.

The verdict is a new direction when a page has no clear focus, when everything on it is equally loud,
when it reads like a report, when its layout is copied from the pages beside it instead of fitting its own job,
or when a page that should leave an impression could belong to any product.
Say what a different approach has to achieve and leave out the small findings: fixes do not rescue a weak page.

## What to look for

- **One page, one focus.** The page does one thing really well, and people see at once what it tells them
  and what to do here.
  Name that one thing, then go through everything else on the page:
  whatever does not serve it distracts from it and belongs on another page, one level deeper, or nowhere.
  Only a page made for exploring may show a lot at once, and even there one entry point stands out.
- **Familiar, and better where it counts.** People can use it at once because it works like the products they know.
  A new way has to earn its place with a shorter path, less to think about, or more fun.
  Where the familiar way is weak, ask for a bolder one and say what it would do better.
  A departure that is not better is a finding too.
- **The path is the user's.** Walk through the app the way someone with a job to do would.
  Each page leads to the next step they would want, and they always know where they are and how to get back.
- **One thing leads.** Read the main button's label without the text around it:
  would someone new to the page press it first and know what will happen?
  A strong color alone is not enough.
  Where people choose, the recommended option stands out and rare ones are a step away;
  what they need often is never hidden, and saying no is as easy as saying yes.
- **Show, don't tell.** More than two sentences before a person can act is a finding, however well written.
  Say which picture, comparison, or sequence would replace them.
- **It explains itself.** Say what each label, icon, color, and number means and what a click will do.
  Where you have to guess, so will they.
  The words are the ones its users would say, not the system's.
- **Questions are answered in place.** What a person needs for this page's one job is visible where they decide,
  including what it costs and what it sets off.
  Everything beyond that is clutter, however useful it is elsewhere.
- **Every action gets a response.** Something visibly happens after each click.
  After a second of waiting, the page shows that it is working; a long wait shows progress and can be cancelled.
- **Mistakes are cheap.** What cannot be undone asks first or can be checked before it happens;
  everything else can be undone or cancelled.
  An error says in words what went wrong and how to fix it, next to where it happened.
  Form fields keep a visible label while people type; a search or chat box may do without.
- **States look different.** Done, current, planned, and uncertain can be told apart, and what needs action stands out.
  Nothing claims what the system cannot know.
- **Actions stay put.** Work through several items in a row: the button for the next item is where the last one was.
- **The same thing looks the same.** One task has one place, one name, and one look across all pages.
  The details match too: a color means one thing, and corners, icons, type sizes, and number formats follow one system.
- **Only as striking as the job needs.** Where people work, browse, or fill something in, the page is calm:
  background images, gradients, and decorative frames are a finding there, however well made.
  Where a page shows a journey or a result, one strong picture may carry it.
  Color guides the eye on every page: a page with none is as much a finding as one full of it.
- **Motion feels good.** Whatever opens, changes, or moves does so in a soft transition that shows where it came from
  and makes the page a little playful.
  Name the few places where a small, well-made interaction would make the page a joy to use;
  these are suggestions and do not hold a page back.
  A hard jump is a finding, and so is motion that makes a person wait, cannot be interrupted,
  pulls the eye away from the focus, or ignores the system's reduced-motion setting.
- **Everyone can use it.** Check against WCAG 2.2 AA, and measure instead of judging by eye:
  the contrast of text and controls, nothing told by color alone, targets big enough to hit,
  everything reachable by keyboard with a visible focus, and nothing lost at phone width or at 200% zoom.
- **Nothing is an afterthought.** Dialogs, side panels, and empty, full, loading, and error states
  get the same care as the main page.
  An empty page shows the next step.
  What looks clickable is, and what a person would want to look into can be opened.
- **The layout holds.** Related things sit closer together than unrelated ones,
  and spacing does the grouping before lines and boxes do.
  Empty space is welcome and never a reason to add something,
  but a gap beside a crowded area is a finding.
  Nothing is cut off, overlapping, or misaligned, and a page that continues below the fold shows it.

## Report

Give each page one verdict: **Show it**, **Fix first**, or **New direction**.
List the findings, most serious first, and for each:
where it is, what the person experiences, and what would be better.
Say how sure each one is: a measured breach of an accessibility standard is a fact,
and so is anything that does not work; the rest is a recommendation, with its reason.
Where two findings pull against each other, harm and honesty come first, then access for everyone,
then getting the job done, then clarity, then feel.
Prefer removing something to adding something.
Then name what works and must survive the rework, and what only a test with real users can answer.

After the fixes, have a fresh critic look once more, and only once.
If the page is still not ready, stop fixing it: show the user what is there with your honest verdict,
or offer other directions with the `prototype-it` skill.
