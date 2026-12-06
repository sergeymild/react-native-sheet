import type { ComponentType } from 'react';

import { LoaderExample } from './modal/LoaderExample';
import ListExample from './modal/ListExample';
import { List2Example } from './modal/List2Example';
import KeyboardExample from './modal/KeyboardExample';
import { Keyboard2Example } from './modal/Keyboard2Example';
import { PropsExample } from './modal/PropsExample';
import { QueueExample } from './modal/QueueExample';
import { DismissPreventExample } from './modal/DismissPreventExample';
import DetachedExample from './modal/DetachedExample';
import DynamicSnapPointExample from './modal/DynamicSnapPointExample';
import { DismissAllExample } from './modal/DismissAllExample';
import { DismissPresentedExample } from './modal/DismissPresentedExample';
import { Keyboard3Example } from './modal/Keyboard3Example';
import { NamedExample } from './modal/NamedExample';
import { MultipleExample } from './modal/MultipleExample';
import { GlobalSimpleUsage } from './modal/GlobalSimpleUsage';
import { DataPassingUsage } from './modal/DataPassingUsage';
import { InvertedListExample } from './modal/InvertedListExample';
import E2ETestScreen from './modal/E2ETestScreen';
import { FullScreenModalOverSheetExample } from './modal/FullScreenModalOverSheetExample';
import { BigRedTouchExample } from './modal/BigRedTouchExample';
import { OverlayExample } from './modal/OverlayExample';
import { CenteredExample } from './modal/CenteredExample';
import { FooterExample } from './modal/FooterExample';
import { CollapsedExample } from './modal/CollapsedExample';
import { OverlayOptionsExample } from './modal/OverlayOptionsExample';
import { WindowLevelExample } from './modal/WindowLevelExample';
import { StylingExample } from './modal/StylingExample';
import { LogsExample } from './modal/LogsExample';
import { ShowcaseScreen } from './showcase/ShowcaseScreen';

export interface ScreenItem {
  id: string;
  name: string;
  title: string;
  description: string;
  component: ComponentType;
}

export interface ScreenSection {
  title: string;
  data: ScreenItem[];
}

