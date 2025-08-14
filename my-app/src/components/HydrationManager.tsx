"use client";
import { useEffect } from "react";

export default function HydrationManager() {
  useEffect(() => {
    // Add client-loaded class to body after hydration
    document.body.classList.add('client-loaded');
    
    // Remove any SSR-specific classes or attributes that might cause hydration mismatches
    const elements = document.querySelectorAll('[data-ssr]');
    elements.forEach(element => {
      element.removeAttribute('data-ssr');
    });
  }, []);

  return null;
}
