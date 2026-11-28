import {
  TextField,
  Typography,
  Container,
  Paper,
  Button,
  MenuItem,
} from "@mui/material";
import { useEffect, useState } from "react";

export default function EditFormProducts({
  product,
  updatedProduct,
  setOpenEditModal,
}) {
  const [editProduct, setEditProduct] = useState({
    name: "",
    description: "",
    price: 1,
    stock: 0,
    image: "",
    category: "",
    skintype: [],
  });

  useEffect(() => {
    setEditProduct({
      name: product.name || "",
      description: product.description || "",
      price: product.price || 1,
      stock: product.stock ?? 0,
      image: product.image || "",
      category: product.category || "",
      skintype: product.skintype || [],
    });
  }, [product]);

  const handleUpdateProduct = () => {
    updatedProduct(product.id, editProduct);
    setOpenEditModal(false);
  };

  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}
        >
          <Typography variant="h3">Update Product</Typography>

          <TextField
            label="Name"
            value={editProduct.name}
            onChange={(e) =>
              setEditProduct({ ...editProduct, name: e.target.value })
            }
          />

          <TextField
            label="Description"
            value={editProduct.description}
            onChange={(e) =>
              setEditProduct({ ...editProduct, description: e.target.value })
            }
          />

          <TextField
            label="Price"
            type="number"
            value={editProduct.price}
            onChange={(e) =>
              setEditProduct({ ...editProduct, price: e.target.value })
            }
          />

          <TextField
            label="Stock"
            type="number"
            value={editProduct.stock}
            onChange={(e) =>
              setEditProduct({ ...editProduct, stock: e.target.value })
            }
          />

          <TextField
            label="Image"
            value={editProduct.image}
            onChange={(e) =>
              setEditProduct({ ...editProduct, image: e.target.value })
            }
          />

          <TextField
            select
            label="Category"
            value={editProduct.category}
            onChange={(e) =>
              setEditProduct({ ...editProduct, category: e.target.value })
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
            value={editProduct.skintype}
            onChange={(e) =>
              setEditProduct({ ...editProduct, skintype: e.target.value })
            }
          >
            {[
              "Oily",
              "Dry",
              "Combination",
              "Sensitive",
              "Normal",
              "All Skin",
            ].map((skin) => (
              <MenuItem key={skin} value={skin}>
                {skin}
              </MenuItem>
            ))}
          </TextField>

          <Button variant="contained" onClick={handleUpdateProduct}>
            Update
          </Button>
        </Paper>
      </Container>
    </>
  );
}
