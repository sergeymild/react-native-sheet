import {
  type ViewStyle,
  type TextStyle,
  TouchableOpacity,
  Text,
} from 'react-native';
import { memo } from 'react';

interface ButtonProps {
  label: string;
  testID?: string;
  labelStyle?: TextStyle;
  style?: ViewStyle;
  onPress: () => void;
}

const ButtonComponent = ({
  label,
  testID,
  labelStyle,
  style,
  onPress,
}: ButtonProps) => (
  <TouchableOpacity
    testID={testID}
    style={[style, { height: 30, borderBottomWidth: 1 }]}
    onPress={onPress}
    onPressIn={() => {}}
    onPressOut={() => {}}
    children={<Text children={label} style={labelStyle} />}
  />
);

export const Button = memo(ButtonComponent);
