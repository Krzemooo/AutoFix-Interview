---
name: language
description: All written project text is English; only chat replies may be Polish.
---

# Language rule

- **Everything written to the repo is in English**: `.md` files, `docs/`, README, code comments, commit messages, UI strings, JSON sample data, script and hook messages, identifiers.
- **Chat replies** to the user may be Polish (or hybrid). Never copy that language into files.
- The user's prompts may be mixed Polish/English. Translate intent, write the result in English.
- Keep wording plain and short; no marketing tone.
- Before finishing a task, check the files you touched for Polish text, for example:
  `grep -rnP '[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]' <paths>`
- Exception: proper names and the product's Polish sample content only if it is a deliberate localisation (default app language is English; i18n is "what next").
