import React from 'react';

function DealOfWeek({ onShopDeal }) {
    return ( <
        section className = "deal-week" >
        <
        div className = "deal-inner" >
        <
        div className = "deal-content" >
        <
        div className = "eyebrow small" > WEEKLY CORN PICK < /div> <
        h3 className = "deal-title" > Corn Dawg Combo: spicy + sweet
        for one low price < /h3> <
        p className = "deal-copy" >
        Get our limited - time corn combo with smoky BBQ drizzle, crunchy toppings, and a perfect golden roast. <
        /p> <
        button className = "btn-primary"
        onClick = { onShopDeal } > Grab the Deal < /button> < /
        div > <
        div className = "deal-media" >
        <
        img src = "https://via.placeholder.com/420x300/ff8c00/000000?text=Weekly+Corn+Deal"
        alt = "Weekly corn deal" / >
        <
        /div> < /
        div > <
        /section>
    );
}

export default DealOfWeek;