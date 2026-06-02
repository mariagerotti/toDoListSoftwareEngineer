import { useState } from 'react';
import { 
  Container, 
  TextField, 
  Typography, 
  Box, 
  CssBaseline, 
  ThemeProvider, 
  createTheme 
} from '@mui/material';

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

function App() {
  const [num1, setNum1] = useState<string>('0');
  const [num2, setNum2] = useState<string>('0');

  const sum = (parseFloat(num1) || 0) + (parseFloat(num2) || 0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container 
        maxWidth="sm" 
        sx={{ 
          height: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}
      >
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            p: 4,
            borderRadius: 2,
            boxShadow: 1,
            bgcolor: 'background.paper'
          }}
        >
          <TextField
            label="Número 1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            variant="outlined"
            size="small"
          />
          
          <Typography variant="h5">+</Typography>

          <TextField
            label="Número 2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            variant="outlined"
            size="small"
          />

          <Typography variant="h5">=</Typography>

          <Typography variant="h4" sx={{ minWidth: '50px', textAlign: 'center', fontWeight: 'bold' }}>
            {sum}
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
