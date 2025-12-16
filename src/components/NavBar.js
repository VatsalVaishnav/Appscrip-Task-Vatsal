import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown } from "lucide-react";

export default function NavBar({ onMenuClick }) {
  return (
    <>
      <nav className="navigationContainer">
        <div className="primaryNavRow">
          <div className="brandingContainer">
            <button
              className="mobileMenuToggle"
              aria-label="Menu"
              onClick={onMenuClick}
            >
              <Menu size={24} />
            </button>
            <Image
              src="/assets/logo.png"
              alt="mettä muse logo"
              width={36}
              height={36}
              className="brandLogo"
            />
          </div>
          <div className="brandNameContainer">
            <span className="brandName">LOGO</span>
          </div>
          <div className="headerActions">
            <div className="actionItem">
              <Image
                src="/assets/search-normal.png"
                alt="Search"
                width={24}
                height={24}
                className="actionIconImage"
              />
            </div>
            <div className="actionItem">
              <Image
                src="/assets/heart.png"
                alt="Wishlist"
                width={24}
                height={24}
                className="actionIconImage"
              />
            </div>
            <div className="actionItem">
              <Image
                src="/assets/shopping-bag.png"
                alt="Cart"
                width={24}
                height={24}
                className="actionIconImage"
              />
            </div>
            <div className="actionItem hdTab">
              <Image
                src="/assets/profile.png"
                alt="Account"
                width={24}
                height={24}
                className="actionIconImage"
              />
            </div>
            <div className="languageWrapper hdTab">
              <select className="languageSelect" aria-label="Language">
                <option value="eng">ENG</option>
                <option value="es">ES</option>
                <option value="fr">FR</option>
              </select>
              <ChevronDown size={16} className="chevronIcon" />
            </div>
          </div>
        </div>
        <div className="categoryNavRow">
          <div className="categoryLinks">
            <Link href="/shop" className="categoryLink">
              SHOP
            </Link>
            <Link href="/skills" className="categoryLink">
              SKILLS
            </Link>
            <Link href="/stories" className="categoryLink">
              STORIES
            </Link>
            <Link href="/about" className="categoryLink">
              ABOUT
            </Link>
            <Link href="/contact" className="categoryLink">
              CONTACT US
            </Link>
          </div>
        </div>
      </nav>
      <div className="tabletBreadcrumbs">
        <Link href="/" className="breadcrumbLink">
          HOME
        </Link>
        <span className="breadcrumbSeparator">|</span>
        <Link href="/" className="activeBreadcrumb">
          SHOP
        </Link>
      </div>
    </>
  );
}
