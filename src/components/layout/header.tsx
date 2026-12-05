"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/layout/brand";
import { contactLinks, nav, productPaths } from "@/config/site";

export function Header() {
  const path = usePathname();
  return <Navigation key={path} path={path} />;
}

function Navigation({ path }: { path: string }) {
  const [menu, setMenu] = useState(false);
  const [products, setProducts] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setMenu(false);
        setProducts(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  function close() {
    setMenu(false);
    setProducts(false);
  }

  return (
    <header
      className={`site-header${scrolled ? " header-scrolled" : ""}`}
      ref={header}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (products) {
          setProducts(false);
          productButton.current?.focus();
        } else if (menu) {
          setMenu(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="primary-nav"
          aria-expanded={menu}
          aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => {
            setMenu(!menu);
            setProducts(false);
          }}
        >
          {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          className={`primary-nav${menu ? " nav-open" : ""}`}
          id="primary-nav"
          aria-label="Ana menü"
        >
          <div
            className="nav-products"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setProducts(false);
            }}
          >
            <Link
              prefetch={false}
              href="/urunler"
              onClick={close}
              aria-current={path === "/urunler" ? "page" : undefined}
            >
              Ürünler
            </Link>
            <button
              type="button"
              className="products-toggle"
              aria-expanded={products}
              aria-controls="product-links"
              aria-label="Ürünler alt menüsü"
              ref={productButton}
              onClick={() => setProducts(!products)}
            >
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div
              className="product-dropdown"
              id="product-links"
              hidden={!products}
            >
              <Link
                prefetch={false}
                href={productPaths.pos}
                onClick={close}
                aria-current={path === productPaths.pos ? "page" : undefined}
              >
                <span>
                  <strong>Dixora POS</strong>
                  <small>Adisyon ve restoran yönetimi</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link
                prefetch={false}
                href={productPaths.wifi}
                onClick={close}
                aria-current={path === productPaths.wifi ? "page" : undefined}
              >
                <span>
                  <strong>Dixora WiFi</strong>
                  <small>Misafir ağı ve erişim kayıtları</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          {nav.slice(1, -1).map(([label, href]) => (
            <Link
              prefetch={false}
              key={href}
              href={href}
              onClick={close}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="button header-cta"
          href={contactLinks.general}
          aria-current={path === contactLinks.general ? "page" : undefined}
          prefetch={false}
          onClick={close}
        >
          İletişim <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
