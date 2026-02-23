export interface Product {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string,
    rating: {
        rate: number,
        count: number
    }
}

export interface ProductState {
    items: Product[],
    loading: boolean,
    error: string | null
}

export interface CartItem extends Product {
    quantity: number;

}


export interface CartState {
    items: CartItem[]

}


export interface LoginCredentials {
    username: string;
    password: string
}

export interface SignUpCredentials {
    email: string;
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string
}

export interface AuthState {
    token: string | null
    isAuthenticated: boolean
    loading: boolean
    error: string | null

}