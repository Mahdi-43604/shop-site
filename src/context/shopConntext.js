import { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

export const ShopContextProvider = (props) => {
    const [productsData, setProductsData] = useState([]);
    useEffect(() => {
        fetch("http://localhost:5000/products")
            .then((res) => res.json())
            .then((data) => setProductsData(data))
            .catch((error) => console.log("Error:", error))
    }, [])

    const [cartItems, setCartItems] = useState(() => {
        const data = localStorage.getItem("cart");
        try {
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    });

    // ذخیره‌ی cartItems در localStorage هر بار که عوض می‌شود
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (itemId) => {
        if (!cartItems?.find((item) => item.id === itemId))
            setCartItems([...cartItems, { id: itemId, count: 1 }]);
        else
            setCartItems(
                cartItems.map((item) => {
                    if (item.id === itemId)
                        return { ...item, count: item.count + 1 };
                    else return item;
                })
            );
    };

    const removeFromCart = (itemId) => {
        setCartItems(
            cartItems.map((i) => {
                if (i.id === itemId)
                    return { ...i, count: i.count - 1 };
                else return i;
            }).filter((i) => i.count > 0)
        );
    };

    const deleteFromCart = (itemId) => {
        setCartItems(
            cartItems.filter((i) => {
                if (i.id !== itemId)
                    return true;
            })
        );
    };

    const clearCart = () => {
        setCartItems([])
    }

    const contextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        deleteFromCart,
        clearCart,
        productsData,
        setProductsData,
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};
