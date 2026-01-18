"use client";
import Container from "../container/index";
import Link from "next/link";
import Logo from "@/assets/home-page/lucir-light-logo.svg"
import Image from "next/image";
import Button from "../button";

const Navbar = () => {
  return (
    <Container>
      <header className="flex flex-col lg:flex-row justify-between items-center my-5">
        <Link href="/">
          <Image src={Logo} height={80} width={120} alt="Lucir" />
        </Link>
        <Button>Get Started</Button>
      </header>
    </Container>
  );
};

export default Navbar;