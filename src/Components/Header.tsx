import Image from "next/image";
import Link from "next/link";
import Menu from "./Menu";

export default function Header() {
  return (
    <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-black">
      <Link href="/" className="flex items-center gap-3">
        {/* атрибут priority у картинки отвечает за максимальную скорость загрузки, с этим свойством нужно осторожно, нельзя его использовать на всех подряд изображениях */}
        <Image
          src="/x-logo.svg"
          alt="X logo"
          width={28}
          height={28}
          priority
        ></Image>
      </Link>

      <Menu />
    </header>
  );
}
