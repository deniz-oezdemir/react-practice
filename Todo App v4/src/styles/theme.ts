const styles = {
  components: {
    todo: {
      completeText: {
        textDecoration: 'line-through',
        opacity: 0.6,
      },
      completeButton: {
        display: 'none',
      },
    },
  },
};

export const lightTheme = {
  colors: {
    background: '#ffffff',
    text: '#000000',
    primary: '#007bff',
  }
}

export const darkTheme = {
  colors: {
    background: '#1a1a1a',
    text: '#ffffff',
    primary: '#375a7f',
  }
}

export type ThemeMode = 'light' | 'dark'



export type ThemeContextType = {
  theme: ThemeMode;
  changeTheme: (theme: ThemeMode) => void;
}

export default styles;

export type AppTheme = typeof styles;

// Ruk: would I only use emotion or use it in addition to global styling in src/index.css?
