import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App'
import IndexRoute from './routes/Index'
import Beers from './routes/Beers'
import BeerDetails from './routes/BeerDetails'
import CreateBeer from './routes/CreateBeer'
import EditBeer from './routes/EditBeer'
import Customers from './routes/Customers'
import CustomerDetails from './routes/CustomerDetails'
import CreateCustomer from './routes/CreateCustomer'
import EditCustomer from './routes/EditCustomer'
import Orders from './routes/Orders'
import OrderDetails from './routes/OrderDetails'
import OrderShipments from './routes/OrderShipments'
import ShipmentDetails from './routes/ShipmentDetails'
import CreateOrder from './routes/CreateOrder'
import NotFound from './routes/NotFound'
import ErrorBoundary from './components/ErrorBoundary'

const root = document.getElementById('root')!

createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<App />}> 
            <Route index element={<IndexRoute />} />
            <Route path="beers" element={<Beers />} />
            <Route path="beers/new" element={<CreateBeer />} />
            <Route path="beers/:id" element={<BeerDetails />} />
            <Route path="beers/:id/edit" element={<EditBeer />} />
            <Route path="customers" element={<Customers />} />
            <Route path="customers/new" element={<CreateCustomer />} />
            <Route path="customers/:id" element={<CustomerDetails />} />
            <Route path="customers/:id/edit" element={<EditCustomer />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/new" element={<CreateOrder />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="orders/:orderId/shipments" element={<OrderShipments />} />
            <Route path="shipments/:id" element={<ShipmentDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
)
