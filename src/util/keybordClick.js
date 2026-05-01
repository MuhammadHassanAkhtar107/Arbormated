import React, {
    useState,
    useEffect,
    useMemo,
    useCallback,
  } from 'react';
  import { Keyboard } from 'react-native';
  
  const useKeyboardHandling = () => {
    const [keyboardOpen, setKeyboardOpen] = useState(false);
  
    const handleKeyboardShow = useCallback(() => {
      setKeyboardOpen(true);
    }, []);
  
    const handleKeyboardHide = useCallback(() => {
      setKeyboardOpen(false);
    }, []);
  
    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', handleKeyboardShow);
      const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', handleKeyboardHide);

      return () => {
        keyboardDidShowListener.remove();
        keyboardDidHideListener.remove();
      };
    }, [handleKeyboardShow, handleKeyboardHide]);
  
    return keyboardOpen;
  };
  
  export default useKeyboardHandling;
  