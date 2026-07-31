import { createContext, useEffect, useState } from 'react';
import axios from 'axios';



export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

     const [cartItems, setCartItems] = useState({});
     const url = "https://quickbite-online-food.onrender.com";
     const [token, setToken] = useState("");
     const [foodList, setFoodList] = useState([]);


     const addToCart = async (itemId) => {
        if(!cartItems[itemId]){
            setCartItems((prev)=> ({...prev, [itemId]: 1}))
        } else {
            setCartItems((prev)=> ({...prev, [itemId]: prev[itemId] + 1}))
        }
        if (token) {
            await axios.post(url + "/api/cart/add", {foodId: itemId}, { headers: { token, Authorization: `Bearer ${token}` } })
        }
    }

    const removeFromCart = async (itemId) => {
        setCartItems((prev)=> ({...prev, [itemId]: prev[itemId] - 1}))
        if (token) {
            await axios.post(url + "/api/cart/remove", {foodId: itemId}, { headers: { token, Authorization: `Bearer ${token}` } })
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for(const item in cartItems){
            if(cartItems[item] > 0){
                let itemInfo = foodList.find((product)=> product._id === item);
                if (!itemInfo) continue;
                totalAmount += cartItems[item] * itemInfo.price;
            }
        }
        return totalAmount;
    }

    const fetchFoodList = async () => {
        const response = await axios.get(url + "/api/food/list");
        setFoodList(response.data.data); 
    }
     
    const loadCartData = async (token) => {
        const response = await axios.post(url + "/api/cart/get", {}, { headers: { token, Authorization: `Bearer ${token}` } });
        setCartItems(response.data.cartData);
    }



    useEffect(() => {
        async function fetchData() {
            await fetchFoodList();
             if (localStorage.getItem("token")) {
            setToken(localStorage.getItem("token"));
            await loadCartData(localStorage.getItem("token"));
        }
        }
        fetchData();
    }, []);

    const contextValue = {
          food_list: foodList,
          foodList,
          setFoodList,
          cartItems,
          setCartItems,
          addToCart,
          removeFromCart,
            getTotalCartAmount,
            url,
            token,
            setToken
    }

    return (
    
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider
