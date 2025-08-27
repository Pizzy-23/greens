// front/src/components/ProductList.tsx
import React, { useEffect, useState, useCallback } from "react";
import { getProducts, getRiskyProducts } from "../services/api";
import { Product } from "../types";

interface ProductListProps {
  refresh: number;
}

const ProductList: React.FC<ProductListProps> = ({ refresh }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [showRiskyOnly, setShowRiskyOnly] = useState<boolean>(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(""); // Limpa o erro antes de buscar novos dados

    try {
      let fetchedProducts: Product[];
      if (showRiskyOnly) {
        fetchedProducts = await getRiskyProducts();
      } else {
        fetchedProducts = await getProducts();
      }
      setProducts(fetchedProducts);
      // Se a resposta for um array vazio, 'products.length === 0' será verdadeiro e exibirá "No products found."
      // Se não houver erro no try, setError permanece vazio.
    } catch (err: any) {
      // Capture o erro para depuração
      console.error("Error fetching products in component:", err);
      // Define o erro apenas para falhas de API reais (rede, 4xx, 5xx), não para listas vazias.
      // O ensureArrayOfProducts em api.ts já trata as respostas vazias de 200 OK.
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to load products.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [showRiskyOnly]);

  useEffect(() => {
    fetchProducts();
  }, [refresh, fetchProducts]);

  if (loading)
    return <div className="text-center mt-5">Loading products...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>; // Exibe o erro SOMENTE se houver um erro real

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        Product List
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id="toggleRisky"
            checked={showRiskyOnly}
            onChange={() => setShowRiskyOnly(!showRiskyOnly)}
          />
          <label className="form-check-label" htmlFor="toggleRisky">
            Show Risky Only
          </label>
        </div>
      </div>
      <div className="card-body">
        {products.length === 0 ? (
          // Isso será exibido se products for um array vazio
          <p className="text-center">No products found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Spectrum Type</th>
                  <th>THC %</th>
                  <th>CBD %</th>
                  <th>Therapeutic Category</th>
                  <th>ANVISA Status</th>
                  <th>Risk Explanation</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className={product.riskExplanation ? "table-danger" : ""}
                  >
                    <td>{product.id.substring(0, 8)}...</td>
                    <td>{product.name}</td>
                    <td>{product.spectrumType}</td>
                    <td>{product.thcPercentual}%</td>
                    <td>{product.cbdPercentual}%</td>
                    <td>{product.therapeuticCategory}</td>
                    <td>{product.anvisaStatus}</td>
                    <td
                      className={
                        product.riskExplanation ? "fw-bold text-danger" : ""
                      }
                    >
                      {product.riskExplanation || "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
