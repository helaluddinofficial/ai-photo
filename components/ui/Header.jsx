'use client';
import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { SignInButton, UserButton } from '@clerk/nextjs';
import { Button } from './button';
import { useStoreUserEffect } from '@/app/hooks/use-store-user';
import { BarLoader } from 'react-spinners';

const Header = () => {
  const path = usePathname();
  const { isLoading, isAuthenticated } = useStoreUserEffect();

  if (path.includes('editor')) return null;

  return (
    <header className="fixed top-20 left-1/2 text-nowrap z-50 transform -translate-x-1/2">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-8 py-3 flex items-center justify-between gap-8 list-none">
        <Link href="/">
          <Image src="/logo.png" height={24} width={96} alt="PIXXEL Home" />
        </Link>

        {path === '/' && (
          <div className="hidden md:flex space-x-6">
            <Link
              href="#feature"
              className="text-white font-medium transition-all duration-300 hover:text-cyan-400"
            >
              Feature
            </Link>
            <Link
              href="#contact"
              className="text-white font-medium transition-all duration-300 hover:text-cyan-400"
            >
              Contact
            </Link>
            <Link
              href="#about"
              className="text-white font-medium transition-all duration-300 hover:text-cyan-400"
            >
              About
            </Link>
          </div>
        )}

        <div className="flex items-center gap-3 ml-10 md:ml-20">
          {isAuthenticated ? (
            <UserButton appearance={{ elements: { avatarBox: 'w-8 h-8' } }} />
          ) : (
            <>
              <SignInButton>
                <Button variant="glass">Sign In</Button>
              </SignInButton>
              <Link href="/sign-up">
                <Button variant="primary">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {isLoading && (
          <div className="fixed flex justify-center z-40 bottom-0 left-0 w-full">
            <BarLoader width={'95%'} color="blue" />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
