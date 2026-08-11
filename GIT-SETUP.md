# Git Setup Instructions

Git was not available on the machine when deliverables were finalized. Follow these steps to initialize the repository with iterative commits before submission.

## 1. Install Git

Download from https://git-scm.com/download/win or run:

```powershell
winget install --id Git.Git -e
```

## 2. Initialize and commit (iterative)

```powershell
cd "C:\Users\Jaspreet Singh\Projects\qa-ai-practical-assessment"

git init
git add requirements-and-planning.md project-info.md readme.md .gitignore
git commit -m "Add requirements analysis, project info, and root README"

git add FunctionalTestCase/
git commit -m "Add manual functional test suite (8 cases)"

git add ai-prompts/
git commit -m "Add AI prompt history for assessment lifecycle"

git add PrismStructure/api/ PrismStructure/tests/api/ PrismStructure/playwright.config.js PrismStructure/package.json PrismStructure/package-lock.json
git commit -m "Add Playwright API automation with Prism clients"

git add PrismStructure/ui/ PrismStructure/tests/ui/
git commit -m "Add Playwright UI automation with page objects"

git add PrismStructure/execution-reports/ PrismStructure/README.md PrismStructure/.gitignore
git commit -m "Add execution reports and framework documentation"
```

## 3. Push to public remote

```powershell
git remote add origin <your-public-repo-url>
git branch -M main
git push -u origin main
```

## Notes

- Do **not** squash into a single commit — evaluators expect iterative development history
- Ensure `npm run test` passes (16/16) before pushing
- Share the public repository URL with evaluators
