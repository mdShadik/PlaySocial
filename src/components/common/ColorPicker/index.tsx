import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useTheme } from '../../../context/ThemeContext';
import { useResponsive } from '../../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../../utils/responsive';
import { isValidHex } from '../../../utils/colorUtils';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  placeholder?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  value,
  onChange,
  placeholder = '#000000',
}) => {
  const { theme } = useTheme();
  const deviceInfo = useResponsive();
  const [inputValue, setInputValue] = useState(value || '');
  const [isValid, setIsValid] = useState(true);

  const styles = createStyles(theme, deviceInfo);

  const handleChange = (text: string) => {
    setInputValue(text);
    if (isValidHex(text) || text === '') {
      setIsValid(true);
      if (text) {
        onChange(text);
      }
    } else {
      setIsValid(false);
    }
  };

  const handleReset = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <View
          style={[
            styles.colorPreview,
            { backgroundColor: isValid && inputValue ? inputValue : theme.colors.border },
          ]}
        />
        <TextInput
          style={[
            styles.input,
            !isValid && styles.inputError,
          ]}
          value={inputValue}
          onChangeText={handleChange}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {inputValue && (
          <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
            <X size={rValue(18, 20, 22, deviceInfo.deviceType)} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
      {!isValid && inputValue && (
        <Text style={styles.errorText}>Invalid hex color</Text>
      )}
    </View>
  );
};

const createStyles = (theme: any, deviceInfo: any) => StyleSheet.create({
  container: {
    marginBottom: rSpacing(16, 20, 24, deviceInfo.deviceType),
  },
  label: {
    fontSize: rFontSize(14, 16, 18, deviceInfo.deviceType),
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: rSpacing(8, 10, 12, deviceInfo.deviceType),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: rValue(8, 12, 16, deviceInfo.deviceType),
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: rSpacing(12, 16, 20, deviceInfo.deviceType),
    paddingVertical: rSpacing(8, 10, 12, deviceInfo.deviceType),
  },
  colorPreview: {
    width: rValue(32, 40, 48, deviceInfo.deviceType),
    height: rValue(32, 40, 48, deviceInfo.deviceType),
    borderRadius: rValue(6, 8, 10, deviceInfo.deviceType),
    marginRight: rSpacing(12, 16, 20, deviceInfo.deviceType),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  input: {
    flex: 1,
    fontSize: rFontSize(14, 16, 18, deviceInfo.deviceType),
    color: theme.colors.text,
    fontFamily: 'monospace',
  },
  inputError: {
    color: theme.colors.error,
  },
  resetButton: {
    padding: rSpacing(4, 6, 8, deviceInfo.deviceType),
    marginLeft: rSpacing(8, 10, 12, deviceInfo.deviceType),
  },
  errorText: {
    fontSize: rFontSize(12, 14, 16, deviceInfo.deviceType),
    color: theme.colors.error,
    marginTop: rSpacing(4, 6, 8, deviceInfo.deviceType),
  },
});

