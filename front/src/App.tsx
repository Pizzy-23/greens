import React, { useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; // Mantenha o App.css padrão, se quiser

const App: React.FC = () => {
  const [refreshList, setRefreshList] = useState<number>(0);

  const handleProductCreated = () => {
    setRefreshList((prev) => prev + 1);
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">GREENS ANVISA Compliance Dashboard</h1>

      <div className="row">
        <div className="col-lg-6">
          <ProductForm onProductCreated={handleProductCreated} />
        </div>
        <div className="col-lg-6">
          <ProductList refresh={refreshList} />
        </div>
      </div>
    </div>
  );
};

export default App;
