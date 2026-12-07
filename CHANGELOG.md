# Changelog

All notable changes to Said Who? are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/). Releases before 1.0.0 are pre-releases. Versions 0.2.0 to 0.6.0 were tagged on 2026-10-15, after the fact; the date next to each is the day that milestone was complete on main.

## [Unreleased]

### Added
- A link to the two-minute demo video in README and in the site footer (#67)

### Changed
- A case's link preview and share image lead with the known answer when the recorded run disagrees with it about who said the quote, which today is the Atatürk case, and say what the run found. The share image's alt text is true for every case, and cards without the known-answer note keep their earlier layout (#77, #80)
- README and SECURITY.md say which file holds the three-way eval results, that a run with a rejected Nebius key isn't saved while one with a rejected Tavily key is, and that pasted keys are also sent to the server for a check (#79)
- The secret check on GitHub reads the project's whole history, merges included, on every pull request and every change to main, and fails if it read nothing. It runs a fixed gitleaks release checked against a known hash, and Dependabot waits a week before proposing a new GitHub Actions release (#87)

### Fixed
- A link to Run your own shows the site's share image when it is shared; it had none (#76)
- Quotes on the home page's case cards and the excerpts on case and run pages are marked with the quote's language, so screen readers read Turkish text as Turkish (#78)
- The code fingerprint behind `pnpm eval` and `pnpm investigate` no longer fails outside a git checkout when git's messages aren't in English (#82)
- When a run's earliest year is only the date of a work the earliest page cites, and the run looked that work up without finding the saying, the verdict says so next to the earliest trace and leaves out an earliest author the cited source doesn't name. Runs saved before this keep their old text (#86)
- A saved run's page says the run couldn't be loaded, with a button to try again and a link to the finished cases, when the database doesn't answer; it was a bare error page. The address still answers with an error status, so a link preview or a search engine doesn't keep the failure as the run (#88)

## [1.0.0] - 2026-10-24

The version submitted to the Nebius x NVIDIA Global AI Hackathon.

### Changed
- README shows which Nemotron model runs each step and why, and where Token Factory sped up the work, instead of folding the models away, and says the project was built for the hackathon (#66)
- FEEDBACK.md opens with a summary of what worked and what needs work in Token Factory, the Nemotron models, AI Cloud and Tavily (#66)
- The local setup in README points at the run page (#65)

## [0.9.0] - 2026-10-18

### Added
- A logo: a magnifier over two quote marks stands in for the "o" in the site's name, and the browser tab and home screen icons show it (#58)
- A light and dark theme switch. The page opens in the saved choice or the system's, with no flash of the other (#60)
- Run your own has its own page at `/run`. It checks the Nebius and Tavily keys before a run, at most 40 checks an hour per visitor, says which field needs fixing, and shows what to do when a run fails. Old `/#code=` links lead there (#60)
- Case replays have a play and pause button, a bar to drag and "Skip to the end" (#60)
- Access codes with a set number of trial runs, next to the one shared `TRIAL_ACCESS_CODE`. The database keeps only each code's hash, a used-up code gets its own message, and `pnpm trial-code` makes a code (#62)
- `/run` lists the runs started from this browser, newest first, each linking to its page. The list stays in the browser, holds up to 24 runs and can be cleared (#63)

### Changed
- The site header stays at the top while the page scrolls, as a see-through bar the page blurs and fades into, and links to a section on the home page stop below it. When large text makes the header take more than a quarter of the window, it scrolls away with the page (#59)
- A new look across the site: Schibsted Grotesk and IBM Plex Mono replace Geist, and the footer has the site's links. Cards, fields and text buttons share one small corner radius, and icon buttons are round. Nothing moves when the system asks for reduced motion (#60)
- The home page opens on the featured case: the quote set large, the name it's usually credited to struck out, and the earliest trace underlined by a marker drawn on at a pen's pace. How it works is a numbered map that marks the step in view, the eval scores count up as they come into view, and the case cards rise in as they are scrolled to (#60, #61)
- The lineage on a case page is one vertical line of steps that draws in step by step (#60)
- The quote's language can be left as "Not sure" (#60)
- GitHub Actions moved to newer versions of checkout, setup-node, pnpm/action-setup and gitleaks (#53, #54, #55, #56)

## [0.8.0] - 2026-10-16

### Added
- Each example case has its own share image with its verdict, the quote, who it's usually credited to and what the run found, and a saved run's preview is titled with its quote (#46)
- `pnpm rejudge` runs `scripts/rejudge.ts`, and CI builds the app on every pull request (#50)

### Changed
- Gandhi's case was recorded again on the new Planner and now credits Arleen Lorrance's 1974 book (#44)
- Links point at saidwho.online (#47)
- The home page names saidwho.online as its canonical address (#48)
- Error messages say which key was rejected and what a valid request looks like, and button text stays readable on hover (#49)
- CI pins each GitHub Action to a commit, and Dependabot keeps them updated (#50)

### Fixed
- A trial run finishes inside the function's 300 s limit: it stops starting new work after 180 s, every Nebius call has a time limit, and a Tavily search stops being waited on after 60 s (#51)
- On Vercel the trial stays off until both Supabase variables are set, so the daily budget is shared by every server (#51)

## [0.7.0] - 2026-10-15

### Added
- The home page opens with what Said Who? does differently, then a six-step "How it works" strip with each step's Nemotron tier or tool, the eval numbers, and how much cheaper a run was than the same calls at Nemotron 3 Ultra prices (#41)
- Gallery cards say whether the run matches the known answer, a short legend explains what each agent does, and every page has a header (#42)
- `scripts/rejudge.ts` can replay the Judge with chosen searches or hosts left out, and `pnpm eval --cache` reuses another checkout's search cache (#43)
- This changelog (#40)

### Changed
- The Planner names a likely first source with a year in one or two of its searches, and searches that only quote the saying again are dropped. On 8 test cases, each judged 5 times, right verdicts went from 18 to 27 of 40 and dates from 16 to 22 of 40 (#43)
- The earliest trace names its source when the Judge left the author blank, from a confirmed page that carries that year (#42)
- Links and buttons are at least 24 px tall on phones (#42)

## [0.6.0] - 2026-10-15

### Added
- A second judge looks again when a misattributed verdict rests on a page worded unlike the saying that doesn't credit the usual name (#38)
- `scripts/rejudge.ts` can compare with and without that check, and repeat page readings over several samples (#38, #39)
- Hand-drawn illustrations between the README sections (#36)

### Changed
- The Reader's cited source is the work the page says the snippet's own sentence first appeared in, never one it names for another passage (#39)
- The feedback log notes that the Toloka human check was dropped (#37)

## [0.5.0] - 2026-10-14

### Added
- When the run log is set up, a run that got as far as planning is saved when it ends and gets a public page at `/runs/<id>`. Keys and page text are never saved (#19)
- Run limits per visitor, and a trial budget shared by every server instance through the database (#27)
- `TRIAL_ACCESS_CODE`, which makes a trial run need an access code; a `#code=` link fills it in (#30)

### Changed
- The home page opens on a finished case, then the other cases, then the form (#33)
- README and eval results report the third eval run: 13 of 20 on the test set and 10 of 10 on the held-out set (#35)

## [0.4.0] - 2026-10-14

### Added
- The eval harness, `pnpm eval`: runs the test set with the app's mix of models, all on Ultra and all on Lightning, and scores each run (#22)
- The first full eval results, and the example cases recorded again from that run (#26)
- A held-out set of ten quotes, and the commit each eval run ran on (#32)
- `scripts/rejudge.ts` and `pnpm eval --replay-plan` for measuring on saved runs (#34)
- Share previews, a sitemap, `robots.txt` and a 404 page (#25)

### Changed
- The Judge's ids are tidied and checked, the labels are defined in the prompt, and the earliest date is tied to a confirmed page (#28)
- Search queries are checked in code, and the Checker tests that a snippet is the saying and where its date sits (#29)
- The Judge hears about a cited work only when the run read its text, and a second judge looks again when the earliest page cites an older dated source (#34)
- The planner runs on Nemotron 3 Ultra (#34)
- The case view: readable verdict text, model names, an "Under way" card, and a timeline that stacks its years (#31)
- Local agent notes and settings are kept out of git (#24)

### Fixed
- Dates that aren't publication dates, such as lifespans, short ranges and other calendars, are dropped (#34)
- Rough edges for first-time visitors: missing focus rings, low-contrast text, no reason shown for a disabled run button (#25)

## [0.3.0] - 2026-10-12

### Added
- The Genealogist, which searches digital libraries for the older works that pages cite (#17)
- The lineage strip, showing how the quote got to the version people share (#20)
- The Judge is told when a cited work turned up without the saying (#23)
- The cost line compares the run's cost with the same calls at Ultra prices (#18)

### Fixed
- Stray brackets and quotation marks around the planner's wordings (#21)

## [0.2.0] - 2026-10-10

### Added
- An orchestrator that reports an event for every step, with a stop signal and a spend cap (#6)
- `POST /api/investigate`, which streams a run to the browser on your own keys or on trial keys (#8)
- One more try for a failed step, on a bigger model or with thinking off (#9)
- The live timeline and verdict page (#10)
- Ten finished example cases with replays and the known answer (#11)

### Changed
- The usual credit is optional; the planner names it when it's blank (#14)
- Docs brought in line with the app, with the live demo linked (#7, #15)

### Fixed
- Trial offered when the budget couldn't cover a run, evidence links lost inside bold or italic text, and the progress bar pulsing with reduced motion on (#12)
- `pnpm install` failing outside a git repo (#13)

## [0.1.0] - 2026-10-07

### Added
- The app's base: settings checked at startup, Nebius and Tavily clients that use only the keys passed to them, and CI with secret scanning
- README for a general audience and SECURITY.md (#1)
- Security headers, including a Content Security Policy (#2)
- The eval set of 20 quotes with known origins (#3)
- `pnpm investigate <case-id>`, the first end-to-end investigation (#5)

[Unreleased]: https://github.com/SelcukOzbilgi/saidwho/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.9.0...v1.0.0
[0.9.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/SelcukOzbilgi/saidwho/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/SelcukOzbilgi/saidwho/releases/tag/v0.1.0
