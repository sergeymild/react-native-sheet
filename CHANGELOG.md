# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [7.12.7] - 2026-12-06

### Fixed
- `dismissGlobalFittedSheet(name)` closes the sheet with the native animation and then calls `onDismiss`; before, the sheet vanished at once and `onDismiss` was never called.
- Android: an inline sheet and a footer stay open after a full-screen modal shown above them is closed.

## [7.12.6] - 2026-12-06

### Fixed
- iOS: `dismissFittedSheetsAll()` closes every stacked sheet, not only the top one.

### Changed
- README rewritten: GIF demos, full API reference, comparison with other sheets, migration guide from `@gorhom/bottom-sheet`.
- npm description and keywords describe the package for search.
- Example app: a Showcase screen and a screen for every feature, grouped by feature; runs with `yarn example:ios` / `yarn example:android`; builds on Xcode 27.

## [7.12.5] - 2026-12-03

### Fixed
- Android: the sheet animates out when it is hidden from JS.

### Changed
- The package is published to npm as `react-native-sheet2`. The stale `lib` build and the test keystore are left out of the tarball.

## [7.12.4] - 2026-11-27

### Changed
- JS and native logs are off by default. Turn them on with `SheetProvider` `enableLogs`.

### Fixed
- iOS: key window status goes back to the previous window when a sheet is dismissed.

## [7.12.3] - 2026-10-28

### Fixed
- Android: the topmost sheet is dismissed even when a dialog sits above it.

## [7.12.2] - 2026-10-07

### Fixed
- iOS: the footer follows its content height.
- iOS: scroll handoff in expandable sheets.

## [7.12.1] - 2026-10-06

### Fixed
- Android: inline sheet content no longer appears twice in the view tree.

## [7.12.0] - 2026-09-29

### Added
- `dismissOnOverlayTap`, `overlayOpacity` and `collapsedHeight` params.
- Android: overlay opacity, tap-outside flag and inline snap points.
- iOS: overlay opacity, tap-outside flag and inline snap points.
- Footer presentation pinned above inline sheets, on Android and iOS.

### Fixed
- A dismiss command is never sent while unmounting; Android drops the sheet with its view.
- iOS: with a transparent overlay only touches outside the card pass through.
- Android: the keyboard is hidden when an inline sheet with a focused input is dismissed.
- The sheet placeholder never takes touches; the footer spans the full screen height.
- Android: touches outside inline sheets reach React Native views behind.

## [7.11.0] - 2026-09-16

### Added
- The sheet reports which views it moved, so a mounting crash can be attributed.

## [7.10.2] - 2026-07-12

### Fixed
- iOS: guard a nil `contentViewWidthConstraint` in `updateMaxWidth`.

## [7.10.1] - 2026-07-10

### Fixed
- A horizontally centered sheet is dismissed on side taps in bottom mode.

## [7.10.0] - 2026-07-09

### Added
- Centered presentation mode on iOS and Android with the `presentationStyle` and `centerAnimation` props.
- Centered example screen.

### Fixed
- Android: centered sheet dismiss animation and landscape centering.

## [7.9.3] - 2026-07-01

### Fixed
- The sheet overlay is shown in iOS modal presentation; overlay example added.

## [7.9.2] - 2026-06-24

### Fixed
- Android: sheet presses are stabilized.

## [7.9.1] - 2026-06-24

### Added
- Sheet overlay support.

## [7.9.0] - 2026-04-28

### Fixed
- In-flight JS touches are cancelled when an inline sheet is dragged.

## [7.8.0] - 2026-04-23

### Added
- iOS: `fullScreenModal` can be presented over an inline sheet through child view controller containment.

### Fixed
- iOS build.

## [7.7.0] - 2026-04-22

### Added
- Android inline presentation mode.

### Changed
- Sheet touch sync is unified; the `@gorhom/portal` workaround is dropped.

## [7.6.4] - 2026-04-08

### Fixed
- Android build.

## [7.6.3] - 2026-04-07

### Added
- iOS inline presentation mode.

## [7.6.2] - 2026-04-07

