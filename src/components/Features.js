import React from 'react';

function Features() {
    const items = [
        { id: 1, title: 'Fast Corn Delivery', copy: 'Ready to eat in under 30 minutes' },
        { id: 2, title: 'Fresh Roasted Today', copy: 'Always made from premium corn' },
        { id: 3, title: 'Flavor Guarantee', copy: 'Bold taste with every order' },
    ];

    return ( <
        section className = "features" >
        <
        div className = "features-inner" > {
            items.map(it => ( <
                div className = "feature"
                key = { it.id } >
                <
                div className = "feat-icon" > ▢ < /div> <
                div className = "feat-body" >
                <
                div className = "feat-title" > { it.title } < /div> <
                div className = "feat-copy" > { it.copy } < /div> < /
                div > <
                /div>
            ))
        } <
        /div> < /
        section >
    );
}

export default Features;