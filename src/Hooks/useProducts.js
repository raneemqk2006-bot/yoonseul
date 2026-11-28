import { useState } from "react";
import toast from "react-hot-toast";


export const useProducts =() =>{
    const [products, setProducts] = useState(JSON.parse(localStorage.getItem("products")) ||[]);
    const [product, setProduct] = useState({});
    const getAllProducts = async() => {
        try{
            const products = JSON.parse(localStorage.getItem("products")) || [];
            setProducts(products);

        }catch(error){
            toast.error(error);
            console.log(error);
            return;

        }
    };
    const deleteProducts = async(id) => {
        try{
            const newProducts = products.filter(prod => prod.id !== id)
            setProducts(newProducts)
            localStorage.setItem("products", JSON.stringify(newProducts))
            toast.success("deleted successfully")
        }catch(error){
            toast.error(error);
            console.log(error);
            return;
        }

    }
    const getProductById = async(id) => {
        try{
            const selectedProduct = products.find(prod => prod.id === id)
            setProduct(selectedProduct || {});


        }catch(error){
            toast.error(error);
            console.log(error);
            return;
        }

    }
    const addProduct = async(prodData) => {
        try{
            if(!prodData.name || !prodData.description || !prodData.price || prodData.stock === "" || prodData.stock === undefined || !prodData.image)
            {
                toast.success("please add product")
                return;
            }
            if(Number(prodData.price) <=0) {
                toast.error("price must be valid positive number")
                return;
            }
            if(Number(prodData.stock) < 0) {
                toast.error("stock must be valid positive number")
                return;
            }
            const newProducts ={
                name: prodData.name,
                description : prodData.description || "---",
                price : Number(prodData.price),
                stock: Number(prodData.stock),
                image: prodData.image,
                category: prodData.category,
                skintype: prodData.skintype,
                id: Date.now()
            }
            const updateProducts = [...products, newProducts];
            setProduct(updateProducts)
            localStorage.setItem("products", JSON.stringify(updateProducts));
            getAllProducts();
            toast.success("products added successfully")

        }catch(error){
            toast.error(error);
            console.log(error);
            return;
        }
    }
    const updatedProduct = (id, newData) => {
  try {
    const newProducts = products.map((prod) =>
      prod.id === id
        ? {
            ...prod,
            ...newData,
            image: newData.image || prod.image,
            id: prod.id,
          }
        : prod
    );

    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
    getAllProducts();
    toast.success("products updated successfully");

  } catch (error) {
    toast.error(error);
    console.log(error);
    return;
  }
};








    return{ products, updatedProduct, addProduct, getAllProducts ,getProductById, deleteProducts, product}
}