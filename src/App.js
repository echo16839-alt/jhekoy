import React, { useRef } from 'react';
import './App.css';

// component imports
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Products from './components/Products';
import DealOfWeek from './components/DealOfWeek';
import Features from './components/Features';
import PromoFooter from './components/PromoFooter';

function App() {
    const productsRef = useRef();
    const collectionsRef = useRef();
    const dealRef = useRef();
    const featuresRef = useRef();
    const footerRef = useRef();
    const topRef = useRef();

    function scrollTo(section) {
        let ref = null;
        if (section === 'products') ref = productsRef;
        else if (section === 'collections') ref = collectionsRef;
        else if (section === 'deal') ref = dealRef;
        else if (section === 'features') ref = featuresRef;
        else if (section === 'footer') ref = footerRef;
        else ref = topRef;
        ref && ref.current && ref.current.scrollIntoView({ behavior: 'smooth' });
    }

    return ( <
        div className = "App"
        ref = { topRef } >
        <
        Header onNavigate = { s => scrollTo(s) }
        /> <
        main >
        <
        Hero onShopNow = {
            () => scrollTo('products')
        }
        /> <
        div ref = { collectionsRef } >
        <
        Collections onShop = {
            () => scrollTo('products')
        }
        /> < /
        div > <
        Products ref = { productsRef }
        /> <
        div ref = { dealRef } >
        <
        DealOfWeek onShopDeal = {
            () => scrollTo('products')
        }
        /> < /
        div > <
        div ref = { featuresRef } >
        <
        Features / >
        <
        /div> <
        div ref = { footerRef } >
        <
        PromoFooter onSubscribe = { email => console.log('subscribed', email) }
        /> < /
        div > <
        /main> < /
        div >
    );
}

export default App;