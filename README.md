# EUAA Interpretation Curriculum (`euaa-interpretation-curriculum`)

A structured e-learning development repository for the **Asylum Interpretation Training Curriculum**, organized into modular HTML lessons, interactive JSON-driven simulations, media assets, governance documentation, and Moodle/LMS release backups.

---

## 📋 Project Overview

This repository separates **instructional governance and source files** (`00_`, `01_`) from **runtime course deliverables** (`02_`, `03_`, `04_`) and **LMS deployment packages** (`05_`).

- **Target Platform:** Moodle / SCORM-compliant Learning Management Systems (LMS)
- **Content Format:** Modular HTML5 lessons paired with decoupled JavaScript/CSS simulation modals
- **Curriculum Scope:** 9 core modules covering asylum procedures, professional ethics, interview techniques, vulnerable applicants, interpreter well-being, and certification

---

## 📂 Repository Structure

```text
euaa-interpretation-curriculum/
├── 00_GOVERNANCE_AND_TRACKING/
│   ├── Change_Log.md
│   ├── FOLDER_INFO.md
│   ├── Master_Content_Inventory.csv
│   ├── Naming_Conventions_SOP.md
│   └── QA_Accessibility_Checklist.md
├── 01_SOURCE_DOCUMENTS/
│   ├── FOLDER_INFO.md
│   ├── Raw_Reference_Guides/
│   │   └── FOLDER_INFO.md
│   └── Storyboards_and_Scripts/
│       └── FOLDER_INFO.md
├── 02_COURSE_CONTENT_HTML/
│   ├── 01_Introduction_and_Orientation/
│   │   ├── 01_00_Welcome_and_Overview.html
│   │   └── FOLDER_INFO.md
│   ├── 02_Overview_of_Asylum_Procedure/
│   │   ├── 02_01_International_Protection_and_the_Asylum_Procedure.html
│   │   ├── 02_01_International_Protection_and_the_Asylum_Procedure.md
│   │   ├── 02_02_Rights_and_Obligations_of_the_Applicant.html
│   │   ├── 02_03_01_Filing_an_application.html
│   │   ├── 02_03_02_Admissibility_Interview.html
│   │   ├── 02_03_03_Examining_the_application.html
│   │   ├── 02_03_04_Communicating_the_decision.html
│   │   ├── 02_03_05_Second_instance_procedure.html
│   │   ├── 02_03_06_End_of_international_protection.html
│   │   ├── 02_04_01_Preparing.html
│   │   ├── 02_04_02_Opening.html
│   │   ├── 02_04_03_Conducting.html
│   │   ├── 02_04_04_Closing.html
│   │   └── FOLDER_INFO.md
│   ├── 03_Key_Principles_of_Interpreting/
│   │   ├── 03_01_Professionalism_and_Integrity.html
│   │   ├── 03_02_Accuracy_and_Completeness.html
│   │   ├── 03_03_Confidentiality.html
│   │   ├── 03_04_Impartiality_and_Neutrality.html
│   │   └── FOLDER_INFO.md
│   ├── 04_Interpreting_in_Asylum_Interviews/
│   │   ├── 04_01_00_Interpreting_in_Asylum_Interviews.html
│   │   ├── 04_01_01_Power_imbalance.html
│   │   ├── 04_01_02_Transcultural_Communication.html
│   │   ├── 04_01_03_Terminology.html
│   │   ├── 04_01_Communication_and_Language.html
│   │   ├── 04_02_00_Before_the_Interview.html
│   │   ├── 04_03_01_Consecutive_Interpretation.html
│   │   ├── 04_03_02_Sight_Translation.html
│   │   ├── 04_03_03_Note-taking.html
│   │   ├── 04_03_04_Strategies_of_Interpretation.html
│   │   ├── 04_03_During_the_Interview.html
│   │   ├── 04_04_After_the_Interview.html
│   │   ├── 04_05_Remote_Interpretation.html
│   │   └── FOLDER_INFO.md
│   ├── 05_Interpreting for Applicants in a Vulnerable Situation/
│   │   ├── 05_01_00_Vulnerability_in_the_Asylum_Procedure.html
│   │   ├── 05_02_00_Groups_in_vulnerable_situations.html
│   │   ├── 05_02_01_Children.html
│   │   ├── 05_02_03_Victims_of_sexual_and_gender-based_violence.html
│   │   ├── 05_02_04_Victims_of_human_trafficking.html
│   │   ├── 05_02_05_Victims_of_torture_or_other_forms_of_violence.html
│   │   ├── 05_02_06_Persons_with_mental_health_issues.html
│   │   ├── 05_02_07_Persons_with_physical_or_intellectual_disabilities.html
│   │   ├── 05_03_00_Strategies_for_interpreting_for_applicants_in_a_vulnerable_situation.html
│   │   ├── 05_03_01_Contributing_to_an_atmosphere_of_trust.html
│   │   ├── 05_03_02_Cooperating_with_the_applicant_and_the_interviewer.html
│   │   ├── 05_03_03_Interpreting_for_children.html
│   │   ├── 05_03_04_Interpreting_for_LGBTIQ_persons.html
│   │   └── FOLDER_INFO.md
│   ├── 06_Taking Care of Your Well-Being/
│   │   ├── 06_01_Stress.html
│   │   ├── 06_02_Impact_of_Traumatic_Narratives.html
│   │   ├── 06_03_01_Short-term_strategies.html
│   │   ├── 06_03_02_Long-term_strategies.html
│   │   ├── 06_03_Coping_strategie.html
│   │   └── FOLDER_INFO.md
│   ├── 07_Assessment & Certification/
│   │   └── FOLDER_INFO.md
│   ├── 08_Resources & Downloads/
│   │   └── FOLDER_INFO.md
│   ├── 09_Support & Feedback/
│   │   └── FOLDER_INFO.md
│   └── FOLDER_INFO.md
├── 03_INTERACTIVE_SIMULATIONS/
│   ├── data/
│   │   ├── 02_01_asylum_procedure.json
│   │   ├── 02_02_Rights_and_Obligations_of_the_Applicant.json
│   │   ├── 02_03_01_Filing_an_application.json
│   │   └── FOLDER_INFO.md
│   ├── styles/
│   │   ├── FOLDER_INFO.md
│   │   └── sim-modal.css
│   ├── FOLDER_INFO.md
│   └── sim-modal.js
├── 04_MEDIA_ASSETS/
│   ├── FOLDER_INFO.md
│   ├── Icons_and_Graphics/
│   │   └── FOLDER_INFO.md
│   └── Video_and_Audio/
│       └── FOLDER_INFO.md
├── 05_MOODLE_EXPORTS_AND_BACKUPS/
│   ├── Archive/
│   │   └── FOLDER_INFO.md
│   ├── FOLDER_INFO.md
│   └── Production_Releases/
│       ├── FOLDER_INFO.md
│       └── backup-moodle2-course-6-ASYLUM-INTERP-2024_N-20261223-0925.mbz
└── README.md
```

