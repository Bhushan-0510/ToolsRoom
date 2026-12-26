# Adding a Tool to Tools Hub

Follow these steps to add a new tool while keeping the registry, pre-rendering, and bundle isolation intact:

1. **Create the tool folder** under `src/tools/<category>/<tool-id>/` using kebab-case for `<tool-id>`.
2. **Implement pure logic** in `logic.js` (no React or DOM imports) and write unit tests in `logic.test.js`.
3. **Implement the UI** in `index.jsx` as a default-exported React component with no required props. Use shared primitives from `src/components/tool-ui/` and never import from another tool.
4. **Register the tool** in `src/registry/tools.js` with `isActive: false`, `dateAdded: "YYYY-MM-DD"`, at least 3 keywords, a valid icon name from `src/registry/icon-names.js`, and `seo` + `content` (`howItWorks` and `faq`).
5. **Validate and test**:
   ```bash
   npm run validate
   npm test
   npm run lint
   ```
6. **Preview locally**: Set `isActive: true` when ready, run `npm run build` and `npm run preview`, and verify the tool route in your browser.
7. **Commit and push** once `validate`, `lint`, `test`, `test:e2e`, and `build` all pass.
