# Learning report: 2026-12-11

**Phase 1 · Day 1/14** (scheduled for Dec 14, done early) · Item 1: Basic of OOP · Mode: fast track

## Covered (per plan sheet)
- **1. Basic of OOP**: Class, Object, Attribute, Method, Constructor, Stack & Heap, Static, This
- Earlier (Dec 10): Java 25 setup instructions + Phase 1 entry test (14/30)

## Key concepts
| Concept | Summary |
|---|---|
| Stack | One stack per thread. Each method call creates a frame (local variables, parameters); the frame is destroyed when the method completes |
| Heap | Memory shared by all threads, holding every object and array. The GC reclaims objects that are no longer reachable |
| Reference | A value that points to an object, not the object itself. Java is always pass-by-value: what gets copied into a parameter is the reference |
| Constructor | Initialization order: allocate and set default values → superclass constructor → field initializers → constructor body. Java 25 (JEP 513) allows assigning fields before `super()` |
| static | Belongs to the class, one copy only. Static methods are bound at compile time, so they cannot be overridden (only *hidden*) |
| this | Always the current object. Unlike JS, Java never "loses this" when a method is passed as a callback |

## Outcome questions
"Understand more on OOP":
- ✔ Where objects and reference variables live
- ✔ What happens when `new Product()` runs
- ✔ Why `==` on two objects with equal content can return `false`
- ✖ Pass-by-value: does reassigning a parameter affect the caller's variable? (missed in quiz)
- ✖ Why static methods cannot be overridden (missed in quiz)

## Not yet solid
- Reassigning a parameter (`c = new Cart()`) does not change the caller's variable
- `new String("x")` always creates a new object, so `==` against a literal is `false`. **Missed twice** (entry test and quiz)
- Static methods bind to the declared type, decided at compile time

## Quiz
- **5/8**. Day 1 material: 4/6. Entry-test review: 1/2
- Self-explanation (stack/heap/reference): all 4 points correct, consistent with JVMS §2.5–2.6 and JLS §12.5. Still to add: (1) constructor initialization order, (2) the default `Object.equals` is also `==`
- Follow-up "predict the output" exercise on the 3 gaps (2 questions): skipped. The 3 gaps are reviewed in the Day 2 quiz

## Plan sheet status
- Item 1 (Basic of OOP): **Done?** ticked, with a note in the Note column
- Items 2–5 are still part of the 4-day OOP block (D1–D4), not started

## Plan for tomorrow
- **Day 2**: item 2 Encapsulation + item 3 Inheritance (part 1). Fast track
- Videos: TITV 48 (access modifiers), Telusko #51 (this & super)
- Review the 3 gaps above with "predict the output" exercises
- Environment: install JDK 25 to run the code samples (not installed yet)
