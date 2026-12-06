# react-native-sheet2 example

A bare React Native 0.81 app (New Architecture, React Navigation native stack) that imports the library as `react-native-sheet2` and lets you try every public feature from a menu grouped by feature. Each screen is a small, self-contained demo you can read as reference code.

## Prerequisites

- Node and Yarn, the same versions as the repository root (`.nvmrc`)
- iOS: Xcode, Ruby with Bundler, CocoaPods through the example's `Gemfile`
- Android: Android Studio with an SDK and an emulator or a device

## Run

From the repository root:

```sh
yarn install
yarn example:start
```

iOS, install the pods once and after every native dependency change:

```sh
cd example
bundle install
cd ios
bundle exec pod install
cd ../..
yarn example:ios
```

Android:

```sh
yarn example:android
```

## Menu

Every menu row has the test id `menu.<id>`, and the demos use ids in the `screen.element` form, for example `footer.open`, `footer.sheet`, `footer.close`.

| Section | Screen | What it shows |
| --- | --- | --- |
| Testing | Modal/E2ETest | Detox test bench: named and global sheets, min and max height, non-dismissable |
| Testing | Big red touch | Inline sheet with a full-size touchable inside |
| Testing | Full-screen modal over sheet | Inline sheet under a native full-screen modal |
| Basics | Auto height | The sheet follows its content while you add and remove it |
| Basics | Data through show() | `show(data)` reaches the children function |
| Basics | Data in, result out | `show(data)`, `hide(result)` and `onSheetDismiss` |
| Basics | Named sheet | `presentFittedSheet` and `dismissFittedSheet` by name |
| Basics | Global sheet | `presentGlobalFittedSheet` without mounting a sheet in the screen |
| Basics | Global loader | Global sheet that swaps a loader for a list |
| Scrolling and lists | Long list | Text and a long list with `maxPortraitWidth` |
| Scrolling and lists | List with max height | A list capped by `maxHeight` |
| Scrolling and lists | Inverted list | A chat style inverted `FlatList` |
| Keyboard | Input above a list | The sheet moves up with the keyboard |
| Keyboard | Input under a list | Input at the bottom of the sheet |
| Keyboard | Text, list and input | Mixed content with an input at the bottom |
| Presentation | Centered dialog | `presentationStyle: 'center'` with fade or slide |
| Presentation | Footer | `presentationStyle: 'footer'` with `useInlinePresentation` |
| Presentation | Inline with collapsedHeight | Inline sheet that rests collapsed and expands on drag |
| Presentation | Overlay layer | The `overlay` prop draws over the content without blocking touches |
| Presentation | Dim and tap to dismiss | `overlayOpacity` (including 0 with inline pass-through) and `dismissOnOverlayTap` |
| Presentation | Window level | iOS `windowLevel`: `normal`, `statusBar`, `alert` |
| Presentation | Styling and size | `backgroundColor`, `topLeftRightCornerRadius`, `rootViewStyle`, width and height limits, `applyMaxHeightToMinHeight` |
| Presentation | Floating card | Transparent sheet with a rounded card inside |
| Stacking and dismiss | Replace a sheet | Close one named sheet and open the next |
| Stacking and dismiss | Sheet on sheet | Open named sheets one over another |
| Stacking and dismiss | Dismiss all | `dismissFittedSheetsAll` closes the whole stack |
| Stacking and dismiss | Dismiss presented | `dismissFittedPresented` closes the top sheet |
| Stacking and dismiss | Not dismissable | `dismissable: false`, only code can close it |
| Debug | Logs and tree log | `setSheetLogsEnabled`, `getSheetTreeLog`, `addSheetTreeListener` (live entries on Android only) |
