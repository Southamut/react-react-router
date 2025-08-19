import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditProductForm() {

  const [name, setName] = useState("")
  const [image, setImage] = useState("")
  const [price, setPrice] = useState()
  const [description, setDescription] = useState("")

  const navigate = useNavigate()
  const id = useParams();

  //preserve old data
  useEffect(() => {
    const fetchProduct = async () => {
      const result = await axios.get(`http://localhost:4001/products/${id.productId}`);
      const product = result.data.data;
      setName(product.name);
      setImage(product.image);
      setPrice(product.price);
      setDescription(product.description);
    };
    fetchProduct();
  }, []);

  //put new data
  const handleSubmit = async (event) => {
    event.preventDefault()
    await axios.put(`http://localhost:4001/products/${id.productId}`, {
      name: name,
      price: price,
      image: image,
      description: description,
    })
    navigate("/")
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(e) => { setName(e.target.value) }}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(e) => { setImage(e.target.value) }}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(e) => { setPrice(e.target.value) }}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(e) => { setDescription(e.target.value) }}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
