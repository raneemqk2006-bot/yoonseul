import { Container, Typography, TextField, Paper, Button, MenuItem } from "@mui/material";
import { useState } from "react";
import { useProducts } from "../../../Hooks/useProducts";

export default function AddFormProducts({ setOpenAddForm, addProduct }) {
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: 1,
    stock: 0,
    image: "",
    category: "",
    skintype: [],
  });

  const handleAddProduct = () => {
    addProduct(newProduct);
    setOpenAddForm(false);
  };
  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}
        >
          <Typography variant="h3">Add Product</Typography>
          <TextField
            label="Name"
            required
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
          <TextField
            label="description"
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />
          <TextField
            label="price"
            type="number"
            required
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <TextField
            label="stock"
            type="number"
            required
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
          />
          <TextField
            label="image"
            required
            placeholder="/products/anuacleanser.jpg"
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />
          <TextField
            select
            label="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
          >
            {[
              "Cleanser",
              "Toner",
              "Serum",
              "Moisturizer",
              "Sunscreen",
              "Mask",
            ].map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Skin Types"
            SelectProps={{ multiple: true }}
            value={newProduct.skintype}
            onChange={(e) =>
              setNewProduct({ ...newProduct, skintype: e.target.value })
            }
          >
            {["Oily", "Dry", "Combination", "Sensitive", "Normal", "All Skin"].map(
              (skin) => (
                <MenuItem key={skin} value={skin}>
                  {skin}
                </MenuItem>
              ),
            )}
          </TextField>

          <Button variant="contained" onClick={() => handleAddProduct()}>
            Add
          </Button>
        </Paper>
      </Container>
    </>
  );
}
