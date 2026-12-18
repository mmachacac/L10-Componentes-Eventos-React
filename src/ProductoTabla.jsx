import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';

function ProductoTabla({ productos }) {
  return (
    <TableContainer component={Paper} elevation={2}>
      <Table aria-label="Listado de productos">
        <TableHead>
          <TableRow sx={{ backgroundColor: '#334155' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              Código
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              Descripción
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              Precio (S/)
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {productos.map(producto => (
            <TableRow key={producto.codigo} hover>
              <TableCell>{producto.codigo}</TableCell>
              <TableCell>{producto.descripcion}</TableCell>
              <TableCell>
                {Number(producto.precio).toFixed(2)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductoTabla;