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

Start from the "Page template" at the end of this skill, copied exactly. It already contains the full design, the language switch and the print layout. Replace the example text with the approved text, repeat or delete blocks as needed, and leave the styles alone.

- Set `<title>` to "CV" plus the person's name. Use the same words as the artifact title, so it is easy to find later.
- One language: keep one `<article class="sheet">`. More languages: add one complete `<article class="sheet">` per language, each with its own `lang` and `data-label`. The switch appears on its own. Translate everything, including section labels and dates.
- Publish it as a **private artifact**. Never share it yourself: tell them they can use **Share** on the artifact when they are ready.
- Do not suggest hosting, a domain, a website builder or a Word version. The artifact is the CV.
- Do not add a print or download button. Artifacts block both, so the button would do nothing.
- If you cannot publish artifacts in this chat, give them the HTML file and say so.

The design below explains the template. Use it to check your result.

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

## Page template

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CV Your Name</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
:root{--ink:#191c22;--body:#3a4048;--second:#5b636f;--date:#8a919c;--teal:#0f7a8a;--teal-dark:#0b5b67;--line:#e4e7ec;--tint:#f4f8f9;--bg:#f2f3f5;
  --head:"Space Grotesk",system-ui,sans-serif;--text:"Inter",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,monospace;color-scheme:light}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--body);font:400 .94rem/1.55 var(--text);padding:1.25rem 1rem 3rem}
h1,h2,h3,h4,p,ul{margin:0;padding:0}
a{color:inherit;text-decoration:none}
a:hover{color:var(--teal)}
.tools{max-width:1040px;margin:0 auto .9rem;display:flex;justify-content:flex-end;gap:.3rem}
.tools button{font:500 .8rem var(--mono);color:var(--second);background:#fff;border:1px solid var(--line);border-radius:4px;padding:.55rem .85rem;cursor:pointer}
.tools button:hover,.tools button[aria-pressed=true]{color:var(--teal-dark);border-color:var(--teal)}
.tools button:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.tools[hidden]{display:none}
.sheet{max-width:1040px;margin:0 auto;background:#fff;padding:3.25rem;box-shadow:0 10px 40px rgba(25,28,34,.08)}
.sheet[hidden]{display:none}
header{border-bottom:2px solid var(--ink);padding-bottom:1.25rem}
h1{font:700 2.5rem/1.1 var(--head);letter-spacing:-.02em;color:var(--ink)}
.role{font:500 1.12rem/1.4 var(--head);color:var(--teal);margin-top:.35rem}
.contact{font:400 .8rem/1.6 var(--mono);color:var(--second);margin-top:.6rem}
.box{background:var(--tint);border-left:2px solid var(--teal);padding:1rem 1.2rem}
.profile{margin:1.6rem 0 2rem;color:var(--ink)}
.cols{display:grid;grid-template-columns:270px minmax(0,1fr);gap:2.75rem}
.label{font:500 .76rem/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--teal);border-bottom:1px solid var(--line);padding-bottom:.45rem;margin-bottom:.95rem}
aside section+section{margin-top:1.8rem}
.item{margin-bottom:.85rem;font-size:.88rem;line-height:1.5}
.item b{display:block;font-weight:600;color:var(--ink)}
.item span{display:block;color:var(--second)}
.item .when,.when{font:400 .78rem/1.6 var(--mono);color:var(--date)}
.job{margin-bottom:1.5rem}
.job-head{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;margin-bottom:.45rem}
.job h3{font:600 1.05rem/1.35 var(--head);color:var(--ink)}
.job h3 b{font-weight:700;color:var(--teal-dark)}
.job-head .when{white-space:nowrap}
.job ul{list-style:none}
.job li{position:relative;padding-left:1.05rem;margin-bottom:.3rem}
.job li::before{content:"";position:absolute;left:0;top:.6em;width:5px;height:5px;background:var(--teal)}
.project{margin-top:.75rem;padding:.75rem 1rem}
.project strong{font-weight:600;color:var(--ink)}
.facts{display:flex;flex-wrap:wrap;gap:.15rem 1.4rem;margin-top:.3rem;font-size:.86rem;color:var(--second)}
.facts b{font:600 1em var(--head);color:var(--teal-dark)}
@media screen and (max-width:760px){
  body{padding:.75rem 0 0}
  .tools{padding:0 1rem}
  .sheet{padding:1.75rem 1.25rem 2.5rem;box-shadow:none}
  h1{font-size:2rem}
  .cols{grid-template-columns:minmax(0,1fr);gap:2rem}
  .cols main{order:-1}
  .job-head{flex-direction:column;gap:.1rem}
  .job-head .when{white-space:normal}
}
@page{size:A4;margin:0}
@media print{
  html{font-size:12.2px}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{background:#fff;padding:0}
  .tools{display:none}
  .sheet{max-width:none;box-shadow:none;padding:11mm 12mm 9mm}
  .cols{grid-template-columns:52mm minmax(0,1fr);gap:7mm}
  .profile{margin:1.1rem 0 1.3rem}
  .job{break-inside:avoid;margin-bottom:1.1rem}
}
</style>
</head>
<body>
<nav class="tools" id="langs" aria-label="Language" hidden></nav>

<!-- One complete article per language. The switch appears when there are two or more. -->
<article class="sheet" lang="en" data-label="EN">
<!-- CV:START -->
<header>
  <h1>Your Name</h1>
  <p class="role">One line professional title</p>
  <p class="contact">City / <a href="https://example.com">example.com</a></p>
</header>
<p class="box profile">Two or three sentences on what you do and for whom.</p>
<div class="cols">
  <aside>
    <section><h2 class="label">Skills</h2>
      <div class="item"><b>Skill group</b><span>Skill, skill, skill</span></div>
    </section>
    <section><h2 class="label">Education</h2>
      <div class="item"><b>Degree</b><span>School</span><span class="when">Years · City</span></div>
    </section>
    <section><h2 class="label">Languages</h2>
      <div class="item"><b>Language</b><span>Level</span></div>
    </section>
  </aside>
  <main>
    <h2 class="label">Experience</h2>
    <section class="job">
      <div class="job-head"><h3><b>Company</b> · Job title</h3><span class="when">Dates · City</span></div>
      <ul><li>Bullet starting with a verb.</li></ul>
      <div class="box project"><p><strong>Project name:</strong> one line on what it was.</p>
        <p class="facts"><span><b>Figure</b> short label</span></p></div>
    </section>
    <section class="job">
      <div class="job-head"><h3><b>Older company</b> · Job title</h3><span class="when">Dates · City</span></div>
      <p>One or two sentences for an older job.</p>
    </section>
  </main>
</div>
<!-- CV:END -->
</article>

<script>
(function(){
  var sheets=[].slice.call(document.querySelectorAll('.sheet')),box=document.getElementById('langs');
  function show(i){
    sheets.forEach(function(s,n){s.hidden=n!==i});
    [].forEach.call(box.children,function(b,n){b.setAttribute('aria-pressed',n===i)});
    document.documentElement.lang=sheets[i].lang;
  }
  box.hidden=sheets.length<2;
  if(sheets.length>1)sheets.forEach(function(s,i){
    var b=document.createElement('button');b.type='button';b.textContent=s.dataset.label;b.onclick=function(){show(i)};box.appendChild(b);
  });
  show(0);
})();
</script>
</body>
</html>
```
