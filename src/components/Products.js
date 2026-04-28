import React, { useState, forwardRef } from 'react';

const Products = forwardRef(function Products(_, ref) {
    const initial = [{
            id: 1,
            title: 'Classic Butter Corn',
            category: 'Classic',
            price: 4.50,
            reviews: 1284,
            image: 'https://via.placeholder.com/360x240/ffec99/000000?text=Classic+Butter+Corn',
        },
        {
            id: 2,
            title: 'Honey Sweet Corn',
            category: 'Sweet',
            price: 5.75,
            reviews: 2150,
            image: 'https://via.placeholder.com/360x240/ffd23f/000000?text=Honey+Sweet+Corn',
        },
        {
            id: 3,
            title: 'Smoky BBQ Corn',
            category: 'BBQ',
            price: 6.20,
            reviews: 1890,
            image: 'https://via.placeholder.com/360x240/f77f00/000000?text=Smoky+BBQ+Corn',
        },
        {
            id: 4,
            title: 'Fiery Chipotle Corn',
            category: 'Spicy',
            price: 6.50,
            reviews: 1620,
            image: 'https://via.placeholder.com/360x240/ff6f3c/000000?text=Fiery+Chipotle+Corn',
        },
        {
            id: 5,
            title: 'Cheesy Nacho Corn',
            category: 'Cheese',
            price: 5.95,
            reviews: 1498,
            image: 'https://via.placeholder.com/360x240/f2b134/000000?text=Cheesy+Nacho+Corn',
        },
        {
            id: 6,
            title: 'Street Style Corn',
            category: 'Street',
            price: 6.80,
            reviews: 2103,
            image: 'https://via.placeholder.com/360x240/f4a261/000000?text=Street+Style+Corn',
        },
        {
            id: 7,
            title: 'Spicy Jalapeño Corn',
            category: 'Spicy',
            price: 6.35,
            reviews: 1347,
            image: 'https://via.placeholder.com/360x240/ea5455/000000?text=Jalape%C3%B1o+Corn',
        },
        {
            id: 8,
            title: 'Black Pepper Corn',
            category: 'Classic',
            price: 5.40,
            reviews: 1138,
            image: 'https://via.placeholder.com/360x240/000000/ffeb3b?text=Black+Pepper+Corn',
        },
    ];

    const [products, setProducts] = useState(initial);
    const [activeTab, setActiveTab] = useState('ALL');
    const [wishlist, setWishlist] = useState(new Set());

    function toggleWishlist(id) {
        setWishlist(prev => {
            const copy = new Set(prev);
            if (copy.has(id)) copy.delete(id);
            else copy.add(id);
            return copy;
        });
    }

    function loadMore() {
        const start = products.length + 1;
        const more = new Array(4).fill(0).map((_, i) => ({
            id: start + i,
            title: `Corn Dawg Special ${start + i}`,
            category: ['Classic', 'Sweet', 'Spicy', 'BBQ'][i % 4],
            price: Math.round((4.5 + Math.random() * 3) * 100) / 100,
            reviews: Math.floor(Math.random() * 1500) + 600,
            image: `https://via.placeholder.com/360x240/ffdb58/000000?text=Corn+Special+${start + i}`,
        }));
        setProducts(p => p.concat(more));
    }

    function filtered() {
        if (activeTab === 'ALL') return products;
        return products.filter(p => p.category === activeTab);
    }

    return ( <
        section className = "products"
        ref = { ref } >
        <
        div className = "products-inner" >
        <
        h2 className = "products-title" > Corn Dawg Flavors < /h2> <
        div className = "products-tabs" > {
            ['ALL', 'Classic', 'Sweet', 'Spicy', 'BBQ'].map(tab => ( <
                button key = { tab }
                className = { `tab ${tab === activeTab ? 'active' : ''}` }
                onClick = {
                    () => setActiveTab(tab)
                } > { tab } <
                /button>
            ))
        } <
        /div>

        <
        div className = "product-grid" > {
            filtered().map(p => ( <
                div key = { p.id }
                className = "product-card" >
                <
                div className = "product-media" >
                <
                img src = { p.image }
                alt = { p.title }
                / > <
                /div> <
                div className = "product-meta" >
                <
                div className = "product-cat" > { p.category } < /div> <
                div className = "wishlist"
                style = {
                    { cursor: 'pointer' }
                }
                onClick = {
                    () => toggleWishlist(p.id)
                } > { wishlist.has(p.id) ? '♥' : '♡' } <
                /div> < /
                div > <
                div className = "product-title" > { p.title } < /div> <
                div className = "product-bottom" >
                <
                div className = "product-reviews" > ★★★★★ < span className = "rev-count" > {
                    (p.reviews / 1000).toFixed(1)
                }
                k reviews < /span> < /
                div > <
                div className = "product-price" > $ { p.price } < /div> < /
                div > <
                /div>
            ))
        } <
        /div>

        <
        div className = "products-footer" >
        <
        button className = "btn-primary"
        onClick = { loadMore } > Load More < /button> < /
        div > <
        /div> < /
        section >
    );
});

export default Products;