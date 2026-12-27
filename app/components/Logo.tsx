import Image from 'next/image';

interface LogoProps {
  className?: string;
  priority?: boolean;
  festive?: boolean;
  variant?: 'default' | 'footer';
}

const Logo = ({
  className = "w-auto h-12 lg:h-14",
  priority = false,
}: LogoProps) => {
  return (
    <div className="relative inline-flex items-center">
      <Image
        src="/logo.png"
        alt="LayerNLooms Logo"
        width={360}
        height={218}
        className={`${className} object-contain dark:invert`}
        priority={priority}
      />
    </div>
  );
};

export default Logo;
