import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import CustomerList from "../pages/modules/customer/CustomerList.jsx";
import OrderRecieve from "../pages/modules/order/OrderRecieve.jsx";
import AddOrder from "../pages/modules/order/AddOrder.jsx";
import EditOrder from "../pages/modules/order/EditOrder.jsx";
import Product from "../pages/modules/product/Product.jsx";
import AddProduct from "../pages/modules/product/AddProduct.jsx";
import ViewProductDetails from "../pages/modules/product/ViewProductDetails.jsx";
import EditProduct from "../pages/modules/product/EditProduct.jsx";
import SendNotification from "../pages/modules/product/SendNotification.jsx";
import Banner from "../pages/modules/banner/Banner.jsx";
import AddBannerList from "../pages/modules/banner/AddBannerList.jsx"
import EditBannerList from "../pages/modules/banner/EditBannerList.jsx";
import AppSetting from "../pages/modules/setting/AppSetting.jsx";
import Supplier from "../pages/modules/supplier/Supplier.jsx";
import AddSulier from "../pages/modules/supplier/AddSulier.jsx";
import OrderSummary from "../pages/modules/ordersummary/OrderSummary.jsx";
import OrderSummaryDetails from "../pages/modules/ordersummary/OrdSummaryDtl.jsx";
import EditOrdSmryDtl from "../pages/modules/ordersummary/EditOrdSmryDtl.jsx";
import Invoice from "../pages/modules/invoice/Invoice.jsx";
import InvoiceWithTax from "../pages/modules/invoice/InvoiceWithTax.jsx";
import InvoiceWithOutTax from "../pages/modules/invoice/InvoiceWithOutTax.jsx";
import ReferAndEarn from "../pages/modules/ReferAndEarn.jsx"
import Login from "../pages/auth/Login.jsx";
import OtpGenaretPage from "../pages/auth/forgetpassword/OtpGenaretPage.jsx";
import OTPVerification from "../pages/auth/forgetpassword/VerifyOtpPage.jsx";
import PwdGenaretPage from "../pages/auth/forgetpassword/PwdGenaretPage.jsx";
import Pravicy_policy from '../pages/modules/setting/Privacy_policy.jsx'
import Terms_condition from '../pages/modules/setting/Terms_condition.jsx'
import AboutUs from '../pages/modules/setting/AboutUs.jsx'
import ViewSupplier from '../pages/modules/supplier/ViewSupplier.jsx'
import EditSupplier from '../pages/modules/supplier/EditSupplier.jsx'
import ReferAndEarnEdit from "../pages/modules/setting/ReferAndEarnEdit.jsx";
import ChangePassword from "../pages/auth/forgetpassword/ChangePassword.jsx";
import ViewReferDetails from "../pages/modules/ViewReferDetails.jsx";

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login />
        }
      />
      <Route path='/customer' element={<Layout><CustomerList/></Layout>} />
      <Route path='/product' element={<Layout><Product/></Layout>} />
      <Route path='/order-receive' element={<Layout><OrderRecieve/></Layout>} />
      <Route path='/banner' element={<Layout><Banner/></Layout>} />

      {/* Supplier */}
      <Route path='/supplier' element={<Layout><Supplier/></Layout>} />
      <Route path='/supplier-add' element={<Layout><AddSulier/></Layout>} />
      <Route path='/supplier-edit' element={<Layout><EditSupplier/></Layout>} />
      <Route path='/supplier/view/:id' element={<Layout><ViewSupplier/></Layout>} />

      {/* refer-Earn */}
      <Route path='/refer-earn' element={<Layout><ReferAndEarn/></Layout>} />
      <Route path='/app-setting' element={<Layout><AppSetting/></Layout>} />
      {/* Authentication Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/otpgenaret" element={<OtpGenaretPage />} />
      <Route path="/changePass" element={<ChangePassword />} />
      <Route path="/otpverification" element={<OTPVerification />} />
      <Route path="/PwdGenaretPage" element={<PwdGenaretPage />} />

      {/* Customer & Product Routes */}
      <Route path="/customer" element={<Layout><CustomerList /></Layout>} />
      <Route path="/product" element={<Layout><Product /></Layout>} />
      <Route path="/product/addProduct" element={<Layout><AddProduct /></Layout>} />
      <Route path="/product/viewProductDetails" element={<Layout><ViewProductDetails /></Layout>} />
      <Route path="/product/editProduct" element={<Layout><EditProduct /></Layout>} />
      
      {/* Order Recieve Routes */}
      <Route path="/order-recieve" element={<Layout><OrderRecieve /></Layout>} />
      <Route path="/order-recieve/addOrder" element={<Layout><AddOrder /></Layout>} />
      <Route path="/order-recieve/editOrder" element={<Layout><EditOrder /></Layout>} />

      {/* Order Summary Routes */}
      <Route path="/order-summary" element={<Layout><OrderSummary /></Layout>} />
      {/* view order details and edit pages */}
      <Route path="/order-summary/details" element={<Layout><OrderSummaryDetails /></Layout>} />
      <Route path="/order-summary/editordersummarydetail" element={<Layout><EditOrdSmryDtl /></Layout>} />

      <Route path="/order-summary/invoice" element={<Layout><Invoice /></Layout>} />
      <Route path="/order-summary/invoicewithtax" element={<Layout><InvoiceWithTax /></Layout>} />
      <Route path="/order-summary/invoicewithouttax" element={<Layout><InvoiceWithOutTax /></Layout>} />
   
     {/*Banner*/}
     <Route path="/banner" element={<Layout><Banner /></Layout>} />
     <Route path="/banner/aad-banner-list" element={<Layout><AddBannerList /></Layout>} />
     <Route path="/banner/edit-banner-list" element={<Layout><EditBannerList /></Layout>} />



      {/* Notification & Other Routes */}
      <Route path="/send-notification" element={<Layout><SendNotification /></Layout>} />
      <Route path="/app-setting" element={<Layout><AppSetting /></Layout>} />
      <Route path="/app-setting/editTerm" element={<Layout><Terms_condition /></Layout>} />
      <Route path="/app-setting/ReferAndEarn" element={<Layout><ReferAndEarnEdit /></Layout>} />
      <Route path="/app-setting/AboutUs" element={<Layout><AboutUs /></Layout>} />
      <Route path="/app-setting/editPrivacy" element={<Layout><Pravicy_policy /></Layout>} />

      {/* Refer Route */}
      <Route path="/refer-and-earn" element={<Layout><ReferAndEarn /></Layout>} />
      <Route path="/refer-and-earn/viewReferDetails" element={<Layout><ViewReferDetails /></Layout>} />
      {/* Protected Route */}
      <Route element={<ProtectedRoute />} />
    </Routes>
  );
};

export default PublicRoute;
