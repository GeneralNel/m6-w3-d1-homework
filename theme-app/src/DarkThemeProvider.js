import React from 'react';
import { ThemeProvider } from 'styled-components';
import { useSelector } from 'react-redux';

const DarkThemeProvider = ({ children }) => {
    const darkThemeEnabled = useSelector(state => state.preferences.darkThemeEnabled);
    return (
        <ThemeProvider theme={{ theme: darkThemeEnabled ? 'dark' : 'light' }}>
            {children}
        </ThemeProvider>
    );
};

export default DarkThemeProvider;