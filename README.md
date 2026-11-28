# SP Academy — Multi-page Static SEO Version

**Live base (planned):** https://sp-academy-bd.netlify.app/ (not deployed yet — build locally only)
**Original React app:** `~/workspace/sp-academy/` / https://sp-academy-rouge.vercel.app — untouched. This is a separate static rebuild, structure/UI-UX only, all text written fresh.

## What it is
Pure static HTML + one shared CSS file, small vanilla JS only (mobile menu, course search/filter/sort, live-class countdown, demo cart in localStorage, FAQ accordion, demo MCQ quiz, FAQ-based helper). No framework, no single-page app.

- 55 pages, 52 in `sitemap.xml` (login/register/cart are `noindex` and disallowed in `robots.txt`)
- Every public page: unique `<title>`, meta description, keywords (including "SP Academy", "SP Siam Ahmed project", "sp siam ahmed", "md siam", "md siam project", "nlith agency"), canonical to `sp-academy-bd.netlify.app`, Open Graph, JSON-LD (WebPage + EducationalOrganization; Course on course pages)
- Every public page footer: "Project by Nlith Agency" (https://nlith-agency.netlify.app/) + "Developer: SP Siam Ahmed, Full Stack Web Developer, CEO Nlith Agency"; `/developer/` page included
- Colours: page #F5FAFE, primary #2396F6, CTA #FD9A2A, headings #213549, footer navy #01367F; floating pill header, gradient course-card headers, orange-underlined headings, wavy divider above footer
- No Google Search Console verification tag — user supplies the code separately later

## Pages
Home, courses list, 12 course detail pages, categories + 6 category pages, teachers + 6 teacher pages, free-courses, live-classes, exams, results, books + 6 book pages, blog + 4 articles, ai-assistant, cart, login, register, about, contact, faq, privacy, terms, refund, developer.

## Honest limits (labelled on the site)
- **Sample data:** course prices, teacher profiles, live-class schedule and book prices are labelled as samples; verify before enrolment. Teacher pages are subject-based sample profiles — no real teacher names, photos or bios copied or invented.
- **No fake testimonials / counts:** no testimonials section; replaced with an honest "learner stories coming soon" note. No fake learner names, quotes, enrolment counts or ratings. Stats band shows catalogue counts only (12 sample courses, 6 subjects, 8 categories, 6 sample books).
- **No backend:** login/register/cart/contact forms are demo only — nothing is submitted, stored on a server, or paid. Cart is localStorage only.
- **No real AI:** the AI assistant is a simple keyword FAQ/course matcher, clearly labelled as NOT a real AI.
- **No real payments:** bKash/Nagad/card/COD listed as planned; online payment verification still to come, no money is taken.
- **No certificates promised:** certificate status is stated as unconfirmed.
- **Exams are MCQ only:** CQ exams not yet added; demo quiz is 5 questions, results are demo only. Results page merit list is a labelled sample; roll lookup is demo only.
- **No real live classes yet:** schedule is a labelled sample; countdown is to the next sample Saturday 19:00 slot.

## Build
```bash
python3 build.py   # writes all index.html files, sitemap.xml, robots.txt
python3 -m http.server 8000   # then open http://localhost:8000/
```
