# Naming Conventions

Consistent naming keeps the repository organized, predictable, and easy to navigate across different operating systems.

## General Rules
* **No spaces:** Always separate words using underscores (`_`) or hyphens (`-`).
* **Standard characters only:** Stick to letters (`a-z`, `A-Z`), numbers (`0-9`), underscores, and hyphens. Avoid special characters (`@`, `#`, `$`, `%`, `&`).
* **Be descriptive:** Use clear, meaningful names instead of generic labels like `temp`, `new`, or `test`.

---

## Folders
Use **two-digit numeric prefixes** with **Title_Snake_Case** so folders sort in chronological or logical order.

* **Format:** `00_Section_Name`
* **Examples:**
  * `01_Project_Setup`
  * `02_Data_Cleaning`
  * `03_Exploratory_Analysis`

---

## Files

### Documentation & Info Files
Use **UPPER_SNAKE_CASE** for high-visibility markdown files so they stand out at the top of directory listings.

* **Format:** `DESCRIPTIVE_NAME.md`
* **Examples:**
  * `README.md`
  * `FOLDER_INFO.md`
  * `CONTRIBUTING.md`

### Code, Scripts & Assets
Use **lowercase snake_case** for standard source files, scripts, and data assets.

* **Format:** `descriptive_name.ext`
* **Examples:**
  * `load_data.py`
  * `clean_records.sql`
  * `user_metrics.csv`

---

## Summary Table

| Item Type | Case Style | Separator | Example |
| :--- | :--- | :--- | :--- |
| **Folders** | `00_Title_Case` | Underscore (`_`) | `05_Final_Report` |
| **Key Docs** | `UPPER_CASE` | Underscore (`_`) | `FOLDER_INFO.md` |
| **Scripts / Data** | `lowercase` | Underscore (`_`) | `process_data.py` |
