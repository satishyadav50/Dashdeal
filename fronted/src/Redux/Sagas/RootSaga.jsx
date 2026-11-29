import { all } from "redux-saga/effects";
import MaincategorySagas from "./MaincategorySagas";
import SubcategorySagas from "./SubcategorySagas";
import BrandSagas from "./BrandSagas";
import ProductSagas from "./ProductSagas";
import FeatureSagas from "./FeatureSagas";
import FaqSagas from "./FaqSagas";
import SettingSagas from "./SettingSagas";

import CartSagas from "./CartSagas";
import CheckoutSagas from "./CheckoutSagas";
import UserSagas from "./UserSagas";
import WishlistSagas from "./WishlistSagas";
import TestimonialSagas from "./TestimonialSagas";
import NewsletterSagas from "./SettingSagas";
import ContactUsSagas from "./ContactUsSagas";


export default function* RootSaga() {
    yield all([
        MaincategorySagas(),
        SubcategorySagas(),
        BrandSagas(),
        ProductSagas(),
        FeatureSagas(),
        FaqSagas(),
        SettingSagas(),
        CartSagas(),
        CheckoutSagas(),
        UserSagas(),
        WishlistSagas(),
        TestimonialSagas(),
        NewsletterSagas(),
        ContactUsSagas()

    ])
}