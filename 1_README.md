# ExpenseFlow (3-file package)

This package has only 3 files:
1. `1_README.md` (this file)
2. `2_expenseflow-project.json` (the entire project: backend, frontend, Android scripts, database, docs)
3. `3_unpack.mjs` (rebuilds the normal project folder)

## Unpack
Install Node.js 20+ (https://nodejs.org). Put the 3 files in one folder, open a terminal there and run:

    node 3_unpack.mjs

This creates an `ExpenseFlow/` folder with the full project. Then:

    cd ExpenseFlow
    npm run install:all
    npm test

and follow `ExpenseFlow/documentation/SETUP_GUIDE.md` for PostgreSQL, running the app, and building the Android APK.

## Honest status
All source is written. Only the finance, sync and recurring logic has been tested (20 unit tests pass). The backend, screens, database migration and Android build have NOT been run, and no APK exists yet. Read `ExpenseFlow/documentation/FINAL_REPORT.md` for details.
