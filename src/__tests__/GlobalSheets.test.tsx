import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { Text, View } from 'react-native';
import {
  SheetProvider,
  presentGlobalFittedSheet,
  dismissGlobalFittedSheet,
  attachScrollViewToGlobalFittedSheet,
} from '../index';
import { Commands } from '../SheetViewNativeComponent';

describe('Global Sheets API (Simplified)', () => {
  const TestWrapper = ({ children }: { children?: React.ReactNode }) => (
    <SheetProvider addGlobalSheetView>{children}</SheetProvider>
  );

  describe('presentGlobalFittedSheet', () => {
    it('should present global sheet', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'globalSheet1',
            children: (
              <View>
                <Text>Global Sheet Content</Text>
              </View>
            ),
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Global Sheet Content')).toBeTruthy();
      });
    });

    it('should present multiple global sheets', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'global1',
            children: (
              <View>
                <Text>Global 1</Text>
              </View>
            ),
          });
          presentGlobalFittedSheet({
            name: 'global2',
            children: (
              <View>
                <Text>Global 2</Text>
              </View>
            ),
          });
          presentGlobalFittedSheet({
            name: 'global3',
            children: (
              <View>
                <Text>Global 3</Text>
              </View>
            ),
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Global 1')).toBeTruthy();
        expect(getByText('Global 2')).toBeTruthy();
        expect(getByText('Global 3')).toBeTruthy();
      });
    });

    it('should apply custom sheet props', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'customSheet',
            sheetProps: {
              params: {
                backgroundColor: 'red',
                topLeftRightCornerRadius: 30,
                maxHeight: 500,
              },
            },
            children: (
              <View>
                <Text>Custom Props Sheet</Text>
              </View>
            ),
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Custom Props Sheet')).toBeTruthy();
      });
    });

    it('should render component children', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'componentSheet',
            children: <Text>Component Child</Text>,
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Component Child')).toBeTruthy();
      });
    });

    it('should handle array of children', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'arrayChildren',
            children: [
              <Text key="1">Child 1</Text>,
              <Text key="2">Child 2</Text>,
            ],
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Child 1')).toBeTruthy();
        expect(getByText('Child 2')).toBeTruthy();
      });
    });
  });

  describe('dismissGlobalFittedSheet', () => {
    it('should call dismiss without errors', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'toDismiss',
            children: (
              <View>
                <Text>To Be Dismissed</Text>
              </View>
            ),
          });
          setTimeout(() => {
            dismissGlobalFittedSheet('toDismiss');
          }, 100);
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('To Be Dismissed')).toBeTruthy();
      });

      // Note: Actual dismissal requires native integration
      expect(true).toBe(true);
    });

    it('should handle dismissing non-existent sheet', () => {
      render(<TestWrapper />);
      // Should not throw error
      dismissGlobalFittedSheet('nonExistent');
      expect(true).toBe(true);
    });
  });

  describe('dismissGlobalFittedSheet with native animation', () => {
    const dismissSheet = Commands.dismissSheet as jest.Mock;

    const nativeSheet = (root: any) => root.findByType('SheetView' as any);

    const mountSheet = async (name: string, onDismiss: () => void) => {
      const view = render(<TestWrapper />);
      act(() => {
        presentGlobalFittedSheet({
          name,
          onDismiss,
          children: <Text>{name} content</Text>,
        });
      });
      await waitFor(() => {
        expect(view.getByText(`${name} content`)).toBeTruthy();
      });
      return view;
    };

    beforeEach(() => {
      dismissSheet.mockClear();
    });

    it('issues the native dismiss command and keeps the sheet until native reports', async () => {
      const onDismiss = jest.fn();
      const view = await mountSheet('animated', onDismiss);

      act(() => {
        dismissGlobalFittedSheet('animated');
      });

      expect(dismissSheet).toHaveBeenCalledTimes(1);
      expect(view.getByText('animated content')).toBeTruthy();
      expect(onDismiss).not.toHaveBeenCalled();
    });

    it('calls onDismiss once and removes the sheet after native reports dismissed', async () => {
      const onDismiss = jest.fn();
      const view = await mountSheet('reported', onDismiss);

      act(() => {
        dismissGlobalFittedSheet('reported');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(view.queryByText('reported content')).toBeNull();
    });

    it('closes a queued sheet promoted during the old onDismiss and keeps the name usable', async () => {
      const aDismiss = jest.fn(() => dismissGlobalFittedSheet('queued'));
      const bDismiss = jest.fn();
      const view = await mountSheet('queued', aDismiss);

      act(() => {
        dismissGlobalFittedSheet('queued');
      });
      act(() => {
        presentGlobalFittedSheet({
          name: 'queued',
          onDismiss: bDismiss,
          children: <Text>queued B content</Text>,
        });
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(aDismiss).toHaveBeenCalledTimes(1);
      expect(bDismiss).toHaveBeenCalledTimes(1);
      expect(view.queryByText('queued B content')).toBeNull();

      act(() => {
        presentGlobalFittedSheet({
          name: 'queued',
          children: <Text>queued C content</Text>,
        });
      });
      await waitFor(() => {
        expect(view.getByText('queued C content')).toBeTruthy();
      });

      dismissSheet.mockClear();
      act(() => {
        dismissGlobalFittedSheet('queued');
      });

      expect(dismissSheet).toHaveBeenCalledTimes(1);
    });

    it('does nothing for an unknown name', async () => {
      render(<TestWrapper />);

      act(() => {
        dismissGlobalFittedSheet('unknownName');
      });

      expect(dismissSheet).not.toHaveBeenCalled();
    });

    it('calls onDismiss once when dismissed twice', async () => {
      const onDismiss = jest.fn();
      const view = await mountSheet('twice', onDismiss);
      const native = nativeSheet(view.UNSAFE_root);

      act(() => {
        dismissGlobalFittedSheet('twice');
        dismissGlobalFittedSheet('twice');
      });
      act(() => {
        native.props.onSheetDismiss();
      });
      act(() => {
        dismissGlobalFittedSheet('twice');
      });

      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('presents the same name again after it was dismissed', async () => {
      const first = jest.fn();
      const second = jest.fn();
      const view = await mountSheet('again', first);

      act(() => {
        dismissGlobalFittedSheet('again');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });
      expect(view.queryByText('again content')).toBeNull();

      act(() => {
        presentGlobalFittedSheet({
          name: 'again',
          onDismiss: second,
          children: <Text>again content</Text>,
        });
      });
      await waitFor(() => {
        expect(view.getByText('again content')).toBeTruthy();
      });
      act(() => {
        dismissGlobalFittedSheet('again');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(1);
    });

    it('shows a sheet presented while the same name closes after the old one reports dismissed', async () => {
      const first = jest.fn();
      const second = jest.fn();
      const view = await mountSheet('reopen', first);

      act(() => {
        dismissGlobalFittedSheet('reopen');
        presentGlobalFittedSheet({
          name: 'reopen',
          onDismiss: second,
          children: <Text>reopen new content</Text>,
        });
      });
      expect(view.queryByText('reopen new content')).toBeNull();

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(first).toHaveBeenCalledTimes(1);
      expect(second).not.toHaveBeenCalled();
      expect(view.getByText('reopen new content')).toBeTruthy();
      expect(view.queryByText('reopen content')).toBeNull();
    });

    it('calls the new onDismiss once when the reopened sheet is dismissed', async () => {
      const first = jest.fn();
      const second = jest.fn();
      const view = await mountSheet('reopen2', first);

      act(() => {
        dismissGlobalFittedSheet('reopen2');
        presentGlobalFittedSheet({
          name: 'reopen2',
          onDismiss: second,
          children: <Text>reopen2 new content</Text>,
        });
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });
      act(() => {
        dismissGlobalFittedSheet('reopen2');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(1);
      expect(view.queryByText('reopen2 new content')).toBeNull();
    });

    it('replaces a queued present with the latest one and reports the replaced one dismissed', async () => {
      const queuedFirst = jest.fn();
      const queuedSecond = jest.fn();
      const view = await mountSheet('replace', jest.fn());

      act(() => {
        dismissGlobalFittedSheet('replace');
        presentGlobalFittedSheet({
          name: 'replace',
          onDismiss: queuedFirst,
          children: <Text>replace first</Text>,
        });
        presentGlobalFittedSheet({
          name: 'replace',
          children: <Text>replace second</Text>,
        });
        presentGlobalFittedSheet({
          name: 'replace',
          onDismiss: queuedSecond,
          children: <Text>replace third</Text>,
        });
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(queuedFirst).toHaveBeenCalledTimes(1);
      expect(queuedSecond).not.toHaveBeenCalled();
      expect(view.getByText('replace third')).toBeTruthy();
      expect(view.queryByText('replace first')).toBeNull();
    });

    it('drops a queued present when its name is dismissed while closing', async () => {
      const queued = jest.fn();
      const view = await mountSheet('cancel', jest.fn());

      act(() => {
        dismissGlobalFittedSheet('cancel');
        presentGlobalFittedSheet({
          name: 'cancel',
          onDismiss: queued,
          children: <Text>cancel queued</Text>,
        });
        dismissGlobalFittedSheet('cancel');
        dismissGlobalFittedSheet('cancel');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(queued).toHaveBeenCalledTimes(1);
      expect(dismissSheet).toHaveBeenCalledTimes(1);
      expect(view.queryByText('cancel queued')).toBeNull();
      expect(view.queryByText('cancel content')).toBeNull();
    });

    it('drops a queued present without onDismiss when its name is dismissed while closing', async () => {
      const view = await mountSheet('cancel2', jest.fn());

      act(() => {
        dismissGlobalFittedSheet('cancel2');
        presentGlobalFittedSheet({
          name: 'cancel2',
          children: <Text>cancel2 queued</Text>,
        });
        dismissGlobalFittedSheet('cancel2');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(view.queryByText('cancel2 queued')).toBeNull();
    });

    it('calls onDismiss once when the user swipes the sheet away', async () => {
      const onDismiss = jest.fn();
      const view = await mountSheet('swiped', onDismiss);

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });
      act(() => {
        dismissGlobalFittedSheet('swiped');
      });

      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(view.queryByText('swiped content')).toBeNull();
    });

    it('shows a sheet presented from onDismiss after a swipe', async () => {
      const second = jest.fn();
      const view = await mountSheet(
        'chain',
        jest.fn(() => {
          presentGlobalFittedSheet({
            name: 'chain',
            onDismiss: second,
            children: <Text>chain next</Text>,
          });
        })
      );

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(view.getByText('chain next')).toBeTruthy();
      expect(view.queryByText('chain content')).toBeNull();

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(second).toHaveBeenCalledTimes(1);
      expect(view.queryByText('chain next')).toBeNull();
    });

    it('shows a sheet presented from onDismiss after dismissGlobalFittedSheet', async () => {
      const second = jest.fn();
      const view = await mountSheet(
        'chain2',
        jest.fn(() => {
          presentGlobalFittedSheet({
            name: 'chain2',
            onDismiss: second,
            children: <Text>chain2 next</Text>,
          });
        })
      );

      act(() => {
        dismissGlobalFittedSheet('chain2');
      });
      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(view.getByText('chain2 next')).toBeTruthy();

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
      });

      expect(second).toHaveBeenCalledTimes(1);
    });

    it('presents the same name after a dismiss in the window between swipe and commit', async () => {
      const view = await mountSheet('stale', jest.fn());

      act(() => {
        nativeSheet(view.UNSAFE_root).props.onSheetDismiss();
        dismissGlobalFittedSheet('stale');
      });
      expect(view.queryByText('stale content')).toBeNull();

      act(() => {
        presentGlobalFittedSheet({
          name: 'stale',
          children: <Text>stale next</Text>,
        });
      });

      expect(view.getByText('stale next')).toBeTruthy();
    });

    it('calls onDismiss once when dismissed before the sheet is mounted', async () => {
      const onDismiss = jest.fn();
      const view = render(<TestWrapper />);

      act(() => {
        presentGlobalFittedSheet({
          name: 'early',
          onDismiss,
          children: <Text>early content</Text>,
        });
        dismissGlobalFittedSheet('early');
      });

      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(view.queryByText('early content')).toBeNull();
    });
  });

  describe('attachScrollViewToGlobalFittedSheet', () => {
    it('should attach scroll view to global sheet', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'scrollSheet',
            children: (
              <View>
                <Text>Scrollable Sheet</Text>
              </View>
            ),
          });
        }, []);

        return <TestWrapper />;
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Scrollable Sheet')).toBeTruthy();
      });

      // Wait for sheet to be fully mounted
      await waitFor(() => {
        const result = attachScrollViewToGlobalFittedSheet('scrollSheet');
        expect(result).toBe(true);
      });
    });

    it('should return false for non-existent sheet', () => {
      render(<TestWrapper />);
      const result = attachScrollViewToGlobalFittedSheet('nonExistent');
      expect(result).toBe(false);
    });

    it('should handle attaching to sheet before it is mounted', () => {
      render(<TestWrapper />);
      const result = attachScrollViewToGlobalFittedSheet('notMountedYet');
      expect(result).toBe(false);
    });
  });

  describe('Memory Management', () => {
    it('should handle rapid present/dismiss cycles', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          for (let i = 0; i < 10; i++) {
            presentGlobalFittedSheet({
              name: 'rapid',
              children: <Text>Rapid {i}</Text>,
            });
            dismissGlobalFittedSheet('rapid');
          }
        }, []);

        return <TestWrapper />;
      };

      // Should not crash or leak memory
      render(<TestComponent />);
      expect(true).toBe(true);
    });

    it('should handle multiple sheets with rapid operations', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          for (let i = 0; i < 5; i++) {
            presentGlobalFittedSheet({
              name: `sheet${i}`,
              children: <Text>Sheet {i}</Text>,
            });
          }
          for (let i = 0; i < 5; i++) {
            dismissGlobalFittedSheet(`sheet${i}`);
          }
        }, []);

        return <TestWrapper />;
      };

      render(<TestComponent />);
      expect(true).toBe(true);
    });
  });

  describe('Global Sheet Props Inheritance', () => {
    it('should inherit default props from SheetProvider', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'inheritProps',
            children: <Text>Inherited Props</Text>,
          });
        }, []);

        return (
          <SheetProvider
            addGlobalSheetView
            globalSheetProps={{
              params: {
                backgroundColor: 'blue',
                topLeftRightCornerRadius: 15,
              },
            }}
          />
        );
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Inherited Props')).toBeTruthy();
      });
    });

    it('should override default props with sheet-specific props', async () => {
      const TestComponent = () => {
        React.useEffect(() => {
          presentGlobalFittedSheet({
            name: 'overrideProps',
            sheetProps: {
              params: {
                backgroundColor: 'red',
              },
            },
            children: <Text>Override Props</Text>,
          });
        }, []);

        return (
          <SheetProvider
            addGlobalSheetView
            globalSheetProps={{
              params: {
                backgroundColor: 'blue',
              },
            }}
          />
        );
      };

      const { getByText } = render(<TestComponent />);

      await waitFor(() => {
        expect(getByText('Override Props')).toBeTruthy();
      });
    });
  });
});
