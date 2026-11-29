import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import Faq from '../Components/Faq'
import Newsletter from '../Components/Newsletter'
import Serviice from '../Components/Serviice'
export default function FaqPage() {
    return (
        <>
            <Breadcrum title="Features" />
            <Faq />
            <Serviice/>
            <Newsletter />
        </>
    )
}
