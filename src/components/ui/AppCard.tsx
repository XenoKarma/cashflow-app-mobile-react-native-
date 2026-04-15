import { View, StyleSheet, ViewStyle } from 'react-native';
import React from 'react';

interface AppCardProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
}

export const AppCard: React.FC<AppCardProps> = ({ 
  children, 
  className, 
  style 
}) => {
  return (
    <View style={[styles.container, className as ViewStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
});

export default AppCard;