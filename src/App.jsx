import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Alert,
  CircularProgress,
  CssBaseline
} from '@mui/material';

import ProductoTabla from './ProductoTabla';
import ProductoForm from './ProductoForm';

const API_URL = 'http://localhost:8000/api/producto/';

function App() {
  const [productos, setProductos] = useState([]);
  const [recuperado, setRecuperado] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error('No se pudieron recuperar los productos.');
        }
        return response.json();
      })
      .then(prod => {
        setProductos(prod);
        setRecuperado(true);
      })
      .catch(err => setError(err.message));
  }, []);

  const agregarProducto = async (producto) => {
    setMensaje('');

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(producto)
    });

    const datos = await response.json();

    if (!response.ok) {
      const detalle = Object.entries(datos)
        .map(([campo, mensajes]) => `${campo}: ${mensajes}`)
        .join(' | ');

      throw new Error(detalle || 'No se pudo registrar el producto.');
    }

    setProductos(prev => [...prev, datos]);
    setMensaje('Producto registrado correctamente.');
  };

  return (
    <>
      <CssBaseline />

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography
          variant="h4"
          sx={{ color: '#334155', fontWeight: 'bold', mb: 3 }}
        >
          Gestión de productos
        </Typography>

        {error ? (
          <Alert severity="error">{error}</Alert>
        ) : !recuperado ? (
          <>
            <CircularProgress size={24} />
            <Typography>Recuperando datos...</Typography>
          </>
        ) : (
          <>
            <ProductoForm agregarProducto={agregarProducto} />

            {mensaje && (
              <Alert severity="success" sx={{ mb: 3 }}>
                {mensaje}
              </Alert>
            )}

            <Typography variant="h6" sx={{ mb: 2 }}>
              Listado de productos
            </Typography>

            <ProductoTabla productos={productos} />
          </>
        )}
      </Container>
    </>
  );
}

export default App;
