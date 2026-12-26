# Systems Study Lab

A free, offline interactive study guide for systems software interviews, built around the public NVIDIA System Software Engineer posting JR2030549.

The course covers C/C++, operating systems, Linux drivers, PC and GPU architecture, concurrency, validation and debugging. It is an independent learning project and is not affiliated with or endorsed by NVIDIA.

## Open the course

Open [systems-study-lab.html](systems-study-lab.html) in a browser. No installation or account is required.

The interactive course contains 34 lessons and 136 animated steps. Each lesson starts with plain-language explanations, a glossary and a simple worked example. Follow the animated walkthrough, study the detailed notes and code, then answer the end-of-lesson interview questions and try the practice task. Progress is stored in the current browser.

Read the complete [study notes](systems-study-notes.md) in Markdown. Start with Role overview and select **How a computer runs a program**. The first four lessons introduce CPU execution, bits and hexadecimal, RAM and addresses, and OS privilege. Continue through C/C++, operating systems, architecture, drivers, validation and debugging in sidebar order. Take as long as you need on each lesson. The full notes follow the same sequence.

## Rapid-fire interview preparation

Open **Rapid-fire interview bank** in the course sidebar. It contains 222 original questions with short answers and follow-up traps across memory, CPU caches, OS, concurrency, C/C++, kernel drivers, PCIe/DMA, GPU architecture, validation and debugging.

Use the separate bank after studying the relevant lessons. Filter by topic or search, reveal answers after speaking aloud, and mark mastered questions. The 90-second mock samples up to ten questions from the current filter and records a self-assessment. Progress stays in the browser.

Read [rapid-fire-notes.md](rapid-fire-notes.md) for the printable text version. The full study notes also include the bank.

### Interview report context

Topic selection draws on public candidate reports for the [PCIe team](https://leetcode.com/discuss/post/8510550/nvidia-interview-experience-senior-syste-vr87/), [system software](https://www.oahelper.in/interview-experience/Mzc5NA), [memory hierarchy](https://www.glassdoor.co.uk/Interview/Define-memory-hierarchy-in-OS-QTN_7841244.htm) and [GPU firmware](https://www.jointaro.com/interviews/companies/nvidia/experiences/systems-software-engineer-bengaluru-october-1-2024-no-offer-neutral-8322faa9/) roles. Reports are anonymous and team dependent. Questions and answers in the bank are original practice material.

## Run the editable version

From the project directory, run

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The editable interface uses `index.html`, `styles.css`, `course.js`, `foundations.js` and `app.js`.

## Build and test

Node.js is needed only to rebuild or test the project.

```sh
node build.js
node tests/smoke.cjs
```

The build generates the standalone HTML and Markdown notes. Edit `foundations.js` for beginner explanations and the computer basics primer, `course.js` for detailed lesson content, and `app.js` for the player and diagrams.

## Runnable stress harness

The CPU-only example demonstrates seeded inputs, boundary sizes and reproducible mismatch reporting.

```sh
c++ -std=c++17 -O2 -Wall -Wextra examples/stress_harness.cpp -o stress
./stress 123
./stress 123 --inject
```

The injected run intentionally fails with exit status 1. The build synchronizes this example into the course.

## Project files

| File | Purpose |
| --- | --- |
| `systems-study-lab.html` | Self-contained offline course |
| `systems-study-notes.md` | Complete readable notes |
| `index.html`, `styles.css` | Editable interface |
| `foundations.js` | Beginner explanations, glossary and introductory lessons |
| `course.js` | Lessons, references and worked examples |
| `rapid.js`, `rapid-ui.js` | Rapid-fire questions and practice interface |
| `rapid-fire-notes.md` | Printable rapid-fire bank |
| `app.js` | Diagrams, playback, navigation and export |
| `build.js` | Standalone and Markdown build |
| `examples/` | Runnable C++ example |
| `tests/` | JavaScript smoke tests |

## GitHub Pages

After publishing, open the repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub Pages will serve `index.html` when deployment finishes.

## References and scope

The [NVIDIA job posting](https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/System-Software-Engineer_JR2030549) informed the topic selection. Each lesson links to relevant technical references. The guide does not claim to reproduce actual interview questions or internal NVIDIA designs.

Kernel examples are conceptual and require an appropriate test environment. GPU exercises require compatible hardware. Use approved lab systems and observe resource and thermal limits.

## Git setup

To work on a local clone, copy the repository URL from GitHub and run `git clone` with that URL. Commit changes from the cloned project directory. Keep credentials and confidential employer material out of public commits.
