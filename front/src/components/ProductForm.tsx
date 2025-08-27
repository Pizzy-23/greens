import React, { useState } from "react";
import { createProduct } from "../services/api";
import {
  SpectrumType,
  AnvisaStatus,
  CreateProductInput,
  THERAPEUTIC_CATEGORIES,
} from "../types";

interface ProductFormProps {
  onProductCreated: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onProductCreated }) => {
  const [product, setProduct] = useState<CreateProductInput>({
    name: "",
    spectrumType: SpectrumType.FULL_SPECTRUM,
    thcPercentual: 0,
    cbdPercentual: 0,
    therapeuticCategory: THERAPEUTIC_CATEGORIES[0], // Valor padrão inicial
    anvisaStatus: AnvisaStatus.IN_ANALYSIS,
  });
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (
        product.name.trim() === "" ||
        product.therapeuticCategory.trim() === ""
      ) {
        setError("Please fill in all required fields.");
        return;
      }
      if (product.thcPercentual < 0 || product.cbdPercentual < 0) {
        setError("Percentages cannot be negative.");
        return;
      }

      await createProduct(product);
      setMessage("Product registered successfully!");
      setProduct({
        name: "",
        spectrumType: SpectrumType.FULL_SPECTRUM,
        thcPercentual: 0,
        cbdPercentual: 0,
        therapeuticCategory: THERAPEUTIC_CATEGORIES[0], // Reseta para o valor padrão
        anvisaStatus: AnvisaStatus.IN_ANALYSIS,
      });
      onProductCreated();
    } catch (err: any) {
      console.error("Error creating product:", err);
      setError(err.response?.data?.message || "Failed to register product.");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">Register New Product</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="spectrumType" className="form-label">
              Spectrum Type
            </label>
            <select
              className="form-select"
              id="spectrumType"
              name="spectrumType"
              value={product.spectrumType}
              onChange={handleChange}
            >
              {Object.values(SpectrumType).map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="thcPercentual" className="form-label">
              THC Percentage
            </label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              id="thcPercentual"
              name="thcPercentual"
              value={product.thcPercentual}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="cbdPercentual" className="form-label">
              CBD Percentage
            </label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              id="cbdPercentual"
              name="cbdPercentual"
              value={product.cbdPercentual}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="therapeuticCategory" className="form-label">
              Therapeutic Category
            </label>
            <select // <-- AGORA É UM SELECT
              className="form-select"
              id="therapeuticCategory"
              name="therapeuticCategory"
              value={product.therapeuticCategory}
              onChange={handleChange}
              required
            >
              {THERAPEUTIC_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="anvisaStatus" className="form-label">
              ANVISA Status
            </label>
            <select
              className="form-select"
              id="anvisaStatus"
              name="anvisaStatus"
              value={product.anvisaStatus}
              onChange={handleChange}
            >
              {Object.values(AnvisaStatus).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Register Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
