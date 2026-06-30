import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

describe('HomeScreen', () => {
  const mockOnScan = jest.fn();
  const mockOnExplore = jest.fn();
  const mockOnSettings = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly and shows main call to actions', () => {
    const { getByText } = render(
      <HomeScreen 
        onScan={mockOnScan} 
        onExplore={mockOnExplore} 
        onSettings={mockOnSettings} 
      />
    );

    expect(getByText('Identify & Taste Emirati Heritage')).toBeTruthy();
    expect(getByText('Scan a Date')).toBeTruthy();
    expect(getByText('Explore Species')).toBeTruthy();
  });

  it('triggers onExplore when Explore Species button is pressed', () => {
    const { getByText } = render(
      <HomeScreen 
        onScan={mockOnScan} 
        onExplore={mockOnExplore} 
        onSettings={mockOnSettings} 
      />
    );

    const exploreButton = getByText('Explore Species');
    fireEvent.press(exploreButton);

    expect(mockOnExplore).toHaveBeenCalledTimes(1);
  });
});