---

## 🗂️ Directory Breakdown

| Directory | Purpose | Included in LMS Build? |
| :--- | :--- | :---: |
| **`00_GOVERNANCE_AND_TRACKING/`** | Project tracking logs, master content inventory CSV, naming standards SOP, and WCAG/QA accessibility checklists. | ❌ No |
| **`01_SOURCE_DOCUMENTS/`** | Original reference manuals, scripts, and instructional design storyboards prior to HTML conversion. | ❌ No |
| **`02_COURSE_CONTENT_HTML/`** | Core curriculum pages organized into 9 numbered modules (`01_`–`09_`) using `MM_CC_SS_` prefixes for Book → Chapter → Subchapter hierarchy. | ✅ Yes |
| **`03_INTERACTIVE_SIMULATIONS/`** | Interactive scenario engine (`sim-modal.js`, `sim-modal.css`) and lesson-specific JSON scenario datasets (`data/`). | ✅ Yes |
| **`04_MEDIA_ASSETS/`** | Centralized repository for icons, graphics, audio, and video referenced across HTML pages. | ✅ Yes |
| **`05_MOODLE_EXPORTS_AND_BACKUPS/`** | Packaged Moodle course backups (`.mbz`) for production deployment and version archiving. | ❌ No (Output) |

---

## 📚 Curriculum Modules (`02_COURSE_CONTENT_HTML`)

1. **Module 01 – Introduction and Orientation:** Course welcome, navigation guidance, and learning objectives.
2. **Module 02 – Overview of Asylum Procedure:** International protection principles, applicant rights/obligations, application lifecycle (filing to second instance), and interview phases.
3. **Module 03 – Key Principles of Interpreting:** Professionalism, integrity, accuracy, completeness, confidentiality, impartiality, and neutrality.
4. **Module 04 – Interpreting in Asylum Interviews:** Power dynamics, transcultural communication, terminology, pre/during/post-interview workflows (consecutive interpreting, sight translation, note-taking), and remote interpretation.
5. **Module 05 – Interpreting for Applicants in a Vulnerable Situation:** Working with children, SGBV/trafficking/torture survivors, persons with mental health issues or disabilities, and LGBTIQ applicants.
6. **Module 06 – Taking Care of Your Well-Being:** Managing occupational stress, secondary trauma from traumatic narratives, and short-/long-term coping strategies.
7. **Module 07 – Assessment & Certification:** Final evaluations and certification criteria *(in development)*.
8. **Module 08 – Resources & Downloads:** Reference glossaries, job aids, and downloadable guides *(in development)*.
9. **Module 09 – Support & Feedback:** Technical assistance and learner feedback channels *(in development)*.

---

## 🎮 Interactive Simulations (`03_INTERACTIVE_SIMULATIONS`)

Interactive decision-making scenarios are decoupled from static lesson HTML files for easier maintenance and localization:

- **`sim-modal.js`:** Core modal controller that loads scenario JSON files dynamically and renders interactive branching prompts.
- **`styles/sim-modal.css`:** Dedicated styling for simulation overlays and accessible UI controls.
- **`data/*.json`:** Lesson-mapped scenario data following the `MM_CC_[SS]_<topic>.json` naming convention (e.g., `02_01_asylum_procedure.json`).

---

## 🛠️ Authoring & Deployment Guidelines

- **Naming Conventions:** Follow `00_GOVERNANCE_AND_TRACKING/Naming_Conventions_SOP.md` when adding new subchapters or simulation JSON files. Every folder includes a `FOLDER_INFO.md` describing its local scope.
- **Relative Paths for SCORM / LMS Packaging:** When bundling for SCORM or Moodle HTML hosting, package **`02_COURSE_CONTENT_HTML/`**, **`03_INTERACTIVE_SIMULATIONS/`**, and **`04_MEDIA_ASSETS/`** together at the package root so relative links between HTML lessons, simulation scripts, and media assets remain intact.
- **Accessibility & QA:** Verify all new HTML pages and interactive modals against `00_GOVERNANCE_AND_TRACKING/QA_Accessibility_Checklist.md` before committing or generating a new `.mbz` release.
- **Changelog:** Record all structural updates, content revisions, and release builds in `00_GOVERNANCE_AND_TRACKING/Change_Log.md`.
