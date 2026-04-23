import { Component } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', p: 3 }}>
          <Paper sx={{ p: 4, textAlign: 'center', maxWidth: 500 }}>
            <ErrorOutline sx={{ fontSize: 64, color: 'error.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>Algo salió mal</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Ha ocurrido un error inesperado. Intenta recargar la página.
            </Typography>
            <Button variant="contained" onClick={this.handleReset} sx={{ mr: 1 }}>
              Intentar de nuevo
            </Button>
            <Button variant="outlined" onClick={() => window.location.reload()}>
              Recargar página
            </Button>
          </Paper>
        </Box>
      );
    }
    return this.props.children;
  }
}
