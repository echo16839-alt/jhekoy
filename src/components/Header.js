import React from 'react';

function Header({ onNavigate }) {
    return ( <
        header className = "site-header" >
        <
        div className = "header-inner" >
        <
        div className = "brand" > Corn Dawg < /div> <
        nav className = "nav" >
        <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('top')
        } > Home < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('collections')
        } > Flavors < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('products')
        } > Shop < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('deal')
        } > Weekly Deal < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('footer')
        } > Contact < /button> < /
        nav > <
        div className = "header-actions" > 🌽🔥🛒 < /div> < /
        div > <
        /header>
    );
}

export default Header;