### Added
- Configurable `windowLevel` for the iOS bottom sheet.

## [7.6.1] - 2026-04-04

### Changed
- Maintenance release.

## [7.6.0] - 2026-02-20

### Fixed
- iOS: the dismiss direction with an inverted `FlatList`.

## [7.5.0] - 2026-02-17

### Fixed
- Android: the dismiss direction with an inverted `FlatList`.

## [7.4.0] - 2026-01-29

### Fixed
- Android: crash when the fragment is restored by the system.

## [7.3.0] - 2026-01-15

### Changed
- The repository uses npm instead of yarn.

## [7.2.0] - 2025-11-24

### Changed
- Unit tests and documentation added.

## [7.1.0] - 2025-10-26

### Added
- Global sheet API.

### Changed
- README updated.

## [7.0.0] - 2025-09-29

### Changed
- Maintenance release.

[Unreleased]: https://github.com/sergeymild/react-native-sheet/compare/7.12.7...HEAD
[7.12.7]: https://github.com/sergeymild/react-native-sheet/compare/7.12.6...7.12.7
[7.12.6]: https://github.com/sergeymild/react-native-sheet/compare/7.12.5...7.12.6
[7.12.5]: https://github.com/sergeymild/react-native-sheet/compare/7.12.4...7.12.5
[7.12.4]: https://github.com/sergeymild/react-native-sheet/compare/7.12.3...7.12.4
[7.12.3]: https://github.com/sergeymild/react-native-sheet/compare/7.12.2...7.12.3
[7.12.2]: https://github.com/sergeymild/react-native-sheet/compare/7.12.1...7.12.2
[7.12.1]: https://github.com/sergeymild/react-native-sheet/compare/7.12.0...7.12.1
[7.12.0]: https://github.com/sergeymild/react-native-sheet/compare/7.11.0...7.12.0
[7.11.0]: https://github.com/sergeymild/react-native-sheet/compare/7.10.2...7.11.0
[7.10.2]: https://github.com/sergeymild/react-native-sheet/compare/7.10.1...7.10.2
[7.10.1]: https://github.com/sergeymild/react-native-sheet/compare/7.10.0...7.10.1
[7.10.0]: https://github.com/sergeymild/react-native-sheet/compare/7.9.3...7.10.0
[7.9.3]: https://github.com/sergeymild/react-native-sheet/compare/7.9.2...7.9.3
[7.9.2]: https://github.com/sergeymild/react-native-sheet/compare/7.9.1...7.9.2
[7.9.1]: https://github.com/sergeymild/react-native-sheet/compare/7.9.0...7.9.1
[7.9.0]: https://github.com/sergeymild/react-native-sheet/compare/7.8.0...7.9.0
[7.8.0]: https://github.com/sergeymild/react-native-sheet/compare/7.7.0...7.8.0
[7.7.0]: https://github.com/sergeymild/react-native-sheet/compare/7.6.4...7.7.0
[7.6.4]: https://github.com/sergeymild/react-native-sheet/compare/7.6.3...7.6.4
[7.6.3]: https://github.com/sergeymild/react-native-sheet/compare/7.6.2...7.6.3
[7.6.2]: https://github.com/sergeymild/react-native-sheet/compare/7.6.1...7.6.2
[7.6.1]: https://github.com/sergeymild/react-native-sheet/compare/7.6.0...7.6.1
[7.6.0]: https://github.com/sergeymild/react-native-sheet/compare/7.5.0...7.6.0
[7.5.0]: https://github.com/sergeymild/react-native-sheet/compare/7.4.0...7.5.0
[7.4.0]: https://github.com/sergeymild/react-native-sheet/compare/7.3.0...7.4.0
[7.3.0]: https://github.com/sergeymild/react-native-sheet/compare/7.2.0...7.3.0
[7.2.0]: https://github.com/sergeymild/react-native-sheet/compare/7.1.0...7.2.0
[7.1.0]: https://github.com/sergeymild/react-native-sheet/compare/7.0.0...7.1.0
[7.0.0]: https://github.com/sergeymild/react-native-sheet/releases/tag/7.0.0
