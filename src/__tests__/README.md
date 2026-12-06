# Unit tests for react-native-sheet2

Jest unit tests for the JavaScript side of the library. The native module is mocked, so native rendering, animations and gestures are covered by the Detox tests in `e2e/` instead (see `TESTING.md`).

## Results

Output of `npm test -- --coverage`: 7 suites, 80 tests, all passing.

| File                        | Statements | Branches | Functions | Lines  |
|-----------------------------|-----------|----------|-----------|--------|
| All files                   | 80.74%    | 83.33%   | 72%       | 79.54% |
| FittedSheet.tsx             | 77.61%    | 82.69%   | 68.75%    | 76.56% |
| GlobalSheetView.tsx         | 82.05%    | 75%      | 70%       | 81.81% |
| PublicSheetView.tsx         | 87.09%    | 91.66%   | 88.88%    | 84.61% |
| SheetTreeLog.ts             | 33.33%    | 100%     | 0%        | 33.33% |
| logger.ts                   | 100%      | 100%     | 100%      | 100%   |
| NativeSheet.ts, SheetViewNativeComponent.ts | 0% | 0% / 100% | 0% / 100% | 0% |

## Test Files

### FittedSheet.test.tsx (22 tests)
The core FittedSheet component: rendering and visibility, props, data passing, scroll view attachment, root view styling.

### SheetProvider.test.tsx (7 tests)
The SheetProvider component: rendering with and without the global sheet view, props inheritance, multiple and nested children.

### NamedSheets.test.tsx (11 tests)
The named sheets API: `presentFittedSheet()`, `dismissFittedSheet()`, `dismissFittedSheetsAll()`, `dismissFittedPresented()`, `attachScrollViewToFittedSheet()`, name conflict warnings.

### GlobalSheets.test.tsx (14 tests)
The global sheets API: `presentGlobalFittedSheet()`, `dismissGlobalFittedSheet()`, `attachScrollViewToGlobalFittedSheet()`, rapid operations, props inheritance from SheetProvider.

### EdgeCases.test.tsx (20 tests)
Non-dismissable sheets, rapid show and hide, data edge cases, queue behavior, size constraints, unmounting while shown.

### Logger.test.tsx (3 tests)
Logging is silent by default, turns on after enabling, and follows the `enableLogs` prop of SheetProvider.

### Utils.test.tsx (3 tests)
`viewportSize()`.

## Running Tests

```bash
# All tests
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test -- --coverage

# One file
npm test -- FittedSheet

# Tests matching a name
npm test -- --testNamePattern="should present"
```

## Configuration

- Framework: Jest with the React Native preset
- Testing Library: `@testing-library/react-native` ^13.3.3
- Test renderer: `react-test-renderer` 19.1.0
- `jest.config.js`: Jest configuration
- `jest.setup.js`: environment setup and native module mocks

## Limitations

- Dismiss methods are checked to run without errors; actual native dismissal and `onSheetDismiss` callbacks need the native module and are not triggered here.
- Sheet animations are not tested.
- For native behavior use the Detox tests: `npm run test:e2e:ios` or `npm run test:e2e:android`. CI runs only the unit tests.
