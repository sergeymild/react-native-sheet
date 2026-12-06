import { type RefObject, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { KeyboardSpacer } from '../../../components/KeyboardSpacer';
import { ActionButton } from '../components/ActionButton';
import { Chip } from '../components/Chip';
import { CloseButton } from '../components/CloseButton';
import { Grabber } from '../components/Grabber';
import { noteSuggestions } from '../data';
import { colors, radius } from '../theme';

interface ContentProps {
  note: string;
  onClose: () => void;
  onSave: (note: string) => void;
}

const NoteContent = (props: ContentProps) => {
  const insets = useSafeAreaInsets();
  const [text, setText] = useState(props.note);

  const onSuggestionPress = (label: string) => {
    setText((current) => (current ? `${current}, ${label}` : label));
  };

  return (
    <View testID="showcase.note.sheet" style={styles.sheet}>
      <Grabber />
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>Note for the barista</Text>
          <Text style={styles.subtitle}>We will print it on your cup</Text>
        </View>
        <CloseButton testID="showcase.note.close" onPress={props.onClose} />
      </View>
      <View style={styles.chips}>
        {noteSuggestions.map((suggestion) => (
          <Chip
            key={suggestion.id}
            testID={`showcase.note.chip.${suggestion.id}`}
            label={suggestion.label}
            onPress={() => onSuggestionPress(suggestion.label)}
          />
        ))}
      </View>
      <TextInput
        testID="showcase.note.input"
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Oat milk, extra hot, name on the cup"
        placeholderTextColor={colors.faint}
        selectionColor={colors.accent}
        multiline
        maxLength={140}
      />
      <ActionButton
        testID="showcase.note.save"
        label="Save note"
        onPress={() => props.onSave(text.trim())}
      />
      <KeyboardSpacer
        handleAndroid
        defaultBottomSpacing={insets.bottom}
        openedSpacing={Platform.OS === 'android' ? insets.bottom : 0}
      />
    </View>
  );
};

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
  note: string;
  onSave: (note: string) => void;
}

export const NoteSheet = (props: Props) => (
  <FittedSheet
    ref={props.sheetRef}
    params={{
      backgroundColor: colors.surface,
      topLeftRightCornerRadius: radius.lg,
      maxPortraitWidth: 560,
      maxLandscapeWidth: 560,
    }}
  >
    <NoteContent
      note={props.note}
      onClose={() => props.sheetRef.current?.hide()}
      onSave={(note) => {
        props.onSave(note);
        props.sheetRef.current?.hide();
      }}
    />
  </FittedSheet>
);

const styles = StyleSheet.create({
  sheet: {
    paddingHorizontal: 24,
    gap: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  headerText: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: colors.muted,
  },

  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  input: {
    minHeight: 96,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    fontSize: 16,
    lineHeight: 22,
    textAlignVertical: 'top',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    backgroundColor: colors.background,
  },
});
