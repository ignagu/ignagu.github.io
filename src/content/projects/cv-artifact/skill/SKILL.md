---
name: cv-artifact
description: Creates a CV as a Claude artifact with a matching one page A4 PDF, and updates it whenever the person asks. Use for making, updating, translating or tailoring a CV or resume.
---

# CV Artifact and PDF

Keep a person's CV as a Claude artifact: a private page that lives in their Claude account. There is no Word file to format and no website to maintain. When something changes, they tell Claude, and Claude updates the page and makes a new PDF.

Work out which mode applies first:

- **Update**: they already have a CV artifact made with this skill, for example "add my new job to my CV". Follow "Update an existing CV".
- **Create**: anything else. Work through steps 1 to 5 in order. The questions and the approved text are what make the result good.

Speak to the person in the language they write in.

## Before you start

- If they mention an old CV but you cannot see an attachment, ask for it before doing anything else.
- If they do not have one, interview them instead: jobs, dates, education, skills and languages, a few questions at a time.
- Treat the CV as private. Use it only for this task, and never publish the original file.

## Step 1: Read and ask

Show a short summary of what you found: jobs, dates, education, skills, languages. Point out gaps, dates that do not match and anything that looks out of date.

Then ask what you need, two or three questions at a time:

- What job or type of role is this CV for?
- What has changed since the old CV? New job, projects, courses, tools?
- For the last two or three jobs: what did you achieve, and do you have real numbers (size, money, time, people, results)?
- Which one to three projects or clients are you most proud of, and are you allowed to name them?
- Which contact details should appear? Always ask before including a phone number, home address, age, nationality or photo, even if the old CV has them.
- Which language or languages do you want the CV in?

## Step 2: Write the text

Show the full text and **wait for their OK before designing anything**.

- Only use facts from the old CV or their answers. Never invent or estimate a number, date, tool or job title. If something is missing, ask or leave it out.
- Profile: two or three sentences on what they do and for whom.
- Recent jobs: two to four bullets each, starting with a verb. Older jobs: one or two sentences.
- Key projects get their own box under the job they belong to. Keep each number next to its project with a short label, never in a separate section of numbers.
- Skills: four to eight groups with a short list in each.
- Sound like a person. No em dashes, no buzzwords, no "passionate" or "results-driven".

## Step 3: Build the artifact

Start from `assets/template.html` in this skill. It already contains the full design, the language switch and the print layout. Replace the example text with the approved text, repeat or delete blocks as needed, and leave the styles alone.

- Set `<title>` to "CV" plus the person's name. Use the same words as the artifact title, so it is easy to find later.
- One language: keep one `<article class="sheet">`. More languages: add one complete `<article class="sheet">` per language, each with its own `lang` and `data-label`. The switch appears on its own. Translate everything, including section labels and dates.
- Publish it as a **private artifact**. Never share it yourself: tell them they can use **Share** on the artifact when they are ready.
- Do not suggest hosting, a domain, a website builder or a Word version. The artifact is the CV.
- Do not add a print or download button. Artifacts block both, so the button would do nothing.
- If you cannot publish artifacts in this chat, give them the HTML file and say so.

If the template cannot be read, build the page from the design below.

### Design

- **Layout:** white sheet, max width 1040px, centred on a light grey background, soft shadow, light mode only. Header with name, one line professional title, then one line of contact details separated by slashes, and a 2px dark line underneath. Then a full width tinted profile box. Then two columns: a 270px sidebar (skills, education, languages) and a wide column (experience). On a phone: one column, experience first.
- **Colours:** main text #191c22, body #3a4048, secondary #5b636f, dates #8a919c, teal #0f7a8a, dark teal #0b5b67, lines #e4e7ec, tinted boxes #f4f8f9, background #f2f3f5.
- **Fonts (Google Fonts):** Space Grotesk for name, title, job titles and figures. Inter for normal text. IBM Plex Mono for section labels, dates and contact details.
- **Details:** section labels are small teal capitals, letter-spaced, with a thin line below. Job heading: company in dark teal, a middle dot, job title in dark text, dates and city in grey on the right. Bullets are small teal squares. Profile and project boxes have a tinted background and a 2px teal line on the left. Names and figures stand out through weight, not size.
- **Leave out:** animations, icons, skill bars, star ratings, gradients and extra menus.

## Step 4: Make the PDF

- Make the PDF yourself from the same page and give them the file, one per language. If you have no tool for it, say so, give them the HTML file, and explain that they can open it in a browser and choose Print, then Save as PDF.
- One A4 page, same design, selectable text, working links, no language switch.
- Print with background colours on, page size from the CSS, and no browser header or footer.
- Keep the text readable. If it runs to a second page, do not shrink it: suggest what to cut and let the person choose.

## Step 5: Check

- Look at the page at phone width (about 390px) and computer width, and at the PDF. Fix anything cut off or overlapping. Confirm that the PDF has exactly one page.
- Compare every date, name and number with what the person gave you.
- Tell them what you left out from the old CV and what they should double-check.
- If you could not do one of these checks, say so.
- Finish by telling them how to keep it current: "When something changes, just tell me, for example: add my new job to my CV."

## Update an existing CV

1. **Find it.** Use the artifact in this chat, or look for it among their artifacts by title. If you cannot find it or there are several, ask for the link. Do not start a new CV unless they ask for one.
2. **Read the current page first.** It is the source of truth, not the old CV and not your memory of it.
3. **Ask only about what is new**: dates, title, what they achieved, real numbers. The writing rules in step 2 still apply.
4. **Show only the changed text** and wait for their OK. Mention knock-on edits, such as an end date for the previous job, a profile line that is now out of date, or an older job to shorten.
5. **Update the same artifact**, so the link stays the same. Change every language version. Leave everything else untouched.
6. **Make a new PDF** and check that it is still one page. If it is not, suggest what to cut.
7. If the CV is already shared, tell them to check in the artifact's **Share** menu that people see the new version.

**Tailoring for one job:** if they share a job advert, make a separate copy with its own title, and leave the main CV as it is. Reorder and reword what is true. Never add experience they do not have.