export const sections: ScreenSection[] = [
  {
    title: 'Showcase',
    data: [
      {
        id: 'showcase',
        name: 'Showcase',
        title: 'Coffee shop',
        description: 'Every sheet style in one small ordering app',
        component: ShowcaseScreen,
      },
    ],
  },
  {
    title: 'Basics',
    data: [
      {
        id: 'auto-height',
        name: 'Dynamic Snap Point',
        title: 'Auto height',
        description:
          'The sheet follows its content while you add and remove it',
        component: DynamicSnapPointExample,
      },
      {
        id: 'show-data',
        name: 'PropsExample',
        title: 'Data through show()',
        description: 'show(data) reaches the children function',
        component: PropsExample,
      },
      {
        id: 'data-passing',
        name: 'DataPassingUsage',
        title: 'Data in, result out',
        description: 'show(data), hide(result) and onSheetDismiss',
        component: DataPassingUsage,
      },
      {
        id: 'named',
        name: 'NamedExample',
        title: 'Named sheet',
        description: 'presentFittedSheet and dismissFittedSheet by name',
        component: NamedExample,
      },
      {
        id: 'global',
        name: 'GlobalSimpleUsage',
        title: 'Global sheet',
        description: 'presentGlobalFittedSheet without mounting a sheet',
        component: GlobalSimpleUsage,
      },
      {
        id: 'global-loader',
        name: 'LoaderExample',
        title: 'Global loader',
        description: 'Global sheet that swaps a loader for a list',
        component: LoaderExample,
      },
    ],
  },
  {
    title: 'Scrolling and lists',
    data: [
      {
        id: 'long-list',
        name: 'ListExample',
        title: 'Long list',
        description: 'Text and a long list with maxPortraitWidth',
        component: ListExample,
      },
      {
        id: 'list-max-height',
        name: 'List2Example',
        title: 'List with max height',
        description: 'A list capped by maxHeight',
        component: List2Example,
      },
      {
        id: 'inverted-list',
        name: 'InvertedListExample',
        title: 'Inverted list',
        description: 'A chat style inverted FlatList',
        component: InvertedListExample,
      },
    ],
  },
  {
    title: 'Keyboard',
    data: [
      {
        id: 'keyboard-input-top',
        name: 'KeyboardExample',
        title: 'Input above a list',
        description: 'The sheet moves up with the keyboard',
        component: KeyboardExample,
      },
      {
        id: 'keyboard-input-bottom',
        name: 'Keyboard2Example',
        title: 'Input under a list',
        description: 'Input at the bottom of the sheet',
        component: Keyboard2Example,
      },
      {
        id: 'keyboard-text-list-input',
        name: 'Keyboard3Example',
        title: 'Text, list and input',
        description: 'Mixed content with an input at the bottom',
        component: Keyboard3Example,
      },
    ],
  },
  {
    title: 'Presentation',
    data: [
      {
        id: 'centered',
        name: 'Centered',
        title: 'Centered dialog',
        description: 'presentationStyle center with fade or slide',
        component: CenteredExample,
      },
      {
        id: 'footer',
        name: 'Footer',
        title: 'Footer',
        description: 'A static bar pinned to the bottom',
        component: FooterExample,
      },
      {
        id: 'inline-collapsed',
        name: 'Collapsed',
        title: 'Inline with collapsedHeight',
        description: 'Inline sheet that rests collapsed and expands on drag',
        component: CollapsedExample,
      },
      {
        id: 'overlay-prop',
        name: 'Overlay',
        title: 'Overlay layer',
        description: 'The overlay prop draws over the content',
        component: OverlayExample,
      },
      {
        id: 'overlay-options',
        name: 'OverlayOptions',
        title: 'Dim and tap to dismiss',
        description: 'overlayOpacity and dismissOnOverlayTap',
        component: OverlayOptionsExample,
      },
      {
        id: 'window-level',
        name: 'WindowLevel',
        title: 'Window level',
        description: 'iOS windowLevel: normal, statusBar, alert',
        component: WindowLevelExample,
      },
      {
        id: 'styling',
        name: 'Styling',
        title: 'Styling and size',
        description: 'Colors, corners, widths and height limits',
        component: StylingExample,
      },
      {
        id: 'detached',
        name: 'Detached',
        title: 'Floating card',
        description: 'Transparent sheet with a rounded card inside',
        component: DetachedExample,
      },
    ],
  },
  {
    title: 'Stacking and dismiss',
    data: [
      {
        id: 'multiple',
        name: 'MultipleExample',
        title: 'Replace a sheet',
        description: 'Close one named sheet and open the next',
        component: MultipleExample,
      },
      {
        id: 'queue',
        name: 'QueueExample',
        title: 'Sheet on sheet',
        description: 'Open named sheets one over another',
        component: QueueExample,
      },
      {
        id: 'dismiss-all',
        name: 'Dismiss all',
        title: 'Dismiss all',
        description: 'dismissFittedSheetsAll closes the whole stack',
        component: DismissAllExample,
      },
      {
        id: 'dismiss-presented',
        name: 'Dismiss presented',
        title: 'Dismiss presented',
        description: 'dismissFittedPresented closes the top sheet',
        component: DismissPresentedExample,
      },
      {
        id: 'dismiss-prevent',
        name: 'DismissPreventExample',
        title: 'Not dismissable',
        description: 'dismissable false: only code can close it',
        component: DismissPreventExample,
      },
    ],
  },
  {
    title: 'Debug',
    data: [
      {
        id: 'logs',
        name: 'Logs',
        title: 'Logs and tree log',
        description:
          'setSheetLogsEnabled, getSheetTreeLog, addSheetTreeListener',
        component: LogsExample,
      },
    ],
  },
  {
    title: 'Testing',
    data: [
      {
        id: 'e2e-test',
        name: 'E2E Test',
        title: 'E2E test screen',
        description: 'Detox test bench: named, global, min and max height',
        component: E2ETestScreen,
      },
      {
        id: 'big-red-touch',
        name: 'BigRedTouch',
        title: 'Big red touch',
        description: 'Inline sheet with a full-size touchable inside',
        component: BigRedTouchExample,
      },
      {
        id: 'full-screen-modal-over-sheet',
        name: 'FullScreenModalOverSheet',
        title: 'Full-screen modal over sheet',
        description: 'Inline sheet under a native full-screen modal',
        component: FullScreenModalOverSheetExample,
      },
    ],
  },
];
