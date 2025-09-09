import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-indigo-50 text-black py-8 text-center mt-0 font-roboto h-[30px]">
      <p>Joanna Egbuna. © {new Date().getFullYear()}</p>
    </footer>
  );
}
