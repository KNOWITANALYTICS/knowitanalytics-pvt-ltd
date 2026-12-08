The error is happening because your downloaded local package.json still has the older "esbuild": "^0.25.0" line, and npm 11 strictly enforces peer dependencies with Vite 8.
Choose either of the two quick solutions below:


Solution 1: Run with --legacy-peer-deps (Fastest)
In your PowerShell terminal, simply run:
code
Powershell
npm install --legacy-peer-deps
Then start the server:
code
Powershell
npm run dev


Solution 2: Update esbuild in your local package.json
Open package.json on your computer in VS Code or Notepad.
Under "devDependencies", find:
code
JSON
"esbuild": "^0.25.0",
Change it to:
code
JSON
"esbuild": "^0.28.0",
Save the file and run:
code
Powershell
npm install
npm run dev


Once started, open your browser at http://localhost:3000 to see the website!