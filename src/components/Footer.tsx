const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="container mx-auto text-center">
        <p className="font-heading text-primary text-lg font-bold">Enigmatic Grills & Liquor</p>
        <p className="text-muted-foreground text-sm mt-2">
          © {new Date().getFullYear()} All rights reserved. Where Fire Meets Flavor & Mystery.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
