# Systems Study Lab

A free, offline interactive study guide for systems software interviews, built around the public NVIDIA System Software Engineer posting JR2030549.

The course covers C/C++, operating systems, Linux drivers, PC and GPU architecture, concurrency, validation and debugging. It is an independent learning project and is not affiliated with or endorsed by NVIDIA.

## Open the course

Open [systems-study-lab.html](systems-study-lab.html) in a browser. No installation or account is required.

The interactive course contains 30 lessons and 120 animated steps. Each lesson includes study notes, worked examples, code, interview questions and a practice task. Progress is stored in the current browser.

Read the complete [study notes](systems-study-notes.md) in Markdown. Start with Role overview for the suggested five-week plan.

## Run the editable version

From the project directory, run

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The editable interface uses `index.html`, `styles.css`, `course.js` and `app.js`.

## Build and test

Node.js is needed only to rebuild or test the project.

```sh
node build.js
node tests/smoke.cjs
```

The build generates the standalone HTML and Markdown notes. Edit `course.js` for lesson content and `app.js` for the player and diagrams.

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
| `course.js` | Lessons, references and worked examples |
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
