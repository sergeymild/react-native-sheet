import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { SheetProvider } from '../index';
import { setSheetLogsEnabled, sheetLog, sheetWarn } from '../logger';

describe('logger', () => {
  let log: jest.SpyInstance;
  let warn: jest.SpyInstance;

  beforeEach(() => {
    log = jest.spyOn(console, 'log').mockImplementation();
    warn = jest.spyOn(console, 'warn').mockImplementation();
    setSheetLogsEnabled(false);
  });

  afterEach(() => {
    log.mockRestore();
    warn.mockRestore();
    setSheetLogsEnabled(false);
  });

  it('is silent by default', () => {
    sheetLog('a');
    sheetWarn('b');
    expect(log).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  it('logs after enabling', () => {
    setSheetLogsEnabled(true);
    sheetLog('a');
    sheetWarn('b');
    expect(log).toHaveBeenCalledWith('a');
    expect(warn).toHaveBeenCalledWith('b');
  });

  it('follows the enableLogs prop of SheetProvider', () => {
    const view = render(
      <SheetProvider enableLogs>
        <Text>x</Text>
      </SheetProvider>
    );
    sheetLog('a');
    expect(log).toHaveBeenCalledWith('a');
    view.rerender(
      <SheetProvider enableLogs={false}>
        <Text>x</Text>
      </SheetProvider>
    );
    log.mockClear();
    sheetLog('a');
    expect(log).not.toHaveBeenCalled();
  });
});
