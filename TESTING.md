# Testing Guide for react-native-sheet2

The library has two test layers: fast JavaScript unit tests (Jest) and native end-to-end tests (Detox).

| Layer | Tool | Tests | Location | Runs in CI |
|-------|------|-------|----------|------------|
| Unit | Jest + @testing-library/react-native | 80 in 7 suites | `src/__tests__/` | Yes |
| E2E | Detox | 22 in 4 spec files | `e2e/` | No |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests with coverage (`npm test -- --maxWorkers=2 --coverage`), the library build and the Android and iOS example builds. It does not run Detox: E2E tests are run by hand on a simulator or emulator.

## Quick Start

```bash
# Unit tests
npm test

# Unit tests with coverage
npm test -- --coverage

# E2E on iOS
npm run test:e2e:build:ios
npm run test:e2e:ios

# E2E on Android
npm run test:e2e:build:android
npm run test:e2e:android
```

## Unit Tests (Jest)

Unit tests cover the JavaScript side: components, props, the sheet API, queue behavior and logging. The native module is mocked (`jest.setup.js`), so they do not cover native rendering, animations, gestures, insets or the backdrop.

### Test Files

| File | Tests | Covers |
|------|-------|--------|
| `FittedSheet.test.tsx` | 22 | Core component, props, data, scroll view |
| `SheetProvider.test.tsx` | 7 | Provider and context |
| `NamedSheets.test.tsx` | 11 | Named sheets API |
| `GlobalSheets.test.tsx` | 14 | Global sheets API |
| `EdgeCases.test.tsx` | 20 | Edge cases and complex scenarios |
| `Logger.test.tsx` | 3 | Logging, off by default, `enableLogs` |
| `Utils.test.tsx` | 3 | `viewportSize()` |
| **Total** | **80** | |

### Code Coverage

Output of `npm test -- --coverage`:

```
Test Suites: 7 passed, 7 total
Tests:       80 passed, 80 total

File                         | % Stmts | % Branch | % Funcs | % Lines
All files                    |   80.74 |    83.33 |      72 |   79.54
 FittedSheet.tsx             |   77.61 |    82.69 |   68.75 |   76.56
 GlobalSheetView.tsx         |   82.05 |       75 |      70 |   81.81
 NativeSheet.ts              |       0 |        0 |       0 |       0
 PublicSheetView.tsx         |   87.09 |    91.66 |   88.88 |   84.61
 SheetTreeLog.ts             |   33.33 |      100 |       0 |   33.33
 SheetViewNativeComponent.ts |       0 |      100 |     100 |       0
 logger.ts                   |     100 |      100 |     100 |     100
```

### Running Unit Tests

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

## E2E Tests (Detox)

E2E tests run the example app on a simulator or emulator and check real native behavior: rendering, swipe to dismiss, scroll view integration, max height and padding.

### Test Files

| File | Tests |
|------|-------|
| `sheet.test.ts` | 4 |
| `comprehensive-sheet.test.ts` | 10 |
| `max-height-padding.test.ts` | 2 |
| `scrollview-wrapping.test.ts` | 6 |
| **Total** | **22** |

Detox is not part of CI, so there is no recorded pass rate here. Run the suites on your device before relying on them.

### Test Screen

The specs drive `example/src/screens/modal/E2ETestScreen.tsx` through `testID`s, for example `open-basic-sheet-button`, `basic-sheet-content`, `close-basic-sheet-button`, `open-max-height-sheet-button`, `open-scrollview-wrapped-button`.

### Running E2E Tests

Detox configurations live in `.detoxrc.js` (`ios.sim.debug`, `android.emu.debug`).

#### iOS

```bash
# Prerequisites
brew tap wix/brew
brew install applesimutils

# Build and test
npm run test:e2e:build:ios
npm run test:e2e:ios

# One spec
npx detox test e2e/sheet.test.ts --configuration ios.sim.debug
```

#### Android

The emulator name is set in `.detoxrc.js` (`avdName`).

```bash
# Build and test
npm run test:e2e:build:android
npm run test:e2e:android

# One spec
npx detox test e2e/sheet.test.ts --configuration android.emu.debug
```

## Troubleshooting

### Unit Tests

- Slow runs: limit workers with `--maxWorkers=2`, or run `--onlyChanged`.
- Coverage looks off: check `collectCoverageFrom` in `jest.config.js`.

### E2E Tests

- iOS build fails: `cd example/ios && pod install`, then clean the build.
- Android emulator issues: cold boot it with `emulator -avd <avdName> -no-snapshot-load`.
- Flaky tests: raise timeouts, add `waitFor` calls, check that animations are not interfering.

## Documentation

- [Unit Tests README](src/__tests__/README.md)
- [E2E Tests README](e2e/README.md)
- [Detox Documentation](https://wix.github.io/Detox/)

## Contributing

Before sending a change:

```bash
npm test
npm run typecheck
npm run lint
```
