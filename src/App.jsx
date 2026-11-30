import { useEffect } from 'react'
import { Provider, useDispatch } from 'react-redux'
import { store } from './app/store'
import { fetchProducts } from './entities/product/model/productSlice'
import { fetchCurrentUser } from './entities/user/model/userSlice'
import ProductList from './features/product-catalog/ui/ProductList'
import Cart from './features/cart/ui/Cart'
import Header from './widgets/header/ui/Header'
import './App.css'

function Storefront() {
  const dispatch = useDispatch()

  useEffect(() => {
    const productsRequest = dispatch(fetchProducts())
    const userRequest = dispatch(fetchCurrentUser())

    return () => {
      productsRequest.abort()
      userRequest.abort()
    }
  }, [dispatch])

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <ProductList />
        <Cart />
      </main>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <Storefront />
    </Provider>
  )
}

export default App
