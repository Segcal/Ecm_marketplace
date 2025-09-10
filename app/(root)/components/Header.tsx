"use client";

import Image from "next/image";
import { useState } from "react";
import Logo from "../../../public/assets/images/logo-ph.png";
import Link from "next/link";
import { ModeToggle } from "./toggle";
import { FaSearch } from "react-icons/fa";

export default function Header() {
  const navlinks = [
    { name: "Home", path: "#home" },
    { name: "Features", path: "#features" },
    { name: "Blog", path: "#blog" },
    { name: "Team", path: "#team" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);

  return (
    <header className="w-full bg-white fixed top-0  dark:bg-gray-900 shadow-lg z-10">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8">
        {/* Logo */}
        <Link href={"/"} className="flex items-center gap-2">
          <Image
            alt="logo"
            src={Logo}
            width={40}
            height={40}
            className="cursor-pointer"
          />
          <p className="text-lg font-semibold dark:text-white">phoenix</p>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navlinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="capitalize text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-4 relative">
            <ModeToggle />

            {/* Search */}
            <div className="relative">
              <button
                onClick={() => setModelOpen(!modelOpen)}
                className="p-2 rounded-l border-0 bg-transparent"
              >
                <FaSearch />
              </button>
              <div className="absolute right-0 top-full mt-2 backdrop:backdrop-blur-lg bg-white/30 dark:bg-gray-800/30 p-2 rounded">
                {modelOpen && (
                  <div className="flex items-center border rounded-lg border-gray-300 dark:border-gray-600">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="border-0 outline-none bg-transparent p-2 w-48"
                    />
                  </div>
                )}
              </div>
            </div>

            <Link
              href={"/sign-in"}
              className="text-gray-700 dark:text-white underline hover:no-underline capitalize"
            >
              Sign in
            </Link>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Sign up
            </button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 text-2xl dark:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 transform-gpu transition-all duration-300 ease-in-out">
          <ul className="flex flex-col gap-4 p-4">
            {navlinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="block capitalize text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 px-4 pb-4">
            <ModeToggle />
            <Link
              href={"/sign-in"}
              className="text-gray-700 dark:text-white underline hover:no-underline capitalize"
            >
              Sign in
            </Link>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Sign up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
