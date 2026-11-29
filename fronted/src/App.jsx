import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"

import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import FeaturePage from './Pages/FeaturePage'
import FaqPage from './Pages/FaqPage'
import ProductPage from './Pages/ProductPage'
import ShopPage from './Pages/ShopPage'
import TestimonialPage from './Pages/TestimonialPage'
import ErrorPage from './Pages/ErrorPage'
import ContactUsPage from './Pages/ContactUsPage'
import PrivacyPolicyPage from './Pages/PolicyPages/PrivacyPolicyPage'
import TermsAndConditionPage from './Pages/PolicyPages/TermsAndConditionPage'
import RefundPolicyPage from './Pages/PolicyPages/RefundPolicyPage'

import ProfilePage from './Pages/User/ProfilePage'
import SignUpPage from './Pages/User/SignUpPage'
import LoginPage from './Pages/User/LoginPage'
import CartPage from './Pages/User/CartPage'
import CheckoutPage from './Pages/User/CheckoutPage'
import OrderConfirmationPage from './Pages/User/OrderConfirmationPage'
import ForgetPasswordPage1 from './Pages/User/ForgetPasswordPage1'
import ForgetPasswordPage2 from './Pages/User/ForgetPasswordPage2'
import ForgetPasswordPage3 from './Pages/User/ForgetPasswordPage3'
import Payment from './Pages/User/Payment'

import AdminHomePage from './Pages/Admin/AdminHomePage'

import AdminMaincategoryPage from './Pages/Admin/Maincategory/AdminMaincategoryPage'
import AdminCreateMaincategoryPage from './Pages/Admin/Maincategory/AdminCreateMaincategory'
import AdminUpdateMaincategoryPage from './Pages/Admin/Maincategory/AdminUpdateMaincategory'

import AdminSubcategoryPage from './Pages/Admin/Subcategory/AdminSubcategoryPage'
import AdminCreateSubcategoryPage from './Pages/Admin/Subcategory/AdminCreateSubcategory'
import AdminUpdateSubcategoryPage from './Pages/Admin/Subcategory/AdminUpdateSubcategory'

import AdminBrandPage from './Pages/Admin/Brand/AdminBrandPage'
import AdminCreateBrandPage from './Pages/Admin/Brand/AdminCreateBrand'
import AdminUpdateBrandPage from './Pages/Admin/Brand/AdminUpdateBrand'

import AdminFeaturePage from './Pages/Admin/Feature/AdminFeaturePage'
import AdminCreateFeaturePage from './Pages/Admin/Feature/AdminCreateFeature'
import AdminUpdateFeaturePage from './Pages/Admin/Feature/AdminUpdateFeature'

import AdminFaqPage from './Pages/Admin/Faq/AdminFaqPage'
import AdminCreateFaqPage from './Pages/Admin/Faq/AdminCreateFaq'
import AdminUpdateFaqPage from './Pages/Admin/Faq/AdminUpdateFaq'

import AdminSettingPage from './Pages/Admin/Setting/AdminSettingPage'

import AdminProductPage from './Pages/Admin/Product/AdminProductPage'
import AdminCreateProductPage from './Pages/Admin/Product/AdminCreateProduct'
import AdminUpdateProductPage from './Pages/Admin/Product/AdminUpdateProduct'

import AdminNewsletterPage from './Pages/Admin/Newsletter/AdminNewsletterPage'

import AdminContactUsPage from './Pages/Admin/ContactUs/AdminContactUsPage'
import AdminContactUsShowPage from './Pages/Admin/ContactUs/AdminContactUsShowPage'

import AdminCheckoutPage from './Pages/Admin/Checkout/AdminCheckoutPage'
import AdminCheckoutShowPage from './Pages/Admin/Checkout/AdminCheckoutShowPage'


import AdminUserPage from './Pages/Admin/User/AdminUserPage'
import AdminCreateUserPage from './Pages/Admin/User/AdminCreateUser'
import AdminUpdateUserPage from './Pages/Admin/User/AdminUpdateUser'



