# Content data format (site/data/*.js)

Every data file is plain JS of the form `window.X = window.X || []; window.X.push(<ONE VALID JSON VALUE>);`
so it can be validated with Python: strip the prefix up to the first `push(` and the trailing `);`, then `json.loads`.
No comments, no trailing commas, no JS-only syntax inside the JSON. UTF-8.

Audience: Thai student with weak English, 1-3 days before TU-GET PBT. All explanations (`exp`, lesson text)
in plain, friendly Thai; English only for examples/questions. Never mention a target score.

## Question objects (shared)

Multiple choice:
```json
{"q": "Question text (English). Use ____ for a blank.", "opts": ["A text","B text","C text","D text"], "ans": 2, "exp": "เหตุผลภาษาไทยสั้น ๆ ว่าทำไมข้อนี้ถูก + ทำไมตัวลวงผิด", "tag": "sv-agreement"}
```
`ans` is the 0-based index of the correct option. `tag` = short topic slug (see list below), optional for reading.

Error identification (find the wrong underlined part) — no `opts`; mark the 4 underlined parts inline as `{A|text}` `{B|text}` `{C|text}` `{D|text}` in order:
```json
{"type": "error", "q": "The number of students who {A|have} applied {B|for} the course {C|are} increasing {D|rapidly}.", "ans": 2, "fix": "is", "exp": "ประธานคือ The number (เอกพจน์) → ต้องใช้ is ไม่ใช่ are", "tag": "sv-agreement"}
```
`ans` 0-3 = A-D. `fix` = the correct replacement.

Synonym item: put the target word in the sentence wrapped in `**word**`:
```json
{"q": "The new road will **alleviate** traffic in the city centre.", "opts": ["worsen","lessen","measure","divert"], "ans": 1, "exp": "alleviate = บรรเทา ลดลง = lessen", "tag": "synonym"}
```

Grammar tags: sv-agreement, verb-form, tense, passive, parallel, sentence-structure, connector (because/because of, although/despite...), relative, gerund-infinitive, participle, word-form, article, preposition, comparison, conditional, subjunctive, inversion, pronoun, usage (confused words).

## Mock test file (site/data/mockN.js) — `window.MOCKS`

```json
{
  "id": "mock1",
  "title": "Mock Test 1",
  "sections": [
    {"name": "Structure", "groups": [
      {"type": "error", "instr": "Choose the ONE underlined word or phrase that must be changed to make the sentence correct.", "items": [ ...15 error items... ]},
      {"type": "complete", "instr": "Choose the word or phrase that best completes the sentence.", "items": [ ...10 MC items... ]}
    ]},
    {"name": "Vocabulary", "groups": [
      {"type": "cloze", "instr": "Choose the best word for each numbered blank.", "title": "Passage title", "passage": "Text with blanks written as [1], [2] ... numbered within this passage.", "items": [ {"opts": [...], "ans": 0, "exp": "..."} ...one per blank, in order... ]},
      {"type": "cloze", "...": "second passage"},
      {"type": "synonym", "instr": "Choose the word or phrase closest in meaning to the word in bold.", "items": [ ...synonym items... ]}
    ]},
    {"name": "Reading", "groups": [
      {"type": "reading", "title": "Passage title", "passage": "Paragraphs separated by \n\n.", "items": [ ...MC items, q may say 'In paragraph 2, the word \"x\" is closest in meaning to'... ]}
    ]}
  ]
}
```
Counts per mock: Structure 25 (15 error + 10 complete), Vocabulary 25 (2 cloze passages totalling ~12-14 blanks + rest synonyms), Reading 50 (6 passages, 350-550 words each, 7-10 questions each; mix: 1 main idea/title, 3-4 detail, 1 reference "it/they refers to", 1-2 vocab-in-context, 1 inference, 1 EXCEPT/NOT TRUE).

## Lessons file (site/data/lessons.js) — `window.LESSONS`, push ONE array of lesson objects

```json
{
  "id": "g1",
  "unit": "Structure",          // "เริ่มต้น" | "Structure" | "Vocabulary" | "Reading" | "วันสอบ"
  "title": "หาประธาน-กริยาแท้ก่อนเสมอ",
  "mins": 15,
  "steps": [
    {"h": "Step heading (Thai)", "html": "Short HTML: <p>, <ul><li>, <b>, <table class='t'>, <div class='tip'>, <div class='trap'>, <div class='ex'>English example<br><small>คำแปลไทย</small></div>. Keep each step short (one screen)."}
  ],
  "quiz": [ ...6-10 question objects (MC or error type) ... ]
}
```
In lesson HTML, wrap an English example sentence in `<span class='say'>...</span>` to give it a 🔊 speak button.
