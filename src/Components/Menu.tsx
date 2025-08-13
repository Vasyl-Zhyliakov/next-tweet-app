"use client";

import { PAGES } from "@/config/pages.config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MenuItem from "./MenuItem";
import { MENU } from "./menu.data";

export default function Menu() {
  const pathname = usePathname();

  console.log(pathname);
  return (
    <nav className="flex gap-6">
      {MENU.map((item) => (
        <MenuItem
          key={item.name}
          menuItem={item}
          // Благодаря библиотеке path-to-regexp можно избежать проблем при проверке тяжелых путей, использующих вложенность и динамическую замену
          // Запись будет вида isActive={!!match(item.href)(pathname)}
          isActive={pathname === item.href}
        />
      ))}
    </nav>
  );
}
