import { useSyncExternalStore } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as api from "../api/api";
import { useAuth } from "../context/AuthContext";


const GUEST_KEY = "guestCart";
const listeners = new Set();

function readGuest() {
  try {
    const items = JSON.parse(localStorage.getItem(GUEST_KEY));
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

let guestItems = readGuest();

function writeGuest(items) {
  guestItems = items;
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(items));
  } catch {
  
  }
  listeners.forEach((l) => l());
}

const subscribeGuest = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getGuest = () => guestItems;

const slimProduct = (p) => ({
  id: p.id,
  title: p.title,
  imageCover: p.imageCover,
  price: p.price,
  priceAfterDiscount: p.priceAfterDiscount,
  category: { name: p.category?.name },
});


function toCartShape(items) {
  const products = items.map((i) => ({ product: i.product, count: i.count, price: i.product.price }));
  return {
    numOfCartItems: products.length,
    data: {
      products,
      totalCartPrice: products.reduce((sum, p) => sum + p.price * p.count, 0),
    },
  };
}


export async function mergeGuestCart() {
  const items = guestItems;
  if (!items.length) return;
  for (const { product, count } of items) {
    try {
      await api.addToCart(product.id);
      if (count > 1) await api.updateCartItem({ productId: product.id, count });
    } catch {
      
    }
  }
  writeGuest([]);
}


function useRequireAuth() {
  const { token } = useAuth();
  const navigate = useNavigate();
  return () => {
    if (token) return true;
    toast.error("Please log in first");
    navigate("/login");
    return false;
  };
}

export function useCart() {
  const { token } = useAuth();
  const guest = useSyncExternalStore(subscribeGuest, getGuest);
  const query = useQuery({
    queryKey: ["cart"],
    queryFn: api.getCart,
    enabled: !!token,
    retry: false,
  });
  if (token) return query;
  return { data: toCartShape(guest), isLoading: false, isError: false, isGuest: true };
}

export function useWishlist() {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["wishlist"],
    queryFn: api.getWishlist,
    enabled: !!token,
    retry: false,
  });
}


export function useAddToCart() {
  const { token } = useAuth();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: (product) => api.addToCart(product.id),
    onSuccess: (res) => {
      toast.success(res.message || "Added to cart");
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (e) => toast.error(api.errorMessage(e)),
  });
  return {
    ...mutation,
    add: (product) => {
      if (token) return mutation.mutate(product);
      const existing = guestItems.find((i) => i.product.id === product.id);
      writeGuest(
        existing
          ? guestItems.map((i) => (i.product.id === product.id ? { ...i, count: i.count + 1 } : i))
          : [...guestItems, { product: slimProduct(product), count: 1 }],
      );
      toast.success("Product added successfully to your cart");
    },
  };
}

export function useUpdateCart() {
  const { token } = useAuth();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: api.updateCartItem,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
    onError: (e) => toast.error(api.errorMessage(e)),
  });
  if (token) return mutation;
  return {
    isPending: false,
    mutate: ({ productId, count }) =>
      writeGuest(guestItems.map((i) => (i.product.id === productId ? { ...i, count } : i))),
  };
}

export function useRemoveFromCart() {
  const { token } = useAuth();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: api.removeCartItem,
    onSuccess: () => {
      toast.success("Removed from cart");
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (e) => toast.error(api.errorMessage(e)),
  });
  if (token) return mutation;
  return {
    isPending: false,
    mutate: (productId) => {
      writeGuest(guestItems.filter((i) => i.product.id !== productId));
      toast.success("Removed from cart");
    },
  };
}

export function useClearCart() {
  const { token } = useAuth();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: api.clearCart,
    onSuccess: () => {
      toast.success("Cart cleared");
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (e) => toast.error(api.errorMessage(e)),
  });
  if (token) return mutation;
  return {
    isPending: false,
    mutate: () => {
      writeGuest([]);
      toast.success("Cart cleared");
    },
  };
}

export function useToggleWishlist() {
  const qc = useQueryClient();
  const requireAuth = useRequireAuth();
  const { data } = useWishlist();
  const ids = new Set((data?.data || []).map((p) => p.id || p._id));

  const add = useMutation({
    mutationFn: api.addToWishlist,
    onSuccess: () => {
      toast.success("Added to wishlist");
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (e) => toast.error(api.errorMessage(e)),
  });
  const remove = useMutation({
    mutationFn: api.removeFromWishlist,
    onSuccess: () => {
      toast.success("Removed from wishlist");
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (e) => toast.error(api.errorMessage(e)),
  });

  return {
    isWished: (id) => ids.has(id),
    busy: add.isPending || remove.isPending,
    toggle: (id) => {
      if (!requireAuth()) return;
      ids.has(id) ? remove.mutate(id) : add.mutate(id);
    },
  };
}
