import { combineReducers } from "@reduxjs/toolkit";
import MaincategoryReducer from "./MaincategoryReducer";
import SubcategoryReducer from "./SubcategoryReducer";
import BrandReducer from "./BrandReducer";
import ProductReducer from "./ProductReducer";
import FeatureReducer from "./FeatureReducer";
import FaqReducer from "./FaqReducer";
import SettingReducer from "./SettingReducer";

import CartReducer from "./CartReducer";
import WishlistReducer from "./WishlistReducer";
import NewsletterReducer from "./NewsletterReducer";
import UserReducer from "./UserReducer";
import TestimonialReducer from "./TestimonialReducer";
import CheckoutReducer from "./CheckoutReducer";
import ContactUsReducer from "./ContactUsReducer";


export default combineReducers({
    MaincategoryStateData: MaincategoryReducer,
    SubcategoryStateData: SubcategoryReducer,
    BrandStateData: BrandReducer,
    ProductStateData: ProductReducer,
    FeatureStateData: FeatureReducer,
    FaqStateData: FaqReducer,
    SettingStateData: SettingReducer,
    CartStateData: CartReducer,
    CheckoutStateData: CheckoutReducer,
    WishlistStateData: WishlistReducer,
    UserStateData: UserReducer,
    TestimonialStateData: TestimonialReducer,
    NewsletterStateData: NewsletterReducer,
    ContactUsStateData: ContactUsReducer,

})