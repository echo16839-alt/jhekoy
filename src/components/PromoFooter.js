import React, { useState } from 'react';

function PromoFooter({ onSubscribe }) {
    const [email, setEmail] = useState('');
    const [msg, setMsg] = useState('');

    function subscribe() {
        if (!email || !email.includes('@')) {
            setMsg('Please enter a valid email');
            return;
        }
        setMsg('Thanks! Subscribed.');
        onSubscribe && onSubscribe(email);
    }

    return ( <
        footer className = "promo-footer" >
        <
        div className = "promo-inner" >
        <
        div className = "promo-left" >
        <
        div className = "promo-media" >
        <
        img src = "https://via.placeholder.com/260x200/ffda44/000000?text=Corn+Dawg"
        alt = "Corn Dawg logo" / >
        <
        /div> <
        div className = "promo-info" >
        <
        h4 > Corn Dawg < /h4> <
        p > Bold corn flavors, fast delivery, and the perfect snack
        for every craving. < /p> <
        div className = "social-dots" > 🌽🔥🧡 < /div> < /
        div > <
        /div>

        <
        div className = "promo-columns" >
        <
        div className = "col" >
        <
        h5 > Shop < /h5> <
        ul >
        <
        li > Classic Corn < /li> <
        li > Sweet Corn < /li> <
        li > Spicy Corn < /li> < /
        ul > <
        /div> <
        div className = "col" >
        <
        h5 > About < /h5> <
        ul >
        <
        li > Our Story < /li> <
        li > Menu < /li> <
        li > Locations < /li> < /
        ul > <
        /div> <
        div className = "col" >
        <
        h5 > Help < /h5> <
        ul >
        <
        li > Order Support < /li> <
        li > FAQs < /li> <
        li > Shipping < /li> < /
        ul > <
        /div> <
        div className = "col cta" >
        <
        h5 > Subscribe < /h5> <
        input className = "sub-input"
        value = { email }
        onChange = { e => setEmail(e.target.value) }
        placeholder = "Email address" /
        >
        <
        button className = "btn-primary"
        onClick = { subscribe } > Subscribe < /button> {
        msg && < div style = {
            { marginTop: 8, color: '#fff' }
        } > { msg } < /div>} < /
        div > <
        /div> < /
        div > <
        /footer>
    );
}

export default PromoFooter;