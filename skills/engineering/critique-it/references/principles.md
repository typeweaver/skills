# Design principles for a complete audit

Go through every rule from A1 to F4 and mark it as met, a finding, or not assessable.
Keyboard use, response time, motion, and zoom cannot be assessed from a screenshot.
Name the rule's ID and evidence level in each finding.
List the findings in the report; give the met and the not assessable rules as one line of IDs each.
A broken rule counts only if it harms someone in this context; a [Standard] violation is always reported.
Verdicts and the form of the report stay as the skill describes them.

## Evidence levels

Every rule carries a level. It decides how firmly a finding is worded.

- **[Standard]** WCAG 2.2 criterion, level A or AA. A violation is a fact.
- **[Study]** Supported by research. Word it as a strong argument.
- **[Consensus]** Several independent guidelines say the same. Word it as a recommendation with a reason.
- **[Expert]** A single respected source. Word it as a suggestion.

Numbers without [Standard] are guide values.
The project's design system takes precedence over [Expert] rules and guide values.
If the design system itself violates a [Standard], that is a separate finding.

## A. Clarity and focus

- **A1 Purpose first** [Consensus: Apple, Fluent, GOV.UK]
  - Rule: Every screen serves one recognizable user goal.
  - Violation: After a brief look, it is unclear what you can or should do here.
- **A2 Visual hierarchy** [Consensus: Apple, NN/g]
  - Rule: Size, weight, color, and position follow importance.
    The most important content sits at the top and on the leading side.
  - Guide value: at most 3 type sizes and at most 2 very large elements per view.
  - Violation: In the squint test (blur the view), nothing stands out, or the wrong thing does.
- **A3 One clear primary action** [Consensus: Laws of UX (Von Restorff effect), Apple]
  - Rule: The most important action stands out clearly, and all others step back.
  - Violation: Several equally loud buttons compete, or the primary action looks like a secondary one.
- **A4 Reduce to what is needed** [Consensus: Nielsen 8, Rams 10, GOV.UK, Apple]
  - Rule: Every element earns its place by helping with the task. Simple means clear, not empty.
  - Violation: An element can be removed without loss. Equally: something necessary was sacrificed for looks.
- **A5 Calm and familiar at first impression** [Study: Tuch et al. 2012, Lindgaard et al. 2006]
  - Rule: Low visual complexity and a layout typical of the product type are the most appealing.
    The judgment forms in about 50 ms or less.
  - Violation: Many competing colors, borders, and blocks,
    or a layout that does not reveal what kind of product this is.
    A new layout that meets C1 is not a violation.
- **A6 Limit choices** [Study: Hick and Hyman 1952; Apple]
  - Rule: More options, and more complex ones, slow decisions down.
    Reveal rarely used options progressively and highlight the recommended one.
  - Violation: All options sit side by side with equal weight. Equally: something people need often is hidden.

## B. Order and visual design

- **B1 Proximity shows what belongs together** [Consensus: NN/g (Gestalt principle), Apple]
  - Rule: Related items sit closer together than unrelated ones. Use spacing before lines and boxes.
  - Violation: A label is equally far from two fields, or spacing within groups equals spacing between them.
- **B2 Deliberate alignment** [Consensus: Apple, Vercel]
  - Rule: Every element aligns to an edge, a grid, or another element.
  - Violation: Edges are off by a few pixels, or indentation follows no logic.
- **B3 Readable typography** [Consensus: Apple, NN/g]
  - Rule: Few typefaces, clear steps, solid rather than very thin weights, and enough line spacing in body text.
  - Guide value: body text of 14 to 16 px on the web; on iOS, 17 pt by default and at least 11 pt.
  - Violation: Text takes effort to read, or there are many styles with no difference in meaning.
- **B4 Color with meaning** [Consensus: Apple, NN/g]
  - Rule: Use color sparingly. A color means the same thing everywhere.
  - Guide value: 2 primary and 2 secondary colors for simple interfaces.
  - Violation: The action color also decorates things that are not clickable,
    or red stands for both brand and error.

## C. Familiarity and comprehension

