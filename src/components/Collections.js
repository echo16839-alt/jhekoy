import React from 'react';

function Collections({ onShop }) {
    return ( <
        section className = "collections" >
        <
        div className = "collection-grid" >
        <
        div className = "card large" >
        <
        div className = "card-media" > Sweet + Spicy < /div> <
        div className = "card-body" >
        <
        h3 > Flavor Collections < /h3> <
        p > Explore best - selling corn flavors made
        for every craving. < /p> <
        button className = "btn-ghost"
        onClick = {
            () => onShop()
        } > Shop Flavors < /button> < /
        div > <
        /div>

        <
        div className = "right-grid" >
        <
        div className = "card small" >
        <
        div className = "card-body" >
        <
        h4 > BBQ Corn < /h4> <
        button className = "btn-ghost"
        onClick = {
            () => onShop()
        } > Shop BBQ < /button> < /
        div > <
        div className = "card-media small" > Grill < /div> < /
        div >

        <
        div className = "card stacked" >
        <
        div className = "card small media-small" > Sweet Honey Corn < /div> <
        div className = "card small media-small" > Smoky Chipotle Corn < /div> < /
        div > <
        /div> < /
        div > <
        /section>
    );
}

export default Collections;