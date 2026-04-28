import React from 'react';

function Hero({ onShopNow }) {
    return ( <
        section className = "hero" >
        <
        div className = "hero-inner" >
        <
        aside className = "social-col" >
        <
        div className = "social" > Instagram < /div> <
        div className = "social" > Facebook < /div> <
        div className = "social" > TikTok < /div> <
        /aside>

        <
        div className = "hero-content" >
        <
        div className = "eyebrow" > FRESH CORN DAILY < /div> <
        h1 className = "hero-title" > Corn Dawg: the hottest corn shop
        for bold, crunchy flavor. < /h1> <
        p className = "hero-copy" >
        Discover sweet honey corn, spicy chipotle corn, smoky BBQ corn, and classic buttery corn.Freshly roasted and ready to enjoy. <
        /p> <
        button className = "btn-primary"
        onClick = { onShopNow } > Order Corn < /button> <
        div className = "dots" >
        <
        span className = "dot active" / >
        <
        span className = "dot" / >
        <
        /div> <
        /div>

        <
        div className = "hero-media" >
        <
        img className = "hero-image"
        src = "https://via.placeholder.com/520x360/ffda44/000000?text=Corn+Dawg"
        alt = "Corn Dawg hero" /
        >
        <
        /div> <
        /div> <
        /section>
    );
}

export default Hero;