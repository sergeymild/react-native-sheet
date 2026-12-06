# react-native-sheet2

**Truly native bottom sheet for React Native: UIKit on iOS, Material `BottomSheetBehavior` on Android. No Reanimated, no Gesture Handler, zero dependencies.**

[![npm version](https://img.shields.io/npm/v/react-native-sheet2.svg)](https://www.npmjs.com/package/react-native-sheet2)
[![npm downloads](https://img.shields.io/npm/dm/react-native-sheet2.svg)](https://www.npmjs.com/package/react-native-sheet2)
[![license](https://img.shields.io/npm/l/react-native-sheet2.svg)](https://github.com/sergeymild/react-native-sheet/blob/main/LICENSE)
[![platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android-lightgrey.svg)](https://github.com/sergeymild/react-native-sheet)
[![New Architecture](https://img.shields.io/badge/New%20Architecture-Fabric%20%2B%20TurboModules-blue.svg)](https://reactnative.dev/architecture/landing-page)

<p align="center">
  <img width="260" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-hero.gif" alt="react-native-sheet2 on iOS" />
  &nbsp;&nbsp;
  <img width="260" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-hero.gif" alt="react-native-sheet2 on Android" />
</p>

The sheet is a real platform component, not a JS view animated over your screen. On iOS it is a UIKit view controller presentation (vendored [FittedSheets](https://github.com/gordontucker/FittedSheets)); on Android it is a `BottomSheetDialogFragment` driven by a vendored Material `BottomSheetBehavior`. Your content is ordinary React Native views; the gestures and the animation are native.

## Why react-native-sheet2

- **Native gestures and animation on the UI thread.** Dragging, flinging, scroll handoff and the open/close animation are done by UIKit and Material, not by JS or worklets.
- **Zero dependencies.** `dependencies` is empty and the only peers are `react` and `react-native`. Nothing to keep in sync when you upgrade Reanimated or Gesture Handler, because you do not need them.
- **Auto height.** The sheet fits its content and animates to the new height when the content changes. Limit it with `maxHeight` / `minHeight`.
- **Stacked and global sheets.** Open a sheet from a sheet (on Android the sheet underneath collapses while another one is on top, on iOS both stay visible), close the top one or all of them; present a sheet from anywhere without mounting it in the screen.
- **Imperative API.** `ref.show(data)` / `ref.hide(result)`, or by name from any file: `presentFittedSheet('cart')`.
- **More than a bottom sheet.** Centered dialog, inline sheet with a collapsed height that leaves the screen behind interactive, and a static footer bar.
- **Platform behavior for free.** The Android back button closes the top modal sheet or centered dialog.

## Demos

Recorded from the [example app](https://github.com/sergeymild/react-native-sheet/blob/main/example/README.md) on iOS.

| Auto height | Scrollable content | Keyboard | Stacked sheets |
| :---: | :---: | :---: | :---: |
| <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-product.gif" alt="Auto height" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-cart.gif" alt="Scrollable list in a sheet" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-note.gif" alt="Text input above the keyboard" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-stack.gif" alt="Stacked sheets" /> |
| **Centered dialog** | **Inline + collapsedHeight** | **Footer** | |
| <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-dialog.gif" alt="Centered dialog" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-order-tracker.gif" alt="Inline sheet with collapsed height" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/ios-footer.gif" alt="Footer presentation" /> | |

<details>
<summary>The same demos on Android</summary>

| Auto height | Scrollable content | Keyboard | Stacked sheets |
| :---: | :---: | :---: | :---: |
| <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-product.gif" alt="Auto height on Android" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-cart.gif" alt="Scrollable list on Android" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-note.gif" alt="Keyboard on Android" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-stack.gif" alt="Stacked sheets on Android" /> |
| **Centered dialog** | **Inline + collapsedHeight** | **Footer** | |
| <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-dialog.gif" alt="Centered dialog on Android" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-order-tracker.gif" alt="Inline sheet on Android" /> | <img width="180" src="https://raw.githubusercontent.com/sergeymild/react-native-sheet/main/docs/media/android-footer.gif" alt="Footer on Android" /> | |

</details>

## Requirements

- React Native with the **New Architecture** (Fabric + TurboModules). The old architecture is not supported. Developed and tested on React Native 0.81.
- iOS 15.1+
- Android `minSdkVersion` 24+
- Expo: requires a [development build](https://docs.expo.dev/develop/development-builds/introduction/) (`npx expo prebuild` or EAS). It does not run in Expo Go, because it contains native code.
- No web support.

## Installation

```sh
yarn add react-native-sheet2
# or
npm install react-native-sheet2

cd ios && pod install
```

Rebuild the app. There is no Babel plugin to add, and no provider is required to show a sheet. `SheetProvider` is needed only for [global sheets](#global-sheets) and is a convenient place to [turn on logs](#logs-and-debugging).

## Usage

### Quick start

`FittedSheet` renders nothing until you call `show()`. Put it anywhere in your screen.

```tsx
import { useRef } from 'react';
import { Button, Text, View } from 'react-native';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

export function Example() {
  const sheetRef = useRef<FittedSheetRef>(null);

  return (
    <View>
      <Button title="Open" onPress={() => sheetRef.current?.show()} />
      <FittedSheet ref={sheetRef} params={{ backgroundColor: 'white' }}>
        <View style={{ padding: 24 }}>
          <Text>Hello from a native sheet</Text>
          <Button title="Close" onPress={() => sheetRef.current?.hide()} />
        </View>
      </FittedSheet>
    </View>
  );
}
```

The sheet background is transparent by default: set `params.backgroundColor` or give your content its own background.

### Named sheets

Give a sheet a `name` and control it from any file, no ref needed. Opening a named sheet while another one is visible stacks it on top (on Android the sheet underneath collapses until the top one closes; on iOS both stay visible).

```tsx
import {
  FittedSheet,
  dismissFittedPresented,
  dismissFittedSheet,
  dismissFittedSheetsAll,
  presentFittedSheet,
} from 'react-native-sheet2';

<FittedSheet name="cart" params={{ backgroundColor: 'white' }}>
  <CartContent onCheckout={() => presentFittedSheet('payment')} />
</FittedSheet>

<FittedSheet name="payment" params={{ backgroundColor: 'white' }}>
  <PaymentContent onDone={() => dismissFittedSheetsAll()} />
</FittedSheet>

presentFittedSheet('cart');     // false if no sheet with this name is mounted
dismissFittedSheet('payment');  // close one sheet by name
dismissFittedPresented();       // close the top modal sheet (inline sheets are not affected)
dismissFittedSheetsAll();       // close every modal sheet (inline sheets are not affected)
```

### Global sheets

Present a sheet without mounting a `FittedSheet` in the screen. Mount `SheetProvider` with `addGlobalSheetView` once, at the root:

```tsx
import { SheetProvider } from 'react-native-sheet2';

export default function App() {
  return (
    <SheetProvider
      addGlobalSheetView
      globalSheetProps={{ params: { backgroundColor: 'white' } }}
    >
      <Navigation />
    </SheetProvider>
  );
}
```

Then from anywhere:

```tsx
import {
  dismissGlobalFittedSheet,
  presentGlobalFittedSheet,
} from 'react-native-sheet2';

presentGlobalFittedSheet({
  name: 'rate-app',
  onDismiss: () => console.log('closed by the user'),
  sheetProps: { params: { topLeftRightCornerRadius: 24 } },
  children: (
    <RateAppContent onClose={() => dismissGlobalFittedSheet('rate-app')} />
  ),
});
```

From `sheetProps`, global sheets use `params` and `rootViewStyle`; each falls back to `globalSheetProps` when not set. Global sheets have no `show(data)` / `hide(result)`: pass data in through the `children` you build, and read results in your own `onDismiss` closure. `onDismiss` is called when the user closes the sheet (swipe, tap outside, back button). It is also called after you close the sheet with `dismissGlobalFittedSheet`, once the closing animation has finished.

### Passing data in and results out

`show(data)` hands `data` to children written as a function. `hide(result)` passes `result` to `onSheetDismiss`. When the user closes the sheet by swipe, tap outside or the back button, `onSheetDismiss` gets `undefined`.

```tsx
const sheetRef = useRef<FittedSheetRef>(null);

<FittedSheet
  ref={sheetRef}
  params={{ backgroundColor: 'white' }}
  onSheetDismiss={(result?: { confirmed: boolean }) => {
    if (result?.confirmed) removeItem();
  }}
>
  {(item: Item | null) => (
    <View style={{ padding: 24 }}>
      <Text>Remove {item?.title}?</Text>
      <Button
        title="Remove"
        onPress={() => sheetRef.current?.hide({ confirmed: true })}
      />
    </View>
  )}
</FittedSheet>

sheetRef.current?.show(item);
// or by name: presentFittedSheet('remove', item);
```

### Scrollable content

Put a plain `ScrollView` or `FlatList` in the sheet and call `attachScrollViewToSheet()` once it is mounted. The sheet then hands the gesture over to the list natively: the list scrolls, and a drag down from the top of the list moves the sheet. Bound the height with `maxHeight`, and let wrappers shrink (`flexShrink: 1`) so the list, not the sheet, scrolls.

```tsx
<FittedSheet
  ref={sheetRef}
  params={{ backgroundColor: 'white', maxHeight: height * 0.8 }}
>
  <View style={{ flexShrink: 1 }}>
    <Header />
    <FlatList
      style={{ flexShrink: 1 }}
      data={items}
      renderItem={renderItem}
      onLayout={() => sheetRef.current?.attachScrollViewToSheet()}
    />
  </View>
</FittedSheet>
```

For named and global sheets use `attachScrollViewToFittedSheet(name)` and `attachScrollViewToGlobalFittedSheet(name)`. If the list appears later (after loading), call it again after the list mounts.

### Keyboard

The sheet does not move its content above the keyboard by itself: on iOS nothing resizes the sheet, and on an Android bottom sheet the window does not adjust. Put a spacer as tall as the keyboard at the bottom of the content: the sheet fits its new auto height and grows with it. A centered dialog on Android is already panned by the system, so it usually needs no spacer there. A minimal spacer uses only `react-native`:

```tsx
import { useEffect, useRef, useState } from 'react';
import { Button, Keyboard, Platform, TextInput, View } from 'react-native';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

function KeyboardSpacer() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const show = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hide = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const subscriptions = [
      Keyboard.addListener(show, (e) => setHeight(e.endCoordinates.height)),
      Keyboard.addListener(hide, () => setHeight(0)),
    ];
    return () => subscriptions.forEach((s) => s.remove());
  }, []);

  return <View style={{ height }} />;
}

export function NoteSheet() {
  const sheetRef = useRef<FittedSheetRef>(null);

  return (
    <FittedSheet ref={sheetRef} params={{ backgroundColor: 'white' }}>
      <View style={{ padding: 24, gap: 12 }}>
        <TextInput autoFocus placeholder="Add a note" />
        <Button title="Save" onPress={() => sheetRef.current?.hide()} />
        <KeyboardSpacer />
      </View>
    </FittedSheet>
  );
}
```

You can also use a library such as `react-native-keyboard-controller` (`KeyboardStickyView`, `useKeyboardHandler`) for the spacer; react-native-sheet2 does not depend on it. The example app's [`KeyboardSpacer`](https://github.com/sergeymild/react-native-sheet/blob/main/example/src/components/KeyboardSpacer.tsx) is a fuller version with animation.

### Presentations

**Centered dialog.** A card in the vertical center with the whole screen dimmed; dismissed by swiping down or tapping the dim. Always modal.

```tsx
<FittedSheet
  ref={dialogRef}
  params={{
    presentationStyle: 'center',
    centerAnimation: 'fade', // or 'slide'
    maxPortraitWidth: 340,
    maxLandscapeWidth: 340,
    backgroundColor: 'white',
  }}
>
  <ConfirmContent />
</FittedSheet>
```

**Inline sheet with a collapsed height.** `useInlinePresentation` presents the sheet inside the current screen instead of a separate window or dialog. With `collapsedHeight` it opens collapsed and can be dragged up to its full height. With `overlayOpacity: 0` there is no dim and the screen behind stays interactive.

```tsx
<FittedSheet
  ref={trackerRef}
  params={{
    useInlinePresentation: true,
    collapsedHeight: 104 + insets.bottom,
    overlayOpacity: 0,
    backgroundColor: 'white',
  }}
>
  <OrderTracker />
</FittedSheet>
```

**Footer.** A static bar pinned to the bottom of the screen, above inline sheets. No gestures, no dim.

```tsx
<FittedSheet
  ref={footerRef}
  params={{
    presentationStyle: 'footer',
    useInlinePresentation: true,
    backgroundColor: 'white',
  }}
>
  <CheckoutBar />
</FittedSheet>
```

### Overlay

- `overlayOpacity`: dim opacity from `0` to `1`. Not set means the platform default.
- `dismissOnOverlayTap`: `false` ignores taps on the dim but keeps swipe to dismiss.
- `dismissable: false`: the user cannot close the sheet at all (no swipe, no tap outside); close it from code.
- The `overlay` prop is different: it renders a non-interactive layer on top of the sheet content (a badge, a confetti view). Touches pass through it. Pass a single node.

```tsx
<FittedSheet
  ref={sheetRef}
  params={{ overlayOpacity: 0.6, dismissOnOverlayTap: false }}
>
  <Content />
</FittedSheet>
```

### Logs and debugging

The library is silent by default. Turn on JS and native logs (Xcode console / logcat):

```tsx
<SheetProvider enableLogs>
  <App />
</SheetProvider>

// or without a provider
import { setSheetLogsEnabled } from 'react-native-sheet2';
setSheetLogsEnabled(__DEV__);
```

Warnings such as a duplicate sheet `name` are printed only when logs are on.

The sheet moves native views between containers. To tie a crash report to those moves, read the trail of the last native view-tree operations:

```tsx
import { addSheetTreeListener, getSheetTreeLog } from 'react-native-sheet2';

const subscription = addSheetTreeListener((entry) => {
  Sentry.addBreadcrumb({ category: 'sheet2', message: entry, level: 'info' });
}); // Android only

const lastEntries = getSheetTreeLog(); // last 32 entries, newest last
```

## API reference

### `<FittedSheet>` props

| Prop | Type | Description |
| --- | --- | --- |
| `name` | `string` | Registers the sheet for the by-name functions (`presentFittedSheet`, `dismissFittedSheet`, `attachScrollViewToFittedSheet`). Must be unique among mounted sheets. |
| `params` | `FittedSheetParams` | Size, look and presentation, see below. |
| `children` | `ReactElement \| ReactElement[] \| ((data: any) => ReactElement)` | Sheet content. The function form receives the value passed to `show(data)`. |
| `onSheetDismiss` | `(passThroughParam?: any) => void` | Called after the sheet is dismissed, with the value passed to `hide(...)`, otherwise `undefined`. |
| `rootViewStyle` | `StyleProp<Omit<ViewStyle, 'flex' \| 'flexGrow' \| 'position'>>` | Style of the root view that wraps `children`. |
| `overlay` | `ReactNode` | Non-interactive layer drawn above the content; touches pass through. A single node. |

### `FittedSheetParams`

| Param | Type | Default | Platform | Description |
| --- | --- | --- | --- | --- |
| `backgroundColor` | `string` | transparent | both | Sheet background. |
| `topLeftRightCornerRadius` | `number` | `20` | both | Radius of the top corners. |
| `maxHeight` | `number` | screen height minus top and bottom safe-area insets | both | Upper limit for the auto height. The `footer` style uses the full screen height. |
| `minHeight` | `number` | none | both | Lower limit for the auto height. |
| `applyMaxHeightToMinHeight` | `boolean` | `false` | both | Use the max height as the min height, so the sheet always opens at full height. |
| `maxPortraitWidth` | `number` | screen width | both | Max width in portrait. The sheet is centered horizontally. |
| `maxLandscapeWidth` | `number` | screen width | both | Max width in landscape. |
| `dismissable` | `boolean` | `true` | both | `false`: no swipe to dismiss and no tap-outside dismiss. |
| `dismissOnOverlayTap` | `boolean` | value of `dismissable` | both | Tap on the dim dismisses the sheet. |
| `overlayOpacity` | `number` | platform default | both | Dim opacity, `0`–`1`. `0` with `useInlinePresentation` lets touches reach the screen behind. |
| `presentationStyle` | `'bottom' \| 'center' \| 'footer'` | `'bottom'` | both | `'center'`: dialog card, always modal. `'footer'`: with `useInlinePresentation`, a static bar at the bottom above inline sheets. |
| `centerAnimation` | `'fade' \| 'slide'` | `'fade'` | both | Enter and exit animation of `'center'`. |
| `useInlinePresentation` | `boolean` | `false` | both | Present inside the current screen. On iOS: in the current view controller instead of a separate `UIWindow`. Ignored for `'center'`. |
| `collapsedHeight` | `number` | `0` (off) | both | With `useInlinePresentation` only. The sheet opens at this height and can be dragged up to its full height. |
| `windowLevel` | `'normal' \| 'statusBar' \| 'alert'` | `'alert'` | iOS | Level of the window the sheet is presented in. |
| `isSystemUILight` | `boolean` | `true` | Android | Light or dark system bar appearance while the sheet is shown. |

### Ref methods (`FittedSheetRef`)

| Method | Description |
| --- | --- |
| `show(data?: any): void` | Present the sheet. `data` goes to function children. |
| `hide(passThroughParam?: any): void` | Dismiss the sheet. `passThroughParam` goes to `onSheetDismiss`. |
| `attachScrollViewToSheet(): void` | Connect the scroll view inside the sheet to the sheet gesture. |

### Functions

| Function | Returns | Description |
| --- | --- | --- |
| `presentFittedSheet(name: string, data?: any)` | `boolean` | Show a named sheet; `false` if no sheet with that name is mounted. |
| `dismissFittedSheet(name: string)` | `boolean` | Hide a named sheet; `false` if not mounted. |
| `attachScrollViewToFittedSheet(name: string)` | `boolean` | `attachScrollViewToSheet()` for a named sheet. |
| `dismissFittedPresented()` | `boolean` | Close the top modal sheet. Inline sheets are not affected. |
| `dismissFittedSheetsAll()` | `boolean` | Close every modal sheet. Inline sheets are not affected. |
| `presentGlobalFittedSheet(params: { name: string; onDismiss?: () => void; sheetProps?: SheetProps; children: ReactElement \| ReactElement[] })` | `void` | Show a global sheet. Needs `<SheetProvider addGlobalSheetView>`. |
| `dismissGlobalFittedSheet(name: string)` | `void` | Close a global sheet with the normal closing animation, then call its `onDismiss`. Does nothing for an unknown name. |
| `attachScrollViewToGlobalFittedSheet(name: string)` | `boolean` | `attachScrollViewToSheet()` for a global sheet; `false` if not found. |
| `setSheetLogsEnabled(value: boolean)` | `void` | Turn JS and native logs on or off. |
| `addSheetTreeListener(handler: (entry: string) => void)` | `EmitterSubscription` | Android only. Receive every native view-tree move. |
| `getSheetTreeLog()` | `string[]` | Last 32 native view-tree moves, newest last. |
| `viewportSize()` | `{ width: number; height: number }` | Viewport size as the native side sees it. |

`SheetProps` (used by `sheetProps` and `globalSheetProps`) is the set of `FittedSheet` props without `name`. Exported types: `FittedSheetRef`, `FittedSheetParams`.

### `<SheetProvider>` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | | Your app. |
| `addGlobalSheetView` | `boolean` | `false` | Mount the host for global sheets. Required by `presentGlobalFittedSheet`. |
| `globalSheetProps` | `Omit<SheetProps, 'children' \| 'onSheetDismiss'>` | | Defaults for global sheets (`params`, `rootViewStyle`). |
| `enableLogs` | `boolean` | logs off | Calls `setSheetLogsEnabled` with this value. |

## Comparison

A fair summary as of December 2026. "—" means I have not checked it.

| | **react-native-sheet2** | [@gorhom/bottom-sheet](https://github.com/gorhom/react-native-bottom-sheet) | [@lodev09/react-native-true-sheet](https://github.com/lodev09/react-native-true-sheet) | [@swmansion/react-native-bottom-sheet](https://github.com/software-mansion/react-native-bottom-sheet) | [react-native-screens `formSheet`](https://github.com/software-mansion/react-native-screens) |
| --- | --- | --- | --- | --- | --- |
| Rendering | Native (UIKit / Material) | JS (Reanimated + Gesture Handler) | Native | Hybrid: native gestures and snapping, RN views | Native |
| Required deps | none | `react-native-reanimated`, `react-native-gesture-handler` | none (optional peers) | none (RN ≥ 0.82, React ≥ 19.1.1) | React Navigation native stack or expo-router |
| New Architecture | required | yes | required (v4) | — | — |
| Old Architecture | no | — | no (v4) | — | — |
| Web | no | yes | yes | yes (JS) | — |
| Auto height | yes | yes (`enableDynamicSizing`) | — | — | — |
| Snap points | auto height + one `collapsedHeight` (inline) | any array | — | — | detents (max 3 on Android) |
| Stacked sheets | yes | yes | — | — | as screens |
| Imperative global API | yes | — | — | — | no, it is a navigation screen |

Where react-native-sheet2 is weaker: no web, no old architecture, no arbitrary snap points, no Reanimated-driven custom animations of the sheet position, and a much smaller user base than gorhom.

### Why not @gorhom/bottom-sheet?

`@gorhom/bottom-sheet` is a great library, and it is the right choice if you need web or want to drive custom animations from the sheet position with Reanimated. Because it draws the sheet in JS on top of Reanimated and Gesture Handler, its stability depends on those libraries. Recent issues:

- Reanimated upgrades produce warnings across the library, still open: [#1983](https://github.com/gorhom/react-native-bottom-sheet/issues/1983) (Reanimated 3.16), [#2785](https://github.com/gorhom/react-native-bottom-sheet/issues/2785) (Reanimated 4.6).
- Lag and incomplete opening on the New Architecture: [#2046](https://github.com/gorhom/react-native-bottom-sheet/issues/2046) (closed).
- Closing the sheet with the Android back button needs extra code: [#1110](https://github.com/gorhom/react-native-bottom-sheet/issues/1110) (closed).

A native sheet sidesteps this class of problems: there is no Reanimated to upgrade, the back button of modal sheets is handled by the platform, and the animation runs on the UI thread.

## Migrating from @gorhom/bottom-sheet

| @gorhom/bottom-sheet | react-native-sheet2 |
| --- | --- |
| `BottomSheetModalProvider`, `GestureHandlerRootView` | not needed (`SheetProvider` only for global sheets) |
| `BottomSheetModal` | `FittedSheet` |
| `ref.present(data)` | `ref.show(data)` or `presentFittedSheet(name, data)` |
| `ref.dismiss()` | `ref.hide(result)` or `dismissFittedSheet(name)` |
| `useBottomSheetModal().dismissAll()` | `dismissFittedSheetsAll()` |
| `onDismiss` | `onSheetDismiss(result)` |
| `snapPoints` | not supported: auto height bounded by `maxHeight` / `minHeight`; `collapsedHeight` for inline sheets |
| `enableDynamicSizing` | not needed, auto height is the default |
| `BottomSheetView` | a plain `View` |
| `BottomSheetScrollView`, `BottomSheetFlatList` | a plain `ScrollView` / `FlatList` + `attachScrollViewToSheet()` |
| `BottomSheetTextInput`, `keyboardBehavior` | a plain `TextInput`; add a keyboard spacer at the bottom of the content, the sheet re-fits its height (see [Keyboard](#keyboard)) |
| `backdropComponent` | `overlayOpacity`, `dismissOnOverlayTap`; custom backdrop components are not supported |
| `enablePanDownToClose={false}` | `dismissable: false` |
| `backgroundStyle`, `handleComponent` | `backgroundColor`, `topLeftRightCornerRadius`; draw a handle in your content |

Before:

```tsx
import { useRef } from 'react';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function Screen() {
  const ref = useRef<BottomSheetModal>(null);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Button title="Open" onPress={() => ref.current?.present()} />
        <BottomSheetModal ref={ref} enableDynamicSizing>
          <BottomSheetView>
            <Content />
          </BottomSheetView>
        </BottomSheetModal>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
```

After:

```tsx
import { useRef } from 'react';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

function Screen() {
  const ref = useRef<FittedSheetRef>(null);
  return (
    <>
      <Button title="Open" onPress={() => ref.current?.show()} />
      <FittedSheet ref={ref} params={{ backgroundColor: 'white' }}>
        <Content />
      </FittedSheet>
    </>
  );
}
```

## FAQ

**Is there a React Native bottom sheet without Reanimated?**
Yes, this one. react-native-sheet2 has no dependencies: no Reanimated, no Gesture Handler, no worklets. The sheet is native, so it does not need them.

**Is it a native bottom sheet for React Native?**
Yes. On iOS the sheet is a UIKit view controller presentation, on Android a `BottomSheetDialogFragment` with Material's `BottomSheetBehavior`. Only your content is React Native views.

**Does it work with Expo?**
It needs a development build (`npx expo prebuild` or EAS Build), because it ships native code. It does not run in Expo Go.

**Does it work with React Navigation?**
Yes. The example app is built on React Navigation's native stack. Modal sheets are presented above the navigation (a separate window on iOS, a dialog on Android); inline sheets live inside the current screen.

**Does it support the old architecture?**
No. It is a Fabric component and a TurboModule and needs the New Architecture.

**Does it work on web?**
No. iOS and Android only.

**Can I set snap points like `['25%', '50%', '90%']`?**
No. The sheet takes the height of its content, limited by `maxHeight` / `minHeight`. Inline sheets get one extra level through `collapsedHeight`.

**How do I close the sheet with the Android back button?**
Nothing to do for modal bottom sheets and centered dialogs: the back button closes the top one. Inline sheets and the footer do not handle the back button.

## Example app

The [example app](https://github.com/sergeymild/react-native-sheet/blob/main/example/README.md) has a screen for every feature and a Showcase screen, a small coffee-shop app that uses every presentation. From the repository root:

```sh
yarn install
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

## Contributing

See [CONTRIBUTING.md](https://github.com/sergeymild/react-native-sheet/blob/main/CONTRIBUTING.md) and [TESTING.md](https://github.com/sergeymild/react-native-sheet/blob/main/TESTING.md). Issues and pull requests are welcome on [GitHub](https://github.com/sergeymild/react-native-sheet/issues).

## Changelog

See [CHANGELOG.md](https://github.com/sergeymild/react-native-sheet/blob/main/CHANGELOG.md).

## License

MIT
