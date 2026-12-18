import { useState } from 'react';
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert
} from '@mui/material';

function ProductoForm({ agregarProducto }) {
  const [codigo, setCodigo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const limpiarFormulario = () => {
    setCodigo('');
    setDescripcion('');
    setPrecio('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!codigo || !descripcion.trim() || !precio) {
      setError('Complete todos los campos.');
      return;
    }

    if (!Number.isInteger(Number(codigo)) ||
        Number(codigo) <= 0 || Number(precio) <= 0) {
      setError('Ingrese un código entero y un precio positivo.');
      return;
    }
    setGuardando(true);

    try {
      await agregarProducto({
        codigo: Number(codigo),
        descripcion: descripcion.trim(),
        precio: Number(precio)
      });
      limpiarFormulario();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Registrar producto
      </Typography>

      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Código"
            type="number"
            value={codigo}
            onChange={e => setCodigo(e.target.value)}
            disabled={guardando}
            required
            fullWidth
          />

          <TextField
            label="Descripción"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            disabled={guardando}
            required
            fullWidth
          />

          <TextField
            label="Precio (S/)"
            type="number"
            value={precio}
            onChange={e => setPrecio(e.target.value)}
            disabled={guardando}
            required
            fullWidth
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              disabled={guardando}
              sx={{ backgroundColor: '#0F766E' }}
            >
              {guardando ? 'Guardando...' : 'Registrar'}
            </Button>

            <Button
              type="button"
              variant="outlined"
              onClick={limpiarFormulario}
              disabled={guardando}
            >
              Limpiar
            </Button>
          </Stack>
        </Stack>
      </form>
    </Paper>
  );
}

export default ProductoForm;
