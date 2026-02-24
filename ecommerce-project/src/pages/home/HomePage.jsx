import axios from 'axios'
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Header from '../../components/Header';
import './HomePage.css';
import { ProductsGrid } from './ProductsGrid';

function HomePage({ cart, loadCart }) {

  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  useEffect(() => {
    const getHomeData = async () => {
      //shortcut url from 'http://localhost:3000/api/cart-items' (see in vite.config)
      const url = search ? `/api/products?search=${search}` : '/api/products';
      const response = await axios.get(url);
      setProducts(response.data);
    }

    getHomeData();
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/svg+xml" href="/icons/home-favicon.png" />


      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  )
}

export default HomePage;