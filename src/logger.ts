import SheetModule from './NativeSheet';

let enabled = false;

export function setSheetLogsEnabled(value: boolean) {
  enabled = value;
  SheetModule.setLogsEnabled?.(value);
}

export function sheetLog(...args: any[]) {
  if (enabled) console.log(...args);
}

export function sheetWarn(...args: any[]) {
  if (enabled) console.warn(...args);
}