- **C1 Use known patterns** [Consensus: Jakob's Law, Nielsen 4, Apple, Fluent]
  - Rule: People expect a product to work like the ones they already know.
    Any deviation needs a clear benefit: a shorter path, less to think about, or more fun.
  - Violation: A standard element looks unfamiliar or behaves differently than usual without being better.
    Equally: a familiar pattern is kept although it is weak here.
- **C2 Internally consistent** [Standard: WCAG 3.2.3 and 3.2.4; Nielsen 4]
  - Rule: The same function has the same name everywhere. Repeated navigation keeps its order.
  - Violation: "Save" here and "Apply" there for the same action.
    Purely visual deviations count as [Consensus], not [Standard].
- **C3 The user's language** [Consensus: Nielsen 2, Apple, Vercel]
  - Rule: Everyday words instead of system terms. Buttons name the outcome.
  - Violation: "OK" or "Continue" where "Send invoice" is possible; internal jargon.
- **C4 Recognition over recall** [Consensus: Nielsen 6, Vercel]
  - Rule: Options and required information are visible, and icons have labels.
  - Violation: Unlabeled, ambiguous icons; details people must remember from an earlier step.

## D. Feedback and control

- **D1 Show system status** [Consensus: Nielsen 1, Apple, Vercel]
  - Rule: Every action has a visible result. Loading, success, and error are distinguishable.
  - Violation: Nothing appears to happen after a click.
- **D2 Response times** [Study: Miller 1968, Card et al. 1991, via NN/g]
  - Rule: Up to 0.1 s feels instant. From 1 s, feedback is needed.
    From 10 s, a progress indicator and a way to cancel are needed.
  - Violation: A wait beyond one of these limits without the matching feedback.
- **D3 Exit and undo** [Consensus: Nielsen 3, Apple, Vercel]
  - Rule: Cancel, back, and undo are easy to find.
  - Violation: A dialog, tour, or flow with no visible way out.
- **D4 Prevent errors** [Standard: WCAG 3.3.4 for legal, financial, and data actions; Nielsen 5]
  - Rule: Consequential actions are reversible, checked, or can be reviewed before completion.
  - Violation: Permanent deletion or payment with a single click. For other actions, [Consensus] applies.
- **D5 Explain errors** [Standard: WCAG 3.3.1 and 3.3.3; Nielsen 9]
  - Rule: The message identifies the affected field in text and says how to fix the problem.
    It sits right next to the field (placement: [Expert], Vercel).
  - Violation: "Invalid input", or only a red border.
- **D6 Label fields** [Standard: WCAG 3.3.2]
  - Rule: Every input field has a label or instructions.
    A permanently visible label is the recommended implementation.
  - Violation: It is unclear what to enter. Report placeholder text as the only label as a risk.
    A search or chat box whose purpose is obvious is fine.
- **D7 Design every state** [Expert: Vercel]
  - Rule: Empty, sparse, dense, error, and very long content are all accounted for.
    Empty views show the next step.
  - Violation: The layout only works with ideal data.

## E. Accessibility

- **E1 Contrast** [Standard: WCAG 1.4.3 and 1.4.11]
  - Rule: Text at least 4.5:1, large text 3:1, controls and meaningful graphics 3:1.
    Inactive elements are exempt.
  - Violation: A measured value below these. Mark estimated values as "suspected".
- **E2 Never color alone** [Standard: WCAG 1.4.1]
  - Rule: Meaning is also carried by text, an icon, or a shape.
  - Violation: A status, required field, or chart series is recognizable only by its hue.
- **E3 Large, easy-to-reach targets** [Standard: WCAG 2.5.8; Study: Fitts's Law]
  - Rule: At least 24 × 24 CSS pixels, with exceptions such as sufficient spacing or links within running text.
  - Guide value: 44 × 44 on touch (Apple's iOS default in pt, Vercel's mobile minimum in px).
  - Violation: Small targets packed close together, or only the icon is clickable instead of the whole area.
    The latter counts as [Consensus].
- **E4 Keyboard and focus** [Standard: WCAG 2.1.1, 2.4.7, and 2.5.7]
  - Rule: Everything works by keyboard, focus is visible, and dragging has an alternative that needs no dragging.
  - Violation: The focus ring is removed, or a function is reachable only by hover or drag.
- **E5 Zoom and narrow views** [Standard: WCAG 1.4.4 and 1.4.10]
  - Rule: 200% text size and a width of 320 CSS pixels work without loss and without scrolling in two directions.
    Content that needs two dimensions is exempt.
  - Violation: Text is cut off, or elements overlap.

## F. Quality and feel

- **F1 Motion with purpose** [Consensus: Apple, Vercel, Fluent]
  - Rule: Animation explains cause and effect, is short and interruptible,
    and can be turned off via reduced motion.
    It never adds waiting to what people do many times in a row.
  - Violation: People wait for an animation, or it distracts from the task.
    Equally: a hard jump where a short transition would show what happened.
- **F2 Care in the details** [Consensus: Rams 8, Apple, Vercel]
  - Rule: Spacing, radii, icon weights, number formats, and copy follow a system.
  - Violation: Mixed icon styles, inconsistent radii, numbers that shift position.
- **F3 Honesty** [Consensus: Rams 6, Apple]
  - Rule: Costs, consequences, and data use are clear before the decision.
  - Violation: Hidden costs, declining made difficult, misleadingly emphasized options.
- **F4 Beauty supports function** [Study: Kurosu and Kashimura 1995; NN/g, Apple]
  - Rule: Attractive design seems easier to use and makes people forgive small flaws, but not large ones.
    Character belongs where it supports the content.
  - Violation: Decoration hides a usability problem.
    Equally: a page meant to leave an impression has no character of its own.

## Priority in conflicts

A recommendation, not a cited standard:

1. Honesty and protection from harm (F3, D4)
2. Accessibility (E)
3. The task succeeds (A1, C, D)
4. Clarity and order (A, B)
5. Feel and distinctiveness (F1, F2, F4)

## Limits

- This kind of critique does not replace testing with users. State open assumptions as test questions.
- Section E covers only part of WCAG 2.2 AA, so all rules met does not mean compliant.
- "No more than 7 menu items" is not a rule.
  Miller's 7 ± 2 describes working memory and is not a valid cap on visible options.
- Business figures such as "35% more conversion" are estimates for other contexts
  and do not justify an individual finding.
- According to Nielsen, a rating from a single evaluator is unreliable,
  while the mean of three independent ratings is usually good enough.

## Sources

- Apple Human Interface Guidelines:
  [Principles](https://developer.apple.com/design/human-interface-guidelines/design-principles),
  [Layout](https://developer.apple.com/design/human-interface-guidelines/layout),
  [Typography](https://developer.apple.com/design/human-interface-guidelines/typography),
  [Color](https://developer.apple.com/design/human-interface-guidelines/color),
  [Motion](https://developer.apple.com/design/human-interface-guidelines/motion),
  [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- Microsoft Fluent 2: [Principles](https://fluent2.microsoft.design/design-principles),
  [Motion](https://fluent2.microsoft.design/motion)
- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines)
- [GOV.UK Government Design Principles](https://www.gov.uk/guidance/government-design-principles)
- [Dieter Rams, ten principles for good design](https://www.vitsoe.com/gb/about/good-design)
- Nielsen Norman Group (NN/g):
  [10 heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/),
  [Severity ratings](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/),
  [Heuristic evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/),
  [Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/),
  [Proximity](https://www.nngroup.com/articles/gestalt-proximity/),
  [Response times](https://www.nngroup.com/articles/response-times-3-important-limits/),
  [Fitts's Law](https://www.nngroup.com/articles/fitts-law/),
  [Aesthetic-usability effect](https://www.nngroup.com/articles/aesthetic-usability-effect/)
- Laws of UX: [Jakob](https://lawsofux.com/jakobs-law/), [Hick](https://lawsofux.com/hicks-law/),
  [Miller](https://lawsofux.com/millers-law/), [Von Restorff](https://lawsofux.com/von-restorff-effect/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [Tuch et al. 2012, first impressions of websites](https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/)
  (abstract only)
- [Lindgaard et al. 2006, via Nature News](https://www.nature.com/news/2006/060109/full/news060109-13.html)
