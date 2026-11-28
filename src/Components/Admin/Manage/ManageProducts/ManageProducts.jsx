import {
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Box,
  Paper,
} from "@mui/material";

import { useProducts } from "../../../../Hooks/useProducts";
import AddFormProducts from "../../AdminComponents/AddFormProducts";
import EditFormProducts from "../../AdminComponents/EditFormProducts";
import { useState, useEffect } from "react";

export default function ManageProducts() {
  const {
    products,
    deleteProducts,
    product,
    getProductById,
    getAllProducts,
    addProduct,
    updatedProduct,
  } = useProducts();

  const [openAddForm, setOpenAddForm] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <Box className="manage-users">
      <Box className="manage-users-header">
        <Typography className="manage-users-title">Manage Products</Typography>

        <Button
          variant="contained"
          className="add-user-btn"
          onClick={() => setOpenAddForm(!openAddForm)}
        >
          {openAddForm ? "Cancel" : "Add Product"}
        </Button>
      </Box>

      {openAddForm && (
        <Paper className="register-form">
          <AddFormProducts
            setOpenAddForm={setOpenAddForm}
            addProduct={addProduct}
          />
        </Paper>
      )}

      {openEditModal && (
        <Paper className="register-form">
          <EditFormProducts
            product={product}
            updatedProduct={updatedProduct}
            setOpenEditModal={setOpenEditModal}
          />
        </Paper>
      )}

      <TableContainer component={Paper} className="users-table-container">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((item, idx) => (
              <TableRow key={item.id}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell>
                  <Button
                    color="info"
                    variant="contained"
                    size="small"
                    onClick={() => getProductById(item.id)}
                  >
                    View
                  </Button>

                  <Button
                    color="error"
                    variant="contained"
                    size="small"
                    sx={{ ml: 1 }}
                    onClick={() => deleteProducts(item.id)}
                  >
                    Delete
                  </Button>

                  <Button
                    color="primary"
                    variant="contained"
                    size="small"
                    sx={{ ml: 1 }}
                    onClick={() => {
                      getProductById(item.id);
                      setOpenEditModal(true);
                    }}
                  >
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
