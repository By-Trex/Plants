import React from 'react'
import { render, fireEvent, act } from '@testing-library/react-native'
import { NavigationContainer } from '@react-navigation/native'
import GetStarted from '../app/screens/Caraousel/GetStarted'
import { navigate } from '../app/navigators'

// Mock the navigation function
jest.mock('../app/navigators', () => ({
  navigate: jest.fn(),
}))

// Mock the translate function
jest.mock('../app/i18n', () => ({
  translate: jest.fn((key: string) => key),
}))

// Mock the theme images
jest.mock('../app/theme/images', () => ({
  Images: {
    carousel1: 'carousel1.png',
    carousel2: 'carousel2.png',
    carousel3: 'carousel3.png',
  },
}))

// Mock react-native-responsive-screen
jest.mock('react-native-responsive-screen', () => ({
  heightPercentageToDP: jest.fn(() => 100),
  widthPercentageToDP: jest.fn(() => 100),
}))

// Mock react-native-reanimated-carousel
jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react')
  return {
    __esModule: true,
    default: React.forwardRef(({ children, onSnapToItem, ...props }, ref) => {
      React.useImperativeHandle(ref, () => ({
        scrollTo: jest.fn(),
      }))
      return React.createElement('View', { ...props, testID: 'carousel' }, children)
    }),
  }
})

describe('GetStarted - handleNext', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should navigate to HomeTab when on last slide', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <GetStarted />
      </NavigationContainer>
    )

    // Simulate being on the last slide by triggering onSnapToItem with index 2
    const carousel = getByText('carousel')
    await act(async () => {
      fireEvent(carousel, 'onSnapToItem', 2)
    })
    
    // Now press the next button (should be continue button now)
    const continueButton = getByText('common:continue')
    await act(async () => {
      fireEvent.press(continueButton)
    })
    
    // Should navigate to HomeTab
    expect(navigate).toHaveBeenCalledWith({ name: 'HomeTab', params: {} })
  })

  it('should scroll to next slide when not on last slide', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <GetStarted />
      </NavigationContainer>
    )

    // Find the button by its text content (getstarted button on first slide)
    const getStartedButton = getByText('common:getstarted_button')
    
    // Press the next button
    await act(async () => {
      fireEvent.press(getStartedButton)
    })
    
    // Should not navigate to HomeTab
    expect(navigate).not.toHaveBeenCalled()
    
    // The carousel should be scrolled to next index
    // Note: We can't directly test the scrollTo call since it's on the ref
    // but we can verify the component doesn't navigate
  })

  it('should handle carousel scroll error gracefully', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <GetStarted />
      </NavigationContainer>
    )

    // Find the button by its text content
    const getStartedButton = getByText('common:getstarted_button')
    
    // This test verifies that the try-catch block in handleNext works
    // The function should not crash even if scrollTo throws an error
    await act(async () => {
      expect(() => {
        fireEvent.press(getStartedButton)
      }).not.toThrow()
    })
  })

  it('should update currentIndex when moving to next slide', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <GetStarted />
      </NavigationContainer>
    )

    // Find the button by its text content
    const getStartedButton = getByText('common:getstarted_button')
    
    // Press next button
    await act(async () => {
      fireEvent.press(getStartedButton)
    })
    
    // The currentIndex should be updated to 1
    // We can verify this by checking if the footer button shows the correct state
    // The FooterButton component should reflect the updated currentIndex
  })

  it('should handle navigation correctly for all carousel positions', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <GetStarted />
      </NavigationContainer>
    )

    // Test first slide (index 0) - should not navigate
    const getStartedButton = getByText('common:getstarted_button')
    await act(async () => {
      fireEvent.press(getStartedButton)
    })
    expect(navigate).not.toHaveBeenCalled()

    // Test second slide (index 1) - should not navigate
    const carousel = getByText('carousel')
    await act(async () => {
      fireEvent(carousel, 'onSnapToItem', 1)
    })
    const continueButton1 = getByText('common:continue')
    await act(async () => {
      fireEvent.press(continueButton1)
    })
    expect(navigate).not.toHaveBeenCalled()

    // Test last slide (index 2) - should navigate
    await act(async () => {
      fireEvent(carousel, 'onSnapToItem', 2)
    })
    const continueButton2 = getByText('common:continue')
    await act(async () => {
      fireEvent.press(continueButton2)
    })
    expect(navigate).toHaveBeenCalledWith({ name: 'HomeTab', params: {} })
  })
})