export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/feature' element={<FeaturePage />} />
        <Route path='/faq' element={<FaqPage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/product/:_id' element={<ProductPage />} />
        <Route path='/testimonial' element={<TestimonialPage />} />
        <Route path='/contact' element={<ContactUsPage />} />

        <Route path='/privacy-policy' element={<PrivacyPolicyPage />} />
        <Route path='/tc' element={<TermsAndConditionPage />} />
        <Route path='/refund-policy' element={<RefundPolicyPage />} />

        <Route path='/signup' element={<SignUpPage />} />
        <Route path='/login' element={<LoginPage />} />
         <Route path='/forget-password-1' element={<ForgetPasswordPage1 />} />
        <Route path='/forget-password-2' element={<ForgetPasswordPage2 />} />
        <Route path='/forget-password-3' element={<ForgetPasswordPage3 />} />

        {/* Buyer Routes */}
        {localStorage.getItem("login") ?
          <>
            <Route path='/profile' element={<ProfilePage />} />
            <Route path='/cart' element={<CartPage />} />
            <Route path='/checkout' element={<CheckoutPage />} />
            <Route path='/payment/:_id' element={<Payment />} />
            <Route path='/order-confirmation' element={<OrderConfirmationPage />} />
          </> : null}

        {/* Admin Routes */}
        {localStorage.getItem("login") && localStorage.getItem("role") != "Buyer" ?
          <>
            <Route path='/admin' element={<AdminHomePage />} />

            <Route path='/admin/maincategory' element={<AdminMaincategoryPage />} />
            <Route path='/admin/maincategory/create' element={<AdminCreateMaincategoryPage />} />
            <Route path='/admin/maincategory/update/:_id' element={<AdminUpdateMaincategoryPage />} />

            <Route path='/admin/subcategory' element={<AdminSubcategoryPage />} />
            <Route path='/admin/subcategory/create' element={<AdminCreateSubcategoryPage />} />
            <Route path='/admin/subcategory/update/:_id' element={<AdminUpdateSubcategoryPage />} />

            <Route path='/admin/brand' element={<AdminBrandPage />} />
            <Route path='/admin/brand/create' element={<AdminCreateBrandPage />} />
            <Route path='/admin/brand/update/:_id' element={<AdminUpdateBrandPage />} />

            <Route path='/admin/feature' element={<AdminFeaturePage />} />
            <Route path='/admin/feature/create' element={<AdminCreateFeaturePage />} />
            <Route path='/admin/feature/update/:_id' element={<AdminUpdateFeaturePage />} />

            <Route path='/admin/faq' element={<AdminFaqPage />} />
            <Route path='/admin/faq/create' element={<AdminCreateFaqPage />} />
            <Route path='/admin/faq/update/:_id' element={<AdminUpdateFaqPage />} />

            <Route path='/admin/setting' element={<AdminSettingPage />} />

            <Route path='/admin/product' element={<AdminProductPage />} />
            <Route path='/admin/product/create' element={<AdminCreateProductPage />} />
            <Route path='/admin/product/update/:_id' element={<AdminUpdateProductPage />} />

            <Route path='/admin/newsletter' element={<AdminNewsletterPage />} />

            <Route path='/admin/contactus' element={<AdminContactUsPage />} />
            <Route path='/admin/contactus/show/:_id' element={<AdminContactUsShowPage />} />

            <Route path='/admin/checkout' element={<AdminCheckoutPage />} />
            <Route path='/admin/checkout/show/:_id' element={<AdminCheckoutShowPage />} />

            {localStorage.getItem("role") === "Super Admin" ?
              <>
                <Route path='/admin/user' element={<AdminUserPage />} />
                <Route path='/admin/user/create' element={<AdminCreateUserPage />} />
                <Route path='/admin/user/update/:_id' element={<AdminUpdateUserPage />} />
              </> : null}

          </> : null}


        <Route path='/*' element={<ErrorPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